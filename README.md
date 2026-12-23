# CAST Minds Early Explorers

Early Explorers is a set of 21 picture-based learning games for young children, with spoken directions and feedback. It is an instructional design prototype that explores how activity choice, formative feedback, and brief opportunities to explain a response can support learner agency and reasoning.

**[Open the live site](https://cast-minds-explorers.netlify.app)**

![Counting game with three apples and the choices 2, 3, and 4](docs/website.png)

## At a glance

| | |
| --- | --- |
| **Activities** | 21 games in three sets of seven, including letter sounds, counting, patterns, rhymes, colors, and movement |
| **Feedback** | A hint and another try after a missed answer, with no scores or timers |
| **Sound** | Recorded narration with a sound control |
| **Offline use** | Available after the first complete visit |
| **Privacy** | Responses are not recorded |
| **Built with** | HTML, CSS, and JavaScript for the website; Python for the companion edition |

## Two editions

- **Website (`frontend/`):** the version Netlify publishes.
- **Python edition (`backend/`):** an earlier companion version that runs locally. It adds a facilitator guide, content validation, and automated tests.

## Run it locally

```bash
git clone https://github.com/castminds/llc-explorers.git
cd llc-explorers
```

| Edition | Command | Address |
| --- | --- | --- |
| Website | `python3 -m http.server 8080 --directory frontend` | [localhost:8080](http://localhost:8080) |
| Python | `python3 backend/app.py` | [localhost:3000](http://localhost:3000) |

The Python edition needs Python 3.10 or later and uses only the standard library. Use `--port 3001` to select another port. Its server is intended for local demonstrations.

## Project structure

```text
frontend/               Website published by Netlify
  index.html
  credits.html
  manifest.webmanifest
  sw.js                 Offline support
  src/
    assets/             Recordings, icons, illustrations, and styles
    components/         Reusable interface pieces
    context/            State shared between pages
    data/               Activities, messages, and recording references
    pages/              One file per screen
    services/           Speech
    utils/              Small helpers
    main.js
backend/                Python edition, its tests, and browser checks
docs/                   README images
```

## Edit and publish

Netlify publishes `frontend/` whenever a change reaches the `arche` branch. The settings are in `netlify.toml`. There is no build step and nothing to install.

1. Edit activities, prompts, and answers in `frontend/src/data/`. Answer indices start at zero.
2. If spoken wording changes, update its recording and its entry in `narration.js`. The browser's own voice reads any line without a recording.
3. Raise the cache version in `frontend/sw.js` when any website file changes. Add new files to its list so they work offline.
4. Preview the site locally, then play the changed activity with the sound on.

The two editions keep separate content. A change in `frontend/src/data/` does not carry over to `backend/content.json`.

## Instructional design notes

Write the objective as an observable action. In **Count It**, ask the learner to touch each apple once, then give the total. In **What Comes Next?**, ask the learner to show where the pattern repeats before predicting the next item. A correct selection alone gives limited evidence about the strategy used.

Use a round-specific hint when the activity calls for a particular strategy. A retry preserves all choices and gives the learner another opportunity to act. Exploration activities accept every selection and can be repeated in any order. Keep facilitator observations outside the game state so a session can restart without carrying forward a judgment about the learner.

During content review, verify the spoken prompt, picture, answer key, and feedback together. After revising an activity, check that its observation prompt still describes behavior a facilitator can see or hear.

## Python edition

This is the original version of the project, kept for reference. It has an older design and its own copy of the activities. The live site does not use it, and nothing in this section is needed to run or edit the website.

### Facilitate a session

1. Open **Facilitator guide** from the home screen. Review the objective and observation prompt for the intended activity.
2. Let the learner select an activity and decide when to repeat, pause, or stop. Provide time to respond before replaying the directions or modeling an example.
3. Observe the strategy in addition to the answer. Invite the learner to explain a choice through speech, pointing, or gesture. Use a new example to check whether the learner can apply the skill independently.

The guide supports formative observation. The app does not record responses or calculate learner scores.

### Implementation

| Component | Responsibility |
| --- | --- |
| `backend/content.json` and `backend/club_content.py` | Define the activity catalog and validate answer indices, facilitator notes, and narration references at startup. |
| `backend/game.py` | Render the facilitator guide and resolve quiz and exploration interactions. |
| `backend/app.py` | Serve Python-generated views and their matching offline snapshot. |
| `backend/browser.js` and `backend/sw.js` | Manage keyboard focus, narration, and offline access. |

Python renders the small set of supported activity states at startup. The browser uses the same views online and offline. The facilitator guide and narration are available offline after the first successful online load over HTTPS or localhost.

### Maintenance

1. Update the activity objective and observation prompt when changing an activity. Answer indices start at zero. A picture token such as `🌙|Moon` provides an accessible label. If spoken wording changes, update its narration entry and MP3.
2. Restart the server, then run `cd backend && python3 -m unittest discover -s tests -v`. Review reported failures before publishing. GitHub Actions runs the Python suite on 3.10 and 3.12.
3. Verify keyboard navigation, quiz feedback, and narration in the browser. After the service worker activates, switch the browser offline, reload, then open an activity and the facilitator guide.
4. Review new text, examples, recordings, and test fixtures for personal information before distribution.

The catalog rejects duplicate option tokens and learner tints that are not hex colors. This prevents identical answer controls and keeps catalog values from introducing arbitrary CSS. Exact token matching cannot detect pictures with equivalent meanings, so review these manually.

### Browser checks (optional)

With the Python server running, use a second terminal:

```bash
python3 -m venv .venv
. .venv/bin/activate
python -m pip install -r backend/checks/requirements.txt
python -m playwright install chromium
python backend/checks/browser.py http://localhost:3000
```

### Trace one round

Choose one quiz round in `backend/content.json`. Predict the feedback and next action for each possible choice. Run the activity and compare the result with your prediction. Follow `read_round` in `backend/club_content.py` and `quiz_screen` in `backend/game.py` to identify where the application validates content and where it responds to a selection.

To reproduce the Chromium walkthrough, start the server, then run these commands in a separate terminal. The optional test dependency is pinned in `backend/checks/requirements.txt`.

```bash
python3 -m venv .venv
. .venv/bin/activate
python -m pip install -r backend/checks/requirements.txt
python -m playwright install chromium
python backend/checks/browser.py http://localhost:3000
```

## Evaluation scope

The published prototype supplied the visible activities, interface design, and recordings. The Python edition implements the catalog validation, navigation, facilitator guide, and offline delivery in Python and browser code. Its demonstration profiles use fictional mascots. Generic recordings accompany their greetings and feedback.

The automated tests check application behavior. Learning effectiveness would require separate observation. For a counting activity, invite the learner to count a new set, note whether each object receives one number word, and record whether a hint was needed. This is a proposed evaluation procedure.

### Formative evaluation protocol (proposed)

Use synthetic examples for software tests. In a caregiver-facilitated session, offer a choice to pause or stop, then present one familiar task and one novel transfer task. Record only anonymous aggregate observations outside the application: independent response, response after a hint, or not observed. Do not equate completion with mastery. Review accessibility with keyboard, touch and assistive technology; note barriers separately from learner performance. No learner study or learning outcome is claimed.

Both editions are deterministic: every prompt, answer, and hint is written in advance.

## Credits

Most illustrations are adapted from [OpenMoji](https://openmoji.org) and shared under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). See the [illustration credits](frontend/src/assets/images/CREDITS.md) for details.

## Code composition

Development follows the [project composition guidelines](CONTRIBUTING.md), which are based on the BYU CS 111 composition guide.
