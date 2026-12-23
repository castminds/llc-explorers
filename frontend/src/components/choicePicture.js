import { renderPictures } from './picture.js';

/**
 * Render a picture token with its accessible label.
 *
 * Tokens look like `:moon:|Moon`. A `shape:`, `place:`, `small:`, or `large:`
 * prefix selects a special layout.
 */
export function choicePicture(token) {
    const [display, label] = token.split('|');
    const separator = display.indexOf(':');
    const type = display.slice(0, Math.max(separator, 0));
    const value = display.slice(separator + 1);
    if (type === 'shape') {
        return `<span class="shape ${value}" role="img"
            aria-label="${value}"></span>`;
    }
    if (type === 'place') {
        return `<span class="position position-${value}" role="img"
            aria-label="${label}"><span>${renderPictures(':teddy:')}</span
            ><span>${renderPictures(':box:')}</span></span>`;
    }
    if (type === 'small' || type === 'large') {
        return `<span class="size-${type}" role="img"
            aria-label="${label}">${renderPictures(value)}</span>`;
    }
    const picture = renderPictures(display);
    return label
        ? `<span role="img" aria-label="${label}">${picture}</span>`
        : picture;
}
