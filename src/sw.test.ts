import { describe, expect, it } from 'vitest';
import swSource from '../public/sw.js?raw';
import { injectPrecache } from '../build/precache';

const ORIGIN = 'https://app.test';
const FILES = ['/', '/assets/index-a1.js', '/assets/PhoneticsLab-b2.js', '/assets/Drills-c3.js'];

interface FakeRequest {
  url: string;
  method: string;
  mode: string;
}

const request = (url: string, mode = 'cors'): FakeRequest => ({
  url: new URL(url, ORIGIN).href,
  method: 'GET',
  mode,
});

/** Worker eseguito con cache e rete finte: la logica è quella vera di `public/sw.js`. */
function startWorker(source: string, existing: string[] = []) {
  const network = { online: true };
  const stores = new Map<string, Map<string, string>>(existing.map((name) => [name, new Map()]));
  const handlers = new Map<string, (event: unknown) => void>();
  const keyOf = (input: string | FakeRequest) =>
    new URL(typeof input === 'string' ? input : input.url, ORIGIN).href;

  const fetch = async (input: string | FakeRequest) => {
    if (!network.online) throw new Error('offline');
    const body = `rete:${keyOf(input)}`;
    return { ok: true, type: 'basic', body, clone: () => ({ body }) };
  };
  const open = async (name: string) => {
    const store = stores.get(name) ?? new Map<string, string>();
    stores.set(name, store);
    return {
      match: async (input: string | FakeRequest) => {
        const body = store.get(keyOf(input));
        return body === undefined ? undefined : { body };
      },
      put: async (input: FakeRequest, response: { body: string }) => {
        store.set(keyOf(input), response.body);
      },
      addAll: async (inputs: FakeRequest[]) => {
        const responses = await Promise.all(inputs.map(fetch));
        inputs.forEach((input, i) => store.set(keyOf(input), responses[i]!.body));
      },
    };
  };
  const caches = {
    open,
    keys: async () => [...stores.keys()],
    delete: async (name: string) => stores.delete(name),
    match: async (input: FakeRequest) => {
      for (const name of stores.keys()) {
        const hit = await (await open(name)).match(input);
        if (hit) return hit;
      }
      return undefined;
    },
  };
  const self = {
    location: { origin: ORIGIN },
    clients: { claim: async () => {} },
    skipWaiting: () => {},
    addEventListener: (type: string, handler: (event: unknown) => void) => handlers.set(type, handler),
  };
  class Request {
    url: string;
    method = 'GET';
    mode = 'cors';
    constructor(url: string) {
      this.url = new URL(url, ORIGIN).href;
    }
  }

  new Function('self', 'caches', 'fetch', 'Request', source)(self, caches, fetch, Request);

  const lifecycle = async (type: 'install' | 'activate') => {
    const pending: Promise<unknown>[] = [];
    handlers.get(type)!({ waitUntil: (p: Promise<unknown>) => pending.push(p) });
    await Promise.all(pending);
  };
  const respond = async (input: FakeRequest): Promise<string | undefined> => {
    let answer: Promise<{ body: string } | undefined> | undefined;
    handlers.get('fetch')!({
      request: input,
      respondWith: (p: Promise<{ body: string }>) => (answer = p),
      waitUntil: () => {},
    });
    return (await answer)?.body;
  };

  return { network, stores, lifecycle, respond };
}

const built = () => injectPrecache(swSource, FILES, 'test1');

describe('service worker offline', () => {
  it('dopo l’installazione serve offline anche i chunk mai aperti', async () => {
    const worker = startWorker(built());
    await worker.lifecycle('install');
    worker.network.online = false;
    for (const file of FILES) {
      expect(await worker.respond(request(file))).toBe(`rete:${ORIGIN}${file}`);
    }
  });

  it('offline ogni navigazione riceve il guscio dell’app', async () => {
    const worker = startWorker(built());
    await worker.lifecycle('install');
    worker.network.online = false;
    expect(await worker.respond(request('/?utm=x', 'navigate'))).toBe(`rete:${ORIGIN}/`);
  });

  it('offline un asset sconosciuto non diventa la pagina HTML', async () => {
    const worker = startWorker(built());
    await worker.lifecycle('install');
    worker.network.online = false;
    await expect(worker.respond(request('/assets/altro.js'))).rejects.toThrow('offline');
  });

  it('conserva i font già visti', async () => {
    const worker = startWorker(built());
    const font = request('https://fonts.gstatic.com/s/noto/x.woff2');
    await worker.respond(font);
    await new Promise((resolve) => setTimeout(resolve, 0));
    worker.network.online = false;
    expect(await worker.respond(font)).toBe(`rete:${font.url}`);
  });

  it('all’attivazione elimina solo le vecchie cache dell’app', async () => {
    const worker = startWorker(built(), ['hanyu-lab-v1', 'hanyu-lab-fonts', 'di-altri']);
    await worker.lifecycle('install');
    await worker.lifecycle('activate');
    expect([...worker.stores.keys()].sort()).toEqual(['di-altri', 'hanyu-lab-fonts', 'hanyu-lab-test1']);
  });
});

describe('injectPrecache', () => {
  it('fallisce se il worker non ha la riga da riscrivere', () => {
    expect(() => injectPrecache('// vuoto', FILES, 'v')).toThrow('PRECACHE');
  });
});
