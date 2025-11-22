# Features & Acceptance Criteria

## 1. Onboarding & Farm Profile
**Goal:** Capture essential farm data to establish a baseline.

*   **Features:**
    *   Multi-step form wizard (Location -> Size -> Activities -> Inputs).
    *   Voice-assisted input (User can speak answers).
    *   Local storage save (resume later).
*   **Acceptance Criteria:**
    *   User can complete profile in < 5 minutes.
    *   "Save" button persists data to backend.
    *   Voice button accurately transcribes "10 hectares of maize" into form fields.

## 2. Emissions & Cost Baseline
**Goal:** Visualize current status without overwhelming the user.

*   **Features:**
    *   **Emission Hotspots:** Visual bar chart (CSS-based) showing CO2e breakdown (Fuel vs. Fertilizer vs. Livestock).
    *   **Cost Hotspots:** Visual bar chart showing expense breakdown.
    *   **Summary Cards:** Big bold numbers for Total Estimated Emissions and Total Costs.
*   **Acceptance Criteria:**
    *   Charts render dynamically based on profile data.
    *   Clear visual distinction between high and low impact areas (e.g., Red for high emissions).

## 3. AI Recommendation Engine
**Goal:** Provide actionable, "Win-Win" advice.

*   **Features:**
    *   **Recommendation Cards:** Categorized by "Win-Win" (Priority), "Emissions Saver", "Cost Saver".
    *   **Impact Badges:** Icons showing "High Cost Savings" or "High CO2 Reduction".
    *   **"Why" Toggle:** Expandable section explaining the recommendation in simple terms.
*   **Acceptance Criteria:**
    *   Top 3 recommendations displayed on Dashboard.
    *   Each recommendation must show estimated savings (e.g., "$500/year").

## 4. Scenario Comparison ("What If?")
**Goal:** Reduce fear of change by simulating outcomes.

*   **Features:**
    *   Slider/Input controls to adjust key variables (e.g., "Reduce Fertilizer by 10%").
    *   Live preview of changes in Emissions and Cost charts.
*   **Acceptance Criteria:**
    *   Moving a slider updates the comparison chart in < 200ms.
    *   Clear "Before vs. After" visual.

## 5. Action Planner
**Goal:** Track progress and implementation.

*   **Features:**
    *   "Add to Plan" button on recommendations.
    *   Timeline view (This Month, Next Season).
    *   Checkbox to mark as done.
*   **Acceptance Criteria:**
    *   User can move a recommendation to "In Progress".
    *   Completed actions update the "Progress" tracker.

## 6. Multilingual Voice Chatbot
**Goal:** Accessibility for low-literacy users.

*   **Features:**
    *   **Global Floating Action Button (FAB):** Always visible mic/chat icon.
    *   **Voice Input:** Tap-to-talk with pulsing visual feedback.
    *   **Voice Output:** AI reads responses aloud in selected language.
    *   **Language Switcher:** prominent toggle (English/Swahili/Spanish/etc.).
*   **Acceptance Criteria:**
    *   Chatbot understands context of the specific farm profile.
    *   Response latency < 3 seconds (text), < 5 seconds (voice).
    *   UI clearly indicates when system is "Listening" vs "Thinking" vs "Speaking".

