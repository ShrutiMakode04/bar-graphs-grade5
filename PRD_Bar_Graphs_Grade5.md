# Product Requirements Document (PRD)

## Bar Graphs — Reading, Building & Interpreting Data | Grade 5 Math
### Intellia | Global Grade 5 Mathematics Curriculum

---

> **Reference UI (strict mirror):** https://equal-tau.vercel.app/
> **Reference Repo (strict structural mirror):** https://github.com/dsamyak/equal
> **Parent Course:** https://intelliasg.com/courses/grade-5-math/
> **Proposed Lesson URL:** https://intelliasg.com/courses/grade-5-math/lessons/bar-graphs/

---

## 1. Executive Summary

This document defines product requirements for **"Bar Graphs — Reading, Building & Interpreting Data,"** an interactive, gamified, simulation-based lesson module within Intellia's **Grade 5 Math** program. The module targets learners aged **10–11** and introduces bar graphs as the primary tool for organizing, comparing, and reasoning about categorical data — the core skill of the Statistics & Data Handling strand at this grade level.

Unlike Intellia's earlier Singapore-MOE-only lessons (e.g., Lesson 4.1 *Equal Groups*, the reference product), this module is built for a **global classroom**: content, names, and contexts are written to be recognizable to a student in Mumbai, Manila, Melbourne, Manchester, or Minneapolis alike, and curriculum alignment is cross-mapped to six major international frameworks rather than one national syllabus (see §4).

The product is a standalone web experience to be hosted at `https://intelliasg.com/courses/grade-5-math/lessons/bar-graphs/`, built using **React 18 (Vite + JSX)**, and designed to **strictly mirror** the visual language, component structure, and interaction model established at the reference UI and repository above. Audio narration follows the same **ElevenLabs** pipeline documented in the reference TRD, adapted with new scripts for this lesson (see §10).

The module follows Intellia's proven **6-phase learner journey**:

| Step | Phase | Purpose |
|---|---|---|
| 0 | **INTRO** | Welcome screen + 6-phase progress map |
| 1 | **WONDER** | Curiosity hook — a real dilemma only data can solve |
| 2 | **STORY** | Narrative concept introduction (concrete → pictorial → abstract) |
| 3 | **SIMULATE** | Hands-on simulation sandbox (3 stations) |
| 4 | **PLAY** | IntelliPlay™ gamified practice — procedurally-randomized questions |
| 5 | **REFLECT** | Journal prompt + completion badge + summary |

This satisfies the core pedagogical sequencing requested for this product: **learn by doing first (Wonder → Story → Simulate), then practice (Play)** — never the reverse.

---

## 2. Product Vision & Goals

### Vision
To make bar graphs feel less like a worksheet skill and more like a **superpower for making fair decisions** — teaching 10–11 year-olds to collect, build, read, and argue from data through an animated simulation sandbox, a relatable global story, and adaptive gamified practice, before ever putting a pencil to a static graph.

### Goals

| Goal | Metric |
|---|---|
| Learning Completion | ≥85% of students complete all 6 phases |
| Practice Engagement | ≥90% attempt at least 15 practice questions per session |
| Score Achievement | Average first-attempt accuracy ≥75% |
| Session Duration | Average engagement ≥18 minutes per session |
| Curriculum Alignment | 100% mapped across 6 global standards frameworks |
| Phase Progression | ≥80% of students reach the Play phase in a single session |
| Simulation Interaction Rate | ≥95% attempt all 3 simulation stations |
| Question Uniqueness | 0% identical question *instances* within or across sessions (procedural generation, not a fixed shuffled bank — see §7) |

---

## 3. Target Users

**Primary: Grade 5 students (age 10–11), any country**
- Comfortable readers; can handle multi-step instructions and light word problems
- Motivated by mastery, competition, and visible progress (stars, streaks, levels) more than by novelty alone
- Attention span supports 15–20 minute focused sessions if paced with variety
- Respond well to a "mission" framing (they are helping solve a real problem, not just doing a worksheet)
- No assumed regional context — names, foods, sports, and destinations are deliberately international

