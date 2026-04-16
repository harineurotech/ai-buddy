# AI Buddy — Master Planning Document
### Pre-Build Reference for Claude Code Sessions
*Companion app to "My First AI Book" by Bright Minds Press*

---

## PART 1: ScratchJr Analysis — What We Take, What We Transcend

### What ScratchJr Got Right (Principles to Adopt)

| Principle | What ScratchJr Does | How AI Buddy Applies It |
|---|---|---|
| **Constructivist** | Children create stories, not just consume them | Children "teach" Buddy and make decisions — they are actors, not spectators |
| **Icon-first** | Graphical blocks require zero reading skill | All primary navigation uses icons + illustrations; text is supplemental |
| **Immediate delight** | First interaction succeeds in < 60 seconds | First screen: Buddy introduces himself and does something funny within 10 seconds |
| **Low-floor / High-ceiling** | Simple to start, complex is possible | Level 1 of each activity is unloseable; Level 3 challenges even a curious adult |
| **Safe sandbox** | No external links, no dangerous inputs | Completely offline-capable, no social sharing, no personal data |
| **Character identity** | The cat sprite gives children something to care about | Buddy (the AI robot companion) is the emotional anchor of the whole app |
| **Tactile interaction** | Drag-and-drop blocks feel physical | Drag, tap, sort, and stamp interactions — not just multiple choice |

### Where ScratchJr Falls Short (Gaps We Fill)

| Gap | ScratchJr's Limitation | AI Buddy's Solution |
|---|---|---|
| **Domain** | Teaches coding through making. Doesn't explain *what* or *why* | Teaches AI thinking by *simulating* AI — children see the algorithm happen |
| **Cultural context** | Universal / Western defaults | Arjun & Priya characters; Chandrayaan, Tamil Nadu farmer, Google Translate Tamil as examples |
| **Platform** | Tablet-only (iOS/Android) | Web-first (works on school desktop, Chromebook, tablet, phone) — critical for Indian school infrastructure |
| **Age range** | Tight (5–7 only) | Wide (5–10, Classes 1–5) with difficulty scaling per chapter |
| **Teacher layer** | Minimal | Built-in Teacher/Parent Dashboard with chapter progress and print-ready activity links |
| **Narrative arc** | Projects are standalone | Buddy grows and evolves visually as the child completes all 6 chapters — there's a full journey |
| **Metacognition** | None | "Mistake Museum" and "Why did Buddy get it wrong?" moments build critical AI thinking |

---

## PART 2: The Core Metaphor — Why It Works

> **Buddy is learning, just like you. Together, you'll teach each other.**

This single idea solves a massive pedagogical problem: children (and adults) often feel AI is a magic black box — perfect, unknowable, and threatening.

By making Buddy a *learner* who makes mistakes, needs examples, and gets confused, we flip the power dynamic. The child is the teacher. The child is in control. This is the most important design decision in the entire app.

**Buddy's personality:** Curious, a little clumsy, enthusiastic, sometimes wrong, always grateful when corrected. Think: a friendly robot puppy who is brilliant but hasn't learned your world yet.

---

## PART 3: Product Architecture

### 6 Worlds (Mapped to 6 Book Chapters)

Each World has:
- An **Entry Screen** (Buddy introduces the concept with a 10-second animated moment)
- **3 Activities** (Easy → Medium → Challenge)
- A **Stamp** earned on completion (visual collectible on the Home screen)
- A **Book Bridge** (a QR code / visual prompt linking back to the physical workbook)

| World | Chapter Theme | Activity Name | Core Mechanic |
|---|---|---|---|
| 🌿 **World 1** | What is AI? | **Pattern Zoo** | Child sorts animals by pattern; Buddy tries to guess the rule and fails amusingly |
| ⚡ **World 2** | How AI Learns | **Training Camp** | Child shows Buddy 5 examples of "happy face" vs "sad face"; Buddy then guesses new ones |
| 🏆 **World 3** | AI vs. You | **Superpower Showdown** | Side-by-side challenges: "Who is faster at this?" — building vs. creativity vs. pattern spotting |
| 💬 **World 4** | Talking to AI | **Question Forge** | Child upgrades vague questions into clear ones; Buddy's answer improves visibly each time |
| 🔍 **World 5** | AI Makes Mistakes | **Mistake Museum** | Buddy shows 5 mistakes it made; child identifies what went wrong and why |
| 🗺️ **World 6** | AI in Our World | **India Discovery Map** | Interactive map of India; tap cities/icons to discover real AI being used there |

