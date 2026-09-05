import { useState, useCallback, useEffect, useMemo } from 'react';
import { playTapSound, playCorrectSound, playWrongSound, playVoice, stopVoice } from '../utils/audio';

function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function shuffle(arr) { return [...arr].sort(() => Math.random() - 0.5); }

const NAMES = ['John', 'Mike', 'Sarah', 'Emma', 'Leo'];
const EMOJIS_LIST = ['🍎','🎈','⭐','🐶','🌸','🚗','📚','🎸','🍕','⚽'];
const BAR_COLORS = ['#ef4444','#f59e0b','#3b82f6','#10b981','#ec4899'];

// ── Shared ────────────────────────────────────────────────────────────────────

function RoundPills({ round }) {
  return (
    <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:10, marginBottom:28 }}>
      {[0,1,2].map(i => (
        <div key={i} style={{ height:8, width: i === round ? 40 : 28, borderRadius:99,
          background: i < round ? '#4ade80' : i === round ? 'var(--gold)' : 'rgba(255,255,255,0.12)',
          boxShadow: i === round ? '0 0 12px rgba(255,193,7,0.6)' : 'none', transition:'all 0.35s' }} />
      ))}
      <span style={{ fontSize:'0.82rem', color:'var(--text-muted)', fontWeight:600 }}>Round {round+1} of 3</span>
    </div>
  );
}

function ActionBtn({ onClick, children, color = 'var(--gold)', disabled = false }) {
  return (
    <button onClick={() => { playTapSound(); onClick(); }} disabled={disabled}
      style={{ padding:'14px 36px', borderRadius:14, border:'none', cursor: disabled ? 'not-allowed' : 'pointer',
        background: disabled ? 'rgba(255,255,255,0.06)' : `linear-gradient(135deg, ${color}, ${color}cc)`,
        color: color === 'var(--gold)' ? '#1a1a2e' : 'white', fontFamily:'var(--font-display)', fontWeight:700,
        fontSize:'1.1rem', transition:'all 0.2s', boxShadow: disabled ? 'none' : `0 4px 20px ${color}44`,
        opacity: disabled ? 0.5 : 1 }}>
      {children}
    </button>
  );
}

