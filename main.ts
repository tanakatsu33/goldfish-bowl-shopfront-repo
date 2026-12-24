import { copyFileSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(scriptDir, 'entry.png');
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const outputPath = join(outputDir, 'entry.png');

if (!existsSync(sourcePath)) {
  throw new Error(`Bundled image not found: ${sourcePath}`);
}

const sourceInfo = statSync(sourcePath);
if (!sourceInfo.isFile()) {
  throw new Error(`Bundled image is not a regular file: ${sourcePath}`);
}

// Copy the bundled bytes directly; do not decode or re-encode the image.
mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, outputPath);
const outputSize = statSync(outputPath).size;
if (outputSize !== sourceInfo.size) {
  throw new Error(`Copy size mismatch: expected ${sourceInfo.size}, got ${outputSize}`);
}
console.log(`Copied ${sourcePath} to ${outputPath} (${outputSize} bytes)`);