**Secondary: Parents & Teachers**
- Assign as classwork, homework, or a math-center rotation
- Expect transparent mapping to *their* local standard, whichever it is
- Monitor progress via the in-app phase tracker and Reflect-phase summary (no login/backend required for v1.0 — see §14)

---

## 4. Curriculum Alignment — Global Grade 5 Mathematics

**Topic:** Bar Graphs (Statistics & Data Handling / Measurement & Data strand)
**Programme:** Intellia Grade 5 Math — Unit: Statistics & Data Handling
**Lesson URL:** `https://intelliasg.com/courses/grade-5-math/lessons/bar-graphs/`

Because this module serves a global audience, requirements are synthesized from **six** widely-used frameworks rather than a single national syllabus:

| Framework | Reference Point | Coverage Note |
|---|---|---|
| **US Common Core (CCSS-M)** | 3.MD.B.3 (bar graph construction/interpretation, foundational) reinforced through Grade 4–5 data-literacy strands; 5.MD.B.2 (data display fluency, generalized to bar graphs) | Bar graphs formally anchor at Grade 3 in CCSS; this module treats Grade 5 as the **consolidation and extension** grade (scaled bar graphs, double bar graphs, multi-step reasoning), which matches how most US Grade 5 classroom programs actually teach it |
| **CBSE / NCERT (India), Class 5** | "Data Handling" chapter — draws and interprets bar graphs and pictographs from tables; answers comparison questions | Direct, explicit Class 5 objective — no extension needed |
| **Cambridge Primary / UK National Curriculum, Year 5–6** | Statistics strand — interpret and construct bar/column charts and time graphs, choosing appropriate scale | Explicit Year 5 objective |
| **IB PYP** | Data Handling strand, "Data collection, presentation and interpretation" phase 4–5 | Framework-based rather than standard-coded; module maps to "collecting, organizing, displaying and interpreting data" descriptor |
| **Singapore MOE Primary Mathematics** | P4–P5 "Bar Graphs" / data analysis objectives (reading and drawing bar graphs with a given scale) | Included for platform continuity with Intellia's existing MOE-aligned catalog |
| **Australian Curriculum, Year 5** | ACMSP119 — construct displays, including column graphs, appropriate for the data, with and without digital tools | Direct Year 5 objective |

### Learning Objectives Covered

| # | Objective |
|---|---|
| LO1 | Read and interpret a single bar graph: identify categories, values, title, and scale |
| LO2 | Compare categories using a bar graph ("how many more/fewer," "which is greatest/least") |
| LO3 | Calculate totals, differences, and simple range from bar-graph data |
| LO4 | Choose an appropriate scale/interval (1, 2, 5, or 10) for a given data range |
| LO5 | Construct a bar graph from a data set or tally chart, with correct title, axis labels, and scale |
| LO6 | Read and interpret a **double bar graph** with a legend (comparing two data series) |
| LO7 | Solve one- and two-step word problems using information extracted from a bar graph |
| LO8 | Use correct vocabulary: *axis, scale, interval, category, data, frequency, legend, survey* |

### CPA Progression Applied to Bar Graphs

| Stage | In this module |
|---|---|
| **Concrete** | Tapping to cast "votes" and watching a live bar grow — data becomes visible before it becomes a graph (Simulation Station A) |
| **Pictorial** | Reading a completed bar graph to answer questions, without building it (Simulation Station B) |
| **Abstract** | Choosing a numeric scale, setting exact bar heights, and reading double bar graphs with a legend (Simulation Station C) |

### Number Ranges & Difficulty Bands

| Band | Value range | Typical scale | Notes |
|---|---|---|---|
| Easy | 2–12 | 1 or 2 | Single bar graph, 4 categories |
| Medium | 5–25 | 2 or 5 | Single bar graph, 4–5 categories, includes "total" and "difference" questions |
| Hard | 10–40 | 5 or 10 | Double bar graphs, scale-choice questions, two-step word problems |

### Vocabulary Focus
*bar graph, axis (x-axis/y-axis), scale, interval, category, data, survey, frequency, legend, double bar graph, most/least popular, total, difference*

---

## 5. The 6-Phase Learner Journey (Intellia Model)

