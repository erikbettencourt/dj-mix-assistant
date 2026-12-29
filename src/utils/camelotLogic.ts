import { CamelotKeyInfo, CompatibilityType } from '../types';

// Musical key to Camelot key mapping
const musicalToCamelot: Record<string, CamelotKeyInfo> = {
  // Major keys
  'C': { camelotKey: '8B', number: 8, letter: 'B' },
  'G': { camelotKey: '9B', number: 9, letter: 'B' },
  'D': { camelotKey: '10B', number: 10, letter: 'B' },
  'A': { camelotKey: '11B', number: 11, letter: 'B' },
  'E': { camelotKey: '12B', number: 12, letter: 'B' },
  'B': { camelotKey: '1B', number: 1, letter: 'B' },
  'F#': { camelotKey: '2B', number: 2, letter: 'B' },
  'Gb': { camelotKey: '2B', number: 2, letter: 'B' },
  'Db': { camelotKey: '3B', number: 3, letter: 'B' },
  'C#': { camelotKey: '3B', number: 3, letter: 'B' },
  'Ab': { camelotKey: '4B', number: 4, letter: 'B' },
  'G#': { camelotKey: '4B', number: 4, letter: 'B' },
  'Eb': { camelotKey: '5B', number: 5, letter: 'B' },
  'D#': { camelotKey: '5B', number: 5, letter: 'B' },
  'Bb': { camelotKey: '6B', number: 6, letter: 'B' },
  'A#': { camelotKey: '6B', number: 6, letter: 'B' },
  'F': { camelotKey: '7B', number: 7, letter: 'B' },
  
  // Minor keys
  'Am': { camelotKey: '8A', number: 8, letter: 'A' },
  'Em': { camelotKey: '9A', number: 9, letter: 'A' },
  'Bm': { camelotKey: '10A', number: 10, letter: 'A' },
  'F#m': { camelotKey: '11A', number: 11, letter: 'A' },
  'Gbm': { camelotKey: '11A', number: 11, letter: 'A' },
  'C#m': { camelotKey: '12A', number: 12, letter: 'A' },
  'Dbm': { camelotKey: '12A', number: 12, letter: 'A' },
  'G#m': { camelotKey: '1A', number: 1, letter: 'A' },
  'Abm': { camelotKey: '1A', number: 1, letter: 'A' },
  'D#m': { camelotKey: '2A', number: 2, letter: 'A' },
  'Ebm': { camelotKey: '2A', number: 2, letter: 'A' },
  'A#m': { camelotKey: '3A', number: 3, letter: 'A' },
  'Bbm': { camelotKey: '3A', number: 3, letter: 'A' },
  'Fm': { camelotKey: '4A', number: 4, letter: 'A' },
  'Cm': { camelotKey: '5A', number: 5, letter: 'A' },
  'Gm': { camelotKey: '6A', number: 6, letter: 'A' },
  'Dm': { camelotKey: '7A', number: 7, letter: 'A' },
  
  // Already in Camelot notation
  '1A': { camelotKey: '1A', number: 1, letter: 'A' },
  '2A': { camelotKey: '2A', number: 2, letter: 'A' },
  '3A': { camelotKey: '3A', number: 3, letter: 'A' },
  '4A': { camelotKey: '4A', number: 4, letter: 'A' },
  '5A': { camelotKey: '5A', number: 5, letter: 'A' },
  '6A': { camelotKey: '6A', number: 6, letter: 'A' },
  '7A': { camelotKey: '7A', number: 7, letter: 'A' },
  '8A': { camelotKey: '8A', number: 8, letter: 'A' },
  '9A': { camelotKey: '9A', number: 9, letter: 'A' },
  '10A': { camelotKey: '10A', number: 10, letter: 'A' },
  '11A': { camelotKey: '11A', number: 11, letter: 'A' },
  '12A': { camelotKey: '12A', number: 12, letter: 'A' },
  '1B': { camelotKey: '1B', number: 1, letter: 'B' },
  '2B': { camelotKey: '2B', number: 2, letter: 'B' },
  '3B': { camelotKey: '3B', number: 3, letter: 'B' },
  '4B': { camelotKey: '4B', number: 4, letter: 'B' },
  '5B': { camelotKey: '5B', number: 5, letter: 'B' },
  '6B': { camelotKey: '6B', number: 6, letter: 'B' },
  '7B': { camelotKey: '7B', number: 7, letter: 'B' },
  '8B': { camelotKey: '8B', number: 8, letter: 'B' },
  '9B': { camelotKey: '9B', number: 9, letter: 'B' },
  '10B': { camelotKey: '10B', number: 10, letter: 'B' },
  '11B': { camelotKey: '11B', number: 11, letter: 'B' },
  '12B': { camelotKey: '12B', number: 12, letter: 'B' },
};

