import { renderPictures } from '../components/picture.js';
import { drawPlayScreen } from '../components/playScreen.js';
import { session } from '../context/session.js';
import { speak } from '../services/speech.js';
import { app } from '../utils/dom.js';

/** Show an open-ended game in which every choice is welcome. */
export function showExplore() {
    const { explore, prompt } = session.game;
    const choices = explore.map(
        ([icon, label]) => `<button class="choice labeled" type="button">
            <span class="icon" aria-hidden="true">${renderPictures(icon)}</span>${label}
        </button>`,
    );
    drawPlayScreen(
        prompt,
        `<div class="choices">${choices.join('')}</div>
        <p class="feedback" role="status"></p>`,
    );
    app.querySelectorAll('.choice').forEach((button, index) => {
        button.addEventListener('click', () => {
            const message = explore[index][2];
            app.querySelector('.feedback').textContent = message;
            speak(message);
        });
    });
}
