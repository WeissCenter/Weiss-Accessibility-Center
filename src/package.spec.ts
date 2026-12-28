import { readFileSync } from 'node:fs';

it('keeps the GitHub install and Angular library manifests in sync', () => {
  const root = JSON.parse(readFileSync('package.json', 'utf8'));
  const library = JSON.parse(readFileSync('src/package.json', 'utf8'));
  for (const field of ['name', 'version', 'peerDependencies', 'dependencies', 'sideEffects']) {
    expect(library[field]).toEqual(root[field]);
  }
});
