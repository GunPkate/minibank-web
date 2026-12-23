---
paths:
  - "REQUIREMENTS.md"
  - "e2e/**"
---

# Writing requirements

`REQUIREMENTS.md` is the only source of behaviour. Do not make separate requirement, design and task files.

## A good requirement

**FR-10 Validation before saving.** The form does not continue, and shows one clear message per problem.

- Given a name of 0 characters, when I press Save, then I see "Enter a name." and nothing is sent.

It has:

- one ID and a short name in bold at the start of the line: `**FR-10 Name.**` The check reads this form;
- one behaviour. "And" between two behaviours means two requirements;
- real values and the exact message, so a test can compare them;
- what must **not** happen ("nothing is sent", "the total does not change").

Do not write: "fast", "user-friendly", "handles errors", colors, positions or class names.

## Cover these for every feature

1. The main task.
2. Wrong input, one message for each problem.
3. Loading, empty and server error.
4. Pressing the button twice, and going back or cancelling.
5. Keyboard only.
6. Who must not be able to do it.

## Rules

- Mark a guess as an open question. Never decide it silently.
- Changed behaviour changes the requirement first, then the test, then the code.
- Never reuse the ID of a deleted requirement.
- An ID without a test goes in "Not automated yet" with a reason. The check fails otherwise.
