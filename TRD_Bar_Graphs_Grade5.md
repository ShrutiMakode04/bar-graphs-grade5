# Technical Requirements Document (TRD)

## Bar Graphs — Reading, Building & Interpreting Data | Grade 5 Math
### Intellia | Global Grade 5 Mathematics Curriculum

---

> **Reference Repo (structural mirror):** https://github.com/dsamyak/equal
> **Reference UI (visual mirror):** https://equal-tau.vercel.app/

---

## 1. Technical Overview

This document specifies the architecture, component design, state management, data models, simulation logic, gamification implementation, audio pipeline, and quality standards for **"Bar Graphs — Reading, Building & Interpreting Data,"** an interactive lesson module within Intellia's Grade 5 Math program.

The module is a **React 18 application (Vite + JSX)**, structured to mirror the reference repository `https://github.com/dsamyak/equal` and styled to match `https://equal-tau.vercel.app/`. Production deployment target is embedded delivery at:
`https://intelliasg.com/courses/grade-5-math/lessons/bar-graphs/`

Audio narration uses **ElevenLabs** exclusively in production (no browser TTS fallback), mirroring the reference pipeline. The accompanying interactive prototype delivered in this chat substitutes the Web Speech API for narration and Tone.js for sound design, since it runs client-only with no server-side secret storage — see §8.4 for the exact seam where production would swap this back to ElevenLabs.

---

## 2. Technology Stack

| Layer | Technology | Rationale |
|---|---|---|
| UI Framework | React 18 (JSX, Vite) | Matches reference repo structure exactly |
| State Management | `useState` + `useReducer` | Sufficient for single-module complexity |
| Styling | Tailwind utility classes + scoped CSS keyframes | Matches reference CSS approach |
| Icons | Lucide React | Available in target environment |
| Animation | CSS keyframes + transitions | No external dependency needed |
| SVG Charts | Inline SVG (React) | Full control over bar-graph-specific interaction/animation |
| Persistence (production) | `localStorage` | Session state, no backend required |
| Persistence (this prototype) | Artifact key-value storage (`window.storage`) | Sandboxed equivalent of localStorage for the delivered prototype |
| Audio (production) | ElevenLabs API | Premium, consistent voice (Alice) |
| Audio (this prototype) | Web Speech API (`speechSynthesis`) + Tone.js | Client-only substitute; see §8.4 |
| Math / RNG | Vanilla JS | No library required |
| Build Tool | Vite | Matches reference repo (`vite.config.js` present) |

---

## 3. Project Structure (mirrors the reference repo)

