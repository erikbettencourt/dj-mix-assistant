import type { CompatibleTrack, Track } from '../types';

// The tracks picked so far, oldest first. The first is as it is in the library. Each one after it is a match,
// with the tempo and key it's shifted to.
export type Trail = (Track | CompatibleTrack)[];

export const startTrail = (track: Track): Trail => [track];
export const step = (trail: Trail, track: CompatibleTrack): Trail => [...trail, track];
export const cutTrail = (trail: Trail, index: number): Trail => trail.slice(0, index + 1);

/** The track as it sounds in the mix, which is what the next matches have to fit. */
export const asReference = (track: Track | CompatibleTrack): Track =>
  'adjustedBpm' in track
    ? { ...track, bpm: track.adjustedBpm, key: track.shiftedKey, camelotKey: track.shiftedCamelotKey }
    : track;

/** The trail saved with a page in the browser's history. Null when there isn't one, or it's from another library. */
export const readTrail = (state: unknown, libraryId: string): Trail | null => {
  const saved = state as { libraryId?: string; trail?: Trail } | null;
  return libraryId && saved?.libraryId === libraryId && saved.trail?.length ? saved.trail : null;
};
