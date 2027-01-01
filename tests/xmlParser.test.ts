import assert from 'node:assert/strict';
import { test } from 'node:test';
import { JSDOM } from 'jsdom';
import { parseXml } from '../src/utils/xmlParser.ts';

// The parser uses the browser's DOMParser, which Node doesn't have
globalThis.DOMParser = new JSDOM().window.DOMParser;

const songs = (xml: string) => parseXml(xml).map(({ title, artist, bpm, key }) => ({ title, artist, bpm, key }));

// Made-up songs, in the shape each app exports
const rekordbox = `<?xml version="1.0" encoding="UTF-8"?>
<DJ_PLAYLISTS Version="1.0.0">
  <COLLECTION Entries="2">
    <TRACK TrackID="1" Name="Paper Lanterns" Artist="Sample One" AverageBpm="124.50" Tonality="8A">
      <TEMPO Inizio="0.025" Bpm="124.50" Metro="4/4" Battito="1"/>
    </TRACK>
    <TRACK TrackID="2" Name="Not Analyzed" Artist="Sample Two" AverageBpm="0.00" Tonality=""/>
  </COLLECTION>
  <PLAYLISTS>
    <NODE Type="0" Name="ROOT" Count="1">
      <NODE Name="Warm up" Type="1" KeyType="0" Entries="1"><TRACK Key="1"/></NODE>
    </NODE>
  </PLAYLISTS>
</DJ_PLAYLISTS>`;

const traktor = `<?xml version="1.0" encoding="UTF-8"?>
<NML VERSION="19">
  <COLLECTION ENTRIES="2">
    <ENTRY TITLE="Paper Lanterns" ARTIST="Sample One">
      <INFO BITRATE="320000" KEY="Am"/>
      <TEMPO BPM="124.500000" BPM_QUALITY="100.000000"/>
    </ENTRY>
    <ENTRY TITLE="Not Analyzed" ARTIST="Sample Two"><INFO BITRATE="320000"/></ENTRY>
  </COLLECTION>
  <PLAYLISTS>
    <NODE TYPE="PLAYLIST" NAME="Warm up">
      <PLAYLIST ENTRIES="1"><ENTRY><PRIMARYKEY TYPE="TRACK" KEY="paper-lanterns.mp3"/></ENTRY></PLAYLIST>
    </NODE>
  </PLAYLISTS>
</NML>`;

test('a Rekordbox file keeps each tempo, and its playlists add no songs', () => {
  assert.deepEqual(songs(rekordbox), [
    { title: 'Paper Lanterns', artist: 'Sample One', bpm: 124.5, key: '8A' },
    { title: 'Not Analyzed', artist: 'Sample Two', bpm: 0, key: 'Unknown' },
  ]);
});

test('a Traktor file keeps each tempo, and its playlists add no songs', () => {
  assert.deepEqual(songs(traktor), [
    { title: 'Paper Lanterns', artist: 'Sample One', bpm: 124.5, key: 'Am' },
    { title: 'Not Analyzed', artist: 'Sample Two', bpm: 0, key: 'Unknown' },
  ]);
});

test('Rekordbox songs outside a collection still load', () => {
  assert.equal(songs('<LIST><TRACK Name="Loose" Artist="Sample" AverageBpm="120.00"/></LIST>')[0].bpm, 120);
});

test('a file with no songs, or that is not XML, is an error', () => {
  assert.throws(() => parseXml('<notes><note>hello</note></notes>'));
  assert.throws(() => parseXml('not xml'));
});
