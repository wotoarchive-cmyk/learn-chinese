/** Riscrive in `sw.js` l'elenco dei file da salvare per l'uso offline. */
export function injectPrecache(source: string, files: readonly string[], version: string): string {
  const line = /^const PRECACHE = .*;$/m;
  if (!line.test(source)) throw new Error('sw.js: manca la riga `const PRECACHE = …;`');
  return source.replace(line, () => `const PRECACHE = ${JSON.stringify({ version, files })};`);
}
