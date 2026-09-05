import { useState, useEffect } from 'react';
import { playTapSound, playCorrectSound, playWrongSound, playVoice, stopVoice } from '../utils/audio';
import { Check, X } from 'lucide-react';
import { BarGraph } from './SimulatePhase';

const CARDS = [
  { id: 1, title: 'Forest of Max', icon: '🌲', color: '#10b981' },
  { id: 2, title: 'Cave of Min', icon: '🦇', color: '#6366f1' },
  { id: 3, title: 'Desert of Diffs', icon: '🏜️', color: '#f59e0b' },
  { id: 4, title: 'Mountain of Sums', icon: '⛰️', color: '#ec4899' },
  { id: 5, title: 'Castle of Scales', icon: '🏰', color: '#8b5cf6' },
  { id: 6, title: 'The Ultimate Mix', icon: '🌋', color: '#ef4444' }
];

const NAMES = ['Apples', 'Bananas', 'Cherries', 'Dates', 'Melons'];
const COLORS = ['#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6'];
function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function shuffle(array) { return array.sort(() => Math.random() - 0.5); }

// Generate 10 questions dynamically based on the card id.
const generateQuestions = (cardId) => {
  return Array.from({ length: 10 }).map((_, i) => {
    const count = randInt(3, 5);
    const bars = [];
    const scaleStep = cardId === 5 ? [2, 5, 10][randInt(0, 2)] : 1;
    
    let vals = [];
    while (vals.length < count) {
      const v = randInt(2, 9) * scaleStep;
      if (!vals.includes(v)) vals.push(v);
    }
    for (let j=0; j<count; j++) {
      bars.push({ label: NAMES[j], val: vals[j], color: COLORS[j] });
    }
    
    shuffle(bars);
    
    let type = cardId;
    if (cardId === 6) type = randInt(1, 5);
    
    let text, answer, options;
    
    if (type === 1) {
      const highest = [...bars].sort((a,b)=>b.val-a.val)[0];
      const qs = ["Which category has the highest number of votes?", "Who got the most votes?", "Which bar is the tallest?", "Find the category with the maximum value."];
      text = qs[randInt(0, qs.length - 1)];
      answer = highest.label;
      const wrongs = bars.map(b=>b.label).filter(l => l !== answer);
      options = shuffle([answer, ...shuffle(wrongs).slice(0, 3)]);
    } else if (type === 2) {
      const lowest = [...bars].sort((a,b)=>a.val-b.val)[0];
      const qs = ["Which category has the fewest votes?", "Who got the lowest number of votes?", "Which bar is the shortest?", "Find the category with the minimum value."];
      text = qs[randInt(0, qs.length - 1)];
      answer = lowest.label;
      const wrongs = bars.map(b=>b.label).filter(l => l !== answer);
      options = shuffle([answer, ...shuffle(wrongs).slice(0, 3)]);
    } else if (type === 3) {
      const b1 = bars[0];
      const b2 = bars[1];
      const diff = Math.abs(b1.val - b2.val);
      text = `How many more votes does ${b1.val > b2.val ? b1.label : b2.label} have than ${b1.val > b2.val ? b2.label : b1.label}?`;
      answer = diff.toString();
      const wrongs = new Set([diff+scaleStep, diff-scaleStep, diff+scaleStep*2].filter(x=>x>0 && x!==diff));
      while(wrongs.size < 3) {
        let val = randInt(1, 15)*scaleStep;
        if (val !== diff) wrongs.add(val);
      }
      options = shuffle([answer, ...Array.from(wrongs).slice(0,3).map(String)]);
    } else if (type === 4) {
      const b1 = bars[0];
      const b2 = bars[1];
      const sum = b1.val + b2.val;
      text = `What is the total number of votes for ${b1.label} and ${b2.label} combined?`;
      answer = sum.toString();
      const wrongs = new Set([sum+scaleStep, sum-scaleStep, sum+scaleStep*2].filter(x=>x>0 && x!==sum));
      while(wrongs.size < 3) {
        let val = randInt(1, 20)*scaleStep;
        if (val !== sum) wrongs.add(val);
      }
      options = shuffle([answer, ...Array.from(wrongs).slice(0,3).map(String)]);
    } else {
      const target = bars[randInt(0, count-1)];
      text = `The scale jumps by ${scaleStep}s! What is the exact value of ${target.label}?`;
      answer = target.val.toString();
      const wrongs = new Set([target.val+scaleStep, target.val-scaleStep, target.val+scaleStep*2].filter(x=>x>0 && x!==target.val));
      while(wrongs.size < 3) {
        let val = randInt(1, 10)*scaleStep;
        if (val !== target.val) wrongs.add(val);
      }
      options = shuffle([answer, ...Array.from(wrongs).slice(0,3).map(String)]);
    }
    
    return {
      id: `c${cardId}-q${i}`,
      bars,
      scaleStep,
      text,
      options,
      answer
    };
  });
};

