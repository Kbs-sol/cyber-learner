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
const react_1 = __importStar(require("react"));
const xterm_1 = require("xterm");
const xterm_addon_fit_1 = require("xterm-addon-fit");
require("xterm/css/xterm.css");
require("./ScenarioRunner.css");
const ScenarioRunner = ({ scenarioId, onComplete, onBack }) => {
    const [scenario, setScenario] = (0, react_1.useState)(null);
    const [currentStep, setCurrentStep] = (0, react_1.useState)(0);
    const [earnedXP, setEarnedXP] = (0, react_1.useState)(0);
    const [commandInput, setCommandInput] = (0, react_1.useState)('');
    const [showHint, setShowHint] = (0, react_1.useState)(false);
    const terminalRef = (0, react_1.useRef)(null);
    const terminal = (0, react_1.useRef)(null);
    const fitAddon = (0, react_1.useRef)(null);
    (0, react_1.useEffect)(() => {
        loadScenario();
        initTerminal();
        return () => {
            if (terminal.current) {
                terminal.current.dispose();
            }
        };
    }, []);
    const loadScenario = async () => {
        try {
            const result = await window.electronAPI.scenarios.getById(scenarioId);
            if (result.success && result.data) {
                setScenario(result.data);
                writeToTerminal(`Welcome to: ${result.data.title}\n\n`, 'info');
                writeToTerminal(`${result.data.description}\n\n`, 'info');
                writeToTerminal('Type commands to complete each step. Type "hint" for help.\n\n', 'muted');
                displayCurrentStep(result.data.steps[0]);
            }
        }
        catch (error) {
            console.error('Error loading scenario:', error);
        }
    };
    const initTerminal = () => {
        if (!terminalRef.current)
            return;
        terminal.current = new xterm_1.Terminal({
            cursorBlink: true,
            cursorStyle: 'block',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 14,
            theme: {
                background: '#000000',
                foreground: '#00ff88',
                cursor: '#00ff88',
                black: '#000000',
                red: '#ff4757',
                green: '#00ff88',
                yellow: '#ffa502',
                blue: '#00d4ff',
                magenta: '#a29bfe',
                cyan: '#00d4ff',
                white: '#e0e0e0'
            },
            rows: 20
        });
        fitAddon.current = new xterm_addon_fit_1.FitAddon();
        terminal.current.loadAddon(fitAddon.current);
        terminal.current.open(terminalRef.current);
        fitAddon.current.fit();
        terminal.current.writeln('🛡️ Cyber Trainer Simulated Terminal');
        terminal.current.writeln('=====================================');
        terminal.current.writeln('');
    };
    const writeToTerminal = (text, type = 'info') => {
        if (!terminal.current)
            return;
        const colorCodes = {
            info: '\x1b[36m',
            success: '\x1b[32m',
            error: '\x1b[31m',
            muted: '\x1b[90m'
        };
        const reset = '\x1b[0m';
        terminal.current.write(`${colorCodes[type]}${text}${reset}`);
    };
    const displayCurrentStep = (step) => {
        if (!terminal.current || !step)
            return;
        writeToTerminal(`\n[Step ${step.id}/${scenario?.steps.length}]\n`, 'info');
        writeToTerminal(`${step.instruction}\n\n`, 'info');
        writeToTerminal('user@cyberlab:~$ ', 'success');
    };
    const handleCommandSubmit = async () => {
        if (!commandInput.trim() || !scenario)
            return;
        const cmd = commandInput.trim();
        setCommandInput('');
        // Write command to terminal
        writeToTerminal(`${cmd}\n`, 'info');
        // Check for special commands
        if (cmd.toLowerCase() === 'hint') {
            const step = scenario.steps[currentStep];
            if (step.hint) {
                writeToTerminal(`\n💡 Hint: ${step.hint}\n\n`, 'muted');
            }
            else {
                writeToTerminal(`\nNo hint available for this step.\n\n`, 'muted');
            }
            writeToTerminal('user@cyberlab:~$ ', 'success');
            return;
        }
        if (cmd.toLowerCase() === 'clear') {
            terminal.current?.clear();
            displayCurrentStep(scenario.steps[currentStep]);
            return;
        }
        // Validate command
        try {
            const result = await window.electronAPI.scenarios.validateCommand(scenarioId, cmd, scenario.steps[currentStep].id);
            if (result.success) {
                if (result.data.correct) {
                    // Correct command
                    writeToTerminal(`\n${result.data.message}\n`, 'success');
                    if (result.data.simulatedOutput) {
                        writeToTerminal(`\n${result.data.simulatedOutput}\n`, 'info');
                    }
                    // Award XP
                    if (result.data.xpReward) {
                        const newXP = earnedXP + result.data.xpReward;
                        setEarnedXP(newXP);
                        writeToTerminal(`\n⭐ +${result.data.xpReward} XP earned!\n`, 'success');
                    }
                    // Move to next step or complete
                    if (currentStep < scenario.steps.length - 1) {
                        setTimeout(() => {
                            setCurrentStep(currentStep + 1);
                            displayCurrentStep(scenario.steps[currentStep + 1]);
                        }, 1500);
                    }
                    else {
                        // Scenario completed
                        writeToTerminal(`\n🎉 Congratulations! Scenario completed!\n`, 'success');
                        writeToTerminal(`Total XP earned: ${earnedXP + (result.data.xpReward || 0)}\n\n`, 'success');
                        setTimeout(() => {
                            onComplete(scenarioId, earnedXP + (result.data.xpReward || 0));
                        }, 2000);
                    }
                }
                else {
                    // Incorrect command
                    writeToTerminal(`\n${result.data.message}\n`, 'error');
                    if (result.data.hint && showHint) {
                        writeToTerminal(`\n💡 Hint: ${result.data.hint}\n`, 'muted');
                    }
                    else if (result.data.hint) {
                        writeToTerminal(`\nType "hint" for help.\n`, 'muted');
                    }
                    writeToTerminal('\nuser@cyberlab:~$ ', 'success');
                }
            }
        }
        catch (error) {
            console.error('Error validating command:', error);
            writeToTerminal(`\nError validating command. Try again.\n`, 'error');
            writeToTerminal('user@cyberlab:~$ ', 'success');
        }
    };
    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleCommandSubmit();
        }
    };
    const progress = scenario ? ((currentStep + 1) / scenario.steps.length) * 100 : 0;
    return (react_1.default.createElement("div", { className: "scenario-runner" },
        react_1.default.createElement("header", { className: "runner-header" },
            react_1.default.createElement("div", { className: "runner-header-left" },
                react_1.default.createElement("button", { className: "btn btn-secondary btn-sm", onClick: onBack }, "\u2190 Back to Dashboard"),
                react_1.default.createElement("div", { className: "scenario-info" },
                    react_1.default.createElement("h2", null, scenario?.title || 'Loading...'),
                    react_1.default.createElement("span", { className: "step-indicator" },
                        "Step ",
                        currentStep + 1,
                        " of ",
                        scenario?.steps.length || 0))),
            react_1.default.createElement("div", { className: "runner-header-right" },
                react_1.default.createElement("div", { className: "xp-counter" },
                    react_1.default.createElement("span", { className: "xp-label" }, "XP Earned:"),
                    react_1.default.createElement("span", { className: "xp-value" }, earnedXP)))),
        react_1.default.createElement("div", { className: "runner-progress" },
            react_1.default.createElement("div", { className: "progress-bar" },
                react_1.default.createElement("div", { className: "progress-bar-fill", style: { width: `${progress}%` } })),
            react_1.default.createElement("div", { className: "progress-text" },
                Math.round(progress),
                "% Complete")),
        react_1.default.createElement("div", { className: "runner-content" },
            react_1.default.createElement("div", { className: "terminal-section" },
                react_1.default.createElement("div", { className: "terminal-header" },
                    react_1.default.createElement("div", { className: "terminal-buttons" },
                        react_1.default.createElement("span", { className: "terminal-button close" }),
                        react_1.default.createElement("span", { className: "terminal-button minimize" }),
                        react_1.default.createElement("span", { className: "terminal-button maximize" })),
                    react_1.default.createElement("div", { className: "terminal-title" }, "Simulated Terminal")),
                react_1.default.createElement("div", { ref: terminalRef, className: "terminal-body" }),
                react_1.default.createElement("div", { className: "terminal-input" },
                    react_1.default.createElement("span", { className: "terminal-prompt" }, "user@cyberlab:~$"),
                    react_1.default.createElement("input", { type: "text", className: "command-input", value: commandInput, onChange: (e) => setCommandInput(e.target.value), onKeyPress: handleKeyPress, placeholder: "Type your command here...", autoFocus: true }),
                    react_1.default.createElement("button", { className: "btn btn-primary btn-sm", onClick: handleCommandSubmit }, "Execute"))),
            react_1.default.createElement("div", { className: "sidebar" },
                react_1.default.createElement("div", { className: "card" },
                    react_1.default.createElement("h3", null, "\uD83D\uDCDD Current Objective"),
                    react_1.default.createElement("p", null, scenario?.steps[currentStep]?.instruction || 'Loading...')),
                react_1.default.createElement("div", { className: "card" },
                    react_1.default.createElement("h3", null, "\uD83D\uDCA1 Quick Commands"),
                    react_1.default.createElement("ul", { className: "command-list" },
                        react_1.default.createElement("li", null,
                            react_1.default.createElement("code", null, "hint"),
                            " - Show a hint for current step"),
                        react_1.default.createElement("li", null,
                            react_1.default.createElement("code", null, "clear"),
                            " - Clear terminal screen"))),
                react_1.default.createElement("div", { className: "card" },
                    react_1.default.createElement("h3", null, "\uD83C\uDFAF Learning Objectives"),
                    react_1.default.createElement("ul", { className: "objectives-list" }, scenario?.learningObjectives.map((obj, idx) => (react_1.default.createElement("li", { key: idx }, obj))))))),
        react_1.default.createElement("footer", { className: "page-footer" },
            react_1.default.createElement("p", null, "\uD83D\uDCBB All commands are simulated \u2022 No real systems are accessed \u2022 Developed by VJ"))));
};
exports.default = ScenarioRunner;