```
bar-graphs/
├── public/
│   └── assets/
│       ├── audio/                     # Pre-generated .mp3 (ElevenLabs, production)
│       │   ├── audio_wonder_hook_0.mp3
│       │   ├── audio_story_panel1_0.mp3
│       │   ├── ...
│       │   └── audio_reflect_prompt_0.mp3
│       └── images/
│           ├── mascot-idle.svg
│           ├── mascot-happy.svg
│           ├── mascot-thinking.svg
│           ├── mascot-celebrate.svg
│           └── world-map-bg.svg
├── src/
│   ├── main.jsx                       # React entry point
│   ├── App.jsx                        # Root component, global state (useReducer)
│   ├── App.css                        # Global styles (mirrors reference CSS)
│   ├── components/
│   │   ├── IntroScreen.jsx            # Welcome + lesson overview + phase dot tracker
│   │   ├── ProgressMap.jsx            # 6-phase dot tracker (top bar)
│   │   ├── phases/
│   │   │   ├── WonderPhase.jsx        # Phase 1: hook animation + narration
│   │   │   ├── StoryPhase.jsx         # Phase 2: illustrated narrative panels
│   │   │   ├── SimulatePhase.jsx      # Phase 3: simulation station wrapper
│   │   │   ├── PlayPhase.jsx          # Phase 4: IntelliPlay™ practice engine
│   │   │   └── ReflectPhase.jsx       # Phase 5: journal + completion badge
│   │   ├── simulations/
│   │   │   ├── BuildStation.jsx       # Station A: tap-to-vote → live bar graph
│   │   │   ├── DetectiveStation.jsx   # Station B: click-the-bar reading tasks
│   │   │   └── ScaleStation.jsx       # Station C: scale choice + bar construction + double-bar bonus
│   │   ├── practice/
│   │   │   ├── QuestionRenderer.jsx   # Polymorphic dispatcher → kind-specific UI
│   │   │   ├── NumericQuestion.jsx    # Q1, Q2, Q4, Q7 (typed numeric answer)
│   │   │   ├── ClickBarQuestion.jsx   # Q3 (click-the-bar on the chart)
│   │   │   ├── TrueFalseQuestion.jsx  # Q5
│   │   │   ├── ScaleChoiceQuestion.jsx# Q6
│   │   │   ├── DoubleBarQuestion.jsx  # Q8
│   │   │   └── HintOverlay.jsx        # Hint 1 & 2 + animated explanation
│   │   ├── gamification/
│   │   │   ├── XPTracker.jsx          # XP bar + floating XP animation
│   │   │   ├── StreakCounter.jsx      # Fire streak counter
│   │   │   ├── LevelBadge.jsx         # Current level + title (§10.2)
│   │   │   └── BadgePanel.jsx         # Badge grid + unlock toast
│   │   └── shared/
│   │       ├── Mascot.jsx             # LearnFlow with mood states
│   │       ├── BarChart.jsx           # Reusable inline-SVG bar chart (the signature component)
│   │       ├── VoteCard.jsx           # Tappable category card (Station A)
│   │       ├── ScaleStepper.jsx       # +/- stepper snapped to a scale increment
│   │       └── FeedbackOverlay.jsx    # Correct/incorrect overlay with animation
│   ├── data/
│   │   ├── themePacks.js              # Snacks / Trips / Sports / Pets category pools
│   │   ├── namePool.js                # Global name list for word problems
│   │   └── storyContent.js            # Story phase panel data (text + visuals)
│   ├── hooks/
│   │   ├── useAudio.js                # Narration playback hook (ElevenLabs in prod)
│   │   ├── useGameState.js            # Gamification state hook
│   │   └── usePersistentState.js      # Session persistence hook (localStorage / window.storage)
│   └── utils/
│       ├── random.js                  # randInt, pick, pickN, shuffle (Fisher-Yates)
│       ├── questionGenerators.js       # 8 procedural question-template functions (§5, §9)
│       ├── scale.js                   # niceScale() and related chart-scale math
│       ├── scoring.js                 # XP + star calculation
│       └── badgeEngine.js             # Badge unlock condition logic
├── scripts/
│   ├── generate_audio.js              # Offline ElevenLabs audio pre-generation (production)
│   └── clean_audio.js                 # Remove orphaned .mp3 files
├── api/
│   └── elevenlabs.js                  # ElevenLabs proxy (server-side key; production only)
├── index.html
├── package.json
├── vite.config.js
└── .gitignore
```

---

## 4. Application State Architecture

### 4.1 Global State (`App.jsx` — `useReducer`)

```js
const initialState = {
  // Navigation
  phase: 'intro',            // 'intro'|'wonder'|'story'|'simulate'|'play'|'reflect'
  storyPanel: 0,              // 0–5 (6 story panels)
  simStation: 0,               // 0=Build, 1=Detective, 2=ScaleArchitect
  simStationsComplete: [false, false, false],

  // Practice (Play) phase
  currentQuestion: null,       // procedurally generated Question object (see §5)
  questionsAnswered: 0,
  correctCount: 0,
  attemptCount: 0,             // attempts on current question (max 3)
  hintsUsed: 0,

  // Gamification
  xp: 0,
  level: 1,
  streak: 0,
  maxStreak: 0,
  badges: [],                  // array of unlocked badge IDs

  // Session metadata
  phaseComplete: { wonder: false, story: false, simulate: false, play: false, reflect: false },
  sessionId: crypto.randomUUID(),

  // Settings
  audioEnabled: true,
  soundEffectsEnabled: true,
};
```

