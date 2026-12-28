# DJ Mix Assistant

A web tool that helps DJs build harmonically mixed sets. Load your library, pick a track, and see which other tracks fit its key and tempo using the Camelot wheel.

[Try the live demo](https://polite-nougat-3e31a2.netlify.app)

## What it does

- **Loads your library** from an XML file, up to 10 MB, or from 50 built-in sample tracks. Apple Music exports are the main format. It also tries to read Rekordbox, Traktor, Serato and VirtualDJ files.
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

## How it's built

**Built on** React 18, TypeScript, Vite and Tailwind 3, with Framer Motion for animation, React Router for pages and Lucide icons. It started from a Bolt template. The controls are hand-made, not shadcn/ui. Everything runs in the browser, so there's no server or database, and a library file never leaves the computer.

| Path | What it holds |
| --- | --- |
| `src/App.tsx` | The two pages, the loaded library and the trail |
| `src/components/` | The upload box, the track list (`SongAnalysis.tsx`) and the matches (`CompatibilityResults.tsx`) |
| `src/utils/xmlParser.ts` | Reads each XML format |
| `src/utils/camelotLogic.ts` | Keys, the Camelot wheel and key shifts |
| `src/utils/bpmCalculator.ts` | Finds, scores and groups the matches |
| `src/utils/sampleData.ts` | The 50 sample tracks |

`CamelotWheel`, `SearchTrack`, `TabNavigation` and `TrackList` in `src/components/` aren't shown anywhere in the app.

**How it deploys.** The live demo is a manual upload to Netlify from May 2025. Nothing deploys on a merge, so the demo can be behind `main`.

**Conventions**

- CI runs on every pull request. It installs the packages and runs the build.
- The build doesn't check types. `npx tsc --noEmit -p tsconfig.app.json` and `npm run lint` both report errors that were there before, so don't add new ones.
- Grays are Tailwind's own, and the other colors are the named scales in `tailwind.config.js`. There's only a dark theme.
- A workflow opens a pull request with package updates on the 3rd of each month. Major versions are done by hand.

**Run it locally** with Node 20 or later. CI uses 24.

```sh
npm install
npm run dev
npm run build
```
