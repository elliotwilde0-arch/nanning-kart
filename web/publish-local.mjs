import { define } from './build-info.mjs';
// 从源码重新构建本地发布目录。
import { build } from 'vite';
import { copyFileSync, cpSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

process.chdir(fileURLToPath(new URL('.', import.meta.url)));
const hideLan = {
  name: 'hide-lan',
  transformIndexHtml(html) {
    return html.replace(/^\s*<button[^>]+data-mode="lan"[^>]*>.*?<\/button>\r?\n/m, '')
      .replace('单人计时 / 局域网对战', '单人计时');
  },
};
await build({
  configFile: false,
  define,
  mode: 'online',
  base: './',
  logLevel: 'warn',
  plugins: [hideLan],
  build: {
    outDir: 'dist', emptyOutDir: true, target: 'es2020',
    assetsInlineLimit: 0, chunkSizeWarningLimit: 4000,
  },
});
cpSync('dist/assets', '../assets', { recursive: true });
copyFileSync('dist/index.html', '../index.html');
copyFileSync('dist/sw.js', '../sw.js');
