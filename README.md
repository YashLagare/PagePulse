# PagePulse: Ad → Landing Page Fit Analyzer
<img width="1917" height="911" alt="image" src="https://github.com/user-attachments/assets/0dfaac8a-a570-4792-ae5d-f81a49e9aa1c" />


## Overview

PagePulse is a lightweight AI-powered MVP designed to evaluate whether advertisement messaging aligns with landing page content.

A common conversion problem happens when users click an advertisement expecting one message but encounter different messaging on the landing page. This mismatch can reduce engagement and conversion performance.

PagePulse automates this evaluation by analyzing both sources and generating:

* Match Score
* Mismatch Report
* Recommendations
* Suggested Hero Rewrite

The goal of this project was to build a clean end-to-end workflow while keeping the architecture simple, maintainable, and focused on solving the core problem.

---

## Tech Stack

The stack was selected to optimize development speed, maintain clean architecture, and maintain strong runtime safety.

### Frontend & Backend

* Next.js (App Router)

### Language

* TypeScript

### Styling

* Tailwind CSS (minimal, clean UI)

### AI Processing

* OpenRouter
* Google Gemini 2.5 Flash

### Scraping

* Cheerio

### Validation

* Zod

### Notifications

* React Hot Toast

---

## Architecture

Application Flow:

```text
User Input
↓
Validation (Zod)
↓
POST /api/analyze
↓
Content Extraction (Cheerio)
↓
Prompt Construction
↓
OpenRouter + Gemini Flash
↓
JSON Validation
↓
UI Rendering
```

---

## How the Workflow Operates

When the user submits ad copy and a landing page URL, the following steps happen.

### 1. Input Validation & Normalization

Before making any external requests:

* Frontend validates user input
* Backend validates again using Zod
* Ad copy must meet minimum requirements
* URLs are normalized automatically (adds `https://` if missing)

Why:

* Reduces invalid requests
* Improves user experience

---

### 2. Lightweight Content Extraction

The Route Handler (`/api/analyze`) receives the request.

Instead of using a browser automation tool, PagePulse uses Cheerio to extract useful content quickly.

Extraction includes:

* Page title
* Headings (`h1–h3`)
* Button text
* Main visible content

Content extraction priority:

```text
<main>
↓
<article>
↓
<section>
↓
<body>
```

Only the first **3000 characters** are analyzed.

Why:

* Faster execution
* Lower token usage
* Cleaner context for AI
* Better UX

Additional protection:

* 10-second timeout
* Graceful scraping errors

---

### 3. Prompt Engineering & AI Analysis

The extracted content and advertisement text are combined into a structured prompt.

The AI is instructed to behave as a CRO reviewer.

Evaluation categories:

```text
Persona          → 20%
Offer            → 20%
Product Framing  → 20%
Proof            → 15%
Objections       → 15%
Continuity       → 10%
```

The AI returns structured JSON:

```json
{
  "score": 82,
  "categoryScores": {
    "persona": 85,
    "offer": 78,
    "productFraming": 72,
    "proof": 90,
    "objections": 80,
    "continuity": 88
  },
  "mismatches": [],
  "recommendations": [],
  "heroRewrite": {
    "headline": "",
    "subheadline": "",
    "cta": ""
  }
}
```

Additional instruction:

* Scores should remain realistic
* Avoid inflated scoring

---

### 4. Safe Parsing & Runtime Validation

AI output is not guaranteed to be perfectly structured.

To improve reliability:

```text
Receive Response
↓
Strip Markdown
↓
Parse JSON
↓
Validate With Zod
↓
Return Safe Data
```

If validation fails:

* Return controlled error
* Prevent invalid UI rendering

---

### 5. UI Presentation

Frontend renders:

* Match Score
* Category Breakdown
* Mismatch Report
* Recommendations
* Suggested Hero Rewrite

UI principles:

* Minimal styling
* No unnecessary animations
* Focus on usability
* Convenient "Clear" action to quickly reset inputs and results

Highlight feature:

**Suggested Hero Rewrite**

Provides immediate improvements for landing page messaging.

---

## Architectural Tradeoffs (Intentional MVP Decisions)

To keep the project focused:

### No Authentication

Out of scope for MVP.

### No Database

Results are generated dynamically.

### No Rate Limiting

Skipped due to controlled usage.

### No Caching

Avoided premature optimization.

### Cheerio Instead of Puppeteer

Accepted limited dynamic-page support for faster execution.

---

## Error Handling

Handled scenarios:

```text
Invalid URL
Empty Input
Scraping Timeout
Page Fetch Failure
Invalid AI JSON
External API Errors
```

Errors are shown through user-friendly UI feedback.

---

## Future Improvements

If expanded beyond MVP:

```text
- Result caching
- Authentication
- Analysis history
- Dynamic page rendering
- Multi-page analysis
- Exportable reports
```

---

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

---

### 2. Create Environment File

Create:

```text
.env.local
```

Add:

```env
OPENROUTER_API_KEY=your_actual_api_key_here
```

---

### 3. Run Development Server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

---
## Final Summary

PagePulse is a lightweight AI-powered tool that evaluates whether advertisement messaging aligns with landing page content and provides actionable conversion improvement suggestions through structured analysis.

Written By Yash 