// A real beautiful bar chart
export function BarGraph({ bars, highlightIdx = null, onClickBar = null, showValues = true, scaleStep = 1, chartH = 200, yMax = null, renderActions = null }) {
  const rawMax = Math.max(...bars.map(b => b.val), 1);
  const maxAxisVal = Math.ceil(rawMax / scaleStep) * scaleStep;
  const maxVal = yMax ? yMax : Math.max(maxAxisVal, scaleStep);
  
  // Build Y-axis labels
  const yLabels = [];
  for (let i = 0; i <= maxVal; i += scaleStep) yLabels.push(i);

  return (
    <div style={{ userSelect: 'none' }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 14, height: chartH + 30, paddingBottom: 0, paddingLeft: 40, position: 'relative' }}>
        {/* Y-axis integer gridlines */}
        {yLabels.map(val => (
          <div key={val} style={{
            position: 'absolute', left: 0, right: 0,
            bottom: (val / maxVal) * chartH,
            pointerEvents: 'none', display: 'flex', alignItems: 'center', gap: 6
          }}>
            <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.9)', width: 32, textAlign: 'right', flexShrink: 0, fontWeight: 700 }}>
              {val}
            </span>
            <div style={{ flex: 1, height: val === 0 ? 2 : 1, background: val === 0 ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.09)' }} />
          </div>
        ))}

        {/* Bars */}
        {bars.map((b, i) => {
          const isHL = highlightIdx === i;
          const barH = Math.max((b.val / maxVal) * chartH, 8);
          return (
            <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0, cursor: onClickBar ? 'pointer' : 'default' }}
              onClick={() => onClickBar && onClickBar(i)}>
              {showValues && (
                <span style={{
                  fontSize: '0.88rem', fontWeight: 700,
                  color: isHL ? 'var(--gold)' : 'rgba(255,255,255,0.85)',
                  marginBottom: 4, transition: 'color 0.3s',
                  textShadow: isHL ? '0 0 8px var(--gold)' : 'none'
                }}>{b.val}</span>
              )}
              <div style={{
                width: '100%', height: barH, maxHeight: chartH,
                background: isHL
                  ? `linear-gradient(to top, ${b.color}, ${b.color}bb, ${b.color}55)`
                  : `linear-gradient(to top, ${b.color}dd, ${b.color}88)`,
                borderRadius: '10px 10px 0 0',
                transition: 'all 0.4s cubic-bezier(0.34,1.56,0.64,1)',
                boxShadow: isHL ? `0 0 24px ${b.color}, 0 0 48px ${b.color}44` : `0 4px 12px ${b.color}33`,
                border: isHL ? `2px solid ${b.color}` : '2px solid transparent',
                position: 'relative', overflow: 'hidden'
              }}>
                {isHL && <div style={{ position: 'absolute', inset: 0, background: 'rgba(255,255,255,0.08)', animation: 'pulse 1.8s infinite' }} />}
              </div>
            </div>
          );
        })}
      </div>
      {/* X-axis */}
      <div style={{ height: 3, background: 'rgba(255,255,255,0.2)', borderRadius: 2, marginLeft: 40, marginBottom: 0 }} />
      <div style={{ display: 'flex', paddingLeft: 40, gap: 14, marginTop: 8 }}>
        {bars.map((b, i) => (
          <div key={i} style={{
            flex: 1, textAlign: 'center', fontSize: '0.8rem',
            color: highlightIdx === i ? 'var(--gold)' : 'var(--text-secondary)',
            fontWeight: highlightIdx === i ? 700 : 400, transition: 'color 0.3s'
          }}>{b.label}</div>
        ))}
      </div>
      {renderActions && (
        <div style={{ display: 'flex', paddingLeft: 40, gap: 14, marginTop: 12 }}>
          {bars.map((b, i) => (
            <div key={`act-${i}`} style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
              {renderActions(i)}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── STATION 1 : Graph Creator ──────────────────────────────────────────────
// Theme: Indigo/Purple — Table to graph building
function Station1({ onNext }) {
  const [round, setRound] = useState(0);
  const [targetBars, setTargetBars] = useState([]);
  const [currentBars, setCurrentBars] = useState([]);
  const [answered, setAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  useEffect(() => {
    const count = round === 2 ? 4 : 3;
    let vals;
    do { vals = Array.from({ length: count }, () => randInt(2, 9)); }
    while (new Set(vals).size !== vals.length);
    const correct = vals.map((v, i) => ({ val: v, label: NAMES[i], color: BAR_COLORS[i] }));
    const initial = correct.map(b => ({ ...b, val: 0 }));
    
    setTargetBars(correct);
    setCurrentBars(initial);
    setAnswered(false);
    setIsCorrect(false);
  }, [round]);

  const adjustBar = (idx, delta) => {
    if (answered && isCorrect) return; // Allow fixing if wrong
    playTapSound();
    setCurrentBars(prev => prev.map((b, i) => {
      if (i === idx) {
        let n = b.val + delta;
        if (n < 0) n = 0;
        if (n > 10) n = 10;
        return { ...b, val: n };
      }
      return b;
    }));
  };

  const checkAnswer = () => {
    const correct = currentBars.every((b, i) => b.val === targetBars[i].val);
    setAnswered(true);
    setIsCorrect(correct);
    if (correct) playCorrectSound(); else playWrongSound();
  };

  const next = () => { if (round < 2) setRound(r => r + 1); else onNext(); };

  return (
    <div>
      <div style={{ textAlign:'center', marginBottom:8 }}>
        <div style={{ display:'inline-block', padding:'8px 22px', borderRadius:99,
          background:'linear-gradient(135deg,rgba(99,102,241,0.25),rgba(139,92,246,0.2))',
          border:'1px solid rgba(139,92,246,0.5)', marginBottom:14,
          boxShadow:'0 0 20px rgba(99,102,241,0.2)' }}>
          <span style={{ color:'#a5b4fc', fontWeight:800, fontSize:'1rem', letterSpacing:'0.03em' }}>📝 Station 1 · Graph Creator</span>
        </div>
        <p style={{ color:'var(--text-secondary)', fontSize:'1.1rem', fontWeight:600 }}>Tap the bars to build a graph matching the data!</p>
      </div>
      <RoundPills round={round} />

      {/* Data Table */}
      <div style={{ background:'linear-gradient(135deg,rgba(99,102,241,0.1),rgba(139,92,246,0.08))',
        border:'2px solid rgba(139,92,246,0.3)', borderRadius:16, padding:'12px 20px', marginBottom:20,
        margin: '20px auto', width: '100%', maxWidth: 500,
        boxShadow:'inset 0 2px 16px rgba(99,102,241,0.1)', overflowX: 'auto' }}>
        <div style={{ display: 'flex', gap: 30, justifyContent: 'center', alignItems: 'flex-end', minWidth: 'max-content', margin: '0 auto' }}>
          {targetBars.map((b, i) => (
            <div key={b.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 60 }}>
               <span style={{ color: b.color, fontWeight: 700, fontSize: '0.9rem' }}>{b.label}</span>
               <span style={{ color: '#fff', fontWeight: 800, fontSize: '1.4rem' }}>{b.val}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ background:'rgba(0,0,0,0.15)', border:'1px solid rgba(99,102,241,0.2)', borderRadius:20, padding:'24px 20px 16px', marginBottom:20, width: '100%', overflowX: 'auto' }}>
        <div style={{ minWidth: 320, margin: '0 auto' }}>
        <BarGraph 
          bars={currentBars} 
          showValues={true} 
          yMax={10} 
          renderActions={(idx) => (
            <div style={{ display: 'flex', gap: 8 }}>
              <button 
                onClick={() => adjustBar(idx, -1)}
                style={{ width: 32, height: 32, borderRadius: '50%', border: 'none', background: 'rgba(255,255,255,0.1)', color: '#fff', fontSize: '1.2rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >-</button>
              <button 
                onClick={() => adjustBar(idx, 1)}
                style={{ width: 32, height: 32, borderRadius: '50%', border: 'none', background: 'rgba(99,102,241,0.5)', color: '#fff', fontSize: '1.2rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >+</button>
            </div>
          )}
        />
        </div>
      </div>

      {!answered || !isCorrect ? (
        <div style={{ textAlign:'center' }}>
          {answered && !isCorrect && (
            <div style={{ color:'var(--red)', fontWeight:700, fontSize:'1.1rem', marginBottom:12, animation:'shake 0.4s' }}>❌ Some bars are not the right height. Keep adjusting!</div>
          )}
          <ActionBtn onClick={checkAnswer} color="#6366f1">Check Answer</ActionBtn>
        </div>
      ) : (
        <div style={{ textAlign:'center', animation:'bounceIn 0.5s' }}>
          <div style={{ fontSize:'1.3rem', color:'#4ade80', fontWeight:700, marginBottom:16 }}>✅ Perfect! The graph matches the data table!</div>
          <ActionBtn onClick={next} color="#6366f1">{round < 2 ? 'Next Round →' : 'Next Station →'}</ActionBtn>
        </div>
      )}
    </div>
  );
}

// ── STATION 2 : Sort the Bars ────────────────────────────────────────────────
// Theme: Amber/Orange — Drag or tap to swap bars into ascending order.
function Station2({ onNext }) {
  const [round, setRound] = useState(0);
  const [bars, setBars] = useState([]);
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [isCorrect, setIsCorrect] = useState(false);
  
  useEffect(() => {
    // Generate 4 bars of different heights that are NOT already sorted
    let vals = [];
    while (true) {
      vals = [];
      while(vals.length < 4) {
        const v = randInt(2, 9);
        if(!vals.includes(v)) vals.push(v);
      }
      const sorted = [...vals].sort((a,b)=>a-b);
      const isSorted = vals.every((v,i) => v === sorted[i]);
      // Also ensure reverse sorted doesn't just need 1 swap
      if (!isSorted) break; 
    }
    const newBars = vals.map((v, i) => ({
      id: i,
      val: v,
      label: NAMES[i],
      color: BAR_COLORS[i]
    }));
    setBars(newBars);
    setSelectedIdx(null);
    setIsCorrect(false);
  }, [round]);
  
  const handleTap = (idx) => {
    if (isCorrect) return;
    playTapSound();
    if (selectedIdx === null) {
      setSelectedIdx(idx);
    } else {
      if (selectedIdx === idx) {
        setSelectedIdx(null);
        return;
      }
      // Swap
      const newBars = [...bars];
      const temp = newBars[selectedIdx];
      newBars[selectedIdx] = newBars[idx];
      newBars[idx] = temp;
      setBars(newBars);
      setSelectedIdx(null);
      
      // Check if sorted
      const sorted = [...newBars].sort((a,b) => a.val - b.val);
      const correct = newBars.every((b, i) => b.val === sorted[i].val);
      if (correct) {
        setIsCorrect(true);
        playCorrectSound();
      }
    }
  };
  
  const next = () => { if (round < 2) setRound(r => r + 1); else onNext(); };
  
  return (
    <div>
      <div style={{ textAlign:'center', marginBottom:8 }}>
        <div style={{ display:'inline-block', padding:'8px 22px', borderRadius:99,
          background:'linear-gradient(135deg,rgba(245,158,11,0.25),rgba(251,191,36,0.15))',
          border:'1px solid rgba(251,191,36,0.5)', marginBottom:14,
          boxShadow:'0 0 20px rgba(245,158,11,0.2)' }}>
          <span style={{ color:'#fde68a', fontWeight:800, fontSize:'1rem' }}>⚖️ Station 2 · Sort the Bars</span>
        </div>
        <p style={{ color:'var(--text-secondary)', fontSize:'1.1rem', fontWeight:600 }}>
          Tap two bars to swap them. Arrange them from <strong style={{ color:'#fde68a' }}>shortest</strong> to <strong style={{ color:'#fde68a' }}>tallest</strong>!
        </p>
      </div>
      <RoundPills round={round} />
      
      <div style={{ background:'rgba(0,0,0,0.15)', border:'1px solid rgba(245,158,11,0.2)', borderRadius:20, padding:'24px 10px 16px', marginBottom:20, height: 280, width: '100%', maxWidth: 500, overflowX: 'auto' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 24, minWidth: 'max-content', height: '100%', margin: '0 auto', padding: '0 10px' }}>
          {bars.map((b, i) => (
            <div key={b.id} onClick={() => handleTap(i)} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: isCorrect ? 'default' : 'pointer', transform: selectedIdx === i ? 'translateY(-15px)' : 'none', transition: 'transform 0.2s cubic-bezier(0.34,1.56,0.64,1)', opacity: selectedIdx !== null && selectedIdx !== i ? 0.6 : 1, width: 60 }}>
              <span style={{ color: '#fff', fontWeight: 800, fontSize: '1.2rem', marginBottom: 6 }}>{b.val}</span>
              <div style={{ width: '100%', height: b.val * 18, background: `linear-gradient(to top, ${b.color}, ${b.color}cc)`, borderRadius: '8px 8px 0 0', boxShadow: selectedIdx === i ? `0 0 20px ${b.color}` : 'none', border: selectedIdx === i ? '2px solid white' : '2px solid transparent', transition: 'box-shadow 0.2s' }} />
              <span style={{ color: b.color, fontWeight: 700, fontSize: '0.85rem', marginTop: 8 }}>{b.label}</span>
            </div>
          ))}
        </div>
      </div>
      
      {isCorrect ? (
        <div style={{ textAlign:'center', animation:'bounceIn 0.5s' }}>
          <div style={{ fontSize:'1.3rem', color:'#4ade80', fontWeight:700, marginBottom:16 }}>✅ Great! The bars are sorted!</div>
          <ActionBtn onClick={next} color="#f59e0b">{round < 2 ? 'Next Round →' : 'Next Station →'}</ActionBtn>
        </div>
      ) : (
        <div style={{ height: 60 }}></div>
      )}
    </div>
  );
}

// ── STATION 3 : Label the Graph ──────────────────────────────────────────────────
// Theme: Purple — Place the missing labels on the graph
function Station3({ onNext }) {
  const [round, setRound] = useState(0);
  const [placed, setPlaced] = useState({ title: null, yAxis: null, xAxis: null });
  const [selectedLabel, setSelectedLabel] = useState(null);
  const [isCorrect, setIsCorrect] = useState(false);
  const [answered, setAnswered] = useState(false);

  // Define rounds
  const roundsData = [
    { title: 'Favorite Pets', y: 'Number of Votes', x: 'Types of Pets' },
    { title: 'Books Read', y: 'Students', x: 'Months' },
    { title: 'Candy Sold', y: 'Boxes', x: 'Weeks' },
  ];

  const currentRound = roundsData[round];
  
  // All labels to show as chips
  const allLabels = [currentRound.title, currentRound.y, currentRound.x];
  // Shuffle them once per round
  const [chips, setChips] = useState([]);
  
  useEffect(() => {
    setChips(shuffle([...allLabels]));
    setPlaced({ title: null, yAxis: null, xAxis: null });
    setSelectedLabel(null);
    setIsCorrect(false);
    setAnswered(false);
  }, [round]);

  const handleChipClick = (label) => {
    if (answered && isCorrect) return;
    playTapSound();
    setSelectedLabel(selectedLabel === label ? null : label);
  };

  const handleDropzoneClick = (zoneId) => {
    if (answered && isCorrect) return;
    
    // If we have a selected label, place it
    if (selectedLabel) {
      playTapSound();
      setPlaced(prev => {
        const newPlaced = { ...prev };
        // If the label is already in another zone, remove it from there
        for (const key in newPlaced) {
          if (newPlaced[key] === selectedLabel) newPlaced[key] = null;
        }
        newPlaced[zoneId] = selectedLabel;
        return newPlaced;
      });
      setSelectedLabel(null);
    } else if (placed[zoneId]) {
      // If clicking an occupied dropzone without a selected label, remove the label
      playTapSound();
      setPlaced(prev => ({ ...prev, [zoneId]: null }));
    }
  };

  const checkAnswer = () => {
    const correct = 
      placed.title === currentRound.title &&
      placed.yAxis === currentRound.y &&
      placed.xAxis === currentRound.x;
    
    setAnswered(true);
    setIsCorrect(correct);
    if (correct) playCorrectSound(); else playWrongSound();
  };

  const next = () => { if (round < 2) setRound(r => r + 1); else onNext(); };

  return (
    <div>
      <div style={{ textAlign:'center', marginBottom:8 }}>
        <div style={{ display:'inline-block', padding:'8px 22px', borderRadius:99,
          background:'linear-gradient(135deg,rgba(168,85,247,0.25),rgba(192,132,252,0.15))',
          border:'1px solid rgba(192,132,252,0.5)', marginBottom:14,
          boxShadow:'0 0 20px rgba(168,85,247,0.2)' }}>
          <span style={{ color:'#d8b4fe', fontWeight:800, fontSize:'1rem' }}>🏷️ Station 3 · Label the Graph</span>
        </div>
        <p style={{ color:'var(--text-secondary)', fontSize:'1.1rem', fontWeight:600 }}>
          Tap a label, then tap a dashed box to place it on the graph!
        </p>
      </div>
      <RoundPills round={round} />

      {/* Chips Area */}
      <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 24, minHeight: 40 }}>
        {chips.map(label => {
          const isPlaced = Object.values(placed).includes(label);
          if (isPlaced) return null; // Hide if placed
          const isSelected = selectedLabel === label;
          return (
            <div 
              key={label}
              onClick={() => handleChipClick(label)}
              style={{ 
                padding: '8px 16px', background: isSelected ? '#a855f7' : 'rgba(168,85,247,0.2)', 
                color: isSelected ? '#fff' : '#d8b4fe', borderRadius: 8, border: `2px solid ${isSelected ? '#d8b4fe' : '#a855f7'}`,
                cursor: 'pointer', fontWeight: 700, fontSize: '0.9rem',
                transform: isSelected ? 'scale(1.05)' : 'none', transition: 'all 0.2s',
                boxShadow: isSelected ? '0 0 12px rgba(168,85,247,0.6)' : 'none'
              }}>
              {label}
            </div>
          );
        })}
      </div>

      {/* Graph Area */}
      <div style={{ background:'rgba(0,0,0,0.25)', border:'1px solid rgba(168,85,247,0.3)', borderRadius:24, padding:'30px 10px 20px 60px', marginBottom:20, width: '100%', maxWidth: 500, overflowX: 'auto', boxShadow: 'inset 0 0 40px rgba(0,0,0,0.5)' }}>
        <div style={{ display: 'flex', flexDirection: 'column', minWidth: 360, height: 320, position: 'relative' }}>

        {/* Title Dropzone */}
        <div 
          onClick={() => handleDropzoneClick('title')}
          style={{ alignSelf: 'center', marginBottom: 15, padding: '8px 24px', minWidth: 220, minHeight: 44,
            border: placed.title ? '2px solid #a855f7' : '2px dashed rgba(168,85,247,0.5)', 
            background: placed.title ? 'rgba(168,85,247,0.2)' : 'rgba(0,0,0,0.3)',
            borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: '#d8b4fe', fontWeight: 800, fontSize: '1.1rem',
            boxShadow: selectedLabel && !placed.title ? '0 0 15px rgba(216,180,254,0.3) inset' : 'none',
            transition: 'all 0.2s'
          }}>
          {placed.title || <span style={{ opacity: 0.4 }}>Graph Title</span>}
        </div>

        {/* Y-Axis Dropzone */}
        <div style={{ position: 'absolute', left: -55, top: '55%', transform: 'translateY(-50%)', width: 38, height: 160, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div 
            onClick={() => handleDropzoneClick('yAxis')}
            style={{ transform: 'rotate(-90deg)', 
              padding: '6px 16px', minWidth: 160, minHeight: 38, whiteSpace: 'nowrap',
              border: placed.yAxis ? '2px solid #a855f7' : '2px dashed rgba(168,85,247,0.5)', 
              background: placed.yAxis ? 'rgba(168,85,247,0.2)' : 'rgba(0,0,0,0.3)',
              borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', color: '#d8b4fe', fontWeight: 800, fontSize: '0.95rem',
              boxShadow: selectedLabel && !placed.yAxis ? '0 0 15px rgba(216,180,254,0.3) inset' : 'none',
              transition: 'all 0.2s'
            }}>
            {placed.yAxis || <span style={{ opacity: 0.4 }}>Y-Axis Label</span>}
          </div>
        </div>
        {/* The Graph Canvas */}
        <div style={{ position: 'relative', flex: 1, borderLeft: '3px solid rgba(255,255,255,0.4)', borderBottom: '3px solid rgba(255,255,255,0.4)', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-around', padding: '0 30px' }}>
          
          {/* Background Grid Lines & Scale */}
          {[0, 20, 40, 60, 80, 100].map((pct, i) => (
            <div key={i} style={{ position: 'absolute', left: 0, right: 0, bottom: `${pct}%`, borderBottom: pct > 0 ? '1px dashed rgba(255,255,255,0.1)' : 'none', display: 'flex', alignItems: 'flex-end', pointerEvents: 'none' }}>
              <span style={{ position: 'absolute', left: -20, transform: 'translateY(50%)', fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', fontWeight: 600 }}>{pct/10}</span>
            </div>
          ))}

          {/* Data Bars */}
          {['#3b82f6', '#ef4444', '#10b981'].map((color, i) => {
            const h = [40, 80, 60][i];
            const cats = {
              0: ['Dogs', 'January', 'Week 1'],
              1: ['Cats', 'February', 'Week 2'],
              2: ['Birds', 'March', 'Week 3']
            };
            return (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end', zIndex: 1, width: 45 }}>
                <div style={{ width: '100%', height: `${h}%`, background: `linear-gradient(to top, ${color}, ${color}cc)`, borderRadius: '6px 6px 0 0', boxShadow: '0 4px 10px rgba(0,0,0,0.3)' }} />
                <span style={{ position: 'absolute', bottom: -28, fontSize: '0.85rem', fontWeight: 700, color: 'rgba(255,255,255,0.7)', whiteSpace: 'nowrap' }}>
                  {cats[i][round]}
                </span>
              </div>
            );
          })}
        </div>

        {/* X-Axis Dropzone */}
        <div 
          onClick={() => handleDropzoneClick('xAxis')}
          style={{ alignSelf: 'center', marginTop: 35, padding: '6px 16px', minWidth: 160, minHeight: 38,
            border: placed.xAxis ? '2px solid #a855f7' : '2px dashed rgba(168,85,247,0.5)', 
            background: placed.xAxis ? 'rgba(168,85,247,0.2)' : 'rgba(0,0,0,0.3)',
            borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: '#d8b4fe', fontWeight: 800, fontSize: '0.9rem',
            boxShadow: selectedLabel && !placed.xAxis ? '0 0 15px rgba(216,180,254,0.3) inset' : 'none',
            transition: 'all 0.2s', whiteSpace: 'nowrap'
          }}>
          {placed.xAxis || <span style={{ opacity: 0.4 }}>X-Axis Label</span>}
        </div>
        </div>

      </div>

      {!answered || !isCorrect ? (
        <div style={{ textAlign:'center' }}>
          {answered && !isCorrect && (
            <div style={{ color:'var(--red)', fontWeight:700, fontSize:'1.1rem', marginBottom:12, animation:'shake 0.4s' }}>❌ Some labels are in the wrong spot!</div>
          )}
          <div style={{ opacity: (!placed.title || !placed.yAxis || !placed.xAxis) ? 0.5 : 1, pointerEvents: (!placed.title || !placed.yAxis || !placed.xAxis) ? 'none' : 'auto' }}>
            <ActionBtn onClick={checkAnswer} color="#a855f7">Check Answer</ActionBtn>
          </div>
        </div>
      ) : (
        <div style={{ textAlign:'center', animation:'bounceIn 0.5s' }}>
          <div style={{ fontSize:'1.3rem', color:'#4ade80', fontWeight:700, marginBottom:16 }}>✅ Brilliant! You labeled the graph perfectly!</div>
          <ActionBtn onClick={next} color="#a855f7">{round < 2 ? 'Next Round →' : 'Next Station →'}</ActionBtn>
        </div>
      )}
    </div>
  );
}

// ── STATION 4 : Scale Master ──────────────────────────────────────────────────
// Theme: Pink — Reading scales that jump by 2, 5, or 10
function Station4({ onNext }) {
  const [round, setRound] = useState(0);
  const [bars, setBars] = useState([]);
  const [scaleStep, setScaleStep] = useState(2);
  const [targetIdx, setTargetIdx] = useState(0);
  const [inputValue, setInputValue] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  useEffect(() => {
    const count = 3 + (round === 2 ? 1 : 0);
    const step = round === 0 ? 2 : round === 1 ? 5 : 10;
    
    let vals;
    do { 
        // Bars will land on exact gridlines to practice reading scales
        vals = Array.from({ length: count }, () => randInt(1, 5) * step); 
    }
    while (new Set(vals).size !== vals.length);
    
    const newBars = vals.map((v, i) => ({ val: v, label: NAMES[i], color: BAR_COLORS[i] }));
    const ti = randInt(0, count - 1);
    const correctVal = newBars[ti].val;
    
    setScaleStep(step);
    setBars(newBars);
    setTargetIdx(ti);
    setInputValue(0);
    setAnswered(false);
    setIsCorrect(false);
  }, [round]);

  const adjustValue = (delta) => {
    if (answered) return;
    playTapSound();
    setInputValue(prev => Math.max(0, prev + delta));
  };

  const handleSubmit = () => {
    if (answered) return;
    playTapSound();
    const correct = inputValue === bars[targetIdx].val;
    setIsCorrect(correct);
    setAnswered(true);
    if (correct) playCorrectSound(); else playWrongSound();
  };

  const next = () => { if (round < 2) setRound(r => r + 1); else onNext(); };
  const correctVal = bars[targetIdx]?.val;

  return (
    <div>
      <div style={{ textAlign:'center', marginBottom:8 }}>
        <div style={{ display:'inline-block', padding:'6px 18px', borderRadius:99, background:'rgba(236,72,153,0.15)', border:'1px solid rgba(236,72,153,0.4)', marginBottom:12 }}>
          <span style={{ color:'#f472b6', fontWeight:700, fontSize:'0.85rem' }}>📏 Station 4 · Scale Master</span>
        </div>
        <p style={{ color:'var(--text-secondary)', fontSize:'1rem' }}>
          The scale jumps by {scaleStep}s! What is the value of <strong style={{ color: bars[targetIdx]?.color || '#f472b6' }}>{bars[targetIdx]?.label}'s</strong> bar?
        </p>
      </div>
      <RoundPills round={round} />

      <div style={{ background:'rgba(236,72,153,0.04)', border:'1px solid rgba(236,72,153,0.15)', borderRadius:18, padding:'24px 20px 16px', marginBottom:24 }}>
        <BarGraph bars={bars} highlightIdx={targetIdx} showValues={answered} scaleStep={scaleStep} />
      </div>

      <div style={{ display:'flex', flexDirection: 'column', alignItems: 'center', gap: 20, marginBottom:20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          {!answered && (
            <button 
              onClick={() => adjustValue(-scaleStep)} 
              disabled={inputValue === 0}
              style={{ width: 50, height: 50, borderRadius: '50%', background: 'rgba(236,72,153,0.2)', border: '2px solid rgba(236,72,153,0.5)', color: '#fff', fontSize: '2rem', cursor: inputValue === 0 ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: inputValue === 0 ? 0.5 : 1 }}
            >-</button>
          )}
          
          <div style={{ fontSize: '2.5rem', fontWeight: 800, padding: '10px 40px', background: 'rgba(0,0,0,0.4)', border: `3px solid ${answered ? (isCorrect ? '#4ade80' : 'var(--red)') : 'rgba(236,72,153,0.6)'}`, borderRadius: 20, minWidth: 140, textAlign: 'center', color: answered ? (isCorrect ? '#4ade80' : 'var(--red)') : '#fff', animation: answered && !isCorrect ? 'shake 0.4s' : 'none', boxShadow: `0 0 20px ${answered ? (isCorrect ? '#4ade8044' : 'var(--red)') : 'rgba(236,72,153,0.2)'}` }}>
            {inputValue}
          </div>
          
          {!answered && (
            <button 
              onClick={() => adjustValue(scaleStep)} 
              style={{ width: 50, height: 50, borderRadius: '50%', background: 'rgba(236,72,153,0.2)', border: '2px solid rgba(236,72,153,0.5)', color: '#fff', fontSize: '2rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >+</button>
          )}
        </div>

        {!answered && (
          <ActionBtn onClick={handleSubmit} color="#f472b6">Submit Answer</ActionBtn>
        )}
      </div>

      {answered && (
        <div style={{ textAlign:'center', animation:'bounceIn 0.5s' }}>
          {isCorrect
            ? <div style={{ fontSize:'1.2rem', color:'#4ade80', fontWeight:700, marginBottom:16 }}>✅ Exactly right!</div>
            : <div style={{ fontSize:'1.1rem', color:'var(--red)', fontWeight:700, marginBottom:16 }}>❌ The correct answer is {correctVal}.</div>
          }
          <ActionBtn onClick={next} color="#ec4899">{round < 2 ? 'Next Round →' : 'Next Station →'}</ActionBtn>
        </div>
      )}
    </div>
  );
}

// ── STATION 5 : Fix the Bar ────────────────────────────────────────────────────
// Theme: Violet — One bar has wrong value, student picks correct one
function Station5({ onComplete }) {
  const [round, setRound] = useState(0);
  const [bars, setBars] = useState([]);
  const [fixIdx, setFixIdx] = useState(0);
  const [correctVal, setCorrectVal] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  useEffect(() => {
    const count = 3 + round;
    let vals;
    do { vals = Array.from({ length: count }, () => randInt(2, 9)); }
    while (new Set(vals).size !== vals.length);
    const newBars = vals.map((v, i) => ({ val: v, label: NAMES[i % NAMES.length], color: BAR_COLORS[i % BAR_COLORS.length] }));
    const fi = randInt(0, count - 1);
    const correct = newBars[fi].val;
    let wrongVal;
    do { wrongVal = randInt(1, 9); } while (wrongVal === correct);
    const displayBars = newBars.map((b, i) => i === fi ? { ...b, val: wrongVal } : b);

    setBars(displayBars); setFixIdx(fi); setCorrectVal(correct);
    setAnswered(false); setIsCorrect(false);
  }, [round]);

  const adjustBar = (delta) => {
    if (answered && isCorrect) return;
    playTapSound();
    setBars(prev => prev.map((b, i) => {
      if (i === fixIdx) {
        let n = b.val + delta;
        if (n < 0) n = 0;
        if (n > 10) n = 10;
        return { ...b, val: n };
      }
      return b;
    }));
  };

  const handleCheck = () => {
    if (answered && isCorrect) return;
    const currentVal = bars[fixIdx].val;
    const correct = currentVal === correctVal;
    setAnswered(true);
    setIsCorrect(correct);
    if (correct) playCorrectSound(); else playWrongSound();
  };

  const next = () => { if (round < 2) setRound(r => r + 1); else onComplete(); };

  return (
    <div>
      <div style={{ textAlign:'center', marginBottom:8 }}>
        <div style={{ display:'inline-block', padding:'6px 18px', borderRadius:99, background:'rgba(139,92,246,0.15)', border:'1px solid rgba(139,92,246,0.4)', marginBottom:12 }}>
          <span style={{ color:'#a78bfa', fontWeight:700, fontSize:'0.85rem' }}>🔧 Station 5 · Fix the Bar</span>
        </div>
        <p style={{ color:'var(--text-secondary)', fontSize:'1rem' }}>
          The data says <strong style={{ color: bars[fixIdx]?.color }}>{bars[fixIdx]?.label}</strong> should have{' '}
          <strong style={{ color:'#a78bfa', fontSize:'1.2rem' }}>{correctVal}</strong> votes, but the bar is <strong style={{ color:'var(--red)' }}>wrong</strong>! Fix it!
        </p>
      </div>
      <RoundPills round={round} />

      <div style={{ background:'rgba(139,92,246,0.04)', border:'1px solid rgba(139,92,246,0.15)', borderRadius:18, padding:'24px 20px 16px', marginBottom:20 }}>
        <BarGraph 
          bars={bars} 
          highlightIdx={fixIdx} 
          showValues={true} 
          renderActions={(idx) => {
            if (idx === fixIdx) {
              return (
                <div style={{ display: 'flex', gap: 8 }}>
                  <button 
                    onClick={() => adjustBar(-1)}
                    style={{ width: 32, height: 32, borderRadius: '50%', border: 'none', background: 'rgba(255,255,255,0.1)', color: '#fff', fontSize: '1.2rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  >-</button>
                  <button 
                    onClick={() => adjustBar(1)}
                    style={{ width: 32, height: 32, borderRadius: '50%', border: 'none', background: 'rgba(139,92,246,0.5)', color: '#fff', fontSize: '1.2rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  >+</button>
                </div>
              );
            }
            return null;
          }}
        />
      </div>

      {!answered || !isCorrect ? (
        <div style={{ textAlign:'center' }}>
          {answered && !isCorrect && (
            <div style={{ color:'var(--red)', fontWeight:700, fontSize:'1.1rem', marginBottom:12, animation:'shake 0.4s' }}>❌ That's not {correctVal}. Keep fixing!</div>
          )}
          <ActionBtn onClick={handleCheck} color="#8b5cf6">Check Fix</ActionBtn>
        </div>
      ) : (
        <div style={{ textAlign:'center', animation:'bounceIn 0.5s' }}>
          <div style={{ fontSize:'1.2rem', color:'#4ade80', fontWeight:700, marginBottom:16 }}>🔧 Fixed! {bars[fixIdx]?.label}'s bar is now correctly at {correctVal}!</div>
          <ActionBtn onClick={next} color="#8b5cf6">{round < 2 ? 'Next Round →' : '🎉 Complete Simulation!'}</ActionBtn>
        </div>
      )}
    </div>
  );
}

// ── MAIN ──────────────────────────────────────────────────────────────────────

const STATIONS_META = [
  { icon: '📝', label: 'Graph Creator', color: '#818cf8' },
  { icon: '🏗️', label: 'Build a Bar',   color: '#fbbf24' },
  { icon: '⚖️', label: 'Compare Bars',  color: '#34d399' },
  { icon: '📏', label: 'Scale Master',color: '#f472b6' },
  { icon: '🔧', label: 'Fix the Bar',   color: '#a78bfa' },
];

export default function SimulatePhase({ onComplete }) {
  const [station, setStation] = useState(0);
  const nextStation = useCallback(() => setStation(s => Math.min(s + 1, 4)), []);
  const meta = STATIONS_META[station];

  useEffect(() => {
    playVoice(`station_${station + 1}`);
    return () => stopVoice();
  }, [station]);

  return (
    <div className="simulate-phase" style={{ padding: '80px 32px 40px', display:'flex', flexDirection:'column', alignItems:'center', minHeight:'100vh', width:'100%' }}>

      {/* Station progress tabs */}
      <div style={{ display:'flex', gap:6, marginBottom:'2.5rem', background:'rgba(0,0,0,0.25)', borderRadius:18, padding:10, maxWidth:860, width:'100%', boxShadow:'0 4px 24px rgba(0,0,0,0.3)' }}>
        {STATIONS_META.map((s, i) => (
          <div key={i} style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', gap:6, padding:'12px 4px', borderRadius:12,
            background: i === station ? `${s.color}22` : 'transparent', border:`1.5px solid ${i === station ? s.color : 'transparent'}`,
            boxShadow: i === station ? `0 0 16px ${s.color}33` : 'none', transition:'all 0.35s' }}>
            <span style={{ fontSize: i === station ? '1.6rem' : '1.2rem', transition:'all 0.3s' }}>
              {i < station ? '✅' : s.icon}
            </span>
            <span style={{ fontSize:'0.68rem', fontWeight: i === station ? 700 : 400,
              color: i === station ? s.color : i < station ? '#4ade80' : 'var(--text-muted)',
              textAlign:'center', lineHeight:1.3, transition:'all 0.3s' }}>
              {s.label}
            </span>
          </div>
        ))}
      </div>

      {/* Single unified station card */}
      <div className="glass-card" style={{ maxWidth:860, width:'100%', padding:'2.5rem 3rem', animation:'slideUp 0.4s ease',
        borderTop:`3px solid ${meta.color}`, boxShadow:`0 8px 48px ${meta.color}18`, minHeight:520, display:'flex', flexDirection:'column', justifyContent:'flex-start' }}>
        {station === 0 && <Station1 onNext={nextStation} />}
        {station === 1 && <Station2 onNext={nextStation} />}
        {station === 2 && <Station3 onNext={nextStation} />}
        {station === 3 && <Station4 onNext={nextStation} />}
        {station === 4 && <Station5 onComplete={onComplete} />}
      </div>
    </div>
  );
}
