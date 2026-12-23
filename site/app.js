const boys = [
    {
        name: 'Milo',
        icon: '🚀',
        tint: '#ffd2bf',
        games: [
            {
                name: 'Letter Sounds',
                icon: '🔤',
                rounds: [
                    [
                        'Say “moon” with me. What letter does it start with?',
                        '🌙|Moon',
                        ['M', 'S', 'T'],
                        0,
                        'Say “moon” slowly. What sound do you hear first?',
                    ],
                    [
                        'Here comes the sun! What letter does “sun” start with?',
                        '☀️|Sun',
                        ['B', 'S', 'M'],
                        1,
                        'Stretch out the first sound in “sun.”',
                    ],
                    [
                        'That’s a bear! What letter does “bear” start with?',
                        '🐻|Bear',
                        ['T', 'M', 'B'],
                        2,
                        'Say “bear” slowly. Listen to the first sound.',
                    ],
                ],
            },
            {
                name: 'Count It',
                icon: '🍎',
                rounds: [
                    [
                        'Let’s count the apples. How many are there?',
                        '🍎 🍎 🍎',
                        ['2', '3', '4'],
                        1,
                    ],
                    [
                        'Look at all those stars! How many can you count?',
                        '⭐ ⭐ ⭐ ⭐ ⭐',
                        ['4', '5', '6'],
                        1,
                    ],
                    [
                        'Quack, quack! How many ducks do you see?',
                        '🦆 🦆',
                        ['2', '3', '4'],
                        0,
                    ],
                ],
            },
            {
                name: 'What Comes Next?',
                icon: '🧩',
                rounds: [
                    [
                        'Star, moon. Star, moon. What comes next?',
                        '⭐ 🌙 ⭐ 🌙 ?',
                        ['🌙|Moon', '☀️|Sun', '⭐|Star'],
                        2,
                    ],
                    [
                        'Apple, pear. Apple, pear. Can you finish the pattern?',
                        '🍎 🍐 🍎 🍐 ?',
                        ['🍎|Apple', '🍐|Pear', '🍊|Orange'],
                        0,
                    ],
                    [
                        'Car, bus. Car, bus. Who’s next in line?',
                        '🚗 🚌 🚗 🚌 ?',
                        ['🚂|Train', '🚗|Car', '🚌|Bus'],
                        1,
                    ],
                ],
            },
            {
                name: 'Rhyme Time',
                icon: '🎵',
                rounds: [
                    [
                        'Say “cat” with me. What rhymes with cat? Hat, dog, or sun?',
                        '🐱|Cat',
                        ['🎩|Hat', '🐶|Dog', '☀️|Sun'],
                        0,
                        'Say the words out loud. Which two end with the same sound?',
                    ],
                    [
                        'What rhymes with “bee”? Boat, tree, or duck?',
                        '🐝|Bee',
                        ['⛵|Boat', '🌳|Tree', '🦆|Duck'],
                        1,
                    ],
                    [
                        'What rhymes with “fox”? Fish, cake, or box?',
                        '🦊|Fox',
                        ['🐟|Fish', '🍰|Cake', '📦|Box'],
                        2,
                    ],
                ],
            },
            {
                name: 'Who Has More?',
                icon: '🍓',
                rounds: [
                    [
                        'We’re sharing strawberries. Which plate has more?',
                        '',
                        [
                            '🍓 🍓|Two strawberries',
                            '🍓 🍓 🍓 🍓|Four strawberries',
                        ],
                        1,
                        'Try counting the berries on each plate.',
                    ],
                    [
                        'The bunnies found carrots! Which pile has fewer?',
                        '',
                        ['🥕 🥕|Two carrots', '🥕 🥕 🥕|Three carrots'],
                        0,
                    ],
                    [
                        'Which two groups have the same number of stars? Tap the matching group.',
                        '⭐ ⭐ ⭐|Three stars',
                        ['⭐ ⭐|Two stars', '⭐ ⭐ ⭐|Three stars'],
                        1,
                    ],
                ],
            },
            {
                name: 'Little Stories',
                icon: '📖',
                rounds: [
                    [
                        'You want to grow a flower. What do you do first? Plant a seed, pick the flower, or smell it?',
                        '🌷|Flower',
                        [
                            '🌱|Plant a seed',
                            '💐|Pick the flower',
                            '👃|Smell the flower',
                        ],
                        0,
                    ],
                    [
                        'Your shoes are by the door. What goes on first? Shoes, socks, or a hat?',
                        '👟|Shoes',
                        ['👟|Shoes', '🧦|Socks', '🧢|Hat'],
                        1,
                    ],
                    [
                        'You just built a snowman. What can you give him for a nose? A mitten, a boot, or a carrot?',
                        '⛄|Snowman',
                        ['🧤|Mitten', '🥾|Boot', '🥕|Carrot'],
                        2,
                    ],
                ],
            },
            {
                name: 'What’s Missing?',
                icon: '🔎',
                rounds: [
                    [
                        'One number went missing! Count with me. One, two… what comes next? Then four.',
                        '1 · 2 · ? · 4',
                        ['3', '5', '1'],
                        0,
                    ],
                    [
                        'Count with me. Three, four… which number goes in the middle before six?',
                        '3 · 4 · ? · 6',
                        ['2', '5', '4'],
                        1,
                    ],
                    [
                        'We’re almost at ten! Seven, eight… what comes next? Then ten.',
                        '7 · 8 · ? · 10',
                        ['6', '8', '9'],
                        2,
                    ],
                ],
            },
        ],
    },
    {
        name: 'Theo',
        icon: '🦕',
        tint: '#d8edbb',
        games: [
            {
                name: 'Find the Color',
                icon: '🎨',
                rounds: [
                    [
                        'Can you find the red one?',
                        '',
                        ['🔵|Blue', '🔴|Red', '🟢|Green'],
                        1,
                    ],
                    [
                        'Which one is yellow, like the sun?',
                        '',
                        ['🟡|Yellow', '🟣|Purple', '🔵|Blue'],
                        0,
                    ],
                    [
                        'Find the one that’s green, like grass.',
                        '',
                        ['🔴|Red', '🟢|Green', '🟡|Yellow'],
                        1,
                    ],
                ],
            },
            {
                name: 'Match the Shape',
                icon: '🔺',
                rounds: [
                    [
                        'Round and round! Can you find another circle?',
                        'shape:circle',
                        ['shape:square', 'shape:triangle', 'shape:circle'],
                        2,
                    ],
                    [
                        'This triangle has three corners. Which one looks just like it?',
                        'shape:triangle',
                        ['shape:triangle', 'shape:circle', 'shape:square'],
                        0,
                    ],
                    [
                        'Here’s a square. Can you find its match?',
                        'shape:square',
                        ['shape:circle', 'shape:square', 'shape:triangle'],
                        1,
                    ],
                ],
            },
            {
                name: 'Little Numbers',
                icon: '🐥',
                rounds: [
                    [
                        'Peep, peep! Can you find one little chick?',
                        '',
                        ['🐥 🐥|Two chicks', '🐥|One chick'],
                        1,
                    ],
                    [
                        'Where are the two chicks?',
                        '',
                        ['🐥 🐥|Two chicks', '🐥|One chick'],
                        0,
                    ],
                    [
                        'Let’s find three chicks. One, two, three!',
                        '',
                        ['🐥 🐥|Two chicks', '🐥 🐥 🐥|Three chicks'],
                        1,
                    ],
                ],
            },
            {
                name: 'Big and Little',
                icon: '🐘',
                rounds: [
                    [
                        'Oh, look! Two elephants. Tap the big one.',
                        '',
                        ['small:🐘|Little elephant', 'large:🐘|Big elephant'],
                        1,
                    ],
                    [
                        'Can you find the little ball?',
                        '',
                        ['small:⚽|Little ball', 'large:⚽|Big ball'],
                        0,
                    ],
                    [
                        'Which teddy bear is bigger?',
                        '',
                        [
                            'large:🧸|Big teddy bear',
                            'small:🧸|Little teddy bear',
                        ],
                        0,
                    ],
                ],
            },
            {
                name: 'Snack or Toy?',
                icon: '🧺',
                rounds: [
                    [
                        'I’m hungry! Which one can we eat?',
                        '',
                        ['🧸|Teddy bear', '🍎|Apple', '🚗|Toy car'],
                        1,
                    ],
                    [
                        'Let’s play! Which one goes in the toy box?',
                        '',
                        ['⚽|Ball', '🍌|Banana', '🍓|Strawberry'],
                        0,
                    ],
                    [
                        'We’re packing a snack. What should we take?',
                        '',
                        ['🧩|Puzzle', '🚂|Toy train', '🍐|Pear'],
                        2,
                    ],
                ],
            },
            {
                name: 'Make That Face',
                icon: '😊',
                explore: [
                    [
                        '😊',
                        'Happy',
                        'Show me your biggest smile! What makes you happy?',
                    ],
                    [
                        '😢',
                        'Sad',
                        'That face looks sad. Can you show me a sad face?',
                    ],
                    [
                        '😮',
                        'Surprised',
                        'Surprise! Can you make your mouth round like this?',
                    ],
                ],
                prompt: 'Pick a face and make it with me.',
            },
            {
                name: 'On, Under, or Next To?',
                icon: '📦',
                rounds: [
                    [
                        'Can you find Teddy on top of the box?',
                        '',
                        [
                            'place:on|Teddy on the box',
                            'place:under|Teddy under the box',
                        ],
                        0,
                    ],
                    [
                        'Teddy’s hiding under the box! Can you find him?',
                        '',
                        [
                            'place:on|Teddy on the box',
                            'place:under|Teddy under the box',
                        ],
                        1,
                    ],
                    [
                        'Can you find Teddy sitting next to the box?',
                        '',
                        [
                            'place:under|Teddy under the box',
                            'place:beside|Teddy beside the box',
                        ],
                        1,
                    ],
                ],
            },
        ],
    },
    {
        name: 'Finn',
        icon: '🐻',
        tint: '#dcd9fc',
        games: [
            {
                name: 'Animal Sounds',
                icon: '🐮',
                explore: [
                    ['🐮', 'Cow', 'Moo! Can you moo like a cow?'],
                    ['🐶', 'Dog', 'Woof, woof! Hi, puppy!'],
                    ['🐱', 'Cat', 'Meow! Can you make a little kitty sound?'],
                ],
                prompt: 'Who do you want to hear?',
            },
            {
                name: 'Find the Picture',
                icon: '🧸',
                rounds: [
                    ['Where’s the ball?', '', ['⚽|Ball', '🧸|Teddy bear'], 0],
                    [
                        'Yum! Can you find the banana?',
                        '',
                        ['🚗|Car', '🍌|Banana'],
                        1,
                    ],
                    [
                        'Can you find Teddy?',
                        '',
                        ['🧸|Teddy bear', '⚽|Ball'],
                        0,
                    ],
                ],
            },
            {
                name: 'Move With Me',
                icon: '👏',
                explore: [
                    ['👏', 'Clap', 'Clap with me! Clap, clap, clap!'],
                    ['👋', 'Wave', 'Give me a little wave. Hi, Finn!'],
                    [
                        '👣',
                        'Stomp',
                        'Let’s stomp like a dinosaur! Stomp, stomp!',
                    ],
                ],
                prompt: 'Let’s move! Pick one.',
            },
            {
                name: 'Touch Your Nose',
                icon: '👃',
                explore: [
                    ['👃', 'Nose', 'Boop! Can you touch your nose?'],
                    ['👂', 'Ear', 'That’s an ear. Can you find your ear?'],
                    ['✋', 'Hand', 'Show me your hand. High five!'],
                ],
                prompt: 'Pick a picture, then find it on your body.',
            },
            {
                name: 'Beep Beep!',
                icon: '🚗',
                explore: [
                    ['🚗', 'Car', 'Beep, beep! Can you pretend to drive?'],
                    ['🚂', 'Train', 'Choo choo! Here comes the train!'],
                    [
                        '✈️',
                        'Airplane',
                        'Whoosh! Stretch your arms out and fly!',
                    ],
                ],
                prompt: 'Let’s make silly sounds. Pick a ride!',
            },
            {
                name: 'Find Its Twin',
                icon: '🧦',
                rounds: [
                    [
                        'Here’s a sock. Where’s the other sock?',
                        '🧦|Sock',
                        ['👟|Shoe', '🧦|Sock'],
                        1,
                    ],
                    [
                        'Quack! Can you find another duck?',
                        '🦆|Duck',
                        ['🦆|Duck', '🐥|Chick'],
                        0,
                    ],
                    [
                        'Where’s the other apple?',
                        '🍎|Apple',
                        ['🍌|Banana', '🍎|Apple'],
                        1,
                    ],
                ],
            },
            {
                name: 'One for Teddy',
                icon: '🧸',
                rounds: [
                    [
                        'Teddy wants one banana. Can you find one?',
                        '',
                        ['🍌|One banana', '🍌 🍌|Two bananas'],
                        0,
                    ],
                    [
                        'Teddy found a friend! Can you give them two apples?',
                        '',
                        ['🍎|One apple', '🍎 🍎|Two apples'],
                        1,
                    ],
                    [
                        'One berry for Teddy, please!',
                        '',
                        ['🍓 🍓|Two berries', '🍓|One berry'],
                        1,
                    ],
                ],
            },
        ],
    },
];

