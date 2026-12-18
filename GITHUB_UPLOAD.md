# GitHub Upload Checklist

This document lists all files to upload to GitHub and instructions for first-time setup.

## Repository Setup

### Step 1: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `pomodojo`
3. Description: "A minimal, elegant Pomodoro timer application for Windows and Linux"
4. Visibility: Public (or Private)
5. ✅ Add README file: **NO** (we already have one)
6. ✅ Add .gitignore: **NO** (we already have one)
7. ✅ Choose license: **NO** (we already have MIT)
8. Click **Create repository**

### Step 2: Initialize Git and Push

```bash
# Navigate to project folder
cd C:\kiroprojects\pomodojo

# Initialize git (if not already done)
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: PomoDojo v1.0.0"

# Add remote (replace 'yourusername' with your GitHub username)
git remote add origin https://github.com/yourusername/pomodojo.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## Files to Upload

### ✅ Core Application Files
```
main.js              # Electron main process
preload.js           # IPC bridge
renderer.js          # UI logic and timer
index.html           # Application structure
style.css            # All styles and themes
package.json         # Dependencies and metadata
```

### ✅ Documentation Files
```
README.md            # Main documentation
QUICK_START.md       # 5-minute getting started guide
INSTALLATION.md      # Detailed installation instructions
CONTRIBUTING.md      # Contribution guidelines
CHANGELOG.md         # Version history
LICENSE              # MIT License
```

### ✅ GitHub Configuration
```
.gitignore                                    # Files to ignore
.github/workflows/build.yml                   # Automated builds
.github/ISSUE_TEMPLATE/bug_report.md         # Bug report template
.github/ISSUE_TEMPLATE/feature_request.md    # Feature request template
.github/pull_request_template.md             # PR template
```

### ❌ Files NOT to Upload (in .gitignore)
```
node_modules/        # Dependencies (too large, auto-installed)
dist/                # Build output (generated per-platform)
package-lock.json    # Lock file (can cause conflicts)
*.log                # Log files
.DS_Store           # macOS system files
Thumbs.db           # Windows thumbnails
```

## Post-Upload Configuration

### 1. Update Repository Settings

Go to your repository on GitHub → Settings:

**General:**
- Description: "A minimal, elegant Pomodoro timer for Windows and Linux"
- Topics: `pomodoro`, `timer`, `productivity`, `electron`, `desktop-app`
- Include in search: ✅ Enabled

**Features:**
- Wikis: ✅ (optional)
- Issues: ✅
- Discussions: ✅ (optional)

### 2. Update Links in Files

Replace `yourusername` with your actual GitHub username in:

**README.md:**
- Line 7: GitHub badge URL
- Line 48: Clone URL
- Line 123: Issues link
- All other GitHub links

**package.json:**
- Line 5: `homepage` URL
- Line 6-8: `repository` URL
- Line 9-10: `bugs` URL

**INSTALLATION.md:**
- All release download URLs
- Repository clone URLs

**CONTRIBUTING.md:**
- Clone instructions
- Issue/PR links

### 3. Create First Release

```bash
# Tag the first release
git tag -a v1.0.0 -m "Release version 1.0.0"
git push origin v1.0.0
```

Then on GitHub:
1. Go to Releases → Create a new release
2. Tag: `v1.0.0`
3. Title: `PomoDojo v1.0.0 - Initial Release`
4. Description: Copy from CHANGELOG.md
5. Upload built executables:
   - `PomoDojo.exe` (Windows)
   - `PomoDojo.AppImage` (Linux)
   - `pomodojo_1.0.0_amd64.deb` (Linux)

### 4. Enable GitHub Actions (Optional)

If you created `.github/workflows/build.yml`:

1. Go to Actions tab
2. Enable workflows
3. Push a commit to trigger first build
4. Artifacts will be generated automatically

## Repository Structure (After Upload)

```
pomodojo/
├── .github/
│   ├── workflows/
│   │   └── build.yml
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md
│   │   └── feature_request.md
│   └── pull_request_template.md
├── main.js
├── preload.js
├── renderer.js
├── index.html
├── style.css
├── package.json
├── README.md
├── QUICK_START.md
├── INSTALLATION.md
├── CONTRIBUTING.md
├── CHANGELOG.md
├── LICENSE
├── .gitignore
└── GITHUB_UPLOAD.md (this file - optional to upload)
```

## README Badge Setup (Optional)

Add these badges to the top of README.md:

```markdown
![Version](https://img.shields.io/github/v/release/yourusername/pomodojo)
![Downloads](https://img.shields.io/github/downloads/yourusername/pomodojo/total)
![Issues](https://img.shields.io/github/issues/yourusername/pomodojo)
![License](https://img.shields.io/github/license/yourusername/pomodojo)
![Stars](https://img.shields.io/github/stars/yourusername/pomodojo?style=social)
```

## Social Media Share Text

When sharing your project:

**Short version:**
```
Just released PomoDojo 🎯 - A minimal Pomodoro timer for Windows/Linux built with Electron. 
Features compact mode, 5 themes, and elegant bell sounds. Free & open source!
https://github.com/yourusername/pomodojo
```

**Tweet-length:**
```
PomoDojo 🎯 - Minimal Pomodoro timer with compact mode & beautiful themes. 
Free & open source for Windows/Linux! 
https://github.com/yourusername/pomodojo 
#productivity #timemanagement
```

## Next Steps After Upload

1. ✅ Verify all links work
2. ✅ Test clone and build from fresh repository
3. ✅ Create first release with binaries
4. ✅ Share on social media
5. ✅ Submit to:
   - Product Hunt
   - Hacker News
   - Reddit (r/opensource, r/productivity)
   - Alternative to (alternativeto.net)

## Support

If you need help with GitHub:
- [GitHub Docs](https://docs.github.com)
- [Git Basics](https://git-scm.com/book/en/v2/Getting-Started-Git-Basics)
- [Markdown Guide](https://guides.github.com/features/mastering-markdown/)

---

**You're ready to share PomoDojo with the world! 🚀**
