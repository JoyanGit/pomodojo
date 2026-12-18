# Contributing to PomoDojo

Thank you for your interest in contributing to PomoDojo! This document provides guidelines and information for contributors.

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers and help them learn
- Focus on constructive feedback
- Keep discussions professional

## How to Contribute

### Reporting Bugs

Before creating a bug report:
1. Check existing issues to avoid duplicates
2. Use the latest version of PomoDojo
3. Gather relevant information (OS, version, steps to reproduce)

When creating a bug report, include:
- **Title**: Clear, descriptive summary
- **Description**: Detailed explanation of the issue
- **Steps to Reproduce**: Numbered steps to trigger the bug
- **Expected Behavior**: What should happen
- **Actual Behavior**: What actually happens
- **Screenshots**: If applicable
- **Environment**: OS, PomoDojo version, etc.

### Suggesting Features

Feature suggestions are welcome! Include:
- **Use Case**: Why is this feature needed?
- **Proposed Solution**: How should it work?
- **Alternatives**: Other ways to achieve the same goal
- **Additional Context**: Screenshots, mockups, examples

### Pull Requests

1. **Fork** the repository
2. **Create a branch** from `main`:
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Make your changes**:
   - Follow the existing code style
   - Add comments for complex logic
   - Test thoroughly
4. **Commit** with clear messages:
   ```bash
   git commit -m "Add feature: description of what you added"
   ```
5. **Push** to your fork:
   ```bash
   git push origin feature/your-feature-name
   ```
6. **Open a Pull Request** with:
   - Clear title and description
   - Reference related issues (#123)
   - Screenshots/videos if UI changes
   - List of changes made

## Development Setup

```bash
# Clone your fork
git clone https://github.com/yourusername/pomodojo.git
cd pomodojo

# Install dependencies
npm install

# Run in development
npm start

# Build
npm run build:win   # Windows
npm run build:linux # Linux
```

## Code Style

- **JavaScript**: 
  - Use ES6+ features
  - 2-space indentation
  - Semicolons required
  - Single quotes for strings
  - Descriptive variable names (camelCase)

- **CSS**:
  - 2-space indentation
  - Use CSS custom properties for theming
  - Group related properties
  - Comment complex selectors

- **HTML**:
  - 2-space indentation
  - Semantic markup
  - Descriptive IDs and classes

## Project Structure

```
pomodojo/
├── main.js           # Electron main process (window management)
├── preload.js        # IPC bridge (security boundary)
├── renderer.js       # UI logic (timer, settings, audio)
├── index.html        # Application structure
├── style.css         # All styles and themes
└── package.json      # Dependencies and scripts
```

## Testing

Currently, PomoDojo uses manual testing. Automated tests are welcome contributions!

**Manual Test Checklist:**
- [ ] Timer counts down correctly
- [ ] Play/Pause works in both modes
- [ ] Skip advances to next session
- [ ] Reset returns to start time
- [ ] Session counter increments correctly
- [ ] All 5 themes work
- [ ] Volume slider adjusts sound
- [ ] Compact/Full mode switching
- [ ] Settings persist after restart
- [ ] Window size remembered
- [ ] Audio plays at timer completion
- [ ] Notifications appear

## Areas for Contribution

### High Priority
- Automated testing (Jest, Spectron)
- Keyboard shortcuts
- macOS support
- Performance optimization

### Medium Priority
- Statistics/analytics dashboard
- Task list integration
- Custom sound file support
- Multi-language support (i18n)

### Low Priority
- Additional themes
- Desktop widget mode
- Cloud sync for settings
- Break reminders

## Questions?

- Open a [Discussion](../../discussions) for questions
- Check existing [Issues](../../issues) for similar topics
- Read the [README](README.md) for usage information

## Recognition

Contributors will be:
- Listed in the README
- Mentioned in release notes
- Given credit in commit history

Thank you for helping make PomoDojo better! 🎯
