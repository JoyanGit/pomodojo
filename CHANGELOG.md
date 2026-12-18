# Changelog

All notable changes to PomoDojo will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2024-12-18

### Added
- **Dual Mode Interface**
  - Full mode (460×650px) with circular progress ring
  - Compact mode (220×100px) with linear progress bar
  - Mode switching with persistent state
  
- **Timer Functionality**
  - Customizable Pomodoro duration (default 25 minutes)
  - Customizable Short Break (default 5 minutes)
  - Customizable Long Break (default 15 minutes)
  - Play/Pause control with SVG icons
  - Skip to next session
  - Reset current timer
  
- **Visual Features**
  - 5 color themes (Green, Blue, Purple, Red, Orange)
  - Circular progress animation in full mode
  - Linear progress bar in compact mode (red/orange → green gradient)
  - Dark theme with Roboto font
  - Rounded corners and smooth animations
  - Always-on-top frameless window
  
- **Audio System**
  - Elegant bell tones using Web Audio API
  - C major chord (C5, E5, G5) with harmonics
  - Adjustable volume slider (0-100%)
  - Logarithmic volume scaling (like Windows)
  - Mute option
  - 4-5 second bell duration
  
- **Session Tracking**
  - Current session counter (1/4 format)
  - Cumulative completed sessions counter
  - Automatic progression through Pomodoro cycles
  - Long break after 4 completed sessions
  
- **Settings**
  - Persistent configuration storage (localStorage)
  - Theme selection
  - Timer duration customization
  - Volume preferences
  - Window size/mode memory
  
- **Window Controls**
  - Minimize button
  - Close button
  - Draggable window area
  - Settings panel toggle
  - Compact/Full mode toggle
  
- **System Integration**
  - Desktop notifications
  - System tray support
  - Window state persistence
  - Cross-platform (Windows/Linux)

### Technical
- Built with Electron 33.2.0
- Vanilla JavaScript (no framework dependencies)
- Web Audio API for sound generation
- CSS custom properties for theming
- IPC communication for window management
- ASAR packaging for distribution

### Known Issues
- Corporate networks may require `--strict-ssl=false` during installation
- First audio play has slight initialization delay
- macOS not yet supported

## [Unreleased]

### Planned Features
- Keyboard shortcuts
- Statistics dashboard
- Task list integration
- Custom sound files
- Multi-language support
- macOS support
- Desktop widget mode
- Cloud sync

---

## Version History

### Version Number Format
- **Major.Minor.Patch** (e.g., 1.0.0)
- **Major**: Breaking changes or major feature additions
- **Minor**: New features, backwards compatible
- **Patch**: Bug fixes and minor improvements

### Release Notes Template
```
## [X.Y.Z] - YYYY-MM-DD

### Added
- New features

### Changed
- Changes to existing features

### Deprecated
- Features to be removed

### Removed
- Removed features

### Fixed
- Bug fixes

### Security
- Security improvements
```