### 4.2 Reducer Action Types

```js
const ACTIONS = {
  SET_PHASE: 'SET_PHASE',
  NEXT_STORY_PANEL: 'NEXT_STORY_PANEL',
  ADVANCE_SIM_STATION: 'ADVANCE_SIM_STATION',
  COMPLETE_SIM_STATION: 'COMPLETE_SIM_STATION',
  LOAD_QUESTION: 'LOAD_QUESTION',
  ANSWER_CORRECT: 'ANSWER_CORRECT',
  ANSWER_INCORRECT: 'ANSWER_INCORRECT',
  USE_HINT: 'USE_HINT',
  UNLOCK_BADGE: 'UNLOCK_BADGE',
  COMPLETE_PHASE: 'COMPLETE_PHASE',
  TOGGLE_AUDIO: 'TOGGLE_AUDIO',
  RESTORE_SESSION: 'RESTORE_SESSION',
  RESET_SESSION: 'RESET_SESSION',
};
```

### 4.3 Key Reducer Logic

```js
case ACTIONS.ANSWER_CORRECT: {
  const xpEarned = calcXP(state.attemptCount + 1, state.hintsUsed, state.streak);
  const newStreak = state.streak + 1;
  const newXp = state.xp + xpEarned;
  return {
    ...state,
    xp: newXp,
    level: calcLevel(newXp),
    streak: newStreak,
    maxStreak: Math.max(state.maxStreak, newStreak),
    questionsAnswered: state.questionsAnswered + 1,
    correctCount: state.correctCount + 1,
    hintsUsed: 0,
    attemptCount: 0,
  };
}

case ACTIONS.ANSWER_INCORRECT: {
  return {
    ...state,
    streak: 0,
    attemptCount: state.attemptCount + 1,
    questionsAnswered: state.attemptCount === 2 ? state.questionsAnswered + 1 : state.questionsAnswered, // count once, on final reveal
  };
}
```

---

## 5. Question & Chart Data Models

### 5.1 Question Schema

```ts
interface Question {
  id: string;                 // generated at runtime, e.g. "Q3-<random>"
  family: QuestionFamily;     // one of 8 (see §7.2 of PRD / §9 below)
  difficulty: 1 | 2 | 3;      // 1=easy, 2=medium, 3=hard
  kind: 'numeric' | 'clickbar' | 'truefalse' | 'mcq';

  // Chart driving this question (always present except pure vocabulary items)
  chart: {
    data: { label: string; emoji: string; value: number; color: string }[];
    scaleStep: number;
    maxValue: number;
    series2?: { label: string; emoji: string; value: number }[]; // double-bar only (Q8)
    legend?: [string, string];                                    // double-bar only
  };

  prompt: string;              // narrated + displayed question text
  options?: string[];          // mcq / truefalse / scale-choice
  correctIndex?: number;       // index into chart.data for clickbar; index into options for mcq
  correctValue?: number;       // numeric answer
  correctBool?: boolean;       // true/false answer

  hint1: string;
  hint2: string;
  explanation: string;
}

type QuestionFamily =
  | 'read_value'        // Q1
  | 'compare'            // Q2
  | 'extreme_clickbar'   // Q3
  | 'total'              // Q4
  | 'true_false'         // Q5
  | 'scale_choice'       // Q6
  | 'word_problem'       // Q7
  | 'double_bar';        // Q8
```

### 5.2 Sample Generated Question Objects

