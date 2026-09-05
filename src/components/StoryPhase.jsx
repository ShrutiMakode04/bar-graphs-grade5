import { useState, useEffect, useCallback } from 'react';
import { playVoice, stopVoice } from '../utils/audio';

const STORY_SLIDES = [
  {
    image: '/images/new1.png',
    title: "The Blank Canvas",
    text: "John, Mike, and Sarah are ready to learn about Bar Graphs! They look at a huge blank template on a whiteboard, wondering how to start.",
    highlight: '"Where do the numbers go?"',
    mascotText: "Let's build a graph! 🏗️",
  },
  {
    image: '/images/new2.png',
    title: "X and Y Axes",
    text: "They learn that a bar graph has two main parts: a horizontal X-axis for the names, and a vertical Y-axis for the numbers!",
    highlight: '"Categories at the bottom!"',
    mascotText: "Axes hold our data! 📈",
  },
  {
    image: '/images/new3.png',
    title: "Drawing the Bars",
    text: "Using giant colorful markers, they draw tall rectangular bars. The height of each bar shows exactly how big the number is!",
    highlight: '"Taller bar = Bigger number!"',
    mascotText: "Coloring is fun! 🖍️",
  },
  {
    image: '/images/slide3.png',
    title: "Reading the Heights",
    text: "They look closely at the height of the tallest bar to read the exact number on the Y-axis. The red bar reaches all the way to 10!",
    highlight: '"Look at the line!"',
    mascotText: "Read carefully! 📏",
  },
  {
    image: '/images/slide4.png',
    title: "Problem Solved!",
    text: "The finished bar graph clearly shows the winner! Bar graphs make it super easy to compare data quickly. They celebrate their success!",
    highlight: '"Comparing makes it easy!"',
    mascotText: "You are ready! 🚀",
  },
];

export default function StoryPhase({ onComplete }) {
  const [slide, setSlide] = useState(0);
  const [anim, setAnim] = useState(false);
  const [textVis, setTextVis] = useState(false);
  const [hlVis, setHlVis] = useState(false);
  
  const s = STORY_SLIDES[slide];
  const isLast = slide === STORY_SLIDES.length - 1;
  const pct = ((slide + 1) / STORY_SLIDES.length) * 100;

  useEffect(() => {
    playVoice(`story_${slide}`);
    return () => stopVoice();
  }, [slide]);

  useEffect(() => {
    setTextVis(false); setHlVis(false);
    const t1 = setTimeout(() => setTextVis(true), 100);
    const t2 = setTimeout(() => setHlVis(true), 800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [slide]);

  const goNext = useCallback(() => {
    if (anim) return;
    setAnim(true);
    setTimeout(() => { isLast ? onComplete() : setSlide(i => i + 1); setAnim(false); }, 400);
  }, [anim, isLast, onComplete]);

  const goPrev = useCallback(() => {
    if (anim || slide === 0) return;
    setAnim(true);
    setTimeout(() => { setSlide(i => i - 1); setAnim(false); }, 400);
  }, [anim, slide]);

  return (
    <div className="story-phase" style={{ width: '100%', maxWidth: '100vw', padding: '40px 2vw' }}>
      <div className="story-progress" style={{ maxWidth: '1100px', margin: '0 auto 20px', width: '100%' }}>
        <div className="story-progress-bar"><div className="story-progress-fill" style={{ width: `${pct}%` }} /></div>
        <span className="story-progress-label" style={{ fontSize: '1rem' }}>{slide + 1} / {STORY_SLIDES.length}</span>
      </div>
      
      <div className={`story-card ${anim ? 'flipping' : ''} story-card-inner`} style={{ maxWidth: '1100px', width: '100%', margin: '0 auto', display: 'flex', flexDirection: 'row', overflow: 'hidden' }}>
        
        <div className="story-image-section" style={{ flex: '1.2', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0', background: 'var(--bg-card)' }}>
          <img src={s.image} alt={s.title} className="story-image" style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block', borderRadius: '1rem 0 0 1rem' }} onError={(e) => { e.target.style.display = 'none'; }} />
        </div>

        <div className="story-text-section" style={{ flex: '1', padding: '40px 50px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <h2 className="story-title" style={{ fontSize: '2.4rem', marginBottom: '1.2rem' }}>{s.title}</h2>
          <p className={`story-text ${textVis ? 'revealed' : ''}`} style={{ fontSize: '1.4rem', lineHeight: '1.6', fontWeight: 'bold' }}>{s.text}</p>
          <div className={`story-highlight ${hlVis ? 'visible' : ''}`} style={{ marginTop: '2rem', padding: '14px 20px' }}>
            <span>✨</span><span className="story-highlight-text" style={{ fontSize: '1.2rem' }}>{s.highlight}</span><span>✨</span>
          </div>
          <div className="story-mascot" style={{ marginTop: '2rem' }}>
            <div className="mascot" style={{ width: 50, height: 50, fontSize: '1.8rem' }}>🤖</div>
            <div className="speech-bubble" style={{ fontSize: '1.1rem', padding: '10px 18px', maxWidth: '280px' }}>{s.mascotText}</div>
          </div>
        </div>
      </div>
      
      <div className="story-nav" style={{ maxWidth: '1100px', margin: '30px auto 0', width: '100%' }}>
        <button className="btn btn-outline btn-sm" onClick={goPrev} disabled={slide === 0} style={{ opacity: slide === 0 ? 0.3 : 1, fontSize: '1.1rem', padding: '12px 24px' }}>← Back</button>
        <div className="story-dots">
          {STORY_SLIDES.map((_, i) => (<div key={i} className={`story-dot ${i === slide ? 'active' : i < slide ? 'completed' : ''}`} style={{ width: '14px', height: '14px' }} />))}
        </div>
        <button className={`btn ${isLast ? 'btn-green' : 'btn-primary'} btn-sm`} onClick={goNext} style={{ fontSize: '1.1rem', padding: '12px 24px' }}>
          {isLast ? "🚀 Let's Explore!" : 'Next →'}
        </button>
      </div>
    </div>
  );
}
