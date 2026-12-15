---
name: grill-and-split
description: Question a feature until its scope is clear, then split it into small user story drafts with a size. Use when the user wants to break a feature down into stories, or says "grill", "split" or "break down".
---

# Grill and split

Turn one feature into a short list of small story drafts. First ask, then propose,
then let the user change the proposal. The user decides everything.

## Rules

- Change nothing. Do not write code, do not edit files, do not create issues.
- Do not decide for the user. Ask, and recommend.
- Work only from what is written: the feature brief, the project files, and the
  user's answers.
- Write drafts, not finished specs. The full acceptance criteria are written later,
  one story at a time, shortly before that story is built.

## Step 1: read

Ask for the feature brief if the user has not given it. Read it. Read the project,
so that you know what exists today.

## Step 2: grill

Ask questions in rounds, until the scope is clear enough to split.

- Ask only questions whose answer changes what the stories are, how many there are,
  or in which order they come.
- Do not ask what the brief already answers.
- At most five questions per round, numbered. At most three rounds.
- Give every question a recommended answer and one sentence of reason.
- Tell the user they can answer by number, or write "ok" to take every
  recommendation.

Format of a round:

```text
Round 1 of at most 3

1. <question>
   Recommended: <answer>. <one sentence why>
2. …

Answer by number, or write "ok" to accept all recommendations.
```

When no open question would change the split, stop asking. List the decisions in one
block, so that the user can paste them into the feature as a comment:

```text
Decisions from the grill round
- <decision>
- …
```

## Step 3: split

Propose the stories as a numbered list. For each story:

```text
<n>. <title>   [size S | M | L]
   As a <role>, I want <goal>, so that <benefit>.
   Seed criteria:
   - <one example with real values>
   - <a second example>
   Out of scope: <what belongs to another story>
   Open questions: <what must be answered before the build, or "none">
```

How to slice:

- Slice by what the user can do after the story. Never by parts of the software such
  as "the form", "the storage" or "the rules".
- Every story is visible (a user can see the result), small (built and checked in one
  sitting) and clear (you can say when it is done).
- The first story is useful alone. Each further story makes the product better.
- Order the stories by value.

Size is your estimate of the finished story:

| Size | Meaning |
| --- | --- |
| S | about four acceptance criteria or fewer |
| M | five to eight |
| L | more than eight. Split it, or say why you could not. |

After the list, name what you left out and why. Ideas outside the scope of the brief
are not stories. List them under "For the inbox".

## Step 4: let the user change it

Wait. The user may say, for example:

- "change 2: …"
- "merge 1 and 2"
- "split 3"
- "drop 6"
- "move 4 before 3"

After each change, show the whole list again with new numbers and sizes. Repeat until
the user writes "OK".

## Step 5: hand over

Print each story as a draft that the user can paste into a story issue, with these
headings: User story, Acceptance criteria (the seed criteria), Out of scope, Open
questions.

End with this sentence: "These are drafts. Write the spec and refine each story
shortly before it is built."