### Step 0 — INTRO
Welcome screen with the lesson title, a locked completion badge preview, and the 6-phase dot tracker across the top. Mascot **LearnFlow** greets the student by name (if known) or generically, and briefly frames the mission: *"The Data Squad needs a new member. Are you in?"*

### Phase 1 — WONDER *(≈1–2 min)*
**Hook:** Riverside Elementary is holding its first-ever **Global Friendship Fair**, but the principal can only approve **4 food stalls out of 10 suggestions** — and every class wants something different. Sarah, John, and Mike, the school's newly-formed "Data Squad," need to find out what the *whole school* actually wants. Animated stall icons appear and jumble together in visual chaos; LearnFlow appears with a thinking expression: *"When everyone shouts a different answer, how do you find the true one? Let's find out what a bar graph can do."*

### Phase 2 — STORY *(≈2–3 min)*
Illustrated panel narrative (6 panels) following the Data Squad:
1. The principal explains the problem and deputizes Sarah, John, and Mike as the Data Squad.
2. The Squad designs a one-question survey ("What's your favorite festival snack?") and visits every classroom — **concrete data collection**.
3. Back in the classroom, they tally results with hash marks on a whiteboard, and the tally marks visually "grow into" bars — **tally-to-bar transformation**, the pictorial bridge.
4. Anatomy panel: the parts of a bar graph are labeled directly on the Squad's graph — **title, y-axis & scale, x-axis & categories, bars, legend** (for later double-bar use).
5. A rival class presents a graph with a bad scale (bars run off the top of the page) — the Squad realizes *choosing the right scale* is itself a skill, not an afterthought.
6. The Squad presents a properly-scaled bar graph to the principal at assembly; the four winning stalls are announced; the story resolves with LearnFlow inviting the student: *"Now it's your turn to join the Data Squad."*

### Phase 3 — SIMULATE *(≈6–8 min)*
Three interactive stations, completed in sequence, detailed fully in §6.

### Phase 4 — PLAY *(≈6–10 min)*
IntelliPlay™ procedurally-randomized practice — detailed fully in §7.

### Phase 5 — REFLECT *(≈1–2 min)*
Journal prompt: *"If you built your own bar graph about your class, what would you survey — and what do you think the tallest bar would be?"* Session summary shows XP earned, stars for this session, and any badges unlocked. Full-journey completion badge unlocks here.

---

## 6. Phase 3 — Simulation Design (Detailed)

All three stations use **tap/click interactions only** (no drag-and-drop), keeping the experience equally smooth on touch and desktop and avoiding the reliability issues native drag events cause in embedded/sandboxed contexts.

### 6.1 Station A — "Build the Graph" *(Concrete)*
**Visual:** A themed set of 4 vote cards (e.g., 🍕 Pizza, 🌮 Tacos, 🍣 Sushi, 🍛 Curry — theme rotates randomly each visit among Snacks, Dream Trips, Sports, and Pets, all with international variety). A live bar chart sits beside the cards.

**Interaction:** Student taps a card to cast one "classmate vote"; the corresponding bar grows in real time with a satisfying bounce. A running total is shown. A "Done Collecting" button unlocks once at least 12 votes are cast (distributed however the student likes).

**Feedback:** On completion, LearnFlow hops onto the tallest bar: *"[Category] is the winner! Look how the bar graph shows it instantly — no more shouting over each other."*

**Teaching goal:** Data becomes visible the moment it's collected; taller bar = more votes, directly and viscerally.

### 6.2 Station B — "Graph Detective" *(Pictorial)*
**Visual:** A freshly randomly-generated bar graph (new categories, new values, new scale every time the station is entered).

**Interaction:** Four rapid questions, answered by **clicking directly on the correct bar** on the chart itself (not a separate multiple-choice list) — e.g., *"Click the bar that got the MOST votes,"* *"Click the bar that got the FEWEST votes."* Two follow-up questions use numeric entry (*"How many more chose X than Y?"*, *"How many students were surveyed in total?"*).

**Feedback:** Correct bar glows mint-green with a check icon; incorrect click glows soft coral with a gentle shake — no penalty, just a nudge to look again.

**Teaching goal:** Fluent, fast reading of an existing graph — the inverse skill of Station A.

