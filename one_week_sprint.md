# CyberMastery One-Week Intensive Sprint

**Ethics Statement:** All labs and resources are for lawful, defensive, and educational use only. The learner must not perform unauthorized testing against third‑party systems. Provisioning scripts will not run until the learner affirms: I_WILL_NOT_ATTACK_LIVE_SYSTEMS = true.

---

## Purpose
This sprint provides a concentrated introduction to cybersecurity fundamentals, designed to kickstart your learning journey with immediately applicable skills.

## Daily Breakdown

### **Monday: Linux & Command Line Mastery**

**Morning Session (2 hours)**
- Install VirtualBox/VMware and Kali Linux VM
- Learn 50 essential Linux commands: ls, cd, pwd, grep, find, cat, chmod, chown
- Practice file navigation and manipulation

**Afternoon Session (2 hours)**
- Complete OverTheWire Bandit levels 0-5
- Document each solution in `monday_bandit.txt`
- Study Linux file permissions: read, write, execute

**Deliverable:** `monday_commands.txt` with 50 commands and examples

---

### **Tuesday: Networking Fundamentals**

**Morning Session (2 hours)**
- OSI model and TCP/IP stack overview
- IP addressing, subnetting basics
- Practice subnetting calculations (20 problems)

**Afternoon Session (2 hours)**
- Install Wireshark
- Capture and analyze HTTP traffic
- Identify TCP handshake in packet capture

**Deliverable:** `tuesday_capture.pcapng` with analysis notes

---

### **Wednesday: Web Application Security**

**Morning Session (2 hours)**
- HTTP methods, headers, and status codes
- OWASP Top 10 overview (focus on Top 3)
- Install DVWA locally

**Afternoon Session (2 hours)**
- Practice SQL injection on DVWA
- Extract database contents
- Test XSS payloads

**Deliverable:** `wednesday_sqli.txt` documenting successful injections

---

### **Thursday: Python for Security**

**Morning Session (2 hours)**
- Python basics: variables, loops, functions
- File I/O and string manipulation
- Install Python 3 and pip

**Afternoon Session (2 hours)**
- Build a simple port scanner using socket library
- Test on localhost only
- Add basic error handling

**Deliverable:** `thursday_scanner.py` functional port scanner

---

### **Friday: Hands-On Exploitation**

**Morning Session (2 hours)**
- Install Metasploit Framework
- Learn msfconsole basics: search, use, set, exploit
- Study Metasploitable 2 VM

**Afternoon Session (3 hours)**
- Launch and exploit Metasploitable 2
- Gain shell access using known vulnerabilities
- Document exploitation steps

**Deliverable:** `friday_exploit.txt` with screenshots and methodology

---

## Sprint Success Criteria

✅ Complete all daily deliverables  
✅ Achieve hands-on experience with each domain  
✅ Build foundation for continued learning  
✅ Identify personal strengths and weaknesses  

## Tools to Install This Week

1. **Virtual Machine Platform:** VirtualBox or VMware
2. **Operating Systems:** Kali Linux, Metasploitable 2
3. **Web Security:** DVWA, Burp Suite Community
4. **Network Analysis:** Wireshark, Nmap
5. **Programming:** Python 3.9+, pip
6. **Exploitation:** Metasploit Framework

## Resources for the Week

- OverTheWire Bandit: https://overthewire.org/wargames/bandit/
- DVWA GitHub: https://github.com/digininja/DVWA
- Metasploitable 2: https://sourceforge.net/projects/metasploitable/
- Python Documentation: https://docs.python.org/3/
- OWASP Top 10: https://owasp.org/www-project-top-ten/

## Post-Sprint Action

After completing this sprint, you will:
1. Have a functional lab environment
2. Understand core security concepts
3. Be ready for the 12-week intensive program
4. Have identified learning priorities based on performance

---

**Remember:** All activities must be performed in controlled lab environments. Never test techniques on systems you don't own or have explicit permission to test.
