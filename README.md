# PomoDojo

A minimal, elegant Pomodoro timer application for Windows and Linux, inspired by [Pomotroid](https://github.com/Splode/pomotroid).

![PomoDojo Banner](https://img.shields.io/badge/Pomodoro-Timer-green)
![Platform](https://img.shields.io/badge/platform-Windows%20%7C%20Linux-blue)
![License](https://img.shields.io/badge/license-MIT-blue)

## Features

- 🎯 **Dual Mode Interface**
  - Full Mode (460×650px) - Complete timer with all controls
  - Compact Mode (220×100px) - Minimal view that stays out of your way

- ⏱️ **Pomodoro Technique**
  - Customizable work sessions (default 25 minutes)
  - Short breaks (default 5 minutes)
  - Long breaks (default 15 minutes)
  - Session tracking (1/4 format)
  - Cumulative completed session counter

- 🎨 **Beautiful Design**
  - Dark theme with rounded corners
  - 5 color themes (Green, Blue, Purple, Red, Orange)
  - Circular progress animation in full mode
  - Linear progress bar in compact mode
  - Smooth animations and transitions

- 🔊 **Audio Notifications**
  - Elegant bell tones (C major chord with harmonics)
  - Adjustable volume with logarithmic scaling
  - Mute option
  - System notifications

- 🪟 **Window Features**
  - Frameless, always-on-top design
  - Remembers last window size/mode
  - Draggable window
  - Minimize and close buttons

## Screenshots

### Full Mode
*Complete interface with circular progress ring, all controls, and session tracking*

### Compact Mode
*Minimal 220×100px window with play/pause, timer, and skip controls*

## Installation

### Windows

1. Download the latest release from [Releases](https://github.com/JoyanGit/pomodojo/releases)
2. Extract the ZIP file
3. Run `PomoDojo.exe`
4. (Optional) Create a desktop shortcut

### Linux (Ubuntu)

```bash
# Download the .AppImage or .deb file from releases
chmod +x PomoDojo.AppImage
./PomoDojo.AppImage
```

### Build from Source

```bash
# Clone the repository
git clone https://github.com/JoyanGit/pomodojo.git
cd pomodojo

# Install dependencies
npm install

# Run in development mode
npm start

# Build for Windows
npm run build:win

# Build for Linux
npm run build:linux
```

## Usage

### Basic Operation

1. **Start Timer**: Click the play button (▶) in the center
2. **Pause**: Click the pause button (⏸) while running
3. **Skip**: Click the fast-forward button (⏭) to skip to next session
4. **Reset**: Click "Reset" to restart the current timer

### Switching Modes

- **To Compact Mode**: Click the compress icon (⤡) in the footer or header
- **To Full Mode**: Click the expand icon (⤢) in the compact mode header

### Adjusting Settings

1. Click the menu icon (☰) to open settings
2. **Themes**: Choose from 5 color themes
3. **Timer Durations**: Customize Pomodoro, Short Break, and Long Break durations
4. Click back arrow (‹) to return to timer

### Volume Control

1. Click the speaker icon (🔊)
2. Adjust the slider (0-100%)
3. Volume follows logarithmic scale like Windows volume control
4. Setting to 0 mutes the sound

### Session Tracking

- **Top number**: Current session / Total sessions in cycle (e.g., 1/4)
- **Bottom number (in brackets)**: Total completed Pomodoros ever (e.g., (12))
- Resets to session 1 after completing a full cycle (4 Pomodoros)

## Keyboard Shortcuts

Currently, PomoDojo uses mouse/touch controls only. Keyboard shortcuts may be added in future versions.

## Configuration

Settings are automatically saved in localStorage and persist between sessions:
- Timer durations (Pomodoro, Short Break, Long Break)
- Selected theme
- Volume level
- Completed sessions count
- Window mode (Compact/Full)
- Window size

Configuration files are stored in:
- **Windows**: `%APPDATA%\PomoDojo\`
- **Linux**: `~/.config/PomoDojo/`

## Technical Details

### Built With

- [Electron](https://www.electronjs.org/) - Cross-platform desktop framework
- [Node.js](https://nodejs.org/) - JavaScript runtime
- Vanilla JavaScript (no framework dependencies)
- CSS3 with custom properties for theming
- Web Audio API for sound generation

### Browser Compatibility

As a desktop app, PomoDojo uses Chromium (via Electron) and doesn't require browser compatibility considerations.

### Audio Implementation

- Uses Web Audio API for bell tones
- Three-note C major chord (C5, E5, G5)
- Each note uses multiple harmonics for rich bell-like timbre
- Low-pass filter at 3000Hz for warmth
- Configurable volume with logarithmic scaling

## Development

### Project Structure

```
pomodojo/
├── main.js           # Electron main process
├── preload.js        # Preload script for IPC
├── renderer.js       # Timer logic and UI interactions
├── index.html        # Main application UI
├── style.css         # All styles and themes
├── package.json      # Dependencies and build scripts
├── dist/             # Built application (after build)
└── node_modules/     # Dependencies
```

### Scripts

```bash
npm start              # Run in development mode
npm run build:win      # Build for Windows
npm run build:linux    # Build for Linux
```

### Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Roadmap

- [ ] Keyboard shortcuts
- [ ] Statistics and analytics
- [ ] Task list integration
- [ ] Desktop widget mode
- [ ] Custom sound options
- [ ] Multi-language support
- [ ] macOS support

## Known Issues

- Corporate networks with SSL inspection may require `--strict-ssl=false` during npm install
- First audio play may have slight delay (Web Audio API initialization)

## Credits

- Inspired by [Pomotroid](https://github.com/Splode/pomotroid) by Splode
- Built with Electron
- Icons: Custom SVG icons

## License

MIT License - see [LICENSE](LICENSE) file for details

## Support

If you encounter any issues or have questions:
- Open an issue on [GitHub Issues](../../issues)
- Check existing issues for solutions

## Changelog

### Version 1.0.0 (Initial Release)
- Full and Compact modes
- 5 color themes
- Customizable timer durations
- Session tracking
- Elegant bell sounds with volume control
- Settings persistence
- Always-on-top window
- Cross-platform (Windows/Linux)

---

Made with ❤️ for productivity enthusiasts
