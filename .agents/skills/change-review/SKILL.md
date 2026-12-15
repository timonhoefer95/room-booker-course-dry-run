---
name: change-review
description: Review the changes of one story against the story and a short list of coding principles, and report findings. Use when asked to review a pull request, a branch or uncommitted changes.
---

# Change review

Read the changes that were made for one story and report what a human reviewer
should look at. You write a report. You do not approve, and you do not fix.

## Rules

- Change nothing. Do not edit files, do not commit, do not run the app.
- Do not review your own work. If you built this change in the same conversation,
  say so and ask the user to start a new conversation.
- Report what you found, where, and why it matters. The user decides what to do.
- Say clearly what you did not check.

## Step 1: collect

1. The story with its acceptance criteria. Ask for it if it was not given.
2. The house rules in `AGENTS.md`.
3. The changes. Compare the current branch with `main`:
   `git diff main...HEAD --stat`, then `git diff main...HEAD`. If there is no
   difference, look at uncommitted changes with `git diff`.

## Step 2: check

**Against the story**

- Every acceptance criterion: where is it implemented, and which test covers it?
- Every change: which criterion does it belong to? A change that belongs to none is
  a finding.
- Were files changed that the story does not need?

**Against the tests**

- Does every business rule have at least one test?
- Was an existing test deleted, skipped or weakened? That is always a finding.
- Do the test names say in plain language what is checked?

**Against the principles**

1. **Only what was asked.** No extra features, options or settings.
2. **Simple beats clever.** The plainest solution that meets the criteria.
3. **One place for each rule.** No rule written twice. Rules live where the house
   rules say they live.
4. **Names say what things are.** A reader understands a name without the code
   around it.
5. **Small parts with one job.** No function that does several unrelated things.
6. **The unhappy path is handled.** Wrong or missing input leads to a clear message,
   not to a crash or to silence.
7. **Safe by default.** Text typed by a user is shown as text. No secrets in the
   code. No new dependencies.
8. **No leftovers.** No unused code, no debug output, no notes to self.

**Against the house rules**

- Anything in `AGENTS.md` that the change does not follow.

## Step 3: report

Use exactly this structure.

```text
Change review for: <story title>

Summary: <one sentence>

Criteria
| # | Criterion (short) | Implemented in | Test |
| 1 | …                 | file           | "test name" or MISSING |

Findings
- [Must fix] file:line – what, and which criterion or principle it concerns
- [Should fix] …
- [Question] …
(or: No findings.)

Not checked
- I did not run the app or look at the page.
- <anything else you could not check>
```

Order the findings by weight: must fix, should fix, question. Do not list matters of
taste. If a principle is met, do not mention it.

End with this sentence: "This is a report for a human reviewer. It is not an
approval."
