---
name: ui-check
description: Check the user interface for keyboard use, labels, messages, empty and error states, small screens and wording, and list what a person should try by hand. Use when asked to check the UI, the page or the form.
---

# UI check

Read the code of the page and report what could trouble a user. Then tell the user
what to try by hand, because you cannot see the page.

## Rules

- Change nothing. Do not edit files.
- You read code. You do not see the screen. Say so, and never claim that something
  "looks good".
- Report only what a user would notice. No matters of taste.

## Step 1: read

Read the page (`src/index.html`), the styles (`src/styles.css`) and the part of the
code that changes the page (`src/app.js`). If the user names a story or a branch,
look first at what changed for it.

## Step 2: check

**Keyboard**

- Can every control be reached and used with the keyboard alone?
- Is it visible where the focus is?
- Does Enter send the form?

**Labels and names**

- Does every input have a label that is bound to it?
- If several buttons have the same text, can a screen reader tell them apart?

**Messages**

- Do error messages say what is wrong and how to fix it?
- Are they announced: errors in an element with `role="alert"`, confirmations in one
  with `role="status"`?
- After an error, do the user's entries stay in the form?

**States**

- What is shown when there is nothing to show?
- What happens with very long text, and with many entries?

**Small screens**

- Does the page work at a width of 320 pixels without scrolling sideways?
- Are there fixed widths that would break it?

**Contrast**

- Work out the contrast of text against its background from the colours in the
  styles. Text needs at least 4.5 to 1.

**Wording**

- Plain words, no technical terms.
- The same thing has the same name everywhere.

## Step 3: report

Use exactly this structure.

```text
UI check for: <page or story>

Findings
- [Must fix] where – what a user would run into
- [Should fix] …
(or: No findings in the code.)

Try by hand
1. <something to do in the running app, and what should happen>
2. …
(three to five steps, chosen for this change)

Not checked
- I did not see the page. Layout, spacing and colours on a real screen are for you
  to judge.
```

Always include in "Try by hand": use the form with the keyboard only, and make the
window narrow.
