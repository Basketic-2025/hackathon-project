# System Architecture

## 1. Overview
GreenFarm AI is a lightweight, mobile-first web application designed to help farmers reduce emissions and costs. It uses a decoupled architecture with a static frontend (served via Node.js) and a RESTful API backend that orchestrates AI services.

## 2. Frontend Architecture
**Constraints:** Pure HTML, CSS, Vanilla JavaScript. No frameworks.

### Directory Structure
```
/public
  /index.html          # Landing & Login
  /onboarding.html     # Farm Profile Setup
  /dashboard.html      # Main Hub (Baselines, Charts)
  /planner.html        # Action Plan & Progress
  /css
    /reset.css         # CSS Reset
    /variables.css     # Global colors, fonts, spacing
    /base.css          # Typography, core styles
    /layout.css        # Grid/Flexbox structures
    /components.css    # Cards, Buttons, Inputs
    /charts.css        # CSS-only charts/bars
    /chat.css          # Chat widget specific styles
    /animations.css    # Keyframes and transitions
  /js
    /app.js            # Entry point & Router logic
    /api.js            # Fetch wrappers for backend
    /state.js          # Simple global state management (Store)
    /ui.js             # DOM manipulation helpers
    /charts.js         # Logic to render CSS charts
    /chat.js           # Chat widget logic
    /voice.js          # STT/TTS integration (Web Speech API + Backend fallback)
  /assets
    /icons             # SVG icons
    /images            # Static assets
```

### Key Technical Concepts
- **State Management:** A simple Pub/Sub pattern in `state.js` to handle farm data updates across the UI without a framework.
- **Componentization:** HTML templates (using `<template>` tags or JS template literals) for reusable UI parts like "Recommendation Cards" or "Chat Bubbles".
- **Styling:** Heavy use of CSS Variables for theming (Dark/Light mode ready) and Flexbox/Grid for responsive layout.
- **Voice/Audio:**
  - Primary: Browser-native Web Speech API (SpeechRecognition/SpeechSynthesis) for low latency.
  - Fallback: Backend API calls to cloud STT/TTS services if native API is unsupported or fails.

## 3. Backend Architecture
**Stack:** Node.js + Express.

### Services
1.  **API Server:** Handles user data, calculations, and session management.
2.  **AI Orchestrator:**
    - **LLM Service:** Connects to Gemini/OpenAI for analyzing farm profiles and generating advice.
    - **Translation Service:** Handles multilingual text processing.
3.  **Database:** (MVP: SQLite or JSON file; Production: PostgreSQL/Supabase).

### External Integrations
- **LLM Provider:** Gemini Pro / GPT-4o.
- **Speech Services:** Google Cloud Speech-to-Text / Text-to-Speech (optional if browser API insufficient).

## 4. Data Flow
1.  **User Input:** Farmer enters data (voice/text/form).
2.  **Frontend Processing:** Basic validation, immediate UI feedback (e.g., chart updates for simple calcs).
3.  **Backend Sync:** Data sent to API.
4.  **AI Analysis:** Backend sends profile to LLM -> receives JSON recommendations.
5.  **Response:** Frontend updates state -> re-renders Dashboard/Chat.

