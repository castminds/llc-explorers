export const app = document.querySelector('#app');

/** Move keyboard focus to the new page without scrolling. */
export function focusHeading() {
    app.querySelector('h1').focus({ preventScroll: true });
}
