import { useState } from 'react';
import FloatingElements from './components/FloatingElements';
import WelcomePhase from './components/WelcomePhase';
import WonderPhase from './components/WonderPhase';
import StoryPhase from './components/StoryPhase';
import SimulatePhase from './components/SimulatePhase';
import PlayPhase from './components/PlayPhase';
import ReflectPhase from './components/ReflectPhase';
import { toggleMute, isAudioMuted } from './utils/audio';
import './index.css';

const PHASES = ['welcome', 'wonder', 'story', 'simulate', 'play', 'reflect'];
const JOURNEY_ITEMS = [
  { icon: '🔍', label: 'Wonder' },
  { icon: '📖', label: 'Story' },
  { icon: '🧪', label: 'Simulate' },
  { icon: '🎮', label: 'Practice' },
  { icon: '📓', label: 'Reflect' },
];

export default function App() {
  const [phase, setPhase] = useState('welcome');
  const [muted, setMutedState] = useState(false);

  const goHome = () => {
    setPhase('welcome');
  };

  const handleMuteToggle = () => {
    setMutedState(toggleMute());
  };

  const phaseIndex = PHASES.indexOf(phase);
  const showJourney = phase !== 'welcome';

  return (
    <>
      <FloatingElements />
      <div className="app-container">
        {/* Audio Toggle */}
        <button 
          onClick={handleMuteToggle}
          style={{ position: 'fixed', top: 20, right: 20, zIndex: 9999, background: 'rgba(0,0,0,0.5)', border: '2px solid rgba(255,255,255,0.2)', borderRadius: '50%', width: 50, height: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', cursor: 'pointer', transition: 'all 0.2s' }}
          title={muted ? "Unmute Voice" : "Mute Voice"}
        >
          {muted ? '🔇' : '🔊'}
        </button>

        {/* Home Button */}
        {showJourney && (
          <button className="home-btn" onClick={goHome}>
            🏠 Home
          </button>
        )}

        {/* Journey Progress Bar */}
        {showJourney && (
          <div className="journey-bar">
            {JOURNEY_ITEMS.map((item, i) => {
              const stepPhaseIndex = i + 1; // wonder=1, story=2, etc.
              const isActive = phaseIndex === stepPhaseIndex;
              const isCompleted = phaseIndex > stepPhaseIndex;
              return (
                <div key={i} className="journey-step-wrapper" style={{ display: 'flex', alignItems: 'center' }}>
                  <div className={`journey-step ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}>
                    <div className="journey-step-dot">{isCompleted ? '✓' : item.icon}</div>
                    <div className="journey-step-label">{item.label}</div>
                  </div>
                  {i < JOURNEY_ITEMS.length - 1 && (
                    <div className={`journey-connector ${phaseIndex > stepPhaseIndex ? 'filled' : ''}`} />
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Phase Content */}
        {phase === 'welcome' && (
          <WelcomePhase onStart={() => setPhase('wonder')} />
        )}

        {phase === 'wonder' && (
          <WonderPhase onComplete={() => setPhase('story')} />
        )}

        {phase === 'story' && (
          <StoryPhase onComplete={() => setPhase('simulate')} />
        )}

        {phase === 'simulate' && (
          <SimulatePhase onComplete={() => setPhase('play')} />
        )}

        {phase === 'play' && (
          <PlayPhase onComplete={() => setPhase('reflect')} />
        )}

        {phase === 'reflect' && (
          <ReflectPhase onRestart={() => setPhase('wonder')} onGoHome={() => setPhase('welcome')} />
        )}
      </div>
    </>
  );
}
