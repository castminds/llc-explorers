import { session } from '../context/session.js';
import { speak } from '../services/speech.js';
import { app, focusHeading } from '../utils/dom.js';
import { openPage } from '../utils/router.js';
import { decoration } from './picture.js';
import { toggleSound } from './soundButton.js';

/** Draw the frame shared by every game, then read its prompt aloud. */
export function drawPlayScreen(prompt, content) {
    const { learner, game } = session;
    session.prompt = prompt;
    app.innerHTML = `<button class="back" type="button">${learner.name}’s games</button>
        <section class="play" style="--tint:${learner.tint}">
            <h1 class="section-title" tabindex="-1">${game.name}</h1>
            <p class="prompt">${prompt}</p>
            <button class="listen" type="button">${decoration('speaker')} Say it again</button>
            ${content}
        </section>`;
    app.querySelector('.back').addEventListener('click', () => {
        openPage('learner', learner);
    });
    app.querySelector('.listen').addEventListener('click', () => {
        if (session.isSoundOn) {
            speak(session.prompt);
        } else {
            toggleSound();
        }
    });
    focusHeading();
    speak(prompt);
}
