import { promises as fs } from 'fs';

export async function readJson(filePath) {
  try {
    const data = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(data || '[]');
  } catch (err) {
    if (err.code === 'ENOENT') {
      await fs.mkdir(new URL('.', import.meta.url), { recursive: true }).catch(()=>{});
      await fs.writeFile(filePath, '[]', 'utf-8');
      return [];
    }
    throw err;
  }
}

export async function writeJson(filePath, data) {
  const tmp = filePath + '.tmp';
  await fs.writeFile(tmp, JSON.stringify(data, null, 2), 'utf-8');
  await fs.rename(tmp, filePath);
}
