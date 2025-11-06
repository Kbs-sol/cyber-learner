# 🚀 Cyber Trainer - Installation Guide

## Quick Install (From Source)

### Prerequisites
- Node.js 16.x or higher
- npm 7.x or higher
- Git (optional, for cloning)

### Installation Steps

1. **Extract the Archive**
   ```bash
   tar -xzf cyber-trainer-gui-v1.0.0.tar.gz
   cd cyber-trainer-gui
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```
   
   This may take 3-5 minutes depending on your connection.

3. **Build the Application**
   ```bash
   npm run build
   ```
   
   This compiles TypeScript and bundles the React app.

4. **Start the Application**
   ```bash
   npm start
   ```
   
   The Cyber Trainer window will open automatically.

### First Run

On first launch, you'll:
1. See the onboarding wizard (3 steps)
2. Accept the ethics commitment
3. Complete the skill assessment form
4. Begin your personalized cybersecurity training!

---

## Building Packages (Optional)

### For Linux

#### AppImage (Portable)
```bash
npm run package
```

Output: `release/Cyber Trainer-1.0.0.AppImage`

#### Debian Package
```bash
npm run package
```

Output: `release/cyber-trainer_1.0.0_amd64.deb`

**Install**:
```bash
sudo dpkg -i release/cyber-trainer_1.0.0_amd64.deb
```

### For Windows (Requires Windows or Wine)

```bash
npm run package
```

Output: `release/Cyber Trainer Setup 1.0.0.exe`

### For macOS (Requires macOS)

```bash
npm run package
```

Output: `release/Cyber Trainer-1.0.0.dmg`

### For All Platforms

```bash
npm run package:all
```

**Note**: Building for all platforms requires appropriate build environments or Docker with electron-builder multi-platform support.

---

## Troubleshooting

### "Cannot find module" errors
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build fails with TypeScript errors
```bash
npx tsc --noEmit
```

Check output for specific errors.

### Application won't start
1. Check Node.js version: `node --version` (should be 16+)
2. Check for port conflicts
3. Try deleting data directory and restarting

### Performance issues
- Minimum 2GB RAM recommended
- Close other Electron apps
- Disable hardware acceleration (Settings → Advanced)

---

## System Requirements

### Minimum
- **OS**: Windows 10, macOS 10.13+, Linux (Ubuntu 18.04+)
- **RAM**: 2GB
- **Disk**: 500MB
- **Display**: 1024x768

### Recommended
- **OS**: Windows 11, macOS 12+, Linux (Ubuntu 22.04+)
- **RAM**: 4GB
- **Disk**: 1GB
- **Display**: 1920x1080

---

## Data Location

User data is stored locally:

- **Linux**: `~/.config/cyber-trainer-gui/`
- **Windows**: `%APPDATA%\cyber-trainer-gui\`
- **macOS**: `~/Library/Application Support/cyber-trainer-gui/`

To reset all progress, delete this directory.

---

## Getting Help

- **README.md**: General information
- **USER_GUIDE.md**: How to use Cyber Trainer
- **GitHub Issues**: Report bugs or request features

---

**Developed by VJ** | **Version 1.0.0** | **Offline Cyber Training Platform**