export default function PlayPhase({ onComplete }) {
  const [activeCard, setActiveCard] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    playVoice('play_intro');
    return () => stopVoice();
  }, []);
  const [completedCards, setCompletedCards] = useState([]);

  const startCard = (card) => {
    playTapSound();
    setActiveCard(card);
    setQuestions(generateQuestions(card.id));
    setCurrentQIndex(0);
    setScore(0);
    setFeedback(null);
  };

  const handleAnswer = (option) => {
    if (feedback !== null) return;
    
    const isCorrect = option === questions[currentQIndex].answer;
    setFeedback(isCorrect ? 'correct' : 'wrong');
    if (isCorrect) {
      playCorrectSound();
      setScore(s => s + 1);
    } else {
      playWrongSound();
    }

    setTimeout(() => {
      setFeedback(null);
      if (currentQIndex < 9) {
        setCurrentQIndex(i => i + 1);
      } else {
        // Card finished
        setCompletedCards(prev => [...prev, activeCard.id]);
        setActiveCard(null);
      }
    }, 1500);
  };

  if (activeCard) {
    const q = questions[currentQIndex];
    return (
      <div className="play-phase" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '80vh', padding: '2rem' }}>
        <div className="play-card-active" style={{ background: 'var(--glass-bg)', padding: '2.5rem', borderRadius: '1.5rem', border: `2px solid ${activeCard.color}55`, maxWidth: '800px', width: '100%', boxShadow: `0 8px 48px ${activeCard.color}22` }}>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.8rem', color: activeCard.color, margin: 0, display: 'flex', alignItems: 'center', gap: 10 }}>
              <span>{activeCard.icon}</span> {activeCard.title}
            </h2>
            <div style={{ background: 'rgba(255,255,255,0.1)', padding: '8px 16px', borderRadius: 99, fontSize: '1.2rem', fontWeight: 'bold' }}>
              Q: {currentQIndex + 1}/10
            </div>
          </div>
          
          <div style={{ background: 'rgba(0,0,0,0.15)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '1rem', padding: '20px 20px 10px', marginBottom: '2rem' }}>
            <BarGraph bars={q.bars} scaleStep={q.scaleStep} chartH={220} showValues={false} />
          </div>

          <p style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '2rem', color: 'var(--text-primary)', textAlign: 'center' }}>{q.text}</p>
          
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            {q.options.map(opt => {
              const isSelected = feedback !== null;
              const isCorrect = opt === q.answer;
              
              let bg = 'rgba(255,255,255,0.05)';
              let border = '1px solid rgba(255,255,255,0.2)';
              let color = '#fff';
              
              if (isSelected) {
                if (isCorrect) {
                  bg = 'rgba(74, 222, 128, 0.2)';
                  border = '2px solid #4ade80';
                  color = '#4ade80';
                } else if (feedback === 'wrong') {
                  bg = 'rgba(239, 68, 68, 0.2)';
                  border = '2px solid #ef4444';
                  color = '#ef4444';
                }
              }
              
              return (
                <button 
                  key={opt} 
                  onClick={() => handleAnswer(opt)}
                  disabled={feedback !== null}
                  style={{
                    fontSize: '1.3rem', fontWeight: 700, padding: '1rem 2rem', minWidth: '120px', borderRadius: '12px',
                    background: bg, border: border, color: color, cursor: isSelected ? 'default' : 'pointer',
                    transition: 'all 0.2s', transform: isSelected && isCorrect ? 'scale(1.1)' : 'scale(1)'
                  }}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {feedback && (
            <div style={{ marginTop: '2rem', fontSize: '1.5rem', fontWeight: 'bold', color: feedback === 'correct' ? '#4ade80' : '#ef4444', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', animation: 'bounceIn 0.5s' }}>
              {feedback === 'correct' ? <><Check size={28} /> Correct!</> : <><X size={28} /> Oops! The answer was {q.answer}.</>}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="play-phase" style={{ padding: '4rem 2rem', maxWidth: '1100px', margin: '0 auto', minHeight: '100vh' }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h2 style={{ fontSize: '3rem', color: 'var(--text-primary)', fontWeight: 'bold', marginBottom: '1rem', textShadow: '0 4px 12px rgba(0,0,0,0.2)' }}>Practice Worlds</h2>
        <p style={{ fontSize: '1.4rem', color: 'var(--text-secondary)' }}>Complete all 6 worlds to master Bar Graphs! Each world has 10 challenges.</p>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {CARDS.map(card => {
          const isCompleted = completedCards.includes(card.id);
          return (
            <div 
              key={card.id} 
              className={`play-level-card ${isCompleted ? 'completed' : ''}`}
              style={{
                background: isCompleted ? `${card.color}22` : 'rgba(255,255,255,0.03)',
                padding: '2.5rem 2rem',
                borderRadius: '1.5rem',
                border: isCompleted ? `2px solid ${card.color}aa` : '1px solid rgba(255,255,255,0.1)',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s cubic-bezier(0.34,1.56,0.64,1)',
                boxShadow: isCompleted ? `0 8px 32px ${card.color}33` : '0 8px 32px rgba(0, 0, 0, 0.2)'
              }}
              onClick={() => {
                if (!isCompleted) startCard(card);
              }}
              onMouseEnter={(e) => {
                if (!isCompleted) {
                  e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
                  e.currentTarget.style.borderColor = card.color;
                  e.currentTarget.style.boxShadow = `0 12px 48px ${card.color}44`;
                }
              }}
              onMouseLeave={(e) => {
                if (!isCompleted) {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                  e.currentTarget.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.2)';
                }
              }}
            >
              <div style={{ fontSize: '4.5rem', marginBottom: '1rem', filter: isCompleted ? 'drop-shadow(0 0 10px rgba(255,255,255,0.5))' : 'none' }}>
                {isCompleted ? '🏆' : card.icon}
              </div>
              <h3 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: isCompleted ? card.color : '#fff', marginBottom: '0.5rem' }}>{card.title}</h3>
              <div style={{ display: 'inline-block', background: isCompleted ? card.color : 'rgba(255,255,255,0.1)', padding: '6px 16px', borderRadius: 99, color: isCompleted ? '#fff' : 'var(--text-secondary)', fontSize: '1rem', fontWeight: 'bold' }}>
                {isCompleted ? 'COMPLETED' : '10 Questions'}
              </div>
            </div>
          );
        })}
      </div>
      
      {completedCards.length === 6 && (
        <div style={{ textAlign: 'center', marginTop: '5rem', animation: 'slideUp 0.8s ease' }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉🏆🎉</div>
          <h2 style={{ color: 'var(--gold)', fontSize: '3rem', marginBottom: '2rem', fontWeight: 'bold', textShadow: '0 0 24px rgba(251,191,36,0.5)' }}>You mastered Bar Graphs!</h2>
          <button className="btn btn-green" onClick={() => onComplete()} style={{ fontSize: '1.5rem', padding: '1rem 4rem', borderRadius: 99 }}>Finish Module</button>
        </div>
      )}
    </div>
  );
}