### 6.3 Station C — "Scale Architect" *(Abstract)*
**Visual:** A data table (4 categories, values deliberately large enough — up to 30–40 — that an interval of 1 would be impractical).

**Interaction, Step 1 — Choose the scale:** Four scale options (1, 2, 5, 10) as tappable cards. Choosing the scale live-redraws the y-axis gridlines. The "correct" scale is computed as the **smallest interval that keeps the graph to 10 or fewer gridlines** (see TRD §9 for the exact rule) — anything coarser is inefficient, anything finer overflows the frame, both are visually obvious once selected, turning the choice into an experiment rather than a guess.

**Interaction, Step 2 — Set each bar:** Using **+ / − stepper buttons** (increment = the chosen scale), the student raises each bar to match its target value from the table. A "Check My Graph" button validates all four bars.

**Bonus round — Double Bar Graph:** A second data series appears for the same categories (e.g., *Grade 4 votes* vs. *Grade 5 votes*), rendered with a second bar color and a legend. One or two comparison questions close the station (*"How many more Grade 5 students than Grade 4 students chose [category]?"*).

**Teaching goal:** Scale is a deliberate choice with consequences, not a fixed given — and a legend is what makes two data series readable side by side.

---

## 7. Phase 4 — Practice Question Engine (Procedural, Not a Fixed Bank)

### 7.1 Why procedural generation instead of a shuffled fixed bank

The reference module (*Equal Groups*, Lesson 4.1) uses a pre-authored bank of 100 questions shuffled via Fisher-Yates — a proven pattern, but one where the *set* of possible questions is still finite and fixed. This product's requirement is stricter: **every question must be random, not just every question order.** This module therefore uses **procedural question generation**: eight template "families" (below), each of which synthesizes fresh category sets, numeric values, names, and (where relevant) chart data at the moment a question is requested — not selected from a pre-written list. Two students, or the same student twice, will not see identical numbers even when the same template family repeats.

### 7.2 Question Template Families

| # | Family | Example (values regenerate every time) |
|---|---|---|
| Q1 | Direct reading | "How many students chose **Tacos**?" |
| Q2 | Comparison | "How many more students chose **Sushi** than **Curry**?" |
| Q3 | Extremes (click-the-bar) | "Click the bar showing the **least** popular choice." |
| Q4 | Total | "How many students were surveyed in total?" |
| Q5 | True/False | "**True or False:** More students chose Pizza than Tacos." |
| Q6 | Scale choice | "What scale would best fit this data: 1, 2, 5, or 10?" |
| Q7 | Word problem | "**Mike** wants to give 3 stickers to every student who voted for **Sushi**. How many stickers does he need?" |
| Q8 | Double bar graph | "How many more **Grade 5** students than **Grade 4** students chose **Curry**?" |

### 7.3 Difficulty Distribution (per session of ~20 questions)

| Family | Easy | Medium | Hard |
|---|---|---|---|
| Q1–Q2 | ✓ | ✓ | — |
| Q3–Q5 | ✓ | ✓ | ✓ |
| Q6 | — | ✓ | ✓ |
| Q7 | ✓ | ✓ | ✓ |
| Q8 | — | — | ✓ |

Difficulty is weighted so that early questions in a session skew Easy/Medium, rising toward Hard as streak and accuracy climb (adaptive-lite; full adaptive engine is out of scope for v1.0, see §14).

### 7.4 Theme Packs (Global Content)

| Pack | Categories (sample) |
|---|---|
| Global Snacks | Pizza 🍕, Tacos 🌮, Sushi 🍣, Curry 🍛, Croissant 🥐, Dumplings 🥟, Pasta 🍝, Falafel 🧆 |
| Dream Trips | Paris 🗼, Bali 🏝️, New York 🗽, Kyoto ⛩️, Nairobi 🦁, Rio 🎉, Cairo 🐫, Sydney 🐨 |
| Sports | Soccer ⚽, Basketball 🏀, Badminton 🏸, Cricket 🏏, Tennis 🎾, Swimming 🏊 |
| Pets | Dogs 🐶, Cats 🐱, Rabbits 🐰, Turtles 🐢, Birds 🐦, Fish 🐠 |

### 7.5 Global Names Used in Word Problems

