import React, { useState } from 'react';
import './OnboardingWizard.css';

interface OnboardingWizardProps {
  onComplete: () => void;
}

const OnboardingWizard: React.FC<OnboardingWizardProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [ethicsChecked, setEthicsChecked] = useState(false);

  const totalSteps = 3;

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleComplete = () => {
    if (ethicsChecked) {
      onComplete();
    }
  };

  return (
    <div className="onboarding-container">
      <div className="onboarding-card">
        {/* Header */}
        <div className="onboarding-header">
          <h1 className="onboarding-title">
            <span className="title-icon">🛡️</span>
            Cyber Trainer
          </h1>
          <p className="onboarding-subtitle">Safe, Offline Cybersecurity Learning Platform</p>
          
          {/* Progress indicators */}
          <div className="step-indicators">
            {Array.from({ length: totalSteps }, (_, i) => (
              <div
                key={i}
                className={`step-indicator ${i + 1 === step ? 'active' : ''} ${i + 1 < step ? 'completed' : ''}`}
              />
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="onboarding-content">
          {step === 1 && (
            <div className="onboarding-step animate-fade-in">
              <h2>Welcome to Cyber Trainer! 👋</h2>
              <p className="step-description">
                Learn cybersecurity through hands-on practice in a completely safe, simulated environment.
              </p>
              
              <div className="feature-list">
                <div className="feature-item">
                  <span className="feature-icon">💻</span>
                  <div>
                    <h3>Simulated Terminal</h3>
                    <p>Practice commands without any real system access</p>
                  </div>
                </div>
                
                <div className="feature-item">
                  <span className="feature-icon">🎯</span>
                  <div>
                    <h3>Guided Learning</h3>
                    <p>Step-by-step scenarios with instant feedback</p>
                  </div>
                </div>
                
                <div className="feature-item">
                  <span className="feature-icon">🏆</span>
                  <div>
                    <h3>Gamified Progress</h3>
                    <p>Earn XP, level up, and unlock achievements</p>
                  </div>
                </div>
                
                <div className="feature-item">
                  <span className="feature-icon">📚</span>
                  <div>
                    <h3>Offline First</h3>
                    <p>No internet required - learn at your own pace</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="onboarding-step animate-fade-in">
              <h2>How It Works 🚀</h2>
              <p className="step-description">
                Your journey to cybersecurity mastery in three simple steps:
              </p>
              
              <div className="how-it-works">
                <div className="work-step">
                  <div className="work-step-number">1</div>
                  <div className="work-step-content">
                    <h3>Complete Your Profile</h3>
                    <p>Tell us about your current skills and available time</p>
                  </div>
                </div>
                
                <div className="work-step-arrow">↓</div>
                
                <div className="work-step">
                  <div className="work-step-number">2</div>
                  <div className="work-step-content">
                    <h3>Get Personalized Path</h3>
                    <p>Our AI generates a custom learning plan just for you</p>
                  </div>
                </div>
                
                <div className="work-step-arrow">↓</div>
                
                <div className="work-step">
                  <div className="work-step-number">3</div>
                  <div className="work-step-content">
                    <h3>Practice & Master</h3>
                    <p>Complete scenarios, earn XP, and level up your skills</p>
                  </div>
                </div>
              </div>

              <div className="info-box">
                <span className="info-icon">💡</span>
                <p>
                  <strong>Everything is simulated!</strong> All commands and outputs are fake. 
                  You cannot damage any real systems or networks.
                </p>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="onboarding-step animate-fade-in">
              <h2>Ethics & Safety Commitment 🔒</h2>
              <p className="step-description">
                Before you begin, we need your commitment to ethical cybersecurity practice.
              </p>
              
              <div className="ethics-box">
                <h3>What This Training Includes:</h3>
                <ul className="ethics-list include-list">
                  <li>✅ Safe, simulated environments for practice</li>
                  <li>✅ Learning real cybersecurity concepts and tools</li>
                  <li>✅ Hands-on experience with ethical hacking techniques</li>
                  <li>✅ Building skills for defensive security careers</li>
                </ul>
                
                <h3>What You Must NOT Do:</h3>
                <ul className="ethics-list exclude-list">
                  <li>❌ Attack or test live systems without authorization</li>
                  <li>❌ Use these skills for unauthorized access</li>
                  <li>❌ Perform penetration tests without written permission</li>
                  <li>❌ Exploit vulnerabilities in production environments</li>
                </ul>
              </div>

              <div className="ethics-commitment">
                <label className="ethics-checkbox-label">
                  <input
                    type="checkbox"
                    className="ethics-checkbox"
                    checked={ethicsChecked}
                    onChange={(e) => setEthicsChecked(e.target.checked)}
                  />
                  <div className="checkbox-content">
                    <h3>I Will Not Attack Live Systems</h3>
                    <p>
                      I confirm that I will use these skills, tools, and knowledge solely for 
                      lawful, authorized, and defensive security purposes. I will not perform 
                      any unauthorized access, testing, or exploitation against systems I do 
                      not own or have explicit written permission to test.
                    </p>
                  </div>
                </label>
              </div>

              <div className="warning-box">
                <span className="warning-icon">⚠️</span>
                <p>
                  <strong>Legal Notice:</strong> Unauthorized computer access is illegal in most 
                  jurisdictions and can result in criminal prosecution. Always obtain written 
                  authorization before testing any system.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer with navigation */}
        <div className="onboarding-footer">
          <button
            className="btn btn-secondary"
            onClick={handleBack}
            disabled={step === 1}
          >
            ← Back
          </button>
          
          <div className="step-counter">
            Step {step} of {totalSteps}
          </div>
          
          {step < totalSteps ? (
            <button
              className="btn btn-primary"
              onClick={handleNext}
            >
              Next →
            </button>
          ) : (
            <button
              className="btn btn-primary"
              onClick={handleComplete}
              disabled={!ethicsChecked}
            >
              Begin Training →
            </button>
          )}
        </div>
      </div>

      {/* Footer credit */}
      <div className="page-footer">
        <p>Developed by VJ • Version 1.0.0 • Offline Cyber Training Platform</p>
      </div>
    </div>
  );
};

export default OnboardingWizard;
