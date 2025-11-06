import React, { useState, useEffect, useRef } from 'react';
import { Terminal } from 'xterm';
import { FitAddon } from 'xterm-addon-fit';
import 'xterm/css/xterm.css';
import './ScenarioRunner.css';

interface ScenarioRunnerProps {
  scenarioId: string;
  onComplete: (scenarioId: string, earnedXP: number) => void;
  onBack: () => void;
}

const ScenarioRunner: React.FC<ScenarioRunnerProps> = ({ scenarioId, onComplete, onBack }) => {
  const [scenario, setScenario] = useState<any>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [earnedXP, setEarnedXP] = useState(0);
  const [commandInput, setCommandInput] = useState('');
  const [showHint, setShowHint] = useState(false);
  const terminalRef = useRef<HTMLDivElement>(null);
  const terminal = useRef<Terminal | null>(null);
  const fitAddon = useRef<FitAddon | null>(null);

  useEffect(() => {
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
    } catch (error) {
      console.error('Error loading scenario:', error);
    }
  };

  const initTerminal = () => {
    if (!terminalRef.current) return;

    terminal.current = new Terminal({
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

    fitAddon.current = new FitAddon();
    terminal.current.loadAddon(fitAddon.current);
    terminal.current.open(terminalRef.current);
    fitAddon.current.fit();

    terminal.current.writeln('🛡️ Cyber Trainer Simulated Terminal');
    terminal.current.writeln('=====================================');
    terminal.current.writeln('');
  };

  const writeToTerminal = (text: string, type: 'info' | 'success' | 'error' | 'muted' = 'info') => {
    if (!terminal.current) return;

    const colorCodes: Record<string, string> = {
      info: '\x1b[36m',
      success: '\x1b[32m',
      error: '\x1b[31m',
      muted: '\x1b[90m'
    };
    const reset = '\x1b[0m';

    terminal.current.write(`${colorCodes[type]}${text}${reset}`);
  };

  const displayCurrentStep = (step: any) => {
    if (!terminal.current || !step) return;

    writeToTerminal(`\n[Step ${step.id}/${scenario?.steps.length}]\n`, 'info');
    writeToTerminal(`${step.instruction}\n\n`, 'info');
    writeToTerminal('user@cyberlab:~$ ', 'success');
  };

  const handleCommandSubmit = async () => {
    if (!commandInput.trim() || !scenario) return;

    const cmd = commandInput.trim();
    setCommandInput('');

    // Write command to terminal
    writeToTerminal(`${cmd}\n`, 'info');

    // Check for special commands
    if (cmd.toLowerCase() === 'hint') {
      const step = scenario.steps[currentStep];
      if (step.hint) {
        writeToTerminal(`\n💡 Hint: ${step.hint}\n\n`, 'muted');
      } else {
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
      const result = await window.electronAPI.scenarios.validateCommand(
        scenarioId,
        cmd,
        scenario.steps[currentStep].id
      );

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
          } else {
            // Scenario completed
            writeToTerminal(`\n🎉 Congratulations! Scenario completed!\n`, 'success');
            writeToTerminal(`Total XP earned: ${earnedXP + (result.data.xpReward || 0)}\n\n`, 'success');
            
            setTimeout(() => {
              onComplete(scenarioId, earnedXP + (result.data.xpReward || 0));
            }, 2000);
          }
        } else {
          // Incorrect command
          writeToTerminal(`\n${result.data.message}\n`, 'error');
          
          if (result.data.hint && showHint) {
            writeToTerminal(`\n💡 Hint: ${result.data.hint}\n`, 'muted');
          } else if (result.data.hint) {
            writeToTerminal(`\nType "hint" for help.\n`, 'muted');
          }
          
          writeToTerminal('\nuser@cyberlab:~$ ', 'success');
        }
      }
    } catch (error) {
      console.error('Error validating command:', error);
      writeToTerminal(`\nError validating command. Try again.\n`, 'error');
      writeToTerminal('user@cyberlab:~$ ', 'success');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommandSubmit();
    }
  };

  const progress = scenario ? ((currentStep + 1) / scenario.steps.length) * 100 : 0;

  return (
    <div className="scenario-runner">
      <header className="runner-header">
        <div className="runner-header-left">
          <button className="btn btn-secondary btn-sm" onClick={onBack}>
            ← Back to Dashboard
          </button>
          <div className="scenario-info">
            <h2>{scenario?.title || 'Loading...'}</h2>
            <span className="step-indicator">
              Step {currentStep + 1} of {scenario?.steps.length || 0}
            </span>
          </div>
        </div>
        <div className="runner-header-right">
          <div className="xp-counter">
            <span className="xp-label">XP Earned:</span>
            <span className="xp-value">{earnedXP}</span>
          </div>
        </div>
      </header>

      <div className="runner-progress">
        <div className="progress-bar">
          <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
        </div>
        <div className="progress-text">{Math.round(progress)}% Complete</div>
      </div>

      <div className="runner-content">
        <div className="terminal-section">
          <div className="terminal-header">
            <div className="terminal-buttons">
              <span className="terminal-button close"></span>
              <span className="terminal-button minimize"></span>
              <span className="terminal-button maximize"></span>
            </div>
            <div className="terminal-title">Simulated Terminal</div>
          </div>
          <div ref={terminalRef} className="terminal-body"></div>
          <div className="terminal-input">
            <span className="terminal-prompt">user@cyberlab:~$</span>
            <input
              type="text"
              className="command-input"
              value={commandInput}
              onChange={(e) => setCommandInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your command here..."
              autoFocus
            />
            <button className="btn btn-primary btn-sm" onClick={handleCommandSubmit}>
              Execute
            </button>
          </div>
        </div>

        <div className="sidebar">
          <div className="card">
            <h3>📝 Current Objective</h3>
            <p>{scenario?.steps[currentStep]?.instruction || 'Loading...'}</p>
          </div>

          <div className="card">
            <h3>💡 Quick Commands</h3>
            <ul className="command-list">
              <li><code>hint</code> - Show a hint for current step</li>
              <li><code>clear</code> - Clear terminal screen</li>
            </ul>
          </div>

          <div className="card">
            <h3>🎯 Learning Objectives</h3>
            <ul className="objectives-list">
              {scenario?.learningObjectives.map((obj: string, idx: number) => (
                <li key={idx}>{obj}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <footer className="page-footer">
        <p>💻 All commands are simulated • No real systems are accessed • Developed by VJ</p>
      </footer>
    </div>
  );
};

export default ScenarioRunner;
