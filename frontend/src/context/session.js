import { homePrompt } from '../data/messages.js';

/** Choices that several pages share during one visit. */
export const session = {
    learner: undefined,
    game: undefined,
    roundIndex: 0,
    prompt: homePrompt,
    isSoundOn: true,
};
