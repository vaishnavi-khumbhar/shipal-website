import { fileURLToPath } from 'node:url';
// Downloads every Pexels photo + video in src/data/media.js into /public.
// Photos → WebP (1920 & 960). Videos → high-quality MP4 (1920px H.264 CRF 19–21 if ffmpeg is installed; otherwise the original Pexels file is kept).
// Run once:  npm run media
import { mkdir, writeFile, access, rm } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';
import { images, videos } from '../src/data/media.js';

const root = new URL('../public/', import.meta.url);
await mkdir(new URL('images/', root), { recursive: true });
await mkdir(new URL('videos/', root), { recursive: true });
const exists = async (u) => { try { await access(u); return true; } catch { return false; } };
const hasFfmpeg = (() => { try { execFileSync('ffmpeg', ['-version'], { stdio: 'ignore' }); return true; } catch { return false; } })();
console.log(hasFfmpeg ? 'ffmpeg found — videos will be compressed for the web.' : '⚠ ffmpeg NOT found — videos will be saved at full original size (slow to load). Install ffmpeg and run again.');
const UA = { headers: { 'User-Agent': 'Mozilla/5.0 (Shipal website media fetch)' } };

for (const [key, img] of Object.entries(images)) {
  const out = new URL(`images/${key}.webp`, root);
  if (await exists(out)) { console.log('✓ image', key); continue; }
  const res = await fetch(`${img.src}&w=2400`, UA);
  if (!res.ok) { console.log('✗ image', key, res.status); continue; }
  const buf = Buffer.from(await res.arrayBuffer());
  await sharp(buf).resize({ width: 1920, withoutEnlargement: true }).webp({ quality: 74 }).toFile(fileURLToPath(out));
  await sharp(buf).resize({ width: 960, withoutEnlargement: true }).webp({ quality: 72 }).toFile(fileURLToPath(new URL(`images/${key}-960.webp`, root)));
  console.log('↓ image', key);
}

for (const [key, v] of Object.entries(videos)) {
  const out = new URL(`videos/${key}.mp4`, root);
  if (!process.argv.includes('--force') && await exists(out)) { console.log('✓ video', key); continue; }
  const res = await fetch(v.src, { ...UA, redirect: 'follow' });
  if (!res.ok) { console.log('✗ video', key, res.status, '— download manually from', v.page); continue; }
  const raw = new URL(`videos/${key}.raw.mp4`, root);
  await writeFile(raw, Buffer.from(await res.arrayBuffer()));
  if (hasFfmpeg) {
    const hero = key === 'hero';
    // Web-optimised: 1280px H.264 (crisp on screens, ~2–4 MB), fast-start so it begins playing while loading.
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', fileURLToPath(raw), '-t', hero ? '12' : '10', '-an', '-vf', 'scale=1280:-2:flags=lanczos,fps=25', '-c:v', 'libx264', '-preset', 'slow', '-crf', hero ? '25' : '27', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', fileURLToPath(out)]);
    await rm(raw);
  } else {
    await rm(out, { force: true }); await import('node:fs/promises').then((fs) => fs.rename(raw, out));
  }
  console.log('↓ video', key);
}
console.log('\nDone. Media saved in public/images and public/videos.');