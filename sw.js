// 南宁卡丁车在线版离线缓存。
// 资源分包路径带内容校验值。缓存按站点路径隔离，同一域名下的其他游戏互不清理。
const VERSION = 'v1.5.0';
const PREFIX = 'nks-assets-' + self.registration.scope + '-';
const CACHE = PREFIX + VERSION;

self.addEventListener('install', () => { self.skipWaiting(); });

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter((n) => n.startsWith(PREFIX) && n !== CACHE).map((n) => caches.delete(n)));
    await self.clients.claim();
  })());
});

// 仅缓存本作用域下游戏资源，非分包文件变更时更新版本。
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (!url.href.startsWith(self.registration.scope)) return;
  if (url.pathname.includes('/assets/')) {
    const task = (async () => {
      const cache = await caches.open(CACHE);
      const hit = req.cache === 'reload' ? null : await cache.match(req);
      if (hit) return { response: hit };
      const response = await fetch(req);
      const write = response.status === 200 && cache.put(req, response.clone()).catch(() => {});
      return {response,write};
    })();
    event.respondWith(task.then(r => r.response));
    event.waitUntil(task.then(r => r.write));
    return;
  }

  // 页面与入口脚本：网络优先，断网时回退缓存，保证能离线进入。
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await fetch(req);
      if (res.ok) await cache.put(req, res.clone()).catch(() => {});
      return res;
    } catch (err) {
      const hit = await cache.match(req);
      if (hit) return hit;
      throw err;
    }
  })());
});
