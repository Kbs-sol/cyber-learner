# CyberMastery Deployment Guide

Quick-start commands to run the training package locally.

## Prerequisites

Install required software:

```bash
# Ubuntu/Debian
sudo apt-get update
sudo apt-get install -y virtualbox vagrant docker.io docker-compose python3-pip

# macOS (Homebrew)
brew install --cask virtualbox vagrant
brew install docker docker-compose
brew install python3

# Install Python dependencies
pip3 install reportlab pwntools
```

## Initial Setup (5 minutes)

```bash
# 1. Extract package
unzip course-package.zip
cd course-package/

# 2. Complete intake form
nano intake.json
# Set your skill levels and accept ethics:
# "I_WILL_NOT_ATTACK_LIVE_SYSTEMS": true

# 3. Generate personalized learning path
python3 autopilot_pseudocode.py

# 4. Review your customized schedule
cat schedule.csv
```

## Lab Environment Setup (30-60 minutes)

```bash
# Extract and provision labs
cd labs/
./scripts/provision_all.sh

# This will:
# - Start Kali Linux VM
# - Start Metasploitable 2 VM  
# - Launch Docker containers (DVWA, WebGoat, Juice Shop)
# - Compile vulnerable binaries

# Verify environment
./scripts/validate_environment.sh
```

## Access Lab Systems

```bash
# Kali Linux (attacker machine)
cd labs/vagrant/
vagrant ssh kali

# Web applications (from host browser)
firefox http://localhost:8080  # DVWA
firefox http://localhost:8081  # WebGoat
firefox http://localhost:8082  # Juice Shop
```

## Weekly Workflow

```bash
# Monday: Check weekly schedule
python3 validate_artifacts.py ./artifacts/week1/ week1

# Daily: Complete tasks and document
cd labs/
# ... perform lab work ...
# Save artifacts to ../artifacts/weekN/

# Friday: Validate week completion
python3 validate_artifacts.py ./artifacts/week1/ week1
# Must score 70+ to proceed

# If score < 70: Automatic remediation triggered
python3 autopilot_remediate.py intake.json 65
# Outputs 3 micro-sprints to complete before Week 2
```

## Drive & Automation Setup (Optional)

```bash
# Upload to Google Drive
python3 drive_upload.py

# Configure daily reminders
# 1. Follow drive_deploy_instructions.txt
# 2. Deploy apps_script_code.js to Google Apps Script
# 3. Set up daily trigger

# Notion integration (optional)
export NOTION_TOKEN="your_token"
export NOTION_DATABASE_ID="your_db_id"
node notion_push.js
```

## Artifact Submission

```bash
# Create weekly artifact directory
mkdir -p artifacts/week1/

# Complete labs and save deliverables
# Example Week 1:
cp ~/bandit_flags.txt artifacts/week1/bandit_flags_1-10.txt
cp ~/forensics.txt artifacts/week1/forensics_report.txt

# Validate artifacts
python3 validate_artifacts.py artifacts/week1/ week1

# Output shows score and feedback
```

## Troubleshooting

```bash
# Reset entire environment
cd labs/
./scripts/reset_labs.sh

# Check VM status
vagrant global-status

# Restart specific VM
cd labs/vagrant/
vagrant reload kali

# Check Docker containers
docker ps -a
docker-compose restart

# View logs
vagrant ssh kali -c "tail -f /var/log/syslog"
docker logs cybermastery-dvwa
```

## Command Reference

All commands documented in `commands.csv`:

```bash
# Quick lookup
grep "nmap" commands.csv
grep "Web Application Security" commands.csv
```

## Progress Tracking

```bash
# Daily logging
echo "2025-10-20,Week 1 Lab A,artifacts/week1/bandit_flags.txt,85,Completed successfully" >> progress_template.csv

# View progress
column -t -s, progress_template.csv
```

## Important Notes

- ⚠️ All labs run locally - no external system testing allowed
- 🔒 Ethics acceptance required before lab provisioning
- 📅 Default schedule: Monday-Friday work, weekends free
- 🔄 Spaced repetition schedule in `spaced_repetition.csv`
- 📚 40 free resources in `resources.json`

## Support Files

- `course.pdf` - Complete curriculum documentation
- `index.html` - Offline-accessible course portal
- `one_week_sprint.pdf` - Quick-start intensive week
- `schedule.ics` - Import to calendar app
- All tools and commands in organized CSVs

## Next Steps

1. Complete intake.json
2. Run autopilot to get personalized path
3. Provision labs
4. Start Week 1 Monday
5. Submit artifacts by Friday
6. Validate and continue or remediate

For detailed information, open `index.html` in any browser.
