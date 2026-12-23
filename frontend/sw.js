const CACHE = 'cast-minds-explorers-shell-v4';
// Every file needed to open the site offline. Recordings load as they play.
const SHELL = [
    '/',
    '/credits.html',
    '/src/assets/icons/flower.svg',
    '/src/assets/images/airplane.svg',
    '/src/assets/images/apple.svg',
    '/src/assets/images/ball.svg',
    '/src/assets/images/banana.svg',
    '/src/assets/images/basket.svg',
    '/src/assets/images/bear.svg',
    '/src/assets/images/bee.svg',
    '/src/assets/images/blue.svg',
    '/src/assets/images/boat.svg',
    '/src/assets/images/book.svg',
    '/src/assets/images/boot.svg',
    '/src/assets/images/box.svg',
    '/src/assets/images/bright-star.svg',
    '/src/assets/images/bus.svg',
    '/src/assets/images/cake.svg',
    '/src/assets/images/cap.svg',
    '/src/assets/images/car.svg',
    '/src/assets/images/carrot.svg',
    '/src/assets/images/cat.svg',
    '/src/assets/images/chick.svg',
    '/src/assets/images/clap.svg',
    '/src/assets/images/cow.svg',
    '/src/assets/images/dinosaur.svg',
    '/src/assets/images/dog.svg',
    '/src/assets/images/duck.svg',
    '/src/assets/images/ear.svg',
    '/src/assets/images/elephant.svg',
    '/src/assets/images/fish.svg',
    '/src/assets/images/flowers.svg',
    '/src/assets/images/footprints.svg',
    '/src/assets/images/fox.svg',
    '/src/assets/images/green.svg',
    '/src/assets/images/hand.svg',
    '/src/assets/images/happy.svg',
    '/src/assets/images/hat.svg',
    '/src/assets/images/letters.svg',
    '/src/assets/images/magnifier.svg',
    '/src/assets/images/mittens.svg',
    '/src/assets/images/moon.svg',
    '/src/assets/images/music.svg',
    '/src/assets/images/nose.svg',
    '/src/assets/images/orange.svg',
    '/src/assets/images/paint.svg',
    '/src/assets/images/pear.svg',
    '/src/assets/images/purple.svg',
    '/src/assets/images/puzzle.svg',
    '/src/assets/images/red.svg',
    '/src/assets/images/rocket.svg',
    '/src/assets/images/sad.svg',
    '/src/assets/images/shoe.svg',
    '/src/assets/images/snowman.svg',
    '/src/assets/images/sock.svg',
    '/src/assets/images/speaker-off.svg',
    '/src/assets/images/speaker.svg',
    '/src/assets/images/sprout.svg',
    '/src/assets/images/star.svg',
    '/src/assets/images/strawberry.svg',
    '/src/assets/images/sun.svg',
    '/src/assets/images/surprised.svg',
    '/src/assets/images/teddy.svg',
    '/src/assets/images/train.svg',
    '/src/assets/images/tree.svg',
    '/src/assets/images/triangle.svg',
    '/src/assets/images/tulip.svg',
    '/src/assets/images/wave.svg',
    '/src/assets/images/yellow.svg',
    '/src/assets/styles/main.css',
    '/src/components/cardGrid.js',
    '/src/components/choicePicture.js',
    '/src/components/picture.js',
    '/src/components/playScreen.js',
    '/src/components/soundButton.js',
    '/src/context/session.js',
    '/src/data/learners.js',
    '/src/data/messages.js',
    '/src/data/narration.js',
    '/src/main.js',
    '/src/pages/explore.js',
    '/src/pages/home.js',
    '/src/pages/learner.js',
    '/src/pages/quiz.js',
    '/src/services/speech.js',
    '/src/utils/dom.js',
    '/src/utils/router.js',
];

self.addEventListener('install', event => {
    event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL)));
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(keys => {
            const oldKeys = keys.filter(
                key =>
                    key.startsWith('cast-minds-explorers-shell-') &&
                    key !== CACHE,
            );
            return Promise.all(oldKeys.map(key => caches.delete(key)));
        }),
    );
});

async function readFromCache(path) {
    const cache = await caches.open(CACHE);
    return (await cache.match(path)) ?? Response.error();
}

self.addEventListener('fetch', event => {
    const { request } = event;
    const url = new URL(request.url);
    const isLocal = url.origin === self.location.origin;
    if (request.method !== 'GET' || !isLocal || !SHELL.includes(url.pathname)) {
        return;
    }
    event.respondWith(fetch(request).catch(() => readFromCache(url.pathname)));
});
