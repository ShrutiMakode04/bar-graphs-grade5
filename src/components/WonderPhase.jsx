import { useState, useEffect, useCallback } from 'react';
import { playVoice, stopVoice } from '../utils/audio';

const wonder = {
  question: "How do we know which ice cream flavor is the most popular in our class?",
  subtext: "When we want to compare favorite things quickly, we use a Bar Graph!",
  emoji: "🍦",
  bgEmojis: ["🍦", "📊", "✨", "📈"],
};

export default function WonderPhase({ onComplete }) {
  const [stage, setStage] = useState(0);
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    playVoice('wonder');
    return () => stopVoice();
  }, []);

  useEffect(() => {
    const p = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      emoji: wonder.bgEmojis[i % wonder.bgEmojis.length],
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 8 + Math.random() * 12,
      size: 1.2 + Math.random() * 1.5,
    }));
    setParticles(p);
  }, []);

  useEffect(() => {
    const t1 = setTimeout(() => setStage(1), 300);
    const t2 = setTimeout(() => setStage(2), 1200);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const handleDiscover = useCallback(() => {
    onComplete();
  }, [onComplete]);

  return (
    <div className="wonder-phase">
      <div className="wonder-particles">
        {particles.map(p => (
          <span key={p.id} className="wonder-particle" style={{
            left: `${p.x}%`, top: `${p.y}%`,
            animationDelay: `${p.delay}s`, animationDuration: `${p.duration}s`,
            fontSize: `${p.size}rem`,
          }}>{p.emoji}</span>
        ))}
      </div>
      <div className="wonder-content">
        <div className={`wonder-qmark ${stage >= 1 ? 'revealed' : ''}`}>
          <span className="wonder-qmark-icon" style={{ fontSize: '4rem' }}>?</span>
          <div className="wonder-qmark-glow" style={{ transform: 'scale(0.5)' }} />
        </div>
        <div className={`wonder-mascot ${stage >= 1 ? 'visible' : ''}`} style={{ transform: 'scale(0.7)', transformOrigin: 'top center' }}>
          <div className="mascot thinking">🤖</div>
          <div className="speech-bubble wonder-bubble">Hmm... I wonder... 🤔</div>
        </div>
        <div className={`wonder-question-card ${stage >= 1 ? 'visible' : ''}`}>
          <div className="wonder-emoji" style={{ fontSize: '3rem' }}>{wonder.emoji}</div>
          <h2 className="wonder-question-text" style={{ fontSize: '1.8rem', lineHeight: '1.4' }}>{wonder.question}</h2>
          <p className="wonder-subtext" style={{ fontSize: '1.2rem', marginTop: '0.5rem' }}>{wonder.subtext}</p>
        </div>
        <button className={`btn btn-wonder ${stage >= 2 ? 'visible' : ''}`} onClick={handleDiscover} id="discover-btn">
          <span className="wonder-btn-sparkle">✨</span>
          Let's Discover!
          <span className="wonder-btn-sparkle">✨</span>
        </button>
      </div>
    </div>
  );
}
