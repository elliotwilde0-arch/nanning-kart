import {define} from './build-info.mjs'
// 打包为真离线单文件：文件型页面不能使用 ES module 脚本或 fetch 本地资源，统一内嵌。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';

const root = path.dirname(fileURLToPath(import.meta.url));
const output = process.argv[2] ? path.resolve(process.argv[2]) : path.resolve(root, 'dist-offline/Nanning-Kart-Offline');
const compiled = path.resolve(root, 'node_modules/.cache/nk-offline');
fs.mkdirSync(output, { recursive: true });
await build({
  root,
  define,
  configFile: false,
  mode: 'online',
  publicDir: false,
  logLevel: 'warn',
  build: {
    outDir: compiled,
    emptyOutDir: true,
    cssCodeSplit: false,
    minify: 'esbuild',
    target: 'es2020',
    lib: { entry: path.join(root, 'src/main.js'), name: 'NanningKart', formats: ['iife'], fileName: () => 'app.js' },
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
});
const appFile = path.join(compiled, 'app.js');
const cssFile = fs.readdirSync(compiled).find(name => name.endsWith('.css'));
if (!fs.existsSync(appFile)) throw new Error('offline bundle missing JavaScript');
const script = fs.readFileSync(appFile, 'utf8');
const style = fs.readFileSync(path.join(compiled, cssFile), 'utf8');

const mime = { '.hdr':'application/octet-stream', '.bin': 'application/octet-stream', '.json': 'application/json', '.ogg': 'audio/ogg', '.webp': 'image/webp' };
const assets = Object.create(null);
const base = path.join(root, 'public', 'assets');
function walk(dir) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) walk(full);
    else if (mime[path.extname(name)]) {
      const key = 'assets/' + path.relative(base, full).replaceAll('\\', '/');
      assets[key] = `data:${mime[path.extname(name)]};base64,${fs.readFileSync(full).toString('base64')}`;
    }
  }
}
walk(base);
const assetScript = 'window.__NK_OFFLINE_ASSETS__=' + JSON.stringify(assets) + ';';
const closing = /<\/script/gi;
let html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
html = html.replace(/<script type="module"[^>]*><\/script>/, () =>
  `<script>${assetScript.replace(closing, '<\\/script')}</script>\n` +
  `<script>${script.replace(closing, '<\\/script')}</script>`);
html = html.replace('</head>', () => '<style>' + style + '</style>\n</head>');
fs.writeFileSync(path.join(output, 'index.html'), html);
const noticeFile = path.resolve(root, 'THIRD_PARTY_NOTICES.txt');
if (fs.existsSync(noticeFile)) fs.copyFileSync(noticeFile, path.join(output, 'THIRD_PARTY_NOTICES.txt'));
const docs = path.resolve(root, '../更新说明.md');
if (fs.existsSync(docs)) fs.copyFileSync(docs, path.join(output, '更新说明.md'));
console.log(`Offline single-file build: ${(Buffer.byteLength(html) / 1048576).toFixed(1)} MiB, ${Object.keys(assets).length} embedded assets`);
