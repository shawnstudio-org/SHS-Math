# NSW Selective – Maths Practice Test

A lightweight, browser-based multiple-choice test platform built with **Next.js 14 + Tailwind CSS**.

---

## Quick Start

```bash
cd /path/to/SHS-math
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Features

| Feature | Detail |
|---|---|
| One question at a time | Clean card layout, A/B/C/D options |
| Sidebar / question grid | Jump to any question; colour-coded status |
| Timer | 40-minute countdown (configurable) |
| Flag for review | Toggle per question |
| Auto-save | Answers persisted in `localStorage` |
| Submit modal | Shows answered / unanswered / flagged counts |
| Results page | Score, %, per-question review with filtering |
| Filter review | All · Incorrect only · Flagged only |
| Mobile-friendly | Responsive sidebar, touch-friendly buttons |

---

## Project Structure

```
SHS-math/
├── app/
│   ├── layout.jsx          # Root layout + global CSS
│   ├── globals.css         # Tailwind base
│   ├── page.jsx            # Landing / Start page
│   ├── test/
│   │   └── page.jsx        # Test-taking page
│   └── results/
│       └── page.jsx        # Score + review page
├── components/
│   ├── QuestionCard.jsx    # Question + options UI
│   ├── StatusGrid.jsx      # Question number grid in sidebar
│   ├── Timer.jsx           # Countdown timer
│   └── SubmitModal.jsx     # Confirmation modal
├── lib/
│   └── storage.js          # localStorage helpers
├── scripts/
│   └── parseQuestions.js   # Script to regenerate questions.json from source
├── questions.json          # ← THE QUESTION BANK (edit here)
├── nsw_selective_math_practice_test_1.txt  # Original source file
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## How to Replace or Edit Questions

### Option A – Edit `questions.json` directly

Each question follows this schema:

```json
{
  "id": 1,
  "question": "Question text here",
  "options": {
    "A": "First option",
    "B": "Second option",
    "C": "Third option",
    "D": "Fourth option"
  },
  "correctOption": "B",
  "topic": "Algebra",
  "difficulty": "medium"
}
```

- `correctOption` must be exactly `"A"`, `"B"`, `"C"`, or `"D"`.
- `topic` and `difficulty` are optional — used for display only.

### Option B – Edit the source text file and re-parse

1. Edit `nsw_selective_math_practice_test_1.txt` following the format:

```
1. Question text here
A. Option A
B. Option B
C. Option C
D. Option D

2. Next question...

Answer Key
1. B
2. A
...
```

2. Run the parser:

```bash
node scripts/parseQuestions.js
```

This overwrites `questions.json` automatically.

---

## Configuration

### Change test duration

Open `app/test/page.jsx` and edit line near the top:

```js
const TEST_DURATION_SECONDS = 40 * 60   // ← change 40 to any number of minutes
```

### Add worked solutions / explanations

Add an `explanation` field to each question in `questions.json`:

```json
{
  "id": 5,
  ...
  "explanation": "Perimeter = 2 × (length + width) = 2 × (9 + 4) = 26 cm"
}
```

The results page `ReviewCard` component (`app/results/page.jsx`) already has a natural place to render this — just add a paragraph inside the expanded view.

---

## Tech Stack

- **Next.js 14** (App Router)
- **React 18**
- **Tailwind CSS 3**
- **localStorage** for persistence — no database needed
