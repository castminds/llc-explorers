const CACHE = 'cast-minds-explorers-shell-v1';
const SHELL = ['/', '/style.css', '/teacher-audio.js', '/app.js?v=3'];

self.addEventListener('install', event => {
    event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL)));
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches
            .keys()
            .then(keys =>
                Promise.all(
                    keys
                        .filter(
                            key =>
                                key.startsWith('cast-minds-explorers-shell-') &&
                                key !== CACHE,
                        )
                        .map(key => caches.delete(key)),
                ),
            ),
    );
});

self.addEventListener('fetch', event => {
    const { request } = event;
    const url = new URL(request.url);
    if (request.method !== 'GET' || url.origin !== self.location.origin) return;

    const navigation = request.mode === 'navigate' && url.pathname === '/';
    const path = url.pathname + url.search;
    if (!navigation && !SHELL.includes(path)) return;

    event.respondWith(
        fetch(request).catch(async () => {
            const cache = await caches.open(CACHE);
            return (
                (await cache.match(navigation ? '/' : path)) || Response.error()
            );
        }),
    );
});
