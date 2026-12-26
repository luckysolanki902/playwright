# A rejected shortcut leaves Shift pressed

Run with Node.js 24 on a machine with Chromium dependencies.

```sh
npm ci
npx playwright install chromium --only-shell
npm test
```

The script logs each keydown and its shiftKey flag. Playwright 1.66.1 logs
`Shift true` followed by `A true`, then fails the assertion. The expected
output is a single `a false` and a passing assertion.
