import { choicePicture } from '../components/choicePicture.js';
import { decoration } from '../components/picture.js';
import { drawPlayScreen } from '../components/playScreen.js';
import { session } from '../context/session.js';
import { teacherLines } from '../data/messages.js';
import { speak } from '../services/speech.js';
import { app } from '../utils/dom.js';

function giveFeedback(message) {
    app.querySelector('.feedback').textContent = message;
    speak(message);
}

function bindChoices(answer, hint) {
    const lines = teacherLines[session.learner.name];
    const choices = [...app.querySelectorAll('.choice')];
    const next = app.querySelector('.next');
    choices.forEach((button, index) => {
        button.addEventListener('click', () => {
            if (index !== answer) {
                giveFeedback(hint ?? lines.retry);
                return;
            }
            button.classList.add('correct');
            choices.forEach(choice => {
                choice.disabled = true;
            });
            giveFeedback(
                lines.correct[session.roundIndex % lines.correct.length],
            );
            next.hidden = false;
            next.focus();
        });
    });
}

function showFinish() {
    drawPlayScreen(
        teacherLines[session.learner.name].finish,
        `<div class="picture finish">${decoration('bright-star')}</div>
        <button class="next again" type="button">Play again</button>`,
    );
    app.querySelector('.again').addEventListener('click', () => {
        session.roundIndex = 0;
        showQuiz();
    });
}

export function showQuiz() {
    const { rounds } = session.game;
    const [prompt, picture, options, answer, hint] = rounds[session.roundIndex];
    const isLastRound = session.roundIndex === rounds.length - 1;
    const choices = options.map(
        option =>
            `<button class="choice" type="button">${choicePicture(option)}</button>`,
    );
    drawPlayScreen(
        prompt,
        `${picture ? `<div class="picture">${choicePicture(picture)}</div>` : ''}
        <div class="choices" style="--columns:${options.length}">${choices.join('')}</div>
        <p class="feedback" role="status"></p>
        <button class="next" type="button" hidden>
            ${isLastRound ? 'All done!' : 'Next one'}
        </button>`,
    );
    bindChoices(answer, hint);
    app.querySelector('.next').addEventListener('click', () => {
        if (isLastRound) {
            showFinish();
            return;
        }
        session.roundIndex++;
        showQuiz();
    });
}