const homePrompt = 'Hi, boys! Tap your name and come play with me.';
const teacherLines = {
    Milo: {
        greeting:
            'Hi, Milo! Ready to play? Pick a game and we’ll figure it out together.',
        retry: 'Good try. Take another look. You can say it out loud if that helps.',
        correct: [
            'You figured it out!',
            'That’s the one. Nice thinking!',
            'You got it, Milo!',
        ],
        finish: 'You did it, Milo! Want another go?',
    },
    Theo: {
        greeting: 'Hi, Theo! Look at all our games. Which one should we play?',
        retry: 'Good try! Let’s look at the pictures again.',
        correct: ['Yes, that’s it!', 'You found it!', 'Nice work, Theo!'],
        finish: 'You did it, Theo! Want to play again?',
    },
    Finn: {
        greeting:
            'Hi, Finn! I’m glad you’re here. Pick a picture and let’s play!',
        retry: 'Let’s try the other picture.',
        correct: ['There it is!', 'You found it!', 'Yay, Finn!'],
        finish: 'You did it, Finn! Again?',
    },
};

const app = document.querySelector('#app');
const soundButton = document.querySelector('#sound');
const narrator = document.querySelector('#narrator');
let currentClip;
let sound = true;
let activeBoy;
let activeGame;
let roundIndex = 0;
let currentPrompt = homePrompt;

