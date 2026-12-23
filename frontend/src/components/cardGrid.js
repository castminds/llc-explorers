import { app } from '../utils/dom.js';
import { renderPictures } from './picture.js';

/** Build one large picture button per item. */
export function cardGrid(items) {
    const cards = items.map(
        ({ icon, name }) => `<button class="card" type="button">
            <span class="icon" aria-hidden="true">${renderPictures(icon)}</span>
            <strong>${name}</strong>
        </button>`,
    );
    return `<div class="menu">${cards.join('')}</div>`;
}

export function bindCards(items, onChoose) {
    app.querySelectorAll('.card').forEach((button, index) => {
        button.addEventListener('click', () => onChoose(items[index]));
    });
}