```js
// Q1 — Direct reading
{
  id: "Q1-a1b2",
  family: "read_value",
  difficulty: 1,
  kind: "numeric",
  chart: {
    data: [
      { label: "Pizza", emoji: "🍕", value: 8, color: "#FF6B6B" },
      { label: "Tacos", emoji: "🌮", value: 5, color: "#FFB800" },
      { label: "Sushi", emoji: "🍣", value: 11, color: "#2EC4B6" },
      { label: "Curry", emoji: "🍛", value: 6, color: "#4A90D9" },
    ],
    scaleStep: 2, maxValue: 12,
  },
  prompt: "How many students chose Sushi?",
  correctValue: 11,
  hint1: "Find the Sushi bar, then look at where its top lines up on the scale.",
  hint2: "Count up the gridlines from 0 to the top of the Sushi bar, 2 at a time.",
  explanation: "The Sushi bar reaches 11 on the scale.",
}

// Q7 — Word problem
{
  id: "Q7-c9d4",
  family: "word_problem",
  difficulty: 2,
  kind: "numeric",
  chart: {
    data: [
      { label: "Sushi", emoji: "🍣", value: 9, color: "#2EC4B6" },
      { label: "Tacos", emoji: "🌮", value: 6, color: "#FFB800" },
      { label: "Pizza", emoji: "🍕", value: 12, color: "#FF6B6B" },
      { label: "Curry", emoji: "🍛", value: 4, color: "#4A90D9" },
    ],
    scaleStep: 2, maxValue: 12,
  },
  prompt: "Mike wants to give 3 stickers to every student who chose Sushi. How many stickers does he need in total?",
  correctValue: 27,
  hint1: "First, find how many students chose Sushi from the graph.",
  hint2: "Now multiply that number by 3 stickers each.",
  explanation: "9 students chose Sushi. 9 × 3 = 27 stickers.",
}

// Q8 — Double bar graph
{
  id: "Q8-f7g1",
  family: "double_bar",
  difficulty: 3,
  kind: "numeric",
  chart: {
    data:    [{ label: "Basketball", emoji: "🏀", value: 14 }, { label: "Soccer", emoji: "⚽", value: 10 }],
    series2: [{ label: "Basketball", emoji: "🏀", value: 9  }, { label: "Soccer", emoji: "⚽", value: 15 }],
    legend: ["Grade 5", "Grade 4"],
    scaleStep: 5, maxValue: 15,
  },
  prompt: "How many more Grade 5 students than Grade 4 students chose Basketball?",
  correctValue: 5,
  hint1: "Find the two Basketball bars — one for each grade.",
  hint2: "Subtract the shorter bar's value from the taller bar's value.",
  explanation: "Grade 5: 14, Grade 4: 9. 14 − 9 = 5.",
}
```

---

## 6. Bar Chart SVG Component (Signature Component)

```jsx
// BarChart.jsx — reusable inline SVG bar chart, single or double series
const BarChart = ({
  data,                 // [{ label, emoji, value, color }]
  series2 = null,       // optional second series (double-bar mode)
  scaleStep,
  maxValue,
  onBarClick = null,    // (index) => void — enables Station B / Q3 click interaction
  highlightIndex = null,
  animate = true,
  size = 'medium',      // 'small' | 'medium' | 'large'
}) => {
  const gridMax = Math.ceil(maxValue / scaleStep) * scaleStep;
  const gridLines = gridMax / scaleStep;
  const barW = size === 'large' ? 56 : size === 'medium' ? 44 : 32;
  const gap = barW * 0.6;
  const chartH = size === 'large' ? 260 : size === 'medium' ? 200 : 150;
  const svgW = data.length * (barW * (series2 ? 2.2 : 1) + gap) + 60;

  return (
    <svg viewBox={`0 0 ${svgW} ${chartH + 60}`} style={{ maxWidth: '100%', height: 'auto' }}>
      {/* gridlines */}
      {Array.from({ length: gridLines + 1 }).map((_, i) => {
        const y = chartH - (i * scaleStep / gridMax) * chartH;
        return (
          <g key={i}>
            <line x1={40} y1={y} x2={svgW - 10} y2={y} stroke="#E3E8F0" strokeWidth="1" />
            <text x={30} y={y + 4} fontSize="11" textAnchor="end" fill="#8792A2">{i * scaleStep}</text>
          </g>
        );
      })}
      {/* bars */}
      {data.map((d, i) => {
        const x = 50 + i * (barW * (series2 ? 2.2 : 1) + gap);
        const h = (d.value / gridMax) * chartH;
        const isHi = highlightIndex === i;
        return (
          <g key={i} className={animate ? 'bar-grow' : ''} style={{ animationDelay: `${i * 90}ms` }}>
            <rect
              x={x} y={chartH - h} width={barW} height={h} rx={10}
              fill={d.color}
              opacity={isHi ? 1 : 0.92}
              onClick={onBarClick ? () => onBarClick(i) : undefined}
              style={{ cursor: onBarClick ? 'pointer' : 'default' }}
            />
            {series2 && (
              <rect
                x={x + barW + 6} y={chartH - (series2[i].value / gridMax) * chartH}
                width={barW} height={(series2[i].value / gridMax) * chartH} rx={10}
                fill="#9B7EDE" opacity={0.9}
              />
            )}
            <text x={x + barW / 2} y={chartH + 20} fontSize="13" textAnchor="middle">{d.emoji}</text>
            <text x={x + barW / 2} y={chartH + 36} fontSize="11" textAnchor="middle" fill="#556">{d.label}</text>
          </g>
        );
      })}
    </svg>
  );
};
```