### Screen Map

```
HOME SCREEN
  └── World Map (6 bubbles, unlocking progressively)
       ├── World 1–6 Entry Screens
       │    └── Activity 1, 2, 3
       │         └── Completion → Stamp earned → Home
       ├── Buddy's Room (shows Buddy's evolution, collected stamps)
       └── Teacher/Parent Corner (password-protected simple view)
```

### Buddy's Evolution States

Buddy visually changes across the 6 chapters:
- **Start**: Baby robot, grey, curious eyes
- **After World 2**: Gets a small antenna (learning signal!)
- **After World 4**: Gains a speech bubble feature
- **After World 6**: Full colour, glowing, "AI Friend" badge — transformation complete

---

## PART 4: Design System

### Design Philosophy
**"Bright, bold, Indian-warm — the illustrated world of a children's science book come alive"**

NOT: Neon gaming UI. NOT: Corporate e-learning blue. NOT: Western-default pastels.
YES: The warmth of a well-illustrated Indian children's book, digitally animated.

### Color Palette

```css
/* Primary World Colors — one per chapter */
--world-1-green:   #4CAF7D;   /* Pattern Zoo — fresh leaf green */
--world-2-electric:#5B7FFF;   /* Training Camp — electric learning blue */
--world-3-orange:  #FF7043;   /* Superpower Showdown — energetic orange */
--world-4-purple:  #9B59B6;   /* Question Forge — thoughtful violet */
--world-5-red:     #E74C3C;   /* Mistake Museum — honest red */
--world-6-gold:    #F39C12;   /* India Map — warm gold */

/* Neutral & Base */
--bg-warm:         #FFFBF5;   /* Warm white, not clinical */
--bg-card:         #FFFFFF;
--text-primary:    #2C2C2C;
--text-soft:       #6B6B6B;

/* Buddy's palette */
--buddy-body:      #B0BEC5;   /* Baby grey at start */
--buddy-accent:    #29B6F6;   /* Sky blue always */
--buddy-glow:      #FFD54F;   /* Golden when happy/correct */

/* Card system (from book's Four-Card System) */
--idea-sky:        #87CEEB;
--try-coral:       #FF6B6B;
--think-gold:      #FFD700;
--share-sage:      #8FBC8F;
```

### Typography

```
Display / World Titles:   "Baloo 2" (Google Font) — round, warm, Indian-designed, child-friendly
Body / Instructions:      "Nunito" (Google Font) — soft, rounded, legible at small sizes
Numbers / Data:           "Fredoka One" — playful weight for scores, timers
```

*Baloo 2 is designed by an Indian type foundry (Ek Type). Using it is not just aesthetic — it is a values choice.*

### Component Design Rules

1. **Minimum tap target**: 48×48px (WHO/Apple standard for children)
2. **Corner radius**: 16px for cards, 24px for buttons (rounded = friendly)
3. **Shadow style**: Soft, warm drop shadows (4px blur, 20% opacity, warm color)
4. **Animation duration**: 200ms for micro (tap response), 400ms for transitions, 800ms for celebrations
5. **Celebration moments**: Every correct answer gets a 1.5-second particle burst before moving on
6. **Error moments**: Gentle, never red-alarm. Buddy looks confused with a `?` — not a red X
7. **Accessibility**: All interactive elements have aria-labels; color is never the only differentiator

---

## PART 5: Technical Architecture

### Stack Decision

```
Framework:    React 18 (Vite)
Styling:      Tailwind CSS + custom CSS variables for design tokens
Animation:    Framer Motion (page transitions, Buddy animations)
State:        React Context + localStorage (no backend needed v1)
Routing:      React Router v6
Fonts:        Google Fonts (Baloo 2, Nunito, Fredoka One)
Deployment:   Vercel (free tier, instant)
Icons:        Lucide React (clean, consistent)
```

### Folder Structure

