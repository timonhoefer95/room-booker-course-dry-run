# AGENTS.md – instructions for AI coding agents

## Project

Room Booker is a tiny web app for booking meeting rooms. It is the example
product of a beginner course, so people who are not developers read this code.
Keep everything small, plain and easy to follow.

## Technical constraints

- Use vanilla HTML, CSS and JavaScript (ES modules) only.
- Do not add dependencies, frameworks or build tools. There is no
  `node_modules` folder and no build step.
- Target Node.js 20 or newer for tests and tooling.
- Use relative paths for all assets and imports (`./rooms.js`, `styles.css`).
  The app is deployed under a sub-path, so never start a URL with `/`.
- Make no network requests: no CDNs, no external fonts, no analytics.
- Do not use `console.log` in app code.

## File responsibilities

- `src/booking.js` – ALL business rules, as pure functions. No DOM, no
  `localStorage`, no `Date.now()` or `new Date()`. Pass anything that depends
  on the current time in as an argument.
- `src/app.js` – user interface only: read inputs, call `booking.js`, update
  the page. No business rules here.
- `src/storage.js` – persistence only: load and save with `localStorage`.
  Create it when a story needs it.
- `src/rooms.js` – the fixed list of rooms.
- Other pure helpers get their own small module in `src/`, with tests.
- `tests/*.test.js` – tests using only `node:test` and `node:assert/strict`.
  Tests must not need a browser.

## How to work on a story

<!-- This section is written in the course, in the lecture "The house rules". -->

_Not written yet._

## User-facing text and accessibility

- Write user-facing texts in plain English.
- Error messages say what is wrong and how to fix it.
- Keep the app accessible: semantic HTML, a label bound to every input, error
  messages inside the `role="alert"` element, everything usable with the
  keyboard, sufficient colour contrast, usable on a phone.
- Add user-entered text to the page with `textContent`, never with `innerHTML`.
