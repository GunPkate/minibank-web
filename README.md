# Claude settings for frontend projects

Rules and skills for Claude Code. There is no app in this repo.

```text
CLAUDE.md               main rules, loaded in every session
.claude/
├── settings.json       what Claude may do, must ask for, and may not do
├── rules/              design, tests, security: loaded for matching files
└── skills/
    ├── start-project/  /start-project: plan and set up a new app
    └── add-feature/    /add-feature: from requirement to pull request
```

## Use it in another repo

1. Copy `CLAUDE.md` and `.claude/` to the top folder of that repo.
2. Open Claude Code there and run `/start-project`.

Made for React, TypeScript, Vite and Tailwind CSS v4. `/start-project` creates those files in the new repo, not here.
