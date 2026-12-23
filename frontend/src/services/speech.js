import { session } from '../context/session.js';
import { narration } from '../data/narration.js';

const narrator = document.querySelector('#narrator');
let currentClip;

export function stopSpeech() {
    window.speechSynthesis?.cancel();
    narrator.pause();
    if (narrator.readyState > 0) {
        narrator.currentTime = 0;
    }
}

function speakWithBrowserVoice(message) {
    if (!message || !window.speechSynthesis) {
        return;
    }
    const utterance = new SpeechSynthesisUtterance(message);
    utterance.lang = 'en-US';
    utterance.rate = 0.92;
    speechSynthesis.speak(utterance);
}

/** Play the recording for a message, or use the browser voice. */
export function speak(message) {
    if (!session.isSoundOn) {
        return;
    }
    stopSpeech();
    const clip = narration[message];
    if (!clip) {
        speakWithBrowserVoice(message);
        return;
    }
    if (clip !== currentClip) {
        narrator.src = `src/assets/audio/${clip}.mp3`;
        currentClip = clip;
    }
    narrator.play().catch(error => {
        if (error.name === 'NotSupportedError' && currentClip === clip) {
            currentClip = undefined;
        }
    });
}
