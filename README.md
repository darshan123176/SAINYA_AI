# SainyaAI – AI Defence Education Platform

SainyaAI is a high-fidelity, full-stack educational and exam preparation web application focused on the Indian Armed Forces (Indian Army, Indian Navy, Indian Air Force). This platform is strictly designed for NDA, CDS, AFCAT, and Territorial Army exam prep, using publicly available, non-classified specifications and military history.

---

## 📖 Table of Contents
1. [Core Features](#-core-features)
2. [Technology Stack](#-technology-stack)
3. [System Architecture](#-system-architecture)
4. [Installation & Setup Guide](#-installation--setup-guide)
5. [SainyaAI Project Report](#-sainyaai-project-report)
6. [Presentation Outline (Slide-by-Slide)](#-presentation-outline-slide-by-slide)

---

## 🌟 Core Features

- **Home**: A welcoming dashboard presenting daily military inspiration quotes from decorated Indian war heroes (e.g. Captain Vikram Batra, Field Marshal Sam Manekshaw) and fast-fact general knowledge cards.
- **Indian Army, Navy, Air Force Profiles**: Dedicated training workspaces covering command headquarters structures, key fleets, tactical aviation wings, historical milestones, and UPSC syllabus-aligned general knowledge highlights.
- **Equipment Explorer**: An interactive repository to search and filter through official, publicly available technical profiles (such as the Arjun MBT, INS Arihant, and Rafale fighter jets) with structured specification listings.
- **AI Chatbot**: A Gemini-powered educational study partner, optimized for study questions, strictly compliant with regulatory military guidelines.
- **PDF Study Workspace**: Drag-and-drop or select textbooks/syllabus PDFs to extract text, generate key summaries, and query content directly.
- **NDA/CDS Mock Quiz**: Gamified 5-question multiple-choice revision quizzes generated dynamically from textbook uploads or chosen topics. Shows instant explanations and logs scores.
- **Analytics Dashboard**: Tracks documents uploaded, practice quiz histories, accuracy metrics, and visualizes armament metrics with Recharts charts.

---

## 🛠️ Technology Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS, Recharts (visual charting), Lucide-React (vector iconography)
- **Backend**: Node.js, Express, SQLite3 (persistent local database), PDF-Parse (for PDF parsing & text extraction), Multer (memory file handling), Dotenv (secrets environment)
- **AI Integration**: `@google/genai` (utilizing `gemini-3.5-flash` with structured system-level constraints and response schemas)

---

## 📂 System Architecture

```
/
├── server.ts              # Full-stack Express server, SQLite tables, & Gemini proxy
├── package.json           # Scripts and dependencies (Vite + esbuild CJS build)
├── tsconfig.json          # TS compile configurations (esModuleInterop, absolute paths)
├── src/
│   ├── main.tsx           # Entry React mounting
│   ├── App.tsx            # Main layout wrapper & responsive Sidebar navigation
│   ├── index.css          # Inter & JetBrains Mono typography, scrollbars, animations
│   ├── types.ts           # Shared TypeScript interfaces
│   └── components/        # Self-contained page modules
│       ├── Home.tsx
│       ├── ServicePage.tsx
│       ├── EquipmentExplorer.tsx
│       ├── Chatbot.tsx
│       ├── PdfModule.tsx
│       ├── QuizGenerator.tsx
│       ├── Dashboard.tsx
│       └── About.tsx
└── data/
    └── sainya_ai.db       # Persistent SQLite database store
```

---

## 🚀 Installation & Setup Guide

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm or yarn

### 1. Extract and Install Dependencies
Install all package configurations defined in `package.json`:
```bash
npm install
```

### 2. Configure Environment Secrets
Create a `.env` file at the root (or configure variables via the platform panel):
```env
# Required for SainyaAI Chatbot, PDF QA, and Quiz Generation
GEMINI_API_KEY="your_actual_gemini_api_key_here"

# Public APP URL
APP_URL="http://localhost:3000"
```

### 3. Start Development Server
Run the unified Express + Vite dev server (binds on port 3000):
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for Production
Compiles the React frontend static assets into `dist/` and bundles the Express backend into `dist/server.cjs` using esbuild:
```bash
npm run build
```

### 5. Run Production Server
Starts the compiled CommonJS full-stack engine:
```bash
npm run start
```

---

## 📊 SainyaAI Project Report

### 1. Abstract
Preparing for defence entry examinations (NDA, CDS, AFCAT) requires candidate mastery over diverse topics like tri-service organization systems, command locations, historical operations, and basic armament profiles. SainyaAI delivers an AI-integrated workspace to simplify revisions, allowing students to extract summaries from PDFs, challenge themselves with dynamic quizzes, and consult a secure chatbot safely.

### 2. Database Schema (SQLite)
SainyaAI uses three relational tables inside `sainya_ai.db` to maintain study progress:
- **`equipment`**: Primary key `id`. Stores `name`, `service`, `category`, `description`, `origin`, and `specifications` (stored as structured JSON array for fluid React rendering). Seeding script auto-runs on start.
- **`documents`**: Primary key `id`. Stores `name`, extracted parsed PDF `content` text, `word_count`, and `uploaded_at` timestamp.
- **`quiz_history`**: Primary key `id`. Stores `title`, candidate `score`, `total` questions, and the `date` of the mock attempt.

### 3. AI Safety and Regulatory Compliance
Because military apps must treat intelligence carefully, SainyaAI includes multiple guardrails:
1. **System Instruction Injection**: Forces the Gemini model to operate solely as a history/educational tutor.
2. **Explicit Blocklists**: Restricts discussions regarding offensive weapon designs, deployment coordinates, operational troop strengths, or tactical plans.
3. **No Private SDK Calls**: All AI interactions are proxy-routed through `/api/*` server-side endpoints, keeping API keys hidden from client-side network inspectors.

---

## 🎤 Presentation Outline (Slide-by-Slide)

### Slide 1: Title Slide
- **Title**: SainyaAI – AI-Powered National Defence Education Platform
- **Sub-title**: Enhancing Officer Candidate Training & GK Prep for UPSC Services
- **Presenter**: Developer & AI Engineer

### Slide 2: Problem Statement
- **Points**:
  - NDA/CDS aspirants face huge static general knowledge syllabus requirements (Command structures, equipment parameters, operations).
  - Studying raw PDFs, defense books, and history manuals is tedious.
  - Absence of customized interactive testing environments mapped directly to study materials.

### Slide 3: SainyaAI Solution
- **Points**:
  - **Tri-Service Knowledge Map**: Immersive pages detailing Army, Navy, and Air Force structures, commands, and operations.
  - **Capital Equipment Index**: Public spec tracking for main battle tanks, aircraft carriers, and fighter wings.
  - **Dynamic AI Study Suite**: Secure chatbot, PDF summaries, and automatically generated mock quizzes.

### Slide 4: System & Security Architecture
- **Points**:
  - **Full-Stack Isolation**: Express backend, React frontend, SQLite database storage.
  - **Data Security**: Secure API gateway hides keys.
  - **AI Safety Guardrails**: Rigid system-level filters preventing discussions of classified/operational topics.

### Slide 5: Core Tech Demonstration (AI-Powered Quiz & PDF QA)
- **Points**:
  - **PDF Text Parsing**: Upload text-based PDFs; extracts and logs raw texts on-the-fly.
  - **Structured Quiz Synthesis**: Uses strict JSON schema inputs to prompt Gemini, ensuring perfectly structured MCQ papers with educational explanations.

### Slide 6: Analytics Dashboard & Progress Tracking
- **Points**:
  - Recharts integration parses scoreboards and plots service weapon spreads.
  - Database persistence tracks study consistency and scoring accuracy.

### Slide 7: Future Scope & Conclusion
- **Points**:
  - Expansion to mock testing mapped to actual UPSC previous year question patterns.
  - Voice-integrated command drills using Gemini TTS APIs.
  - Dedicated to the bravery, duty, and honor of the Indian Armed Forces.