**Animation variants:** `bar-grow` — elastic scale-up from baseline, staggered per bar (see §11); `pulse-win` applied to the tallest bar; `shake` / `bounceIn` applied to the whole chart wrapper on incorrect/correct submissions.

---

## 7. Simulation Station Component Specs

### 7.1 `BuildStation.jsx` — Station A (Concrete)

```js
const [theme] = useState(() => pick(THEME_PACKS));           // re-rolled every visit
const [votes, setVotes] = useState(Object.fromEntries(theme.categories.map(c => [c.label, 0])));
const total = Object.values(votes).reduce((a, b) => a + b, 0);

function castVote(label) {
  setVotes(v => ({ ...v, [label]: v[label] + 1 }));
  playChime('tap');
}
// "Done Collecting" button enabled when total >= 12
```

### 7.2 `DetectiveStation.jsx` — Station B (Pictorial)

```js
const [chart] = useState(() => genRandomChart({ n: 4, min: 3, max: 20 }));
const [step, setStep] = useState(0); // 0..3 across the 4 rapid questions
const questions = useMemo(() => buildDetectiveQuestions(chart), [chart]);
// step 0-1: kind='clickbar' (most/least). step 2-3: kind='numeric' (difference/total).
```

### 7.3 `ScaleStation.jsx` — Station C (Abstract)

```js
const [dataset] = useState(() => genRandomChart({ n: 4, min: 15, max: 40 })); // forces a real scale decision
const idealScale = niceScale(Math.max(...dataset.map(d => d.value)));
const [chosenScale, setChosenScale] = useState(null);
const [barValues, setBarValues] = useState(dataset.map(() => 0));

function bump(i, dir) {
  setBarValues(v => v.map((val, idx) => idx === i ? Math.max(0, val + dir * chosenScale) : val));
}
function checkGraph() {
  return barValues.every((v, i) => v === dataset[i].value);
}
// Bonus round mounts <BarChart data={dataset} series2={grade4Dataset} legend={['Grade 5','Grade 4']} />
```

---

## 8. Randomization & Audio Engine

### 8.1 Fisher-Yates Shuffle & Helpers (`utils/random.js`)

```js
export function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
export const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
export const pick = (arr) => arr[randInt(0, arr.length - 1)];
export const pickN = (arr, n) => shuffleArray(arr).slice(0, n);
```

### 8.2 Scale Math (`utils/scale.js`)

```js
export function niceScale(maxValue) {
  for (const step of [1, 2, 5, 10]) {
    if (Math.ceil(maxValue / step) <= 10) return step;
  }
  return 10;
}
```

### 8.3 Procedural Question Generation (`utils/questionGenerators.js`)

