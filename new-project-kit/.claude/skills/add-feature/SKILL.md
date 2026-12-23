---
name: add-feature
description: Add or change behaviour, from requirement to pull request. Use for any change a user would notice, except text and color fixes.
---

# Add a feature

1. **Requirement.** Add or change the FR in `REQUIREMENTS.md` (rules: `.claude/rules/requirements.md`).
2. **Plan.** List the pieces as a tree, marked `new` or `reuse` (format in `.claude/rules/ui-breakdown.md`), and the files to change.
3. **STOP.** Show both. Wait for a person to approve. Do not build while a question is open.
4. **Branch.** Never work on `main`.
5. **Test first.** Write one test per acceptance criterion with the FR ID in its name. Run it and see it fail for the right reason.
6. **Build** the smallest change that makes it pass.
7. **Check.** Run `npm run check` and `npm run test:e2e`.
8. **Review.** Ask the person to run `/code-review` in a new session, so the reviewer did not write the code.
9. **Pull request.** Fill in every line of the template. A person reads the changes and merges.
