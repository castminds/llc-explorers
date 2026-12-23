import { setUpSoundButton } from './components/soundButton.js';
import { showExplore } from './pages/explore.js';
import { showHome } from './pages/home.js';
import { showLearner } from './pages/learner.js';
import { showQuiz } from './pages/quiz.js';
import { openPage, registerPages } from './utils/router.js';

registerPages({
    home: showHome,
    learner: showLearner,
    explore: showExplore,
    quiz: showQuiz,
});
setUpSoundButton();
document.querySelector('#home').addEventListener('click', () => {
    openPage('home');
});
openPage('home');

if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(error => {
        console.warn('Offline access could not be set up.', error);
    });
}