```js
const GENERATORS = [genReadValue, genCompare, genExtreme, genTotal, genTrueFalse, genScaleChoice, genWordProblem, genDoubleBar];

export function getRandomQuestion() {
  const generator = pick(GENERATORS);   // random family every call
  return generator();                   // internally randomizes theme, categories, values, names
}

function genCompare() {
  const theme = pick(THEME_PACKS);
  const data = genRandomChart({ themeKey: theme.key, n: 4, min: 3, max: 20 });
  const [a, b] = pickN(data, 2);
  const [hi, lo] = a.value >= b.value ? [a, b] : [b, a];
  return {
    id: `Q2-${randInt(1000, 9999)}`, family: 'compare', difficulty: 2, kind: 'numeric',
    chart: { data, scaleStep: niceScale(Math.max(...data.map(d => d.value))), maxValue: Math.max(...data.map(d => d.value)) },
    prompt: `How many more students chose ${hi.label} than ${lo.label}?`,
    correctValue: hi.value - lo.value,
    hint1: `Find the ${hi.label} bar and the ${lo.label} bar.`,
    hint2: `Subtract: ${hi.label}'s value minus ${lo.label}'s value.`,
    explanation: `${hi.value} − ${lo.value} = ${hi.value - lo.value}.`,
  };
}
// genReadValue, genExtreme, genTotal, genTrueFalse, genScaleChoice, genWordProblem,
// genDoubleBar follow the same pattern: fresh theme + fresh values on every call.
```

This guarantees the PRD §7.1 requirement directly: no fixed bank, no possibility of two identical question instances, since every call re-rolls both the *family* (which question type) and the *parameters* (which numbers).

### 8.4 Audio Engine — Production vs. This Prototype

**Production (per reference architecture):**
```js
// Step 1: check pre-generated audioMap (static .mp3, ElevenLabs Alice voice)
// Step 2: if absent + API key present, fetch dynamically from ElevenLabs, cache in memory
// Step 3: play via HTML5 Audio API; eagerly preload next segment while current plays
```

**This prototype (client-only substitute):**
```js
function narrate(text) {
  if (!audioEnabled || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.rate = 0.98; u.pitch = 1.05;
  window.speechSynthesis.speak(u);
}
// Sound effects via Tone.js — short synth chime (correct), soft buzz (incorrect),
// arpeggio (badge unlock) — Tone.start() gated behind the first user tap (browser audio policy).
```

**Migration seam:** swapping the prototype's `narrate()` implementation for the production `useAudio.js` hook (§3) is the only change required to move from prototype to production audio — all call sites pass plain narration strings either way, preserving the 1:1 script-parity rule from the PRD.

---

## 9. Gamification Implementation

### 9.1 XP Calculation

```js
export function calcXP(attemptNumber, hintsUsed, streak) {
  const base = attemptNumber === 1 ? 10 : hintsUsed > 0 ? 6 : 8;
  const streakBonus = streak >= 5 ? 5 : 0;
  return base + streakBonus;
}
```

### 9.2 Level Calculation

```js
const LEVELS = [
  { min: 0,   title: 'Data Rookie' },
  { min: 50,  title: 'Chart Reader' },
  { min: 120, title: 'Graph Builder' },
  { min: 220, title: 'Scale Expert' },
  { min: 350, title: 'Data Analyst' },
  { min: 500, title: 'Master of the Data Squad' },
];
export function calcLevel(xp) {
  let idx = 0;
  LEVELS.forEach((l, i) => { if (xp >= l.min) idx = i; });
  return idx + 1;
}
```

### 9.3 Session Stars

```js
export function calcSessionStars(correct, answered) {
  if (answered === 0) return 0;
  const pct = correct / answered;
  if (pct >= 0.9) return 3;
  if (pct >= 0.7) return 2;
  if (pct >= 0.5) return 1;
  return 0;
}
```

### 9.4 Badge Engine (`utils/badgeEngine.js`)