```
ai-buddy/
├── public/
│   ├── buddy/          ← Buddy character states (SVG or PNG sequences)
│   ├── worlds/         ← World background illustrations
│   └── stamps/         ← Completion stamp images
├── src/
│   ├── components/
│   │   ├── buddy/      ← BuddyCharacter, BuddyDialog, BuddySpeechBubble
│   │   ├── ui/         ← Button, Card, ProgressBar, StarBurst, Modal
│   │   ├── activities/ ← PatternZoo, TrainingCamp, SuperpowerShowdown, etc.
│   │   └── layout/     ← HomeScreen, WorldMap, BuddyRoom, TeacherCorner
│   ├── hooks/
│   │   ├── useProgress.js    ← localStorage progress management
│   │   └── useBuddyState.js  ← Buddy's evolution state
│   ├── data/
│   │   ├── worlds.js         ← World definitions, activity configs
│   │   └── indiaMap.js       ← India AI discovery data points
│   ├── styles/
│   │   └── globals.css       ← CSS variables, base styles
│   └── App.jsx
```

### Data Model (localStorage)

```json
{
  "progress": {
    "world1": { "completed": true, "starsEarned": 3, "activities": [true, true, true] },
    "world2": { "completed": false, "starsEarned": 1, "activities": [true, false, false] },
    ...
  },
  "buddy": {
    "evolutionLevel": 2,
    "stampsCollected": ["world1", "world2-partial"],
    "firstVisit": "2025-01-15"
  },
  "settings": {
    "childName": "Arjun",
    "language": "en",
    "audioEnabled": true
  }
}
```

---

## PART 6: Claude Code Master Prompt

*Paste this exactly when you start a new Claude Code session. This is your project constitution.*

---

### MASTER PROMPT — PASTE AT START OF EVERY CLAUDE CODE SESSION

```
You are building "AI Buddy" — a world-class educational web app for Indian children 
(ages 5–10, Classes 1–5) that teaches AI literacy through play and interaction.

This is the companion app to "My First AI Book" published by Bright Minds Press.

## Core Metaphor
Buddy is a young AI robot who is learning, just like the child. The child is the 
teacher. Buddy makes mistakes. Together they discover how AI thinks. This inverts 
the "AI is scary and perfect" narrative — the child is always in control.

## Project Constitution

TECHNOLOGY STACK:
- React 18 + Vite
- Tailwind CSS + CSS custom properties for design tokens
- Framer Motion for animations
- React Router v6
- Google Fonts: Baloo 2 (display), Nunito (body), Fredoka One (numbers)
- No backend, no auth — pure frontend, localStorage for progress
- Deploy to Vercel

DESIGN RULES (non-negotiable):
1. Minimum tap target: 48×48px — this is for small fingers
2. No red X for errors — Buddy looks confused with a "?" emoji instead
3. Every correct answer: 1.5-second celebration animation before moving on
4. All navigation uses icons + short labels (children who can't read yet must navigate)
5. Corner radius: 16px cards, 24px buttons — rounded = friendly
6. Color palette per world: Green(W1), Blue(W2), Orange(W3), Purple(W4), Red(W5), Gold(W6)
7. Background: #FFFBF5 (warm white, never clinical white)
8. Buddy's speech bubbles: always friendly, never condescending

CULTURAL RULES (non-negotiable):
1. Character names: Arjun (boy) and Priya (girl) — Indian protagonists
2. At least one India-specific example per world: Chandrayaan, Tamil Nadu farmer 
   weather AI, Google Translate Tamil↔English, Ola driver routing, etc.
3. The India Discovery Map (World 6) must show real Indian cities with real AI use cases

ARCHITECTURE RULES:
1. All progress stored in localStorage — works offline, no signup required
2. Buddy has 7 visual states (0=baby grey → 6=fully evolved) — track via buddyLevel
3. Each world has exactly 3 activities: Easy, Medium, Challenge
4. Completing all 3 activities in a world awards a collectible Stamp
5. Teacher/Parent Corner is accessible from Home with a simple 4-digit PIN (default: 1234)

WRITING STYLE for all in-app text:
- Buddy speaks in short, enthusiastic sentences. Max 12 words per bubble.
- Instructions use "You" not "The student". Example: "Show Buddy 5 happy faces!"
- Celebrate effort, not just correctness. Wrong answers get: "Hmm! Buddy is confused too. Let's try again!"
- India-warm, not Western-generic. Use "chai shop" not "coffee shop" for examples.

## Current Session Goal
[REPLACE THIS LINE with the specific task for this session]

## Files That Already Exist
[REPLACE THIS LINE with a list of files already built]

## What to Build Today
[REPLACE THIS LINE with exactly what you want built in this session]

Always explain what you're building and why before writing code.
After each component, show me what it looks like and how to test it.
```

---

## PART 7: Build Roadmap — Session by Session

