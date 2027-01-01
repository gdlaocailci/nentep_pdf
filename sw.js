// Service worker: lưu lớp ứng dụng để mở được khi mất mạng.
// Tệp người dùng chọn KHÔNG bao giờ được lưu hay gửi đi đâu: chỉ cache các GET tĩnh của ứng dụng.
const VERSION = 'nenpdf-v1';
const SHELL = [
  './',
  './index.html',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './manifest.webmanifest',
  './lib/fontkit.umd.min.js',
  './lib/mammoth.browser.min.js',
  './lib/xlsx.full.min.js',
  './fonts/Tinos-Regular.ttf',
  './fonts/Tinos-Bold.ttf',
  './fonts/Tinos-Italic.ttf',
  './fonts/Tinos-BoldItalic.ttf',
  './fonts/DejaVuSans.ttf'
];
const CDN = [
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js'
];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSION);
    await Promise.all(SHELL.map(u => c.add(u).catch(() => {})));
    // CDN trả về phản hồi opaque (no-cors), vẫn lưu được để dùng offline
    await Promise.all(CDN.map(u => fetch(u, { mode: 'no-cors' }).then(r => c.put(u, r)).catch(() => {})));
    self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== VERSION) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const same = url.origin === self.location.origin;
  if (!same && !CDN.includes(req.url)) return;            // không can thiệp vào nguồn khác
  if (req.mode === 'navigate') {
    // Mở trang: ưu tiên mạng để có bản mới, mất mạng thì dùng bản đã lưu
    e.respondWith(fetch(req).then(r => {
      caches.open(VERSION).then(c => c.put('./index.html', r.clone()));
      return r;
    }).catch(() => caches.match('./index.html')));
    return;
  }
  // Tệp tĩnh và CDN: trả bản đã lưu ngay, cập nhật nền
  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req).then(r => {
      if (r && (r.ok || r.type === 'opaque')) caches.open(VERSION).then(c => c.put(req, r.clone()));
      return r;
    }).catch(() => hit);
    return hit || net;
  }));
});