Recurring cast: **John, Mike, Sarah** (the Data Squad). Rotating supporting cast for word problems: **Emma, Liam, Aisha, Carlos, Yuki, Noor, Diego, Priya, Lucas, Fatima, Kwame, Olivia, Hiro, Mia, Ravi, Zara, Ethan** — deliberately spanning multiple regions and naming traditions so no single learner group sees only "their own" names or only one other group's.

### 7.6 MOE/Global-Neutral Language Requirements

Question phrasing avoids region-specific idioms or units (no "£," "₹," or region-specific sport rules assumed); uses "students," "class," "survey" as universal school vocabulary; numbers stay within the ranges in §4.

---

## 8. Gamification Design

### 8.1 Reward System
- **XP:** +10 correct on first try · +6 correct after using a hint · **Streak bonus:** +5 XP per correct answer once streak ≥ 5
- **Streak 🔥:** consecutive correct-answer counter, resets on a miss
- **Stars ⭐ (per Practice session):** ≥50% accuracy = 1★ · ≥70% = 2★ · ≥90% = 3★

### 8.2 Levels (XP-based, replacing the reference's fixed "10 worlds")

Because Practice questions are procedurally unlimited rather than a bounded 100-question bank, progression is measured by cumulative XP rather than "worlds cleared":

| Level | XP range | Title |
|---|---|---|
| 1 | 0–49 | Data Rookie |
| 2 | 50–119 | Chart Reader |
| 3 | 120–219 | Graph Builder |
| 4 | 220–349 | Scale Expert |
| 5 | 350–499 | Data Analyst |
| 6 | 500+ | Master of the Data Squad |

### 8.3 Badges (Unlockable)

| Badge | Condition |
|---|---|
| 🧭 Data Explorer | Complete Wonder + Story phases |
| 🛠️ Graph Builder | Complete all 3 Simulation stations |
| 📊 Chart Champion | ≥80% accuracy in a Practice session (min. 15 answered) |
| 🔥 Streak Star | Reach a 10-answer correct streak |
| 📐 Scale Master | Correctly choose the graph scale on first try, 3 times |
| 🔍 Sharp-Eyed Detective | Complete Station B with zero incorrect clicks |
| 🌍 Global Data Squad | Answer at least one question from every theme pack |
| 🏅 Fair Finisher | Complete all 6 phases in one session |

### 8.4 Feedback Mechanics

- ✅ **Correct:** bounce animation, LearnFlow celebration pose, floating "+XP," streak counter increments, short celebratory chime
- ❌ **Incorrect (attempt 1):** gentle shake, Hint 1 shown (points at the relevant part of the chart), soft non-punitive tone
- ❌ **Incorrect (attempt 2):** Hint 2 shown (worked micro-example), stronger visual nudge
- ❌ **Incorrect (attempt 3):** answer revealed with a short explanation; **no score penalty** — encouragement-first, matching Intellia's platform-wide policy

---

## 9. Story & Narrative Design

**Setting:** Riverside Elementary, an intentionally placeless/global-feeling school (no flag, no single national identity) about to host its first **Global Friendship Fair**.

**Cast:**
- **Sarah** — the Data Squad's presenter; organized, asks "but how do we know for sure?"
- **John** — the numbers person; counts, tallies, double-checks totals
- **Mike** — the visual thinker; draws the graphs, cares about making them clear and fair
- **LearnFlow** — Intellia's platform-wide AI mascot companion, appearing throughout as guide and cheerleader (kept consistent with the reference product for brand continuity across Intellia's catalog)

**Arc:** A real, relatable problem (too many opinions, not enough stalls) → a concrete method (survey + tally) → a visual method (bar graph) → a refinement (choosing scale properly) → a resolution where good data literally changes the outcome of a school event the reader can picture happening at their own school, anywhere in the world.

This narrative directly motivates every simulation station: Station A **is** the Squad's data collection step; Station B **is** reading graphs the way the rival class's graph should have been read; Station C **is** the scale lesson from Story panel 5, made hands-on.

---

## 10. Audio & Narration Design

### 10.1 Specification (Production Target)

Following the reference architecture exactly for platform consistency:

