import { mkdir, rm, readdir, readFile, writeFile, copyFile } from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rootDir = __dirname;
const srcDir = path.join(rootDir, 'src');
const distDir = path.join(rootDir, 'dist');
const publicDir = path.join(rootDir, 'public');

async function ensureEmptyDir(directory) {
  await rm(directory, { recursive: true, force: true });
  await mkdir(directory, { recursive: true });
}

async function copyDirectory(source, destination) {
  const entries = await readdir(source, { withFileTypes: true });
  await mkdir(destination, { recursive: true });

  for (const entry of entries) {
    const sourcePath = path.join(source, entry.name);
    const destinationPath = path.join(destination, entry.name);

    if (entry.isDirectory()) {
      await copyDirectory(sourcePath, destinationPath);
    } else if (entry.isFile()) {
      await copyFile(sourcePath, destinationPath);
    }
  }
}

async function buildStyles() {
  const stylesDir = path.join(srcDir, 'styles');
  const outputDir = path.join(distDir, 'assets');
  const cssOrder = [
    'tokens.css',
    'base.css',
    'layout.css',
    'components.css',
    'utilities.css'
  ];

  const chunks = [];

  for (const fileName of cssOrder) {
    const filePath = path.join(stylesDir, fileName);
    const content = await readFile(filePath, 'utf8');
    chunks.push(`/* ${fileName} */\n${content.trim()}\n`);
  }

  await mkdir(outputDir, { recursive: true });
  await writeFile(path.join(outputDir, 'styles.css'), chunks.join('\n\n'), 'utf8');
}

async function buildScripts() {
  const scriptsDir = path.join(srcDir, 'scripts');
  const outputDir = path.join(distDir, 'scripts');
  await copyDirectory(scriptsDir, outputDir);
}

async function buildPages() {
  const pagesDir = path.join(srcDir, 'pages');
  await copyDirectory(pagesDir, distDir);
}

async function copyPublicAssets() {
  const assetsOutputDir = path.join(distDir, 'assets');
  await copyDirectory(publicDir, assetsOutputDir);
}

async function build() {
  await ensureEmptyDir(distDir);

  await Promise.all([
    buildStyles(),
    buildScripts(),
    copyPublicAssets()
  ]);

  await buildPages();

  console.log('Build complete. Output available in the dist/ directory.');
}

build().catch((error) => {
  console.error('Build failed:', error);
  process.exit(1);
});
