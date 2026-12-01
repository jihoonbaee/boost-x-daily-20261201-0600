import * as files from 'node:fs/promises';
import * as paths from 'node:path';

const repository = paths.resolve(process.env.MAKEFUN_BOT_DIR || '/bot');
const destination = paths.resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');

async function exportPosts() {
  const sourceFile = paths.resolve(repository, 'POSTS.json');
  const outputFile = paths.resolve(destination, 'POSTS.json');
  const postsBytes = await files.readFile(sourceFile);

  await files.mkdir(destination, { recursive: true });
  await files.writeFile(outputFile, postsBytes);
}

try {
  await exportPosts();
} catch (failure) {
  const detail = failure instanceof Error ? failure.message : String(failure);
  console.error(`Unable to export POSTS.json: ${detail}`);
  process.exitCode = 1;
}
