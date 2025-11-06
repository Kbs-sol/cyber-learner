import React, { useState } from 'react';
import './IntakeForm.css';

interface IntakeFormProps {
  onComplete: (data: any) => void;
}

const IntakeForm: React.FC<IntakeFormProps> = ({ onComplete }) => {
  const [formData, setFormData] = useState({
    linux_exp: 2,
    prog_skill: 2,
    windows_internals: 0,
    networking: 2,
    weekly_hours: 15,
    ethicsAccepted: true
  });

  const handleChange = (field: string, value: number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete(formData);
  };

  const getSkillLabel = (value: number): string => {
    if (value === 0) return 'None';
    if (value <= 3) return 'Beginner';
    if (value <= 6) return 'Intermediate';
    if (value <= 8) return 'Advanced';
    return 'Expert';
  };

  return (
    <div className="intake-container">
      <div className="intake-card">
        <div className="intake-header">
          <h1>📋 Skill Assessment</h1>
          <p>Help us personalize your learning journey</p>
        </div>

        <form onSubmit={handleSubmit} className="intake-form">
          <div className="form-section">
            <div className="form-group">
              <label className="form-label">
                Linux/Unix Command-Line Experience
                <span className="skill-badge">{getSkillLabel(formData.linux_exp)}</span>
              </label>
              <input
                type="range"
                min="0"
                max="10"
                value={formData.linux_exp}
                onChange={(e) => handleChange('linux_exp', parseInt(e.target.value))}
                className="range-slider"
              />
              <div className="range-labels">
                <span>None (0)</span>
                <span className="text-accent">{formData.linux_exp}</span>
                <span>Expert (10)</span>
              </div>
              <p className="form-help">
                Rate your comfort with Linux terminal, bash scripting, and command-line tools
              </p>
            </div>

            <div className="form-group">
              <label className="form-label">
                Programming Skills (C/Python)
                <span className="skill-badge">{getSkillLabel(formData.prog_skill)}</span>
              </label>
              <input
                type="range"
                min="0"
                max="10"
                value={formData.prog_skill}
                onChange={(e) => handleChange('prog_skill', parseInt(e.target.value))}
                className="range-slider"
              />
              <div className="range-labels">
                <span>None (0)</span>
                <span className="text-accent">{formData.prog_skill}</span>
                <span>Expert (10)</span>
              </div>
              <p className="form-help">
                Rate your ability to read and write code in C, Python, or similar languages
              </p>
            </div>

            <div className="form-group">
              <label className="form-label">
                Windows Internals Knowledge
                <span className="skill-badge">{getSkillLabel(formData.windows_internals)}</span>
              </label>
              <input
                type="range"
                min="0"
                max="10"
                value={formData.windows_internals}
                onChange={(e) => handleChange('windows_internals', parseInt(e.target.value))}
                className="range-slider"
              />
              <div className="range-labels">
                <span>None (0)</span>
                <span className="text-accent">{formData.windows_internals}</span>
                <span>Expert (10)</span>
              </div>
              <p className="form-help">
                Rate your understanding of Windows architecture, registry, and system internals
              </p>
            </div>

            <div className="form-group">
              <label className="form-label">
                Networking & Protocols
                <span className="skill-badge">{getSkillLabel(formData.networking)}</span>
              </label>
              <input
                type="range"
                min="0"
                max="10"
                value={formData.networking}
                onChange={(e) => handleChange('networking', parseInt(e.target.value))}
                className="range-slider"
              />
              <div className="range-labels">
                <span>None (0)</span>
                <span className="text-accent">{formData.networking}</span>
                <span>Expert (10)</span>
              </div>
              <p className="form-help">
                Rate your knowledge of TCP/IP, OSI model, routing, and network protocols
              </p>
            </div>

            <div className="form-group">
              <label className="form-label">
                Weekly Study Time Available
                <span className="skill-badge">{formData.weekly_hours} hours/week</span>
              </label>
              <input
                type="range"
                min="7"
                max="40"
                value={formData.weekly_hours}
                onChange={(e) => handleChange('weekly_hours', parseInt(e.target.value))}
                className="range-slider"
              />
              <div className="range-labels">
                <span>7 hrs</span>
                <span className="text-accent">{formData.weekly_hours} hrs</span>
                <span>40 hrs</span>
              </div>
              <p className="form-help">
                How many hours per week can you dedicate to cybersecurity training?
              </p>
            </div>
          </div>

          <div className="intake-summary">
            <h3>📊 Your Profile Summary</h3>
            <div className="summary-grid">
              <div className="summary-item">
                <span className="summary-label">Linux Experience:</span>
                <span className="summary-value">{getSkillLabel(formData.linux_exp)}</span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Programming:</span>
                <span className="summary-value">{getSkillLabel(formData.prog_skill)}</span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Windows:</span>
                <span className="summary-value">{getSkillLabel(formData.windows_internals)}</span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Networking:</span>
                <span className="summary-value">{getSkillLabel(formData.networking)}</span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Weekly Time:</span>
                <span className="summary-value">{formData.weekly_hours} hours</span>
              </div>
            </div>
          </div>

          <div className="intake-footer">
            <button type="submit" className="btn btn-primary btn-lg w-full">
              Generate My Learning Plan →
            </button>
          </div>
        </form>
      </div>

      <div className="page-footer">
        <p>Developed by VJ • All data stays local on your device</p>
      </div>
    </div>
  );
};

export default IntakeForm;
