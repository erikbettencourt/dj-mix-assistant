# Contributing

This is a small, one-off tool, so small fixes are the most welcome. For anything larger, open an issue first to talk it through.

**Library files that don't load** are the most useful thing to report. Say which app the file came from, and paste one track's XML with the title and artist changed. Please don't attach your whole library.

## Pull requests

- Keep each one to one change.
- These should pass, and they run on every pull request:

  ```sh
  npm run typecheck
  npm run lint
  npm test
  npm run build
  ```

- If it changes what people see, add a line to [CHANGELOG.md](CHANGELOG.md).
- If it makes the [README](README.md) wrong, fix the README too.
- Never include anything private, such as a real library file.
