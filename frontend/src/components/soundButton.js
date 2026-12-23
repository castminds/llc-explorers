import { session } from '../context/session.js';
import { speak, stopSpeech } from '../services/speech.js';
import { decoration } from './picture.js';

const soundButton = document.querySelector('#sound');

function updateSoundButton() {
    const { isSoundOn } = session;
    soundButton.setAttribute('aria-pressed', String(isSoundOn));
    soundButton.innerHTML = isSoundOn
        ? `${decoration('speaker')} Sound on`
        : `${decoration('speaker-off')} Sound off`;
}

export function toggleSound() {
    session.isSoundOn = !session.isSoundOn;
    updateSoundButton();
    if (session.isSoundOn) {
        speak(session.prompt);
    } else {
        stopSpeech();
    }
}

export function setUpSoundButton() {
    soundButton.addEventListener('click', toggleSound);
    updateSoundButton();
}
