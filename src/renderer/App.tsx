import React, { useState, useEffect } from 'react';
import OnboardingWizard from './pages/OnboardingWizard';
import Dashboard from './pages/Dashboard';
import ScenarioRunner from './pages/ScenarioRunner';
import IntakeForm from './pages/IntakeForm';
import './styles/App.css';

type AppState = 'onboarding' | 'intake' | 'dashboard' | 'scenario';

interface UserProgress {
  xp: number;
  level: number;
  streak: number;
  lastActive: string | null;
  completedScenarios: string[];
  badges: string[];
}

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('onboarding');
  const [ethicsAccepted, setEthicsAccepted] = useState(false);
  const [intakeCompleted, setIntakeCompleted] = useState(false);
  const [currentScenario, setCurrentScenario] = useState<string | null>(null);
  const [userProgress, setUserProgress] = useState<UserProgress>({
    xp: 0,
    level: 1,
    streak: 0,
    lastActive: null,
    completedScenarios: [],
    badges: []
  });

  useEffect(() => {
    // Load saved state on mount
    loadAppState();
  }, []);

  const loadAppState = async () => {
    try {
      // Check if ethics already accepted
      const savedEthics = await window.electronAPI.store.get('ethics.accepted');
      if (savedEthics) {
        setEthicsAccepted(true);
      }

      // Check if intake completed
      const savedIntake = await window.electronAPI.store.get('intake.completed');
      if (savedIntake) {
        setIntakeCompleted(true);
      }

      // Load user progress
      const progressResult = await window.electronAPI.user.getProgress();
      if (progressResult.success) {
        setUserProgress(progressResult.data);
      }

      // Determine initial state
      if (savedEthics && savedIntake) {
        setAppState('dashboard');
      } else if (savedEthics) {
        setAppState('intake');
      } else {
        setAppState('onboarding');
      }
    } catch (error) {
      console.error('Error loading app state:', error);
    }
  };

  const handleEthicsAccepted = async () => {
    await window.electronAPI.store.set('ethics.accepted', true);
    setEthicsAccepted(true);
    setAppState('intake');
  };

  const handleIntakeCompleted = async (intakeData: any) => {
    try {
      // Generate learning plan
      const planResult = await window.electronAPI.autopilot.generatePlan(intakeData);
      
      if (planResult.success) {
        await window.electronAPI.store.set('intake.completed', true);
        await window.electronAPI.store.set('intake.data', intakeData);
        await window.electronAPI.store.set('learning.plan', planResult.data);
        setIntakeCompleted(true);
        setAppState('dashboard');
      }
    } catch (error) {
      console.error('Error completing intake:', error);
    }
  };

  const handleStartScenario = (scenarioId: string) => {
    setCurrentScenario(scenarioId);
    setAppState('scenario');
  };

  const handleScenarioComplete = async (scenarioId: string, earnedXP: number) => {
    try {
      // Update progress
      const xpResult = await window.electronAPI.user.addXP(earnedXP, `Completed scenario: ${scenarioId}`);
      
      if (xpResult.success) {
        setUserProgress(xpResult.data.progress);
        
        // Mark scenario as completed
        const updatedCompletedScenarios = [...userProgress.completedScenarios, scenarioId];
        await window.electronAPI.user.updateProgress({
          completedScenarios: updatedCompletedScenarios
        });
      }
      
      setCurrentScenario(null);
      setAppState('dashboard');
    } catch (error) {
      console.error('Error completing scenario:', error);
    }
  };

  const handleBackToDashboard = () => {
    setCurrentScenario(null);
    setAppState('dashboard');
  };

  return (
    <div className="app-container">
      {appState === 'onboarding' && (
        <OnboardingWizard onComplete={handleEthicsAccepted} />
      )}
      
      {appState === 'intake' && (
        <IntakeForm onComplete={handleIntakeCompleted} />
      )}
      
      {appState === 'dashboard' && (
        <Dashboard
          userProgress={userProgress}
          onStartScenario={handleStartScenario}
        />
      )}
      
      {appState === 'scenario' && currentScenario && (
        <ScenarioRunner
          scenarioId={currentScenario}
          onComplete={handleScenarioComplete}
          onBack={handleBackToDashboard}
        />
      )}
    </div>
  );
};

export default App;