### Phase 0: Foundation (Sessions 1–2)
**Goal:** The skeleton runs and looks beautiful. Nothing does anything yet.

- [ ] **Session 1**: Scaffold the project (Vite + React + Tailwind), add fonts, set up design tokens (CSS variables), build the Home Screen with World Map bubbles (6 worlds, visual only)
- [ ] **Session 2**: Build the Buddy character component (animated idle state), World Entry Screen template, basic React Router navigation

*Milestone: You can click a world and Buddy greets you. The app looks world-class.*

---

### Phase 1: World 1 — Pattern Zoo (Sessions 3–4)
**Goal:** First fully playable world, end-to-end.

- [ ] **Session 3**: Build Activity 1 (Easy): Child drags 6 animals into two groups by pattern. Buddy guesses the rule wrong on purpose. Child corrects Buddy. Celebration animation.
- [ ] **Session 4**: Activity 2 (Medium) + Activity 3 (Challenge) + Stamp award screen + progress saving to localStorage

*Milestone: A real child can play World 1 completely.*

---

### Phase 2: World 2 — Training Camp (Sessions 5–6)
**Goal:** The "aha" moment — children see what machine learning actually is.

- [ ] **Session 5**: Build the Training interface — child taps "happy" or "sad" on 5 face cards to teach Buddy. Visual training progress bar fills up.
- [ ] **Session 6**: Build the Testing phase — Buddy applies what it learned. Sometimes gets it wrong if training was inconsistent. Discussion moment: "Why did Buddy get it wrong?"

*Milestone: Children experience a real ML feedback loop — show examples, test, correct.*

---

### Phase 3: Worlds 3–6 (Sessions 7–14)
One session per activity group, following the same pattern.

- World 3: Superpower Showdown (side-by-side timer challenge)
- World 4: Question Forge (question upgrade mechanic)  
- World 5: Mistake Museum (error identification)
- World 6: India Discovery Map (interactive SVG map of India)

---

### Phase 4: Polish & Systems (Sessions 15–17)
- [ ] Buddy Room screen (evolution display, stamp collection)
- [ ] Teacher/Parent Corner (progress summary, chapter links, print buttons)
- [ ] Audio: Buddy's voice lines (text-to-speech or recorded snippets)
- [ ] PWA setup (add to homescreen, offline capability)
- [ ] Accessibility audit

---

### Phase 5: Launch (Session 18)
- [ ] Deploy to Vercel
- [ ] Test on actual school devices (low-res screen, touch-only)
- [ ] QR codes in the physical book pointing to the web app URL

---

## PART 8: What Makes This World-Class

These are the details that separate a good educational app from a great one:

1. **Buddy has a memory.** When you return after days away, Buddy says "You're back! I missed you, [Name]!" — children feel the relationship is real.

2. **The Mistake Museum is your proudest feature.** No educational app for children has ever made mistakes the *hero* of the experience. Every AI error is presented as a fascinating discovery, not a failure.

3. **The India Map is culturally irreplaceable.** No competitor has an interactive map showing children that AI exists in their grandmother's village, in the train they took to school, in the hospital in their district.

4. **Buddy's evolution is earned, not given.** The visual change from grey baby-robot to glowing AI Friend is genuinely satisfying because the child knows they caused it through 18+ activities of effort.

5. **The Teacher Corner is honest.** It doesn't show fake "learning analytics." It shows exactly which activities were completed, what mistakes the child made, and which book pages to revisit. This is what teachers actually need.

6. **Zero signup friction.** Every Indian school app that requires Google login loses 60% of its potential users in the first 30 seconds. AI Buddy starts with: "What is your name?" → Type name → You're in. That's it.

---

## PART 9: Metrics That Define World-Class

| Metric | Target | How to Measure |
|---|---|---|
| Time-to-first-delight | < 30 seconds from open to Buddy doing something fun | Time from app load to first Buddy animation |
| Activity completion rate | > 70% of started activities are finished | localStorage event tracking |
| World completion rate | > 40% of users who finish W1 finish all 6 | Funnel tracking |
| Teacher adoption | At least 3 Coimbatore/Chennai schools using it within 6 months | Manual outreach tracking |
| Load time | < 2 seconds on 4G (India average) | Lighthouse performance score > 85 |
| Accessibility | WCAG 2.1 AA | axe DevTools audit |

---

*Document Version: 1.0 | Created for AI Buddy v1.0 | Bright Minds Press*
*Use this as the reference document across all Claude Code sessions.*
