---
name: start-project
description: Plan and build a new project from this kit. Use once, when REQUIREMENTS.md is still the empty template.
---

# Start the project

1. **Read** section 1 of `REQUIREMENTS.md`. If the purpose, users or pages are blank, ask. For the rest, use the default and say so.
2. **Write the requirements** in section 2, following `.claude/rules/requirements.md`. Put anything unclear in "Open questions".
3. **Plan the pages.** Read `ui-breakdown.md`, `page-sections.md` and `page-samples.md` in `.claude/rules/`, then the sample of each page. Write the page and section tree.
4. **STOP.** Show the requirements and the tree. Wait for a person to approve both.
5. **Install** and run `npm run check`. It must pass before you change anything. Set the name in `package.json` and `index.html`.
6. **Brand.** If the color is not the default, change the brand values in `src/index.css`, then run the accessibility test.
7. **Primitives** the plan needs, in `src/components/ui/`.
8. **Layout:** sidebar, header, theme switch. Delete the example home page.
9. **Pages**, one at a time. For each page:
   - add it to `src/App.tsx` and to `pages` in `e2e/app.ts`;
   - write one test per requirement;
   - build it section by section;
   - run `npm run check` and `npm run test:e2e` before the next page.
10. **Report** what is done, what is in "Not automated yet", and what a person should look at.
