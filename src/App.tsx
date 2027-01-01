import React, { useMemo, useState } from 'react';
import { Routes, Route, useLocation, useNavigate, Navigate } from 'react-router-dom';
import { Track } from './types';
import { parseXmlFile } from './utils/xmlParser';
import { convertToCalemot } from './utils/camelotLogic';
import { findCompatibleTracks, groupCompatibleTracks } from './utils/bpmCalculator';
import { Trail, asReference, cutTrail, readTrail, startTrail, step } from './utils/trail';

import Header from './components/Header';
import FileUpload from './components/FileUpload';
import CompatibilityResults from './components/CompatibilityResults';
import SongAnalysis from './components/SongAnalysis';
import { sampleTracks } from './utils/sampleData';

function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [tracks, setTracks] = useState<Track[]>([]);
  // Changes with every load, so a trail from a library that's gone is never shown
  const [libraryId, setLibraryId] = useState('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [currentFileName, setCurrentFileName] = useState<string | undefined>();

  // The trail lives in the browser's history, so Back and Forward always show the track in the address
  const trail = useMemo(() => readTrail(location.state, libraryId), [location.state, libraryId]);
  const current = trail?.[trail.length - 1];
  const selectedTrack = current && tracks.find(t => t.id === current.id);
  const compatibleTracks = useMemo(
    () => (current ? findCompatibleTracks(asReference(current), tracks) : []),
    [current, tracks]
  );

  const showTrail = (next: Trail) => {
    navigate(`/track/${next[next.length - 1].id}`, { state: { libraryId, trail: next } });
  };

  const loadLibrary = (loaded: Track[], fileName: string | undefined) => {
    setTracks(loaded);
    setLibraryId(String(Date.now()));
    setCurrentFileName(fileName);
    setError(null);
    navigate('/');
  };

  const handleFileUpload = async (file: File) => {
    setIsLoading(true);
    setError(null);
    try {
      const parsedTracks = await parseXmlFile(file);
      loadLibrary(
        parsedTracks.map(track => ({ ...track, camelotKey: convertToCalemot(track.key) })),
        file.name
      );
    } catch (error) {
      console.error('Error parsing XML file:', error);
      setError('Failed to parse XML file. Please check the file format and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const errorMessage = error && (
    <div role="alert" className="p-4 mb-8 bg-error-900/50 border border-error-700 rounded-lg text-error-200">
      {error}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-950 text-gray-200">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 pb-16">
        <Routes>
          <Route path="/" element={
            !tracks.length ? (
              <div className="max-w-3xl mx-auto text-center mb-10">
                <FileUpload 
                  onFileUploaded={handleFileUpload}
                  onFileRemove={() => loadLibrary([], undefined)}
                  onUseSampleData={() => loadLibrary(sampleTracks, 'sample-data.xml')}
                  isLoading={isLoading}
                />
                {errorMessage}
              </div>
            ) : (
              <>
                <div className="mb-8">
                  <FileUpload 
                    onFileUploaded={handleFileUpload}
                    onFileRemove={() => loadLibrary([], undefined)}
                    onUseSampleData={() => loadLibrary(sampleTracks, 'sample-data.xml')}
                    isLoading={isLoading}
                    currentFileName={currentFileName}
                  />
                </div>
                
                {errorMessage}

                <SongAnalysis
                  tracks={tracks}
                  onTrackSelect={track => showTrail(startTrail(track))}
                />
              </>
            )
          } />
          
          <Route path="/track/:trackId" element={
            trail && selectedTrack ? (
              <div className="space-y-8">
                <div className="sticky top-0 z-20 bg-gray-950 pt-4 -mx-4 px-4 shadow-lg">
                  <div className="px-4 py-3 flex items-center gap-2 overflow-x-auto">
                    <button
                      onClick={() => navigate('/')}
                      className="text-gray-400 hover:text-white transition-colors duration-200"
                    >
                      Playlist
                    </button>
                    <span className="text-gray-500">/</span>
                    {trail.map((track, index) => (
                      <React.Fragment key={`${track.id}-${index}`}>
                        <button
                          onClick={() => showTrail(cutTrail(trail, index))}
                          className={`text-gray-300 hover:text-white transition-colors duration-200 ${
                            index === trail.length - 1 ? 'cursor-default' : ''
                          }`}
                          disabled={index === trail.length - 1}
                        >
                          {track.title} {index === 0 && `(${track.bpm} BPM)`}
                        </button>
                        {index < trail.length - 1 && (
                          <span className="text-gray-500">/</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>

                  <div className="p-8 bg-gray-900 rounded-lg border border-gray-800">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-3xl font-bold text-white mb-2">{selectedTrack.title}</h4>
                        <p className="text-xl text-gray-300">by {selectedTrack.artist}</p>
                      </div>
                      <div className="flex items-center gap-8 text-xl text-gray-300">
                        <span>{Math.round(selectedTrack.bpm)} BPM</span>
                        <span>{selectedTrack.camelotKey}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <CompatibilityResults
                  key={location.key}
                  groups={groupCompatibleTracks(compatibleTracks)}
                  onTrackSelect={track => trail && showTrail(step(trail, track))}
                />
              </div>
            ) : (
              <Navigate to="/" replace />
            )
          } />
        </Routes>
      </main>
    </div>
  );
}

export default App;