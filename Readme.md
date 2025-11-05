# CyberMastery Training Package - User Guide

## 📦 Package Location

**Google Drive Folder:** `47-CyberMastery`  
**Main File:** `course-package.zip` (63 KB)  
**SHA256:** `e293ec094616f9995bf245abba24b65bceb15a61b4511e4127a2ea14fb48d086`

---

## 🎯 What You Received

A complete, outcome-guaranteed cybersecurity mastery training system with:

### ✅ Core Training Materials
- **course.pdf** - 30+ page comprehensive curriculum (A4 printable, 80-word summary on first page)
- **index.html** - Beautiful single-file offline portal (open in any browser)
- **one_week_sprint.md** - Quick-start 1-week intensive kickoff guide

### ✅ Lab Environment (100% Local)
- **labs.zip** containing:
  - Vagrant files for Kali Linux + Metasploitable 2 VMs
  - Docker containers (DVWA, WebGoat, Juice Shop)
  - Vulnerable C binaries with source code
  - Automation scripts for provisioning and validation

### ✅ Scheduling & Planning
- **schedule.csv** - Complete 12-week intensive schedule (Monday-Friday tasks)
- **schedule.ics** - Import into Google Calendar, Outlook, Apple Calendar
- **spaced_repetition.csv** - Concept review schedule (1, 3, 7, 14, 30 days)

### ✅ Resources & Reference
- **resources.json** - 40 vetted free platforms (OverTheWire, HackTheBox, TryHackMe, etc.)
- **commands.csv** - 95+ commands mapped to security domains

### ✅ Personalization Engine
- **intake.json** - 5-question skill assessment form
- **autopilot_pseudocode.py** - SWOT analysis generator
  - Creates personalized learning path based on your skills
  - Identifies fasttrack opportunities or remediation needs

### ✅ Validation & Enforcement
- **validate_artifacts.py** - Automated scoring against rubrics
  - Checks file existence, format, content, flags
  - Returns JSON score report
  - Passing threshold: 70/100
- **Penalty modes** (optional, require consent):
  - self_lock.sh - Material lockout for missed tasks
  - reduction.csv - Score penalties
  - public_record.sh - Accountability logging

### ✅ Automation Scripts
- **drive_upload.py** - Google Drive integration
- **apps_script_code.js** - Daily email reminders (Mon-Fri only)
- **notion_push.js** - Notion database sync
- **drive_deploy_instructions.txt** - OAuth setup guide

---

## 🚀 How to Start (5-Step Quick Launch)

### Step 1: Download & Extract
```bash
# Download from Drive folder: 47-CyberMastery/course-package.zip
unzip course-package.zip
cd course-package/
```

### Step 2: Complete Intake Form
```bash
# Open intake.json in any text editor
nano intake.json

# Fill in your skill levels (0-10 scale):
# - linux_exp: Your Linux/Unix command-line experience
# - prog_skill: C/Python programming capability
# - windows_internals: Windows internals knowledge
# - networking: TCP/IP and protocols understanding
# - weekly_hours: Hours available per week (7-40)

# CRITICAL: Accept ethics statement
"I_WILL_NOT_ATTACK_LIVE_SYSTEMS": true  # Change from false to true
```

### Step 3: Generate Your Personalized Path
```bash
python3 autopilot_pseudocode.py
# Outputs your SWOT analysis and customized schedule
```

### Step 4: Provision Lab Environment (30-60 min)
```bash
unzip labs.zip
cd labs/

# One-command setup (requires VirtualBox, Vagrant, Docker)
./scripts/provision_all.sh

# Verify everything works
./scripts/validate_environment.sh
```

### Step 5: Begin Week 1
```bash
# Open schedule.csv to see Week 1 tasks
# Start Monday: Linux command-line basics
# Complete daily tasks Mon-Fri
# Submit artifacts by Friday
```

---

## 📅 Your Learning Journey

### Week-by-Week Breakdown

| Week | Domain Focus | Hours | Key Deliverable |
|------|-------------|-------|-----------------|
| 1 | Linux Fundamentals | 12 | forensics_report.txt |
| 2 | Networking Basics | 12 | recon_report.pdf |
| 3 | Web App Security | 13 | webgoat_completions.json |
| 4 | Python Scripting | 13 | custom_fuzzer.py |
| 5 | Ethical Hacking | 13 | pwned_proof.txt |
| **6** | **MID-COURSE CAPSTONE** | **18** | **midterm_report.pdf** |
| 7 | Binary Exploitation | 13 | bypass_canary.py |
| 8 | Reverse Engineering | 13 | ctf_writeup.md |
| 9 | Malware Analysis | 13 | malware_report.pdf |
| 10 | Advanced Exploitation | 13 | advanced_pwn.py |
| 11 | Secure Coding | 13 | secure_app.zip |
| **12** | **FINAL CAPSTONE** | **26** | **final_report.pdf** |

### Daily Workflow (Mon-Fri)

**Morning (2-3 hours):**
- Read learning materials
- Watch tutorial videos from resources.json
- Complete concept exercises

**Afternoon (2-3 hours):**
- Hands-on lab work
- Exploit vulnerabilities
- Document findings

**Evening (30 min):**
- Log progress in progress_template.csv
- Review spaced repetition concepts
- Prepare for next day

**Weekends:** FREE (no scheduled tasks by default)

---

## 🔒 Ethics & Safety

### MANDATORY Ethics Acceptance

Before ANY lab provisioning:
```json
"I_WILL_NOT_ATTACK_LIVE_SYSTEMS": true
```

This means:
- ✅ Test on provided VMs and containers only
- ✅ Use external CTF platforms (legally authorized)
- ✅ Practice on systems you own
- ❌ NEVER test on third-party systems without written permission
- ❌ NEVER use techniques for unauthorized access
- ❌ NEVER expose vulnerable labs to external networks

### Lab Safety
All labs run **100% locally**:
- VMs on isolated host-only networks
- Docker containers on private bridge
- No internet exposure required
- Rollback scripts included

---

## 📊 Validation & Progression

### Weekly Artifact Submission

```bash
# Create artifact directory
mkdir -p artifacts/week1/

# Complete labs and save deliverables
cp ~/bandit_flags.txt artifacts/week1/bandit_flags_1-10.txt
cp ~/forensics.txt artifacts/week1/forensics_report.txt
# ... (see schedule.csv for full list)

# Validate
python3 validate_artifacts.py artifacts/week1/ week1
```

### Scoring System
- **70-100:** Pass, proceed to next week
- **50-69:** Remediation required (3 micro-sprints inserted)
- **<50:** Critical gap, intensive remediation

### Automatic Remediation
If score < 70:
1. **Progression blocked** until remediation complete
2. **3 micro-sprints generated**:
   - Sprint 1: Concept review (2-6 hrs)
   - Sprint 2: Guided practice (3-8 hrs)
   - Sprint 3: Assessment retry (2-4 hrs)
3. **Delay added** to schedule (2-5 days)

---

## 🛠️ Lab Access Points

### Virtual Machines (Vagrant)
```bash
cd labs/vagrant/

# Access Kali Linux (attacker)
vagrant ssh kali

# Inside Kali:
# - All pentesting tools pre-installed
# - Access Metasploitable at 192.168.56.101
# - Complete weekly labs
```

### Web Applications (Docker)
From your host browser:
- **DVWA:** http://localhost:8080 (admin/password)
- **WebGoat:** http://localhost:8081/WebGoat
- **Juice Shop:** http://localhost:8082

### Vulnerable Binaries
```bash
# Inside Kali VM
cd /opt/binaries/

# Compile with no protections
make vulnerable

# Exploit buffer overflow
./vuln1 $(python3 -c 'print("A"*100)')

# Compile with NX protection
make nx-protected
```

---

## 📚 Resource Library (40 Platforms)

Access via `resources.json` - all free and legal:

**Beginner-Friendly:**
- OverTheWire: Bandit
- PicoCTF
- TryHackMe
- SANS Cyber Aces

**Intermediate:**
- HackTheBox Academy
- Burp Suite Academy
- Exploit Education
- VulnHub

**Advanced:**
- pwn.college
- ROP Emporium
- Cryptopals
- CTFtime

**All resources confirmed:**
- ✅ Free tier available
- ✅ Lawful lab targets only
- ✅ No unauthorized testing

---

## 🤖 Optional Automation

### Google Apps Script (Daily Reminders)
1. Follow `drive_deploy_instructions.txt`
2. Deploy `apps_script_code.js`
3. Receive daily emails Mon-Fri at 9 AM
4. Weekend reminders OFF by default

### Notion Integration (Task Tracking)
```bash
export NOTION_TOKEN="your_integration_token"
export NOTION_DATABASE_ID="your_database_id"
node notion_push.js
```

Syncs daily tasks automatically.

---

## 🎓 Capstone Projects

### Mid-Course Capstone (Week 6)
**Project:** 3-Host Local Penetration Test  
**Duration:** 8 hours  
**Deliverable:** midterm_report.pdf (15-25 pages)

**Requirements:**
- Exploit vulnerabilities on 3 VMs
- Pivot between systems
- Achieve root on all hosts
- Extract flags
- Document full methodology

### Final Capstone (Week 12)
**Project:** Full Exploitation Chain + Remediation  
**Duration:** 16 hours  
**Deliverable:** final_report.pdf (30-50 pages)

**Requirements:**
- Comprehensive environment assessment
- Minimum 10 distinct vulnerabilities
- Custom exploit development
- Privilege escalation
- Persistent access demonstration
- Professional remediation guidance

---

## 🆘 Troubleshooting

### VMs Won't Start
```bash
# Check virtualization enabled
vagrant global-status

# Destroy and recreate
vagrant destroy -f
vagrant up
```

### Docker Containers Unreachable
```bash
# Restart containers
docker-compose down
docker-compose up -d

# Check status
docker ps -a
```

### "Ethics Not Accepted" Error
Edit `intake.json`:
```json
"I_WILL_NOT_ATTACK_LIVE_SYSTEMS": true
```

### Reset Everything
```bash
cd labs/
./scripts/reset_labs.sh
# Confirms before destroying all environments
```

---

## 📈 Success Metrics

Upon completion, you will have:

✅ **12 weeks** of documented hands-on training  
✅ **80+ hours** of practical lab experience  
✅ **2 capstone projects** (professional-grade reports)  
✅ **Portfolio** of security assessments  
✅ **Operational capability** in:
   - Penetration testing
   - Web application security
   - Binary exploitation
   - Malware analysis
   - Secure coding

---

## 📞 Support & Documentation

### Primary Documentation
1. **course.pdf** - Complete curriculum details
2. **index.html** - Offline portal (open in browser)
3. **deploy_readme.md** - CLI quick reference

### File Reference
- **manifest.txt** - Complete file list with checksums
- **commands.csv** - Quick command lookup
- **spaced_repetition.csv** - Review schedule

### Getting Unstuck
1. Check relevant README in labs/
2. Review course.pdf section for current week
3. Consult resources.json for additional tutorials
4. Review penalty_modes/ if using enforcement

---

## ⚡ Quick Command Reference

```bash
# Setup
unzip course-package.zip && cd course-package/
python3 autopilot_remediate.py intake.json 100

# Labs
cd labs/ && ./scripts/provision_all.sh
./scripts/validate_environment.sh

# Weekly workflow
mkdir -p artifacts/week1/
# ... complete labs ...
python3 validate_artifacts.py artifacts/week1/ week1

# Reset
cd labs/ && ./scripts/reset_labs.sh
```

---

## 🎯 Your Next 3 Actions

1. **Extract package** and open `index.html` in browser
2. **Complete `intake.json`** with your skills and ethics acceptance
3. **Run autopilot** to see your personalized path

Then follow `deploy_readme.md` for lab setup.

---

**Generated:** 2025-10-17  
**Learner ID:** 47  
**Package:** course-package.zip (SHA256: e293ec094616f9995bf245abba24b65bceb15a61b4511e4127a2ea14fb48d086)  
**Location:** Google Drive → 47-CyberMastery/

**Good luck on your cybersecurity mastery journey!** 🛡️🔒💻
