# DJ Mix Assistant

A web tool that helps DJs build harmonically mixed sets. Load your library, pick a track, and see which other tracks fit its key and tempo using the Camelot wheel.

[Try the live demo](https://dj.erikbettencourt.com)

![A picked track with its matches grouped by how well they fit](docs/images/matches.png)

## What it does

- **Loads your library** from an XML file, up to 10 MB, or from 50 built-in sample tracks. It's built for Apple Music exports. It also reads Rekordbox XML and Traktor NML files, with titles and tempo, though a key may not come through. Serato and VirtualDJ are basic: tempo, and sometimes title and key, may be missing.
- **Lists every track** with its BPM, key and number of compatible songs. You can filter by title or artist and sort by any column.
- **Finds matches** within 4 BPM of the track you pick, and shows how far each one's tempo has to move.
- **Keeps a trail** of the tracks you pick, so you can step back through the mix.

Matches come in four groups:

| Group | What it means |
| --- | --- |
| Native | The same key, a neighbor on the wheel, or the relative major or minor |
| Diagonal | One step up the wheel, switching between major and minor |
| Energy | Seven steps either way, which is a one semitone shift |
| Transposed | Fits once the track is shifted by two or three semitones |

A file needs BPM and key for each track. In Apple Music exports the key is read from the start of the Comments field, like `4A - Energy 8`.

## Get started

1. Open the [live demo](https://dj.erikbettencourt.com), or run it yourself (below).
2. Upload your library as an XML file, or choose **Try with Sample Data**.
3. Pick a track to see its matches, then pick a match to build your mix from there.

## Your library stays with you

Everything runs in the browser. There's no account or database, and your library file never leaves your computer. Reloading the page clears it.

The live demo counts page views and load times with Cloudflare Web Analytics, which sets no cookies. A copy you run yourself has no analytics.

## How it's built

**Built on** React 18, TypeScript, Vite and Tailwind 3, with Framer Motion for animation, React Router for pages and Lucide icons. The controls are hand-made, not shadcn/ui.

| Path | What it holds |
| --- | --- |
| `src/App.tsx` | The two pages and the loaded library |
| `src/components/` | The upload box, the track list (`SongAnalysis.tsx`) and the matches (`CompatibilityResults.tsx`) |
| `src/utils/trail.ts` | The trail of picked tracks. It's saved with each page in the browser's history, so Back and Forward work |
| `src/utils/xmlParser.ts` | Reads each XML format |
| `src/utils/camelotLogic.ts` | Keys, the Camelot wheel and key shifts |
| `src/utils/bpmCalculator.ts` | Finds, scores and groups the matches |
| `src/utils/sampleData.ts` | The 50 sample tracks |
| `tests/` | Tests for the trail and for reading library files |

**How it deploys.** Cloudflare builds and deploys every merge to `main` to [dj.erikbettencourt.com](https://dj.erikbettencourt.com). It serves static files only, with no server code, and the settings are in `wrangler.jsonc`. Pull requests don't get a preview. To see a change, run it locally (below).

**Conventions**

- Grays are Tailwind's own, and the other colors are the named scales in `tailwind.config.js`. There's only a dark theme.
- CI runs on every pull request: types, lint, tests and the build.
- A workflow opens a pull request with package updates on the 3rd of each month. Major versions are done by hand.
- [CONTRIBUTING.md](CONTRIBUTING.md) has the rules for pull requests, and [CHANGELOG.md](CHANGELOG.md) lists what changed.

**Run it locally** with Node 22.18 or later. CI uses 24.

```sh
npm install
npm run dev
npm test
npm run build
```

## License

[MIT](LICENSE)
