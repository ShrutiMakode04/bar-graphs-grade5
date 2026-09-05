import { useState, useEffect } from 'react';
import { playVoice, stopVoice } from '../utils/audio';

const JOURNEY_PHASES = [
  { icon: '🔍', label: 'Wonder', desc: 'A Bar Graphs mystery!' },
  { icon: '📖', label: 'Story', desc: 'See bar graphs in action' },
  { icon: '🧪', label: 'Simulate', desc: 'Build your own graphs' },
  { icon: '🎮', label: 'Practice', desc: 'Gamified challenges' },
  { icon: '📓', label: 'Reflect', desc: 'What did you learn?' },
];

export default function WelcomePhase({ onStart }) {
  const [started, setStarted] = useState(false);
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    return () => stopVoice();
  }, []);

  const handleStartLearning = () => {
    setStarted(true);
    playVoice('welcome');
    setTimeout(() => {
      setIntroDone(true);
    }, 8500); // Intro takes about 8.5 seconds
  };

  const handleStart = () => {
    stopVoice();
    onStart();
  };

  return (
    <div className="intro-screen">
      {/* Curriculum badge */}
      <div className="intro-badge">
        ✨  · Grade 5 Statistics
      </div>

      {/* Title */}
      <h1 className="intro-title">
        <span style={{ color: 'var(--gold)' }}>Bar Graph</span>{' '}—{' '}
        <span style={{ color: 'var(--coral)' }}>Grade 5</span>
      </h1>

      {/* Mascot */}
      <div className="mascot-container">
        <div className="mascot">🤖</div>
        <div className="speech-bubble">
          Let's explore bar graphs! 📊
        </div>
      </div>

      {/* Description */}
      <p className="intro-desc">
        Learn to see <strong style={{ color: 'var(--gold)' }}>data</strong> everywhere, organize it, draw beautiful bars, and discover the secrets of statistics!
      </p>

      {/* Journey map */}
      <div className="intro-journey-map">
        <h3 className="intro-journey-title">Your Learning Journey</h3>
        <div className="intro-journey-steps">
          {JOURNEY_PHASES.map((p, i) => (
            <div key={i} className="intro-journey-step">
              <div className="intro-journey-icon">{p.icon}</div>
              <div className="intro-journey-info">
                <div className="intro-journey-label">{p.label}</div>
                <div className="intro-journey-desc">{p.desc}</div>
              </div>
              {i < JOURNEY_PHASES.length - 1 && <div className="intro-journey-arrow">→</div>}
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2rem' }}>
        {!started ? (
          <button className="btn btn-primary btn-lg intro-start-btn" onClick={handleStartLearning} id="start-learning-btn" style={{ animation: 'pulse 2s infinite' }}>
            🔊 Start Learning
          </button>
        ) : !introDone ? (
          <div style={{ fontSize: '1.2rem', color: 'var(--gold)', animation: 'pulse 1.5s infinite', fontWeight: 'bold' }}>
            Listening... 🎧
          </div>
        ) : (
          <button className="btn btn-primary btn-lg intro-start-btn" onClick={handleStart} id="start-journey-btn" style={{ animation: 'bounceIn 0.5s' }}>
            🚀 Begin Your Journey!
          </button>
        )}
      </div>

      {/* Feature cards */}
      <div className="feature-cards">
        <div className="feature-card">
          <div className="feature-card-icon">🎯</div>
          <div className="feature-card-label">100 Challenges</div>
        </div>
        <div className="feature-card">
          <div className="feature-card-icon">📊</div>
          <div className="feature-card-label">Bar Graphs</div>
        </div>
        <div className="feature-card">
          <div className="feature-card-icon">✨</div>
          <div className="feature-card-label">Badges & XP</div>
        </div>
      </div>
    </div>
  );
}
