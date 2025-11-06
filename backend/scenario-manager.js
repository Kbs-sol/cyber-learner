"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.ScenarioManager = void 0;
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
class ScenarioManager {
    constructor() {
        this.scenarios = new Map();
        // Path to scenarios directory
        this.scenariosPath = path.join(__dirname, '../../scenarios');
        this.loadScenarios();
    }
    loadScenarios() {
        // Load built-in scenarios
        this.loadBuiltInScenarios();
        // Try to load custom scenarios from file system
        try {
            if (fs.existsSync(this.scenariosPath)) {
                const files = fs.readdirSync(this.scenariosPath);
                files.forEach(file => {
                    if (file.endsWith('.json')) {
                        const filePath = path.join(this.scenariosPath, file);
                        const scenarioData = JSON.parse(fs.readFileSync(filePath, 'utf8'));
                        this.scenarios.set(scenarioData.id, scenarioData);
                    }
                });
            }
        }
        catch (error) {
            console.error('Error loading custom scenarios:', error);
        }
    }
    loadBuiltInScenarios() {
        // Built-in scenarios
        const builtInScenarios = [
            {
                id: 'linux-basics-1',
                title: 'Linux Command Line Fundamentals',
                category: 'Linux Fundamentals',
                difficulty: 'beginner',
                description: 'Learn essential Linux commands for file navigation and manipulation',
                learningObjectives: [
                    'Navigate the Linux filesystem',
                    'List files and directories',
                    'View file contents',
                    'Understand file permissions'
                ],
                estimatedMinutes: 15,
                totalXP: 100,
                steps: [
                    {
                        id: 1,
                        instruction: 'List all files in the current directory including hidden files. Use the appropriate flags.',
                        expectedCommand: ['ls -la', 'ls -al', 'ls -a -l'],
                        hint: 'Remember: -a shows hidden files, -l shows detailed list',
                        simulatedOutput: `total 24
drwxr-xr-x 4 user user 4096 Nov  5 10:30 .
drwxr-xr-x 3 user user 4096 Nov  5 09:15 ..
-rw-r--r-- 1 user user  220 Nov  5 09:15 .bash_logout
-rw-r--r-- 1 user user 3526 Nov  5 09:15 .bashrc
drwxr-xr-x 2 user user 4096 Nov  5 10:30 Documents
-rw-r--r-- 1 user user  807 Nov  5 09:15 .profile`,
                        xpReward: 20
                    },
                    {
                        id: 2,
                        instruction: 'Change to the Documents directory',
                        expectedCommand: ['cd Documents', 'cd ./Documents'],
                        hint: 'Use "cd" followed by the directory name',
                        simulatedOutput: `user@cyberlab:~/Documents$`,
                        xpReward: 15
                    },
                    {
                        id: 3,
                        instruction: 'Display the contents of a file named "readme.txt" in the current directory',
                        expectedCommand: ['cat readme.txt', 'cat ./readme.txt'],
                        hint: 'Use "cat" command to display file contents',
                        simulatedOutput: `Welcome to the Cyber Training Lab!
This is a simulated environment for safe cybersecurity learning.
Remember: I_WILL_NOT_ATTACK_LIVE_SYSTEMS`,
                        xpReward: 15
                    },
                    {
                        id: 4,
                        instruction: 'Find the current working directory path',
                        expectedCommand: ['pwd'],
                        hint: 'The command is short: "print working directory"',
                        simulatedOutput: `/home/user/Documents`,
                        xpReward: 10
                    },
                    {
                        id: 5,
                        instruction: 'Return to your home directory',
                        expectedCommand: ['cd ~', 'cd', 'cd $HOME'],
                        hint: 'Use "cd" with no arguments, or "cd ~"',
                        simulatedOutput: `user@cyberlab:~$`,
                        xpReward: 10
                    },
                    {
                        id: 6,
                        instruction: 'Create a new directory called "practice"',
                        expectedCommand: ['mkdir practice', 'mkdir ./practice'],
                        hint: 'Use "mkdir" command',
                        simulatedOutput: `Directory created: practice/`,
                        xpReward: 15
                    },
                    {
                        id: 7,
                        instruction: 'View the permissions of all files in the current directory',
                        expectedCommand: ['ls -l', 'ls -la', 'ls -al'],
                        hint: 'Use ls with the long format flag',
                        simulatedOutput: `total 20
drwxr-xr-x 2 user user 4096 Nov  5 10:35 Documents
drwxr-xr-x 2 user user 4096 Nov  5 10:40 practice
-rw-r--r-- 1 user user  150 Nov  5 09:15 readme.txt`,
                        xpReward: 15
                    }
                ]
            },
            {
                id: 'nmap-basics-1',
                title: 'Network Scanning with Nmap',
                category: 'Network Security',
                difficulty: 'beginner',
                description: 'Learn to use Nmap for network discovery and port scanning in a simulated environment',
                learningObjectives: [
                    'Understand basic nmap syntax',
                    'Perform host discovery',
                    'Scan for open ports',
                    'Identify services and versions'
                ],
                estimatedMinutes: 20,
                totalXP: 150,
                prerequisiteScenarios: ['linux-basics-1'],
                steps: [
                    {
                        id: 1,
                        instruction: 'Perform a basic ping scan to check if host 192.168.1.100 is alive',
                        expectedCommand: ['nmap -sn 192.168.1.100', 'nmap -sP 192.168.1.100'],
                        hint: 'Use the -sn flag for ping scan (no port scan)',
                        simulatedOutput: `Starting Nmap 7.94 ( https://nmap.org )
Nmap scan report for target.local (192.168.1.100)
Host is up (0.00045s latency).
Nmap done: 1 IP address (1 host up) scanned in 0.15 seconds`,
                        xpReward: 25
                    },
                    {
                        id: 2,
                        instruction: 'Scan the most common 1000 ports on 192.168.1.100',
                        expectedCommand: ['nmap 192.168.1.100', 'nmap -F 192.168.1.100'],
                        hint: 'Just use nmap followed by the IP address for default scan',
                        simulatedOutput: `Starting Nmap 7.94 ( https://nmap.org )
Nmap scan report for target.local (192.168.1.100)
Host is up (0.00023s latency).
Not shown: 996 closed ports
PORT     STATE SERVICE
22/tcp   open  ssh
80/tcp   open  http
443/tcp  open  https
3306/tcp open  mysql

Nmap done: 1 IP address (1 host up) scanned in 2.41 seconds`,
                        xpReward: 30
                    },
                    {
                        id: 3,
                        instruction: 'Perform a service version detection scan on port 80 of 192.168.1.100',
                        expectedCommand: ['nmap -sV -p 80 192.168.1.100', 'nmap -p 80 -sV 192.168.1.100'],
                        hint: 'Use -sV for version detection and -p to specify port',
                        simulatedOutput: `Starting Nmap 7.94 ( https://nmap.org )
Nmap scan report for target.local (192.168.1.100)
Host is up (0.00018s latency).

PORT   STATE SERVICE VERSION
80/tcp open  http    Apache httpd 2.4.41 ((Ubuntu))

Service detection performed. Please report any incorrect results at https://nmap.org/submit/
Nmap done: 1 IP address (1 host up) scanned in 6.82 seconds`,
                        xpReward: 35
                    },
                    {
                        id: 4,
                        instruction: 'Run a comprehensive scan with OS detection, version detection, and default scripts on 192.168.1.100',
                        expectedCommand: ['nmap -A 192.168.1.100', 'nmap -sV -sC -O 192.168.1.100'],
                        hint: 'Use the -A flag for aggressive scan (combines multiple options)',
                        simulatedOutput: `Starting Nmap 7.94 ( https://nmap.org )
Nmap scan report for target.local (192.168.1.100)
Host is up (0.00031s latency).
Not shown: 996 closed ports
PORT     STATE SERVICE  VERSION
22/tcp   open  ssh      OpenSSH 8.2p1 Ubuntu 4ubuntu0.5
80/tcp   open  http     Apache httpd 2.4.41 ((Ubuntu))
|_http-title: Welcome to target.local
443/tcp  open  ssl/http Apache httpd 2.4.41 ((Ubuntu))
3306/tcp open  mysql    MySQL 5.7.39-0ubuntu0.18.04.2

OS details: Linux 4.15 - 5.6
Network Distance: 1 hop

Nmap done: 1 IP address (1 host up) scanned in 18.76 seconds`,
                        xpReward: 40
                    },
                    {
                        id: 5,
                        instruction: 'Scan for all 65535 ports on 192.168.1.100 (this is a quick simulated scan)',
                        expectedCommand: ['nmap -p- 192.168.1.100', 'nmap -p 1-65535 192.168.1.100'],
                        hint: 'Use -p- to scan all ports',
                        simulatedOutput: `Starting Nmap 7.94 ( https://nmap.org )
Nmap scan report for target.local (192.168.1.100)
Host is up (0.00029s latency).
Not shown: 65531 closed ports
PORT      STATE SERVICE
22/tcp    open  ssh
80/tcp    open  http
443/tcp   open  https
3306/tcp  open  mysql
8080/tcp  open  http-proxy

Nmap done: 1 IP address (1 host up) scanned in 4.92 seconds`,
                        xpReward: 20
                    }
                ]
            },
            {
                id: 'web-recon-1',
                title: 'Web Application Reconnaissance',
                category: 'Web Application Security',
                difficulty: 'intermediate',
                description: 'Learn techniques for gathering information about web applications',
                learningObjectives: [
                    'Use curl to interact with web servers',
                    'Enumerate directories and files',
                    'Identify technologies used',
                    'Find hidden resources'
                ],
                estimatedMinutes: 25,
                totalXP: 200,
                prerequisiteScenarios: ['linux-basics-1'],
                steps: [
                    {
                        id: 1,
                        instruction: 'Use curl to fetch the headers of http://vulnerable-app.local',
                        expectedCommand: ['curl -I http://vulnerable-app.local', 'curl --head http://vulnerable-app.local'],
                        hint: 'Use the -I flag to fetch headers only',
                        simulatedOutput: `HTTP/1.1 200 OK
Date: Tue, 05 Nov 2024 10:45:23 GMT
Server: Apache/2.4.41 (Ubuntu)
X-Powered-By: PHP/7.4.3
Content-Type: text/html; charset=UTF-8`,
                        xpReward: 30
                    },
                    {
                        id: 2,
                        instruction: 'Check if the /admin directory exists on http://vulnerable-app.local',
                        expectedCommand: ['curl http://vulnerable-app.local/admin', 'curl -I http://vulnerable-app.local/admin'],
                        hint: 'Just append /admin to the URL',
                        simulatedOutput: `HTTP/1.1 403 Forbidden
Date: Tue, 05 Nov 2024 10:46:15 GMT
Server: Apache/2.4.41 (Ubuntu)
Content-Type: text/html; charset=UTF-8

Access Denied`,
                        xpReward: 25
                    },
                    {
                        id: 3,
                        instruction: 'Fetch the robots.txt file from http://vulnerable-app.local',
                        expectedCommand: ['curl http://vulnerable-app.local/robots.txt', 'curl -s http://vulnerable-app.local/robots.txt'],
                        hint: 'robots.txt is usually at the root of the website',
                        simulatedOutput: `User-agent: *
Disallow: /admin/
Disallow: /backup/
Disallow: /private/
Disallow: /config.php
Allow: /`,
                        xpReward: 35
                    },
                    {
                        id: 4,
                        instruction: 'Use curl to check for the /backup/ directory mentioned in robots.txt',
                        expectedCommand: ['curl http://vulnerable-app.local/backup/', 'curl -I http://vulnerable-app.local/backup/'],
                        hint: 'Check the /backup/ path',
                        simulatedOutput: `HTTP/1.1 200 OK
Date: Tue, 05 Nov 2024 10:47:30 GMT

Directory listing:
- database_backup.sql
- site_backup.tar.gz
- config_old.php`,
                        xpReward: 40
                    },
                    {
                        id: 5,
                        instruction: 'Download the database_backup.sql file using curl',
                        expectedCommand: ['curl -O http://vulnerable-app.local/backup/database_backup.sql', 'curl http://vulnerable-app.local/backup/database_backup.sql -o database_backup.sql'],
                        hint: 'Use -O flag to save with original filename, or -o to specify name',
                        simulatedOutput: `  % Total    % Received % Xferd  Average Speed   Time    Time     Time  Current
                                 Dload  Upload   Total   Spent    Left  Speed
100  2048  100  2048    0     0  65536      0 --:--:-- --:--:-- --:--:-- 65536

File saved: database_backup.sql
Contains: User credentials and database schema`,
                        xpReward: 40
                    },
                    {
                        id: 6,
                        instruction: 'Send a POST request to http://vulnerable-app.local/api with data: {"action":"test"}',
                        expectedCommand: [
                            'curl -X POST http://vulnerable-app.local/api -d \'{"action":"test"}\'',
                            'curl -X POST -d \'{"action":"test"}\' http://vulnerable-app.local/api'
                        ],
                        hint: 'Use -X POST for POST request and -d for data',
                        simulatedOutput: `{"status":"success","message":"API endpoint active","version":"1.0"}`,
                        xpReward: 30
                    }
                ]
            }
        ];
        builtInScenarios.forEach(scenario => {
            this.scenarios.set(scenario.id, scenario);
        });
    }
    async getAllScenarios() {
        return Array.from(this.scenarios.values());
    }
    async getScenarioById(scenarioId) {
        return this.scenarios.get(scenarioId) || null;
    }
    async validateCommand(scenarioId, command, stepNumber) {
        const scenario = this.scenarios.get(scenarioId);
        if (!scenario) {
            return { correct: false, message: 'Scenario not found' };
        }
        const step = scenario.steps.find(s => s.id === stepNumber);
        if (!step) {
            return { correct: false, message: 'Step not found' };
        }
        if (!step.expectedCommand) {
            return { correct: true, message: 'No validation for this step', simulatedOutput: step.simulatedOutput };
        }
        // Check if command matches any expected pattern
        const normalizedCommand = command.trim().toLowerCase();
        const matches = step.expectedCommand.some(expected => this.commandMatches(normalizedCommand, expected.toLowerCase()));
        if (matches) {
            return {
                correct: true,
                message: '✅ Correct! Well done!',
                simulatedOutput: step.simulatedOutput,
                xpReward: step.xpReward
            };
        }
        else {
            // Provide helpful feedback
            let message = '❌ Not quite right. ';
            // Check if they got the base command correct
            const userBaseCommand = normalizedCommand.split(/\s+/)[0];
            const expectedBaseCommand = step.expectedCommand[0].toLowerCase().split(/\s+/)[0];
            if (userBaseCommand === expectedBaseCommand) {
                message += 'The command is correct, but check your flags and arguments.';
            }
            else {
                message += `Expected command: ${expectedBaseCommand}`;
            }
            return {
                correct: false,
                message,
                hint: step.hint
            };
        }
    }
    commandMatches(userCommand, expectedPattern) {
        const userParts = userCommand.split(/\s+/);
        const expectedParts = expectedPattern.split(/\s+/);
        // Check if main command matches
        if (userParts[0] !== expectedParts[0]) {
            return false;
        }
        // Check if all expected parts are present (order-agnostic for flags)
        for (let i = 1; i < expectedParts.length; i++) {
            const part = expectedParts[i];
            if (!userParts.includes(part)) {
                return false;
            }
        }
        return true;
    }
}
exports.ScenarioManager = ScenarioManager;
