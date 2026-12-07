/* 정부지원사업 찾기 오프라인 캐시. programs.js를 바꿔 다시 올릴 때 VERSION을 올립니다. */
const VERSION = 'wwc-app-2026-12-07f';
const SHELL = ['./', './index.html', './programs.js', './programs2.js', './programs3.js', './industry.js', './manifest.webmanifest', './assets/logo-white.png', './icons/icon-192.png', './icons/icon-512.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  /* 온라인이면 최신 파일을 받고, 오프라인이면 저장된 사본을 씁니다 */
  e.respondWith(fetch(r).then((res) => { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(r, copy)); return res; }).catch(() => caches.match(r, { ignoreSearch: true })));
});
