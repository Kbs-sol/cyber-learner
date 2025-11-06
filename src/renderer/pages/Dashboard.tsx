import React, { useState, useEffect } from 'react';
import './Dashboard.css';

interface DashboardProps {
  userProgress: {
    xp: number;
    level: number;
    streak: number;
    lastActive: string | null;
    completedScenarios: string[];
    badges: string[];
  };
  onStartScenario: (scenarioId: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ userProgress, onStartScenario }) => {
  const [scenarios, setScenarios] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    loadScenarios();
  }, []);

  const loadScenarios = async () => {
    try {
      const result = await window.electronAPI.scenarios.getAll();
      if (result.success) {
        setScenarios(result.data);
      }
    } catch (error) {
      console.error('Error loading scenarios:', error);
    }
  };

  const categories = ['all', 'Linux Fundamentals', 'Network Security', 'Web Application Security'];
  
  const filteredScenarios = selectedCategory === 'all' 
    ? scenarios 
    : scenarios.filter(s => s.category === selectedCategory);

  const xpForNextLevel = (userProgress.level + 1) * 100;
  const xpProgress = (userProgress.xp % 100) / 100 * 100;

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-left">
          <h1>🛡️ Cyber Trainer</h1>
          <p className="subtitle">Safe Cybersecurity Learning Platform</p>
        </div>
        <div className="header-right">
          <div className="user-stats">
            <div className="stat-item">
              <span className="stat-label">Level</span>
              <span className="stat-value">{userProgress.level}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">XP</span>
              <span className="stat-value">{userProgress.xp}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Streak</span>
              <span className="stat-value">{userProgress.streak} 🔥</span>
            </div>
          </div>
        </div>
      </header>

      <div className="dashboard-content">
        <div className="progress-section">
          <div className="progress-card">
            <div className="progress-header">
              <h3>Your Progress</h3>
              <span className="level-badge">Level {userProgress.level}</span>
            </div>
            <div className="xp-progress">
              <div className="progress-bar">
                <div className="progress-bar-fill" style={{ width: `${xpProgress}%` }}></div>
              </div>
              <div className="progress-text">
                {userProgress.xp} / {xpForNextLevel} XP
              </div>
            </div>
            <div className="stats-grid">
              <div className="stat-box">
                <span className="stat-icon">✅</span>
                <div>
                  <div className="stat-number">{userProgress.completedScenarios.length}</div>
                  <div className="stat-label">Completed</div>
                </div>
              </div>
              <div className="stat-box">
                <span className="stat-icon">🎯</span>
                <div>
                  <div className="stat-number">{scenarios.length - userProgress.completedScenarios.length}</div>
                  <div className="stat-label">Available</div>
                </div>
              </div>
              <div className="stat-box">
                <span className="stat-icon">🏆</span>
                <div>
                  <div className="stat-number">{userProgress.badges.length}</div>
                  <div className="stat-label">Badges</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="scenarios-section">
          <div className="scenarios-header">
            <h2>Training Scenarios</h2>
            <div className="category-filters">
              {categories.map(cat => (
                <button
                  key={cat}
                  className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat === 'all' ? 'All' : cat}
                </button>
              ))}
            </div>
          </div>

          <div className="scenarios-grid">
            {filteredScenarios.map(scenario => {
              const isCompleted = userProgress.completedScenarios.includes(scenario.id);
              const isLocked = scenario.prerequisiteScenarios && 
                scenario.prerequisiteScenarios.some((prereq: string) => 
                  !userProgress.completedScenarios.includes(prereq)
                );

              return (
                <div key={scenario.id} className={`scenario-card ${isCompleted ? 'completed' : ''} ${isLocked ? 'locked' : ''}`}>
                  <div className="scenario-header">
                    <h3>{scenario.title}</h3>
                    {isCompleted && <span className="completed-badge">✓ Completed</span>}
                    {isLocked && <span className="locked-badge">🔒 Locked</span>}
                  </div>
                  
                  <p className="scenario-description">{scenario.description}</p>
                  
                  <div className="scenario-meta">
                    <span className={`difficulty-badge difficulty-${scenario.difficulty}`}>
                      {scenario.difficulty}
                    </span>
                    <span className="time-badge">⏱️ {scenario.estimatedMinutes} min</span>
                    <span className="xp-badge">⭐ {scenario.totalXP} XP</span>
                  </div>

                  <div className="scenario-objectives">
                    <strong>You'll learn:</strong>
                    <ul>
                      {scenario.learningObjectives.slice(0, 3).map((obj: string, idx: number) => (
                        <li key={idx}>{obj}</li>
                      ))}
                    </ul>
                  </div>

                  <button
                    className="btn btn-primary w-full"
                    onClick={() => onStartScenario(scenario.id)}
                    disabled={isLocked}
                  >
                    {isCompleted ? 'Practice Again' : isLocked ? 'Locked' : 'Start Training'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <footer className="page-footer">
        <p>Developed by VJ • Version 1.0.0 • Offline Training Platform</p>
      </footer>
    </div>
  );
};

export default Dashboard;
