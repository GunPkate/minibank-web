# Release and rollback

Fill in the words in CAPITALS once, before the first release.

- Where it runs: HOSTING
- Deploy command or button: DEPLOY
- Go back to the previous version: ROLLBACK
- Who may release and roll back: NAME
- Where errors are shown, and who looks: ERROR TOOL, NAME

## Release

1. `main` is green in CI. Tag it: `web-v1.2.3`.
2. Deploy to a test address. Run `APP_URL=https://TEST-ADDRESS npm run test:e2e`.
   In Windows PowerShell: `$env:APP_URL="https://TEST-ADDRESS"; npm run test:e2e`.
3. Check by hand:
   - [ ] every ID in "Not automated yet" in `REQUIREMENTS.md`
   - [ ] the main task with the keyboard only; focus returns to the button after a dialog closes
   - [ ] the result is read aloud by a screen reader (NVDA or VoiceOver)
   - [ ] Lighthouse on a phone profile: main content in under 2.5 s
   - [ ] text in every language shows correctly
4. **A person approves the release.** Write down which IDs are new.
5. Deploy the same build to users.
6. For 30 minutes, watch script errors and failed requests. Do the main task once.

## Roll back

Roll back first and look for the cause later when, in the first 24 hours:

- script errors double,
- the main task fails or behaves differently from `REQUIREMENTS.md`,
- a rule in `.claude/rules/security.md` is broken.

Then: run ROLLBACK, do the main task once, check that errors are back to normal, and tell the team.
After that, write what happened and why, and add a test that would have found it.

The new version must work with the current **and** the previous server version. Then you can go back without changing the server.

## Headers for the hosting

```text
Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self' API-ADDRESS; frame-ancestors 'none'; base-uri 'self'; object-src 'none'
Strict-Transport-Security: max-age=31536000
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
```

`'unsafe-inline'` is for styles only: React `style` and chart libraries need it. Never add it to `script-src`.

Cache files in `assets/` for a year, because their names change with every build. Never cache `index.html`. Then a release or rollback works at the next page load.
