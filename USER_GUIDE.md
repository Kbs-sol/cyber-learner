# 📘 Cyber Trainer User Guide

## Table of Contents

1. [Getting Started](#getting-started)
2. [Onboarding Process](#onboarding-process)
3. [Dashboard Overview](#dashboard-overview)
4. [Training Scenarios](#training-scenarios)
5. [Terminal Simulator](#terminal-simulator)
6. [Progress Tracking](#progress-tracking)
7. [Tips & Best Practices](#tips--best-practices)
8. [Frequently Asked Questions](#frequently-asked-questions)

---

## Getting Started

### Installation

1. Download Cyber Trainer for your operating system
2. Run the installer:
   - **Windows**: Double-click the `.exe` installer
   - **macOS**: Open the `.dmg` file and drag to Applications
   - **Linux**: Use the AppImage or install the `.deb` package

3. Launch the application from your applications menu

### First Time Setup

The first time you launch Cyber Trainer, you'll go through a guided onboarding process. This takes approximately 3-5 minutes.

---

## Onboarding Process

### Step 1: Welcome Screen

Learn about Cyber Trainer's features:
- **Simulated Terminal**: Practice without risk
- **Guided Learning**: Step-by-step instructions
- **Gamified Progress**: XP, levels, and badges
- **Offline First**: No internet required

Click "Next" to continue.

### Step 2: How It Works

Understand the learning flow:
1. **Complete Your Profile**: Tell us about your skills
2. **Get Personalized Path**: AI generates your custom plan
3. **Practice & Master**: Complete scenarios and level up

Click "Next" to proceed.

### Step 3: Ethics & Safety Commitment

**IMPORTANT**: Before you can begin training, you must read and accept the ethics commitment.

#### What You're Agreeing To:

✅ **Allowed:**
- Using this platform for learning
- Practicing on simulated environments
- Building cybersecurity skills ethically

❌ **Never Allowed:**
- Attacking live systems without permission
- Using skills for unauthorized access
- Performing unauthorized penetration tests

Check the box "I Will Not Attack Live Systems" and click "Begin Training" to continue.

### Step 4: Skill Assessment

Complete the intake form by rating your skills (0-10 scale):

1. **Linux/Unix Experience**: Your comfort with command-line
2. **Programming Skills**: Ability to read/write C or Python
3. **Windows Internals**: Knowledge of Windows architecture
4. **Networking & Protocols**: Understanding of TCP/IP, etc.
5. **Weekly Study Time**: Hours you can dedicate per week

The system will generate a personalized learning plan based on your responses.

---

## Dashboard Overview

After onboarding, you'll see your main dashboard:

### Header Section
- **User Stats**: Level, XP, and Streak counter
- **Profile Access**: (Future feature)

### Progress Section
- **XP Progress Bar**: Shows progress to next level
- **Statistics Cards**:
  - Completed scenarios
  - Available scenarios
  - Badges earned

### Scenarios Section
- **Category Filters**: Filter by domain (All, Linux, Network, Web)
- **Scenario Cards**: Click to start training

---

## Training Scenarios

### Scenario Information

Each scenario card displays:
- **Title**: Name of the scenario
- **Description**: What you'll learn
- **Difficulty Badge**: Beginner, Intermediate, or Advanced
- **Time Estimate**: Expected completion time
- **XP Reward**: Points you'll earn
- **Learning Objectives**: Skills you'll develop
- **Status**: Locked, Available, or Completed

### Starting a Scenario

1. Click "Start Training" on any available scenario
2. Read the scenario overview
3. Follow step-by-step instructions
4. Type commands in the terminal
5. Earn XP for correct commands
6. Complete all steps to finish

### Scenario Completion

When you complete a scenario:
- Total XP is added to your profile
- Scenario marked as "Completed"
- Next scenarios may unlock
- Return to dashboard

---

## Terminal Simulator

### Interface Elements

**Terminal Header:**
- Window control buttons (visual only)
- "Simulated Terminal" title

**Terminal Body:**
- Displays command outputs
- Scrollable history
- Color-coded text (green for success, red for errors)

**Terminal Input:**
- Command prompt: `user@cyberlab:~$`
- Input field for typing commands
- "Execute" button

### Using the Terminal

#### Entering Commands

1. Type your command in the input field
2. Press Enter or click "Execute"
3. View the output in the terminal body

#### Special Commands

- **hint**: Display a hint for the current step
- **clear**: Clear the terminal screen

#### Command Feedback

**Correct Command:**
```
✅ Correct! Well done!
[Simulated output appears]
⭐ +20 XP earned!
```

**Incorrect Command:**
```
❌ Not quite right. The command is correct, but check your flags.
Type "hint" for help.
```

### Sidebar Information

While working on a scenario, the sidebar shows:
- **Current Objective**: What you need to do right now
- **Quick Commands**: Helpful shortcuts
- **Learning Objectives**: Overall goals for the scenario

---

## Progress Tracking

### XP (Experience Points)

- Earn XP by completing scenario steps correctly
- Each step awards different XP amounts
- View your total XP in the dashboard header

### Levels

- Level up every 100 XP
- Your current level is displayed prominently
- Higher levels unlock more advanced scenarios (future feature)

### Streaks

- Track consecutive days of learning
- Keep your streak alive by training daily
- Displayed with a 🔥 fire emoji

### Badges

- Earn achievements for specific accomplishments
- View your badge collection in the progress section
- Examples: "First Scenario", "Linux Master", "Week Streak"

### Completed Scenarios

- Marked with a ✓ checkmark
- Can be practiced again for review
- Counted in your completion statistics

---

## Tips & Best Practices

### For Beginners

1. **Start with Linux Fundamentals**: Build a strong foundation
2. **Read Instructions Carefully**: Each step teaches a concept
3. **Use Hints When Stuck**: No penalty for using hints
4. **Take Notes**: Write down commands you learn
5. **Practice Daily**: Build consistency with the streak system

### For Intermediate Learners

1. **Try Without Hints First**: Challenge yourself
2. **Understand Why**: Don't just memorize commands
3. **Explore Variations**: Try different flag combinations
4. **Complete Prerequisites**: Unlock advanced scenarios
5. **Review Completed Scenarios**: Reinforce learning

### For Advanced Learners

1. **Focus on Speed**: Complete scenarios efficiently
2. **Teach Others**: Explain concepts to solidify understanding
3. **Create Custom Scenarios**: Extend your learning
4. **Set Goals**: Aim for specific XP targets
5. **Master All Categories**: Become well-rounded

### General Tips

- **Read Error Messages**: They often contain the solution
- **Learn Flag Syntax**: Most tools use similar patterns
- **Understand Context**: Know when to use each command
- **Build Muscle Memory**: Repetition helps retention
- **Stay Ethical**: Remember your commitment

---

## Frequently Asked Questions

### General

**Q: Do I need internet to use Cyber Trainer?**  
A: No! Cyber Trainer is completely offline-first. All scenarios and features work without internet.

**Q: Are any real systems accessed?**  
A: Absolutely not. Everything is simulated. No network traffic, no system calls, no real targets.

**Q: Can I reset my progress?**  
A: Yes. Delete the application data folder (see README for locations) and restart the app.

**Q: How do I update the application?**  
A: Download the latest version and install it. Your progress is preserved.

### Learning

**Q: I'm stuck on a step. What should I do?**  
A: Type "hint" in the terminal for guidance. Read the error messages carefully.

**Q: Can I skip a scenario?**  
A: Some scenarios require prerequisites, but you can choose your path otherwise.

**Q: How long does it take to complete all scenarios?**  
A: Current scenarios take approximately 3-5 hours total. More are being added!

**Q: Can I repeat scenarios?**  
A: Yes! Click on completed scenarios to practice again.

### Technical

**Q: The terminal text is too small/large.**  
A: The terminal auto-fits to window size. Try resizing the window.

**Q: My XP isn't updating.**  
A: Restart the application. Your progress is saved locally.

**Q: Can I create my own scenarios?**  
A: Yes! See the README for the JSON scenario format.

**Q: Does it work on my operating system?**  
A: Cyber Trainer supports Windows 10+, macOS 10.13+, and modern Linux distributions.

### Ethics & Safety

**Q: Is it legal to use this software?**  
A: Yes! The software is educational and doesn't perform any real attacks.

**Q: Can I practice real penetration testing?**  
A: No. You need explicit written authorization to test real systems. Use legal platforms like HackTheBox, TryHackMe, etc.

**Q: What if I accidentally attack a live system?**  
A: This software cannot attack anything. All commands are simulated and contained.

---

## Getting Help

### In-App Support

- Use the "hint" command during scenarios
- Read the learning objectives carefully
- Check error messages for guidance

### External Resources

- GitHub Issues: Report bugs or request features
- Documentation: README.md for technical details
- Community: (Future) Join our Discord/Forum

---

## Keyboard Shortcuts

- **Enter**: Execute command (in terminal input)
- **Esc**: (Future) Quick access to dashboard
- **Ctrl/Cmd + ,**: (Future) Open settings

---

## What's Next?

After mastering the built-in scenarios:

1. **Create Custom Content**: Build your own scenarios
2. **Set Personal Goals**: Challenge yourself with XP targets
3. **Join CTF Platforms**: Apply skills on HackTheBox, TryHackMe
4. **Learn More**: Explore resources in the original cyber-learner documentation
5. **Give Feedback**: Help improve Cyber Trainer for everyone

---

**Remember**: Learn ethically. Practice safely. Master cybersecurity.

**Developed by VJ** | **Version 1.0.0**
