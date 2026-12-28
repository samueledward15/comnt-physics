// Comnt فيزياء 2 ث service worker: network-first (every update shows up at once), cache as the offline fallback.
// Fonts are cache-first. Bump V only to wipe old caches.
const V = 'comnt-g11-v39';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'comnt/comnt-icons.js', 'comnt/comnt-lesson.css', 'comnt/comnt-lesson.js', 'comnt/comnt-nav.css', 'comnt/comnt-skin.css', 'comnt/comnt-nav.js',
  'comnt/comnt-lang.css', 'comnt/comnt-lang.js', 'labs/mech-engine.js', 'labs/mech-kit.js', 'labs/mech-projectile.js', 'labs/mech-statics.js', 'labs/mech-energy.js', 'labs/mech-collide.js', 'labs/mech-circle.js', 'labs/mech-gravity.js', 'labs/mech-osc.js', 'labs/mech-pend.js', 'labs/mech-wave.js', 'labs/mech-interf.js', 'labs/mech-refract.js', 'labs/mech-sound.js', 'labs/mech-doppler.js', 'labs/mech-light.js', 'labs/mech-lens.js', 'labs/mech-young.js', 'labs/mech-kit.css', 'labs/ch1-data.js', 'labs/ch2-data.js',
  'comnt/logo.svg', 'comnt/logo-reverse.svg', 'comnt/mint/live/wave.svg', 'comnt/mint/still/wave.svg', 'comnt/mint/live/explain.svg', 'comnt/mint/still/explain.svg', 'comnt/mint/live/tea.svg', 'comnt/mint/still/tea.svg', 'comnt/mint/live/think.svg', 'comnt/mint/still/think.svg', 'comnt/mint/live/wow.svg', 'comnt/mint/still/wow.svg', 'comnt/art/throw.svg', 'comnt/comnt-bidi.js', 'icons/icon-192.png', 'icons/favicon.svg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const u = new URL(req.url);
  const font = /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (u.origin !== location.origin && !font) return;
  if (font) { e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => { const c = res.clone(); caches.open(V).then(x => x.put(req, c)); return res; }))); return; }
  e.respondWith(fetch(req).then(res => { if (res.ok) { const c = res.clone(); caches.open(V).then(x => x.put(req, c)); } return res; })
    .catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
});
