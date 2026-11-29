import { showcaseSections } from '@/lib/showcase';

interface DownloadAsset { url: string; original_filename: string }
const exports = import.meta.glob<DownloadAsset>('/src/assets/showcase/exports/*.asset.json', { eager: true, import: 'default' });

export function showcasePng(id: string): DownloadAsset | undefined {
  const index = showcaseSections.findIndex(section => section.id === id);
  if (index < 0) return undefined;
  const filename = `Lostly-${String(index + 1).padStart(2, '0')}-${id}-1920x1080.png`;
  return exports[`/src/assets/showcase/exports/${filename}.asset.json`];
}

export const showcaseZip = exports['/src/assets/showcase/exports/Lostly-Showcase-1920x1080.zip.asset.json'];