import fs from 'node:fs';
import path from 'node:path';
import JSZip from 'jszip';

const WP_ROOT = path.resolve(process.cwd(), 'wordpress-package');

function collectFilesRecursive(dirPath: string, zipFolder: JSZip): void {
  if (!fs.existsSync(dirPath)) return;
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      const subFolder = zipFolder.folder(entry.name);
      if (subFolder) {
        collectFilesRecursive(fullPath, subFolder);
      }
    } else if (entry.isFile()) {
      const content = fs.readFileSync(fullPath);
      zipFolder.file(entry.name, content);
    }
  }
}

export async function buildWordPressZip(packageType: 'theme' | 'plugin'): Promise<{ filename: string; buffer: Buffer }> {
  const folderName =
    packageType === 'theme' ? 'krantijyoti-savitri-academy' : 'krantijyoti-academy-manager';
  const sourceDir = path.join(WP_ROOT, folderName);

  if (!fs.existsSync(sourceDir)) {
    throw new Error(`WordPress package directory not found: ${folderName}`);
  }

  const zip = new JSZip();
  const rootFolder = zip.folder(folderName);
  if (!rootFolder) {
    throw new Error('Failed to initialize ZIP archive folder');
  }
  collectFilesRecursive(sourceDir, rootFolder);

  const buffer = await zip.generateAsync({
    type: 'nodebuffer',
    compression: 'DEFLATE',
    compressionOptions: { level: 9 },
  });

  return {
    filename: `${folderName}.zip`,
    buffer,
  };
}
