import { useEffect } from 'react';
import { playTapSound, playVoice, stopVoice } from '../utils/audio';

export default function ReflectPhase({ onRestart, onGoHome }) {
  useEffect(() => {
    playVoice('reflect_intro');
    return () => stopVoice();
  }, []);

  return (
    <div className="reflect-phase" style={{ textAlign: 'center', padding: '3rem', background: 'var(--glass-bg)', borderRadius: '1.5rem', maxWidth: '600px', margin: '2rem auto', border: 'var(--glass-border)', boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)' }}>
      <div style={{ fontSize: '6rem', marginBottom: '1rem', animation: 'bounce 2s infinite' }}>🎉</div>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--text-primary)', fontWeight: 'bold' }}>Amazing Job!</h2>
      <p style={{ fontSize: '1.5rem', marginBottom: '3rem', color: 'var(--text-secondary)' }}>You have successfully mastered Bar Graphs and become a Data Detective!</p>
      
      <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
        <button className="btn btn-primary" onClick={() => { playTapSound(); onRestart(); }} style={{ fontSize: '1.2rem', padding: '1rem 2rem' }}>
          🔄 Play Again
        </button>
        <button className="btn btn-outline" onClick={() => { playTapSound(); onGoHome(); }} style={{ fontSize: '1.2rem', padding: '1rem 2rem' }}>
          🏠 Go to Home
        </button>
      </div>
    </div>
  );
}