| Setting | Value |
|---|---|
| Voice Provider | ElevenLabs (no browser TTS fallback in production) |
| Voice | Alice |
| Voice ID | `Xb7hH8MSUJpSbSDYk0k2` |
| Model | `eleven_multilingual_v2` |
| API Key Var | `VITE_ELEVENLABS_API_KEY` |

Speech style settings (stability / similarity_boost / style) for *statement, instruction, question, encouragement, emphasis, thinking,* and *celebration* carry over unchanged from the reference pipeline (see TRD §8 for the full table and pre-generation script pattern).

### 10.2 Implementation Note — Assumption Flagged

**No reference audio file was found attached to this conversation at the time of writing** (the uploads folder was empty), and the `intelliasg.com` course page was not retrievable (not indexed / not yet public). This PRD therefore specifies the **same ElevenLabs pipeline** used by the reference repository, adapted with new scripts for this lesson's story and feedback lines, as the production target.

The accompanying interactive prototype (delivered alongside this PRD/TRD) substitutes the **browser Web Speech API** for narration, since a client-only prototype cannot safely hold a server-side ElevenLabs API key. If you upload the reference audio file, the narration voice, pacing, and style settings in both documents and the prototype can be tuned to match it exactly.

### 10.3 Narration Script Examples (style in brackets)

- *[thinking]* "Ten stalls. Four spots. Everyone wants something different. How do the Data Squad find the true answer?"
- *[statement]* "They tally every answer on the board — and the tally marks start to look like something else..."
- *[emphasis]* "That's a bar graph. Taller bar means more votes."
- *[instruction]* "Tap a snack to cast a vote. Watch its bar grow!"
- *[celebration]* "Bar graph built! You just did exactly what the Data Squad did."

---

## 11. UX & Visual Design Requirements

### 11.1 Visual Theme
**Brand:** Intellia — *Think. Explore. Become.*
**Reference UI (strict mirror):** https://equal-tau.vercel.app/
**Reference Repo (strict structural mirror):** https://github.com/dsamyak/equal

| Token | Value | Use |
|---|---|---|
| Intellia Blue | `#4A90D9` | Primary chrome, nav, primary buttons |
| Intellia Blue Dark | `#2F6FB0` | Hover/pressed states |
| Sunshine Gold | `#FFB800` | Stars, XP, reward moments |
| Coral | `#FF6B6B` | Wrong-answer states, alerts |
| Mint | `#2EC4B6` | Correct-answer states, success |
| Paper | `#FAFBFF` | App background |
| Card White | `#FFFFFF` | Card surfaces, soft drop shadow |
| Bar palette | Coral / Gold / Mint / Blue / Violet (`#9B7EDE`) / Sunset (`#FF8C5A`) | Categorical bar colors (rotated) |

