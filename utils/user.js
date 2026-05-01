import { readFile, writeFile } from 'fs/promises';

export async function readJson(path) {
  const content = await readFile(path, 'utf-8');
  return JSON.parse(content);
}

export async function writeJson(path, data) {
  await writeFile(path, JSON.stringify(data, null, 2), 'utf-8');
}

export function nextNumericId(collection, keyName) {
  if (collection.length === 0) {
    return 1;
  }

  const maxId = collection.reduce((max, current) => {
    const value = Number(current[keyName]);
    return value > max ? value : max;
  }, 0);

  return maxId + 1;
}
