# DJ Mix Assistant Release Notes

## Features

- **BPM-Aware Key Shifting**: Matches each track to the BPM of the one you picked and looks for key shifts that keep the mix in harmony
- **Camelot Wheel Integration**: Matches follow the key relationships on the Camelot wheel
- **Smart Track Compatibility**: Finds compatible tracks based on musical key and BPM
- **Multiple Compatibility Types**:
  - Native
  - Diagonal
  - Energy
  - Transposed
- **XML File Support**: Import track data from various DJ software
  - iTunes/Music XML
  - Rekordbox XML
  - Traktor
  - Serato
  - VirtualDJ
- **Sample Data**: Includes 50 sample tracks for testing
- **Responsive Design**: Works on desktop and mobile devices

## Technical Details

- Built with React 18 and TypeScript
- Uses Tailwind CSS for styling
- Framer Motion for smooth animations
- React Router for client-side routing
- Comprehensive BPM and key analysis algorithms

## Live Demo

Try it out: https://polite-nougat-3e31a2.netlify.app

## Usage

1. Upload your DJ library XML file or use the sample data
2. Select a reference track to find compatible matches
3. See how far each match's BPM and key have to move
4. Navigate through compatible tracks to build your mix

## Known Limitations

- Maximum file size: 10MB
- Supports XML format only
- Matches are limited to tracks within 4 BPM
