# Changelog

Newest first. The app has no version numbers, so changes are listed by date.

## December 28, 2026

- **Back and Forward work.** They now show the track in the address, with its matches and the trail as it was. Before, the address changed and the old track stayed on screen.
- **Going back to the first track shows its matches again.** Picking it in the trail used to leave the list empty.
- **Fix:** picking a match could break the page when the new track had fewer groups of matches.
- **Ready for Cloudflare.** `wrangler.jsonc` holds the hosting settings.
- **Tidied.** Unused components, a package nothing used and leftover template files are gone. Pull requests now also check types, lint and tests.