```js
export const BADGES = [
  { id: 'data_explorer',   label: '🧭 Data Explorer',        condition: s => s.phaseComplete.wonder && s.phaseComplete.story },
  { id: 'graph_builder',   label: '🛠️ Graph Builder',        condition: s => s.simStationsComplete.every(Boolean) },
  { id: 'chart_champion',  label: '📊 Chart Champion',       condition: s => s.questionsAnswered >= 15 && (s.correctCount / s.questionsAnswered) >= 0.8 },
  { id: 'streak_star',     label: '🔥 Streak Star',          condition: s => s.maxStreak >= 10 },
  { id: 'scale_master',    label: '📐 Scale Master',         condition: s => (s.scaleFirstTryCount || 0) >= 3 },
  { id: 'sharp_detective', label: '🔍 Sharp-Eyed Detective', condition: s => s.detectivePerfect === true },
  { id: 'global_squad',    label: '🌍 Global Data Squad',    condition: s => (s.themesSeen || new Set()).size >= 4 },
  { id: 'fair_finisher',   label: '🏅 Fair Finisher',        condition: s => Object.values(s.phaseComplete).every(Boolean) },
];

export function checkBadges(state) {
  return BADGES.filter(b => !state.badges.includes(b.id) && b.condition(state)).map(b => b.id);
}
```

---

## 10. CSS Animation Keyframes

```css
@keyframes barGrow {
  from { transform: scaleY(0); transform-origin: bottom; }
  to   { transform: scaleY(1); transform-origin: bottom; }
}
@keyframes bounceIn {
  0% { transform: scale(0.3); opacity: 0; }
  50% { transform: scale(1.05); opacity: 1; }
  70% { transform: scale(0.9); }
  100% { transform: scale(1); }
}
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  20% { transform: translateX(-8px); } 40% { transform: translateX(8px); }
  60% { transform: translateX(-6px); } 80% { transform: translateX(6px); }
}
@keyframes floatUp {
  0% { transform: translateY(0) scale(1); opacity: 1; }
  100% { transform: translateY(-60px) scale(1.5); opacity: 0; }
}
@keyframes sparkle {
  0%, 100% { opacity: 0.4; transform: scale(0.8) rotate(0deg); }
  50% { opacity: 1; transform: scale(1.2) rotate(15deg); }
}
@keyframes pulseGlow {
  0%, 100% { box-shadow: 0 0 0 0 rgba(74,144,217,0.4); }
  50% { box-shadow: 0 0 0 12px rgba(74,144,217,0); }
}
/* Stagger rule: each bar/dot gets animation-delay: calc(var(--i) * 90ms) */
```

---

## 11. Component Prop Contracts

| Component | Props | Returns |
|---|---|---|
| `BarChart` | `{ data, series2?, scaleStep, maxValue, onBarClick?, highlightIndex?, animate?, size? }` | Inline SVG, responsive |
| `VoteCard` | `{ label, emoji, count, onTap }` | Tappable card with live count badge |
| `ScaleStepper` | `{ value, step, onChange, min?, max? }` | +/- buttons, ≥44×44px targets |
| `Mascot` | `{ mood: 'idle'|'happy'|'thinking'|'celebrating'|'encouraging' }` | SVG + CSS mood animation |
| `QuestionRenderer` | `{ question: Question, onAnswer: (val) => void, hints: number }` | Kind-specific question UI |
| `FeedbackOverlay` | `{ isCorrect, explanation?, xpEarned, onContinue }` | Animated modal (bounceIn / shake) |
| `LevelBadge` | `{ xp, level }` | Level title + progress-to-next-level bar |
| `BadgePanel` | `{ badges, newBadgeId? }` | Badge grid + unlock toast for `newBadgeId` |

---

## 12. Performance Requirements

