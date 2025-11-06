# 🛡️ Cyber Trainer - GUI-First Safe Cybersecurity Learning Platform

**Version:** 1.0.0  
**Developed by:** VJ

## Overview

Cyber Trainer is a modern, GUI-first cybersecurity training simulator that provides hands-on learning through a completely safe, simulated environment. No real systems are ever accessed - all commands and scenarios are simulated, making it perfect for beginners and advanced learners alike.

## ✨ Key Features

- **🖥️ GUI-First Experience** - No command-line configuration needed
- **💻 Simulated Terminal** - Practice real commands safely with xterm.js
- **🎯 Guided Learning** - Step-by-step scenarios with instant feedback
- **🏆 Gamification** - XP system, levels, streaks, and achievements
- **📚 Offline-First** - Works completely without internet
- **🔒 Ethics-Gated** - Mandatory commitment to ethical hacking principles
- **🎨 Dark Theme** - Professional hacker-lab aesthetic
- **🤖 AI-Powered Learning Plans** - Personalized training paths based on your skills

## 🚀 Quick Start

### Prerequisites

- Node.js 16.x or higher
- npm 7.x or higher

### Installation

1. **Download the Application**
   ```bash
   # Download the release or clone the repository
   git clone https://github.com/yourusername/cyber-trainer-gui.git
   cd cyber-trainer-gui
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Build the Application**
   ```bash
   npm run build
   ```

4. **Start the Application**
   ```bash
   npm start
   ```

### First Launch

1. **Ethics Acceptance** - Read and accept the ethics commitment
2. **Skill Assessment** - Complete the intake form with your current skill levels
3. **Training** - Begin with your personalized learning scenarios

## 📖 Learning Structure

### Built-In Scenarios

1. **Linux Fundamentals** (Beginner)
   - File navigation and manipulation
   - Permissions and ownership
   - Basic shell commands

2. **Network Scanning with Nmap** (Beginner)
   - Host discovery
   - Port scanning
   - Service detection

3. **Web Application Reconnaissance** (Intermediate)
   - HTTP headers analysis
   - Directory enumeration
   - Resource discovery

Each scenario includes:
- Clear learning objectives
- Step-by-step instructions
- Instant feedback
- XP rewards
- Simulated command outputs

## 🎮 Gamification System

- **XP (Experience Points)** - Earn XP by completing scenarios correctly
- **Levels** - Level up every 100 XP
- **Streaks** - Track consecutive days of learning
- **Badges** - Unlock achievements for milestones

## 🔒 Safety & Ethics

### What This Platform Does

✅ Simulates realistic terminal environments  
✅ Teaches real cybersecurity concepts  
✅ Provides hands-on practice safely  
✅ Builds ethical hacking skills

### What You Must NOT Do

❌ Attack or test live systems without authorization  
❌ Use skills for unauthorized access  
❌ Perform penetration tests without written permission

**Legal Notice:** All commands and scenarios are simulated. No real network traffic or system access occurs. Unauthorized computer access is illegal.

## 🛠️ Development

### Project Structure

```
cyber-trainer-gui/
├── src/
│   ├── main.ts              # Electron main process
│   ├── preload.ts           # IPC bridge
│   ├── backend/             # Backend logic modules
│   │   ├── autopilot.ts     # Learning plan generator
│   │   ├── validator.ts     # Command validation
│   │   └── scenario-manager.ts # Scenario loading
│   └── renderer/            # React frontend
│       ├── App.tsx
│       ├── pages/           # Application pages
│       └── styles/          # CSS styles
├── public/                  # Static assets
├── scenarios/               # JSON scenario definitions
└── dist/                    # Compiled output
```

### Available Scripts

```bash
npm start          # Start the application
npm run build      # Build TypeScript + Webpack
npm run dev        # Development mode with watch
npm run package    # Package for current platform
npm run package:all # Package for all platforms
```

### Adding Custom Scenarios

Create a JSON file in the `scenarios/` directory:

```json
{
  "id": "custom-scenario-1",
  "title": "My Custom Scenario",
  "category": "Custom Category",
  "difficulty": "beginner",
  "description": "Learn something new",
  "learningObjectives": ["Objective 1", "Objective 2"],
  "estimatedMinutes": 15,
  "totalXP": 100,
  "steps": [
    {
      "id": 1,
      "instruction": "Do something",
      "expectedCommand": ["command1", "command2"],
      "hint": "Try command1",
      "simulatedOutput": "Output text",
      "xpReward": 20
    }
  ]
}
```

## 🖥️ System Requirements

### Minimum Requirements

- **OS:** Windows 10, macOS 10.13+, or Linux (Ubuntu 18.04+)
- **RAM:** 2GB
- **Disk Space:** 500MB
- **Display:** 1024x768 minimum

### Recommended Requirements

- **OS:** Windows 11, macOS 12+, or Linux (Ubuntu 22.04+)
- **RAM:** 4GB
- **Disk Space:** 1GB
- **Display:** 1920x1080 or higher

## 📦 Packaging for Distribution

### Cross-Platform Builds

```bash
# Package for current platform
npm run package

# Package for all platforms (requires build environment setup)
npm run package:all
```

Output will be in the `release/` directory.

### Platform-Specific Notes

**Linux:**
- AppImage and .deb packages generated
- Tested on Ubuntu 20.04+, Debian 11+

**Windows:**
- NSIS installer generated
- Tested on Windows 10 and Windows 11

**macOS:**
- DMG package generated
- Requires code signing for distribution (optional for personal use)

## 🔍 Troubleshooting

### Application Won't Start

1. Ensure Node.js and npm are installed correctly
2. Delete `node_modules` and run `npm install` again
3. Check that no firewall is blocking the application

### Terminal Display Issues

1. Try resizing the window
2. Clear the terminal with the "clear" command
3. Restart the application

### Data Reset

User data is stored locally in:
- **Windows:** `%APPDATA%\cyber-trainer-gui`
- **macOS:** `~/Library/Application Support/cyber-trainer-gui`
- **Linux:** `~/.config/cyber-trainer-gui`

Delete this directory to reset all progress and settings.

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📜 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 About the Developer

**VJ** - Passionate about cybersecurity education and making ethical hacking accessible to everyone through safe, simulated environments.

## 🙏 Acknowledgments

- Original cyber-learner project by Kbs-sol
- xterm.js for terminal emulation
- Electron framework
- React ecosystem
- The cybersecurity education community

## 📞 Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Email: support@cybertrainer.local (fictional for this demo)

---

**Remember:** All commands are simulated. Learn ethically. Never attack systems without authorization.

**Version:** 1.0.0 | **Developed by VJ** | **Offline Cyber Training Platform**
