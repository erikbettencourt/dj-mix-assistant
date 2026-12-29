# Changelog

Newest first. The app has no version numbers, so changes are listed by date.

## December 28, 2026

- **New address for the live demo:** [dj.erikbettencourt.com](https://dj.erikbettencourt.com), on Cloudflare. Every merge to `main` now deploys.
- **MIT license.** You can use, change and share the code.
- **Back and Forward work.** They now show the track in the address, with its matches and the trail as it was. Before, the address changed and the old track stayed on screen.
- **Going back to the first track shows its matches again.** Picking it in the trail used to leave the list empty.
- **Fix:** picking a match could break the page when the new track had fewer groups of matches.
- **Tidied.** Unused components, code, colors and settings, a package nothing used and leftover template files are gone. Pull requests now also check types, lint and tests.