| Metric | Target |
|---|---|
| Initial load time | < 2 seconds (Vite production build) |
| Time to first meaningful paint | < 1 second |
| SVG animation frame rate | 60 fps |
| Memory usage | < 60 MB |
| Bundle size (gzipped) | < 600 KB |
| Lighthouse Performance | ≥ 90 |
| Lighthouse Accessibility | ≥ 90 |
| ElevenLabs pre-gen audio TTFB (production) | 0 ms (static assets) |
| ElevenLabs dynamic audio TTFB (production) | < 2 seconds |

---

## 13. Browser & Device Support

| Environment | Support Level |
|---|---|
| Chrome 110+ (desktop) | Full |
| Safari 15+ (iPad) | Full — primary classroom device |
| Firefox 110+ | Full |
| Edge 110+ | Full |
| Android Chrome | Full |
| iOS Safari 15+ | Full |
| IE 11 | Not supported |

Primary test device: iPad (768px, touch, classroom context). Secondary: desktop Chrome (1280px+).

---

## 14. Testing & QA Strategy

| Layer | Approach |
|---|---|
| Unit | `questionGenerators.js` — assert every generator returns a schema-valid `Question` with a computable `correctValue`/`correctIndex`; assert `niceScale()` against boundary values (9, 10, 11, 50) |
| Component | Render each simulation station with a seeded RNG and assert interaction → state transitions (vote tap → bar height; scale pick → gridline count; bar click → correct/incorrect feedback) |
| Randomization audit | Run 10,000 simulated question draws; assert family distribution roughly matches §7.3 weighting and no two consecutive draws share identical `(family, data)` tuples |
| Accessibility | Automated axe-core pass + manual keyboard-only walkthrough of all 6 phases |
| Cross-device | Manual pass on iPad Safari (primary) and Android Chrome (secondary) per §13 |
| Regression | Re-run the full 6-phase happy path after any change to `questionGenerators.js`, `BarChart.jsx`, or the reducer |

---

## 15. Deployment & Hosting

- **Build:** `vite build` → static bundle, no server-side rendering required
- **Target:** embedded within the existing `intelliasg.com` WordPress course page at the lesson URL, matching the reference module's deployment pattern
- **Environment variables (production only):** `VITE_ELEVENLABS_API_KEY` (server/build-time secret; never exposed client-side — see `api/elevenlabs.js` proxy)
- **Cache strategy:** static asset caching for `public/assets/audio/*.mp3` (immutable, content-hashed filenames)
- **Rollback:** static build artifacts are versioned; previous build remains deployable within one command

---

## 16. Security & Privacy

- No student PII is collected, stored, or transmitted by this module (no login, no name capture beyond an optional client-side display name that never leaves the browser)
- Session/progress data persists **locally only** (production: `localStorage`; this prototype: sandboxed artifact storage), never transmitted to a server in v1.0
- ElevenLabs API key (production) is a build-time/server secret, never bundled into client code
- No third-party analytics or advertising SDKs included in this module
- COPPA-aligned by construction: no accounts, no PII, no behavioral ad targeting

---

## 17. Analytics & Telemetry (v1.0 — Minimal)

v1.0 ships with **no external telemetry**. If a future version requires classroom-level insight, the recommended minimal event set (still logged only with explicit school/district opt-in, and only client-side aggregated) is: `phase_complete`, `station_complete`, `question_answered {family, correct, attempt}`, `badge_unlocked`, `session_stars`. This is deferred to a future version — see §18.

---

## 18. Out of Scope / Future Enhancements

- Full adaptive-difficulty engine (beyond the session-position weighting in PRD §7.3)
- Teacher/parent dashboard and cross-session analytics
- Server-persisted accounts and cross-device sync
- Additional chart types (line graphs, pie charts, histograms) as separate modules
- Localization/translation of narration and UI copy beyond English
- Native mobile app wrapper (v1.0 is responsive web only)

---

**Document Version:** 1.0 · July 2026
**Product:** Intellia — Grade 5 Math, Statistics & Data Handling Unit
**Companion Document:** `PRD_Bar_Graphs_Grade5.md`
**Reference Repo:** https://github.com/dsamyak/equal
**Reference UI:** https://equal-tau.vercel.app/