// Convert any key format to Camelot notation
export const convertToCalemot = (key: string): string => {
  if (!key || key === '' || key.toLowerCase() === 'unknown') {
    return 'Unknown';
  }
  
  // Clean up the key string
  const cleanKey = key.trim()
    .replace(/\s+/g, '')  // Remove whitespace
    .replace(/maj(or)?/i, '')  // Remove "major" or "maj"
    .replace(/min(or)?/i, 'm'); // Convert "minor" or "min" to "m"
  
  // Check if the key is already in our mapping
  if (musicalToCamelot[cleanKey]) {
    return musicalToCamelot[cleanKey].camelotKey;
  }
  
  // Try to parse numeric Camelot format (e.g., "8A", "11B")
  const camelotRegex = /^(\d{1,2})([AB])$/i;
  const camelotMatch = cleanKey.match(camelotRegex);
  
  if (camelotMatch) {
    const number = parseInt(camelotMatch[1], 10);
    const letter = camelotMatch[2].toUpperCase() as 'A' | 'B';
    
    // Validate the Camelot number is between 1 and 12
    if (number >= 1 && number <= 12) {
      return `${number}${letter}`;
    }
  }
  
  // Handle other notations or return unknown if not recognized
  return 'Unknown';
};

// Get full Camelot key information
export const getCamelotKeyInfo = (key: string): CamelotKeyInfo | null => {
  if (!key || key === 'Unknown') {
    return null;
  }
  
  // If it's already a Camelot key, look it up directly
  if (musicalToCamelot[key]) {
    return musicalToCamelot[key];
  }
  
  // Convert to Camelot and then get the info
  const camelotKey = convertToCalemot(key);
  
  // Return the info for the Camelot key
  return musicalToCamelot[camelotKey] || null;
};

// Calculate key shift based on semitone change
export const calculateKeyShift = (key: string, semitoneShift: number): string => {
  if (key === 'Unknown' || semitoneShift === 0) {
    return key;
  }

  const keyInfo = getCamelotKeyInfo(key);
  if (!keyInfo) {
    return key;
  }

  // Calculate new position in Camelot wheel
  let newNumber = keyInfo.number;
  const direction = semitoneShift > 0 ? 1 : -1;

  // Each semitone is equivalent to moving 7 steps in the Camelot wheel
  for (let i = 0; i < Math.abs(semitoneShift); i++) {
    newNumber = ((newNumber + (direction * 7) - 1 + 12) % 12) + 1;
  }

  const newCamelotKey = `${newNumber}${keyInfo.letter}`;

  // Find the matching musical key
  for (const [key, info] of Object.entries(musicalToCamelot)) {
    if (info.camelotKey === newCamelotKey) {
      return key;
    }
  }

  return key;
};

// Determine compatibility between two Camelot keys
export const determineCompatibility = (
  referenceKey: string,
  trackKey: string
) => {
  if (referenceKey === 'Unknown' || trackKey === 'Unknown') {
    return { type: 'incompatible' as CompatibilityType, description: 'Incompatible' };
  }

  const refInfo = getCamelotKeyInfo(referenceKey);
  const trackInfo = getCamelotKeyInfo(trackKey);

  if (!refInfo || !trackInfo) {
    return { type: 'incompatible' as CompatibilityType, description: 'Incompatible' };
  }

  // Same key
  if (refInfo.camelotKey === trackInfo.camelotKey) {
    return { type: 'native' as CompatibilityType, description: 'Perfect Match' };
  }

  // Adjacent keys (same mode)
  if (refInfo.letter === trackInfo.letter) {
    const diff = Math.abs(refInfo.number - trackInfo.number);
    if (diff === 1 || diff === 11) {
      return { 
        type: 'native' as CompatibilityType, 
        description: `Adjacent Key (${trackInfo.camelotKey})`
      };
    }
  }

  // Relative major/minor (same number, different mode)
  if (refInfo.number === trackInfo.number && refInfo.letter !== trackInfo.letter) {
    return { 
      type: 'native' as CompatibilityType, 
      description: `Relative ${trackInfo.letter === 'A' ? 'Minor' : 'Major'}`
    };
  }

  return { type: 'incompatible' as CompatibilityType, description: 'Incompatible' };
};