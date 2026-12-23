import { bindCards, cardGrid } from '../components/cardGrid.js';
import { session } from '../context/session.js';
import { learners } from '../data/learners.js';
import { homePrompt } from '../data/messages.js';
import { speak, stopSpeech } from '../services/speech.js';
import { app, focusHeading } from '../utils/dom.js';
import { openPage } from '../utils/router.js';

export function showHome() {
    stopSpeech();
    session.prompt = homePrompt;
    app.innerHTML = `<section class="hero">
            <h1 tabindex="-1">Explorers <span>Club</span></h1>
            <p>${homePrompt}</p>
        </section>
        ${cardGrid(learners)}`;
    bindCards(learners, learner => {
        openPage('learner', learner);
        speak(session.prompt);
    });
    focusHeading();
}
