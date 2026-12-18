# Installation Guide

This guide covers installation of PomoDojo on different platforms.

## Table of Contents
- [Windows Installation](#windows-installation)
- [Linux Installation](#linux-installation)
- [Building from Source](#building-from-source)
- [Troubleshooting](#troubleshooting)

---

## Windows Installation

### Quick Install (Recommended)

1. **Download** the latest release:
   - Go to [Releases](https://github.com/yourusername/pomodojo/releases)
   - Download `PomoDojo-Setup-1.0.0.exe` or `PomoDojo-1.0.0-portable.exe`

2. **Install**:
   - **Installer version**: Double-click the `.exe` and follow the wizard
   - **Portable version**: Extract the ZIP and run `PomoDojo.exe` directly

3. **Run**:
   - Launch from Start Menu or Desktop shortcut
   - Or navigate to installation folder and run `PomoDojo.exe`

### System Requirements

- **OS**: Windows 10 or later (64-bit)
- **RAM**: 100 MB
- **Disk Space**: 150 MB
- **Display**: 1024×768 minimum resolution

### Creating a Desktop Shortcut (Portable Version)

```powershell
# PowerShell script to create shortcut
$WshShell = New-Object -ComObject WScript.Shell
$Shortcut = $WshShell.CreateShortcut("$env:USERPROFILE\Desktop\PomoDojo.lnk")
$Shortcut.TargetPath = "C:\path\to\PomoDojo.exe"
$Shortcut.WorkingDirectory = "C:\path\to\pomodojo\folder"
$Shortcut.Save()
```

---

## Linux Installation

### Ubuntu/Debian (DEB Package)

```bash
# Download the .deb file
wget https://github.com/yourusername/pomodojo/releases/download/v1.0.0/pomodojo_1.0.0_amd64.deb

# Install
sudo dpkg -i pomodojo_1.0.0_amd64.deb

# If dependencies are missing:
sudo apt-get install -f

# Run
pomodojo
```

### Universal (AppImage)

```bash
# Download AppImage
wget https://github.com/yourusername/pomodojo/releases/download/v1.0.0/PomoDojo-1.0.0.AppImage

# Make executable
chmod +x PomoDojo-1.0.0.AppImage

# Run
./PomoDojo-1.0.0.AppImage

# Optional: Move to /usr/local/bin for system-wide access
sudo mv PomoDojo-1.0.0.AppImage /usr/local/bin/pomodojo
```

### Arch Linux (AUR)

```bash
# Using yay
yay -S pomodojo

# Or manually
git clone https://aur.archlinux.org/pomodojo.git
cd pomodojo
makepkg -si
```

### System Requirements

- **OS**: Ubuntu 20.04+ / Debian 11+ / Arch Linux / Fedora 35+
- **RAM**: 100 MB
- **Disk Space**: 150 MB
- **Display**: 1024×768 minimum resolution

---

## Building from Source

### Prerequisites

- **Node.js** 16.x or later
- **npm** 8.x or later
- **Git**

### Clone and Build

```bash
# Clone repository
git clone https://github.com/yourusername/pomodojo.git
cd pomodojo

# Install dependencies
npm install

# Run in development mode
npm start

# Build for your platform
npm run build:win    # Windows
npm run build:linux  # Linux
npm run build:all    # Both platforms
```

### Build Output

Built applications are in the `dist/` folder:

**Windows:**
- `dist/win-unpacked/` - Portable version
- `dist/PomoDojo Setup 1.0.0.exe` - Installer

**Linux:**
- `dist/PomoDojo-1.0.0.AppImage` - AppImage
- `dist/pomodojo_1.0.0_amd64.deb` - Debian package

---

## Troubleshooting

### Windows Issues

#### "Windows protected your PC" message

This is Windows SmartScreen. Click "More info" → "Run anyway"

**Solution for developers**: Code sign the application

#### Application won't start

1. Check Windows Event Viewer for errors
2. Try running as Administrator
3. Install Visual C++ Redistributable:
   ```
   https://aka.ms/vs/17/release/vc_redist.x64.exe
   ```

#### DLL missing errors

Reinstall the application or install missing Visual C++ redistributables

### Linux Issues

#### AppImage won't run

```bash
# Install FUSE
sudo apt install libfuse2  # Ubuntu/Debian
sudo pacman -S fuse2       # Arch
sudo dnf install fuse      # Fedora

# Make executable
chmod +x PomoDojo-1.0.0.AppImage
```

#### Icon not showing

```bash
# Desktop file location
~/.local/share/applications/pomodojo.desktop

# Refresh icon cache
gtk-update-icon-cache ~/.local/share/icons/hicolor -f
```

#### Permission denied

```bash
# Make sure the file is executable
chmod +x PomoDojo-1.0.0.AppImage

# Check file ownership
ls -l PomoDojo-1.0.0.AppImage
```

### Build Issues

#### `npm install` fails behind corporate proxy

```bash
# Set proxy
npm config set proxy http://proxy.company.com:8080
npm config set https-proxy http://proxy.company.com:8080

# Or disable SSL verification (not recommended)
npm config set strict-ssl false
```

#### Electron binary download fails

```bash
# Manual download and cache
npm install electron --no-save --verbose

# Or set mirror
npm config set electron_mirror https://npm.taobao.org/mirrors/electron/
```

#### Build fails with "Cannot find module"

```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

### Runtime Issues

#### Audio not playing

1. Check volume slider is not at 0
2. Check system audio is working
3. Try test sound in Settings
4. Check browser console for errors (Ctrl+Shift+I)

#### Timer not counting down

1. Check DevTools console for JavaScript errors
2. Restart the application
3. Clear localStorage: DevTools → Application → Local Storage → Clear

#### Settings not saving

1. Check application has write permissions
2. Try running as administrator (Windows) or with sudo (Linux)
3. Clear localStorage and restart

---

## Uninstallation

### Windows

**Installer version:**
- Control Panel → Programs → Uninstall PomoDojo

**Portable version:**
- Delete the PomoDojo folder
- Remove desktop shortcut if created

### Linux

**DEB package:**
```bash
sudo apt remove pomodojo
```

**AppImage:**
```bash
rm ~/path/to/PomoDojo-1.0.0.AppImage
rm ~/.local/share/applications/pomodojo.desktop
```

---

## Getting Help

If you encounter issues not covered here:

1. Check [GitHub Issues](https://github.com/yourusername/pomodojo/issues)
2. Search existing issues for solutions
3. Create a new issue with:
   - Your OS and version
   - PomoDojo version
   - Steps to reproduce
   - Error messages/screenshots

---

## Next Steps

After installation:
- Read the [README](README.md) for usage instructions
- Configure your timer durations in Settings
- Choose your preferred theme
- Start your first Pomodoro! 🎯
