# Room Booker

Room Booker is a tiny web app for booking meeting rooms. It is the example
product of the online course **"Agentic Product Development: From Idea to
Shipped Feature"**.

The app shows three meeting rooms for today and lets employees book a room for
a time slot. Bookings are kept in the current browser's local storage.

## What the app does today

- Shows today's date.
- Shows the three meeting rooms Atlas, Birch and Comet with their seats.
- Lets employees book a room with a meeting title, their name, and a start and
  end time.
- Shows bookings in start-time order and keeps them after the page is reloaded.
- Shows `No bookings yet` for rooms without bookings.

## Run the app

You need [Node.js](https://nodejs.org) 20 or newer. There is nothing to install.

```sh
npm start
```

Then open <http://localhost:8000>. In GitHub Codespaces, open the forwarded
port 8000 instead (Ports tab). Press `Ctrl+C` to stop the server.

To use another port on macOS, Linux or Codespaces: `PORT=8123 npm start`.

## Run the tests

```sh
npm test
```

The tests run in Node.js and do not need a browser.

## Project structure

```text
.
├── src/                  The app. This folder is what gets deployed.
│   ├── index.html        The page
│   ├── styles.css        The look
│   ├── app.js            User interface only (reads and changes the page)
│   ├── booking.js        Business rules only (pure functions)
│   ├── rooms.js          The fixed list of rooms
│   ├── storage.js        Browser local storage for bookings
│   └── favicon.svg       The browser tab icon
├── tests/                Automated tests (node:test)
├── scripts/serve.mjs     Small local web server for `npm start`
├── AGENTS.md             Instructions for AI coding agents
├── .github/
│   ├── ISSUE_TEMPLATE/   Issue forms: Feature and Story
│   ├── workflows/        CI (tests) and deployment to GitHub Pages
│   ├── pull_request_template.md
│   └── copilot-instructions.md
└── package.json          Only the `start` and `test` commands
```

## The rule: no dependencies, no build step

The app is plain HTML, CSS and JavaScript. There are no npm packages, no
frameworks and no build tools. What is in `src/` is exactly what runs in the
browser. Please keep it that way: it is the reason everyone in the course can
read the code and run it without any setup.

## How this repository is used in the course

1. **Ideas become feature issues.** Capture an idea with the *Feature* issue
   form. One sentence is enough to start.
2. **Features are broken down into story issues.** Each story is small, has
   acceptance criteria and is created with the *Story* issue form.
3. **An AI agent implements stories.** The agent follows `AGENTS.md` and opens
   a pull request for each story.
4. **Humans review.** A person checks the pull request against the acceptance
   criteria. The `CI` workflow runs the tests on every pull request.
5. **Merging to `main` deploys to GitHub Pages.** The `Deploy to GitHub Pages`
   workflow runs the tests and publishes the `src/` folder.

## One-time setup in your own repository

- **Enable GitHub Pages:** Settings → Pages → Source: **GitHub Actions**.
  Without this, the deployment workflow fails.
- **Create the labels `feature` and `story`** (Issues → Labels). The issue
  forms can only add labels that already exist in the repository.

## Skills for the agent

The folder `.agents/skills/` holds three skills. A skill is a set of instructions
that an AI agent loads when it is needed. None of the three changes any file.

| Skill | Use it to |
| --- | --- |
| `grill-and-split` | question a feature and split it into small story drafts |
| `change-review` | get a report on the changes of a story before a person reviews them |
| `ui-check` | get a list of user interface problems and of things to try by hand |

Call a skill in the agent chat, for example: `Use the skill ui-check.` If the agent
does not know the skill, write: `Read .agents/skills/ui-check/SKILL.md and follow it.`
