import {define} from './build-info.mjs'
import { defineConfig } from 'vite';

// 在线构建（--mode online）：纯静态托管没有 /ws 房间服务，构建期直接摘掉 HTML 里的联机入口。
// 运行时还有 import.meta.env.MODE === 'online' 的硬阻断（见 src/main.js、src/net.js）。
// 默认 build / dev 的 mode 分别是 production / development，本插件完全不介入。
let onlineBuild = false;
const hideLanEntryOnline = {
  name: 'hide-lan-entry-online',
  apply: 'build',
  configResolved(config) { onlineBuild = config.mode === 'online'; },
  transformIndexHtml(html) {
    if (!onlineBuild) return html;
    return html
      .replace(/^\s*<button type="button" class="tab" data-mode="lan">局域网对战<\/button>\r?\n/m, '')
      .replace('单人计时 / 局域网对战', '单人计时');
  },
};

export default defineConfig({
  define,
  plugins: [hideLanEntryOnline],
  base: './',
  server: { host: '127.0.0.1', port: 5173 },
  preview: { host: '127.0.0.1', port: 4173, strictPort: true },
  build: {
    target: 'es2020',
    outDir: 'dist',
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 4000,
  },
});