function stopSpeech() {
    window.speechSynthesis?.cancel();
    narrator.pause();
    if (narrator.readyState > 0) narrator.currentTime = 0;
}
function speak(message) {
    if (!sound) return;
    stopSpeech();
    const clip = teacherAudio[message];
    if (!clip) {
        if (message && window.speechSynthesis) {
            const line = new SpeechSynthesisUtterance(message);
            line.lang = 'en-US';
            line.rate = 0.92;
            speechSynthesis.speak(line);
        }
        return;
    }
    if (clip !== currentClip) {
        narrator.src = `audio/teacher/${clip}.mp3`;
        currentClip = clip;
    }
    narrator.play().catch(error => {
        if (error.name === 'NotSupportedError' && currentClip === clip)
            currentClip = undefined;
    });
}
soundButton.addEventListener('click', () => {
    sound = !sound;
    soundButton.setAttribute('aria-pressed', String(sound));
    soundButton.textContent = sound ? '🔊 Sound on' : '🔇 Sound off';
    if (sound) speak(currentPrompt);
    else stopSpeech();
});
document.querySelector('#home').addEventListener('click', showHome);
function card(icon, name, tint) {
    return `<button class="card" style="--tint:${tint}"><span class="icon" aria-hidden="true">${icon}</span><strong>${name}</strong></button>`;
}
function bindCards(items, action) {
    app.querySelectorAll('.card').forEach((button, index) =>
        button.addEventListener('click', () => action(items[index])),
    );
}
function headingFocus() {
    app.querySelector('h1').focus({ preventScroll: true });
}
function showHome() {
    stopSpeech();
    currentPrompt = homePrompt;
    app.innerHTML = `<section class="hero"><span class="spark left" aria-hidden="true">✦</span><span class="spark right" aria-hidden="true">✷</span><h1 tabindex="-1">Explorers <span>Club</span></h1><p>${currentPrompt}</p></section>
  <div class="grid menu">${boys.map(boy => card(boy.icon, boy.name, boy.tint)).join('')}</div>`;
    bindCards(boys, boy => {
        showBoy(boy);
        speak(currentPrompt);
    });
    headingFocus();
}
function showBoy(boy) {
    stopSpeech();
    activeBoy = boy;
    currentPrompt = teacherLines[boy.name].greeting;
    app.innerHTML = `<button class="back">Everyone’s games</button><section class="hero"><span class="spark right" aria-hidden="true">✦</span><h1 tabindex="-1">Hi, ${boy.name}!</h1><p>What do you want to play today?</p></section>
  <div class="grid menu">${boy.games.map(game => card(game.icon, game.name, boy.tint)).join('')}</div>`;
    app.querySelector('.back').addEventListener('click', showHome);
    bindCards(boy.games, game => {
        activeGame = game;
        roundIndex = 0;
        play();
    });
    headingFocus();
}
function pictureMarkup(token) {
    const [display, label] = token.split('|');
    const colon = display.indexOf(':');
    const type = colon === -1 ? '' : display.slice(0, colon);
    const value = display.slice(colon + 1);
    if (type === 'shape') {
        const shape = value;
        return `<span class="shape ${shape}" role="img" aria-label="${shape}"></span>`;
    }
    if (type === 'place') {
        return `<span class="position position-${value}" role="img" aria-label="${label}">
      <span aria-hidden="true">🧸</span><span aria-hidden="true">📦</span></span>`;
    }
    if (type === 'small' || type === 'large') {
        return `<span class="size-${type}" role="img" aria-label="${label}">${value}</span>`;
    }
    return label
        ? `<span role="img" aria-label="${label}">${display}</span>`
        : display;
}
function drawPlay(prompt, content) {
    currentPrompt = prompt;
    app.innerHTML = `<button class="back">${activeBoy.name}’s games</button><section class="play" style="--tint:${activeBoy.tint}">
    <h1 class="section-title" tabindex="-1">${activeGame.name}</h1><p class="prompt">${prompt}</p>
    <button class="listen">🔊 Say it again</button>${content}</section>`;
    app.querySelector('.back').addEventListener('click', () =>
        showBoy(activeBoy),
    );
    app.querySelector('.listen').addEventListener('click', () => {
        if (!sound) soundButton.click();
        else speak(currentPrompt);
    });
    headingFocus();
    speak(prompt);
}
function play() {
    if (activeGame.explore) {
        drawPlay(
            activeGame.prompt,
            `<div class="grid">${activeGame.explore
                .map(
                    ([icon, label]) =>
                        `<button class="choice"><span class="icon" aria-hidden="true">${icon}</span>${label}</button>`,
                )
                .join('')}</div><p class="feedback" role="status"></p>`,
        );
        app.querySelectorAll('.choice').forEach((button, index) =>
            button.addEventListener('click', () => {
                const message = activeGame.explore[index][2];
                app.querySelector('.feedback').textContent = message;
                speak(message);
            }),
        );
        return;
    }
    const [prompt, picture, options, answer, hint] =
        activeGame.rounds[roundIndex];
    const last = roundIndex === activeGame.rounds.length - 1;
    drawPlay(
        prompt,
        `${picture ? `<div class="picture">${pictureMarkup(picture)}</div>` : ''}
    <div class="grid" style="grid-template-columns:repeat(${options.length},minmax(0,1fr))">${options.map(option => `<button class="choice">${pictureMarkup(option)}</button>`).join('')}</div>
    <p class="feedback" role="status"></p><button class="next" hidden>${last ? 'All done!' : 'Next one'}</button>`,
    );
    const choices = [...app.querySelectorAll('.choice')];
    const feedback = app.querySelector('.feedback');
    const next = app.querySelector('.next');
    const lines = teacherLines[activeBoy.name];
    choices.forEach((button, index) =>
        button.addEventListener('click', () => {
            if (index !== answer) {
                feedback.textContent = hint ?? lines.retry;
                speak(feedback.textContent);
                return;
            }
            button.classList.add('correct');
            choices.forEach(choice => {
                choice.disabled = true;
            });
            feedback.textContent =
                lines.correct[roundIndex % lines.correct.length];
            speak(feedback.textContent);
            next.hidden = false;
            next.focus();
        }),
    );
    next.addEventListener('click', () => {
        if (!last) {
            roundIndex++;
            play();
            return;
        }
        drawPlay(
            lines.finish,
            '<div class="picture" aria-hidden="true">🌟</div><button class="next again">Play again</button>',
        );
        app.querySelector('.again').addEventListener('click', () => {
            roundIndex = 0;
            play();
        });
    });
}
showHome();