**Typography:** Rounded, playful — **Fredoka** for display/headings, **Nunito** for body text (matching the reference's "Nunito or Fredoka One" spec).

**Illustration style:** Flat, cartoon-friendly, no photographic imagery; LearnFlow mascot and simple global-flavored iconography (emoji-forward, low-detail SVG figures) rather than detailed character art, to keep load times low and avoid any real-person or licensed-character depictions.

### 11.2 Layout Structure (mirrors equal-tau.vercel.app)

- **Top bar:** Intellia logo · lesson title "Bar Graphs" · 6-phase dot tracker
- **Main area:** phase content, fills screen, responsive, animated phase transitions
- **Persistent HUD:** XP counter · star count · streak flame · audio toggle
- **Sidebar:** hidden on mobile, optional vertical phase map on tablet+

### 11.3 The Bar Graph Component (Primary Visual, "Signature Element")

Since the subject of the entire lesson *is* the bar graph, the bar chart component is the page's visual thesis, not a supporting illustration:
- Rounded-top bars, subtle gradient fill, drop shadow
- Bars animate in with an elastic grow-from-baseline motion, staggered per bar
- The tallest bar gets a small sparkle + LearnFlow may perch on it in celebratory moments
- Y-axis gridlines and labels animate to match the active scale
- Every bar is independently clickable where the interaction calls for it (Station B, some Practice questions)

### 11.4 Accessibility
- Minimum 44×44px tap targets on all interactive elements
- WCAG AA color contrast on all text
- Full keyboard navigation (Tab + Enter/Space) for every interactive element, including bar clicks
- No mandatory time pressure; timer is opt-in only
- All interactions have a non-drag equivalent (tap/click only — no HTML5 drag-and-drop, by design, for reliability across devices)

### 11.5 Responsive Design
Primary: tablet (768px+, classroom context) · Secondary: desktop (1024px+) · Tertiary: mobile (375px+, stacked single column)

---

## 12. Content Requirements

- **Simulation visuals:** all charts rendered as inline SVG (no raster chart images), enabling live animation, click targets, and scale changes
- **Question engine coverage:** all 8 template families (§7.2) must be reachable within a 20-question session; distribution follows §7.3
- **Randomization guarantee:** category set, numeric values, and (for word problems) character name are re-rolled on every single question draw — never replayed verbatim within a session
- **Word problem format:**
  *"[Name] wants to [give/share/pack] [n] [items] to every student who chose [category]. How many [items] does [Name] need in total?"*
- **Audio script parity:** every on-screen narrated string must match the narration script exactly (same words, punctuation) so students reading and listening simultaneously are never confused — any UI copy change requires a matching narration script update

---

## 13. Success Criteria (v1.0)

| Criterion | Target |
|---|---|
| All 8 question template families generate correctly | ✅ Required |
| All 3 simulation stations functional (tap-based) | ✅ Required |
| All 6 phases navigable end-to-end | ✅ Required |
| Gamification (XP, streak, stars, 8 badges, 6 levels) working | ✅ Required |
| No two questions in a session share identical numbers | ✅ Required |
| Narration plays for all phase content (prototype: Web Speech API; production: ElevenLabs) | ✅ Required |
| Mobile/tablet/desktop responsive layout | ✅ Required |
| 100% of global curriculum LOs (§4) covered | ✅ Required |
| WCAG AA accessible | ✅ Required |
| UI structurally mirrors equal-tau.vercel.app / dsamyak/equal | ✅ Required |
| Loads in < 3 seconds (production Vite build) | ✅ Required |

---

## 14. Out of Scope (v1.0)

- Teacher dashboard / backend analytics
- Student login or cross-device account persistence (session data persists locally only)
- Multiplayer or class-vs-class competition features
- Parent progress-report emails
- Printable worksheet export
- Full adaptive-difficulty engine (v1.0 uses session-position-based weighting only, §7.3)
- Line graphs, pie charts, histograms (separate future modules)
- Assessment against a full-year test bank

---

## 15. Assumptions & Open Items

1. **`intelliasg.com/courses/grade-5-math`** was referenced but was not retrievable at the time of writing (not yet public/indexed, and no export was uploaded) — this PRD assumes a lesson URL pattern consistent with the reference repo's existing convention. Please share the page content or export if available, and this document can be tightened against it.
2. **No audio reference file was found** in this conversation's uploads. Audio spec follows the reference pipeline (ElevenLabs, Alice voice) as the production target; the working prototype uses browser speech synthesis as a stand-in. Upload the reference file to tune voice/pacing precisely.
3. Curriculum alignment (§4) is a **synthesis across six frameworks**, not a certification against any single Ministry of Education — recommended if this ships into a specific school system, a local curriculum specialist reviews §4 against that system's current official syllabus.

---

**Document Version:** 1.0 · July 2026
**Product:** Intellia — Grade 5 Math, Statistics & Data Handling Unit
**Lesson Title:** Bar Graphs — Reading, Building & Interpreting Data
**Curriculum:** Global synthesis (CCSS · CBSE/NCERT · Cambridge Primary/UK NC · IB PYP · Singapore MOE · Australian Curriculum)
**Reference UI:** https://equal-tau.vercel.app/
**Reference Repo:** https://github.com/dsamyak/equal
**Audio Pipeline:** ElevenLabs (Alice, `Xb7hH8MSUJpSbSDYk0k2`, `eleven_multilingual_v2`) — prototype uses Web Speech API
**Parent Course Page:** https://intelliasg.com/courses/grade-5-math/
**Lesson URL:** https://intelliasg.com/courses/grade-5-math/lessons/bar-graphs/
