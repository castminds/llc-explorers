import { bindCards, cardGrid } from '../components/cardGrid.js';
import { session } from '../context/session.js';
import { teacherLines } from '../data/messages.js';
import { stopSpeech } from '../services/speech.js';
import { app, focusHeading } from '../utils/dom.js';
import { openPage } from '../utils/router.js';

export function showLearner(learner) {
    stopSpeech();
    session.learner = learner;
    session.prompt = teacherLines[learner.name].greeting;
    app.innerHTML = `<button class="back" type="button">Everyone’s games</button>
        <section class="hero" style="--tint:${learner.tint}">
            <h1 tabindex="-1">Hi, ${learner.name}!</h1>
            <p>What do you want to play today?</p>
        </section>
        ${cardGrid(learner.games)}`;
    app.querySelector('.back').addEventListener('click', () => {
        openPage('home');
    });
    bindCards(learner.games, game => {
        session.game = game;
        session.roundIndex = 0;
        openPage(game.explore ? 'explore' : 'quiz');
    });
    focusHeading();
}
