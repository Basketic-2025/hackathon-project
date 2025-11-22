# UX & User Flows

## 1. Onboarding Flow
1.  **Splash Screen:** Logo, "GreenFarm AI", Language Selector.
2.  **Welcome:** "Hello! Let's build your farm profile to save money." (Voice auto-play if accessibility enabled).
3.  **Step 1 - Basics:** Location & Farm Size.
4.  **Step 2 - What do you grow?:** Icon-based selection (Corn, Wheat, Cows, Pigs).
5.  **Step 3 - Inputs:** "Do you use tractors? How much fertilizer?" (Slider inputs).
6.  **Completion:** "Analyzing..." -> Redirect to Dashboard.

## 2. Dashboard Flow
1.  **Hero Section:**
    - Left: "Total Estimated Costs" (Currency).
    - Right: "Total Emissions" (CO2e).
2.  **Hotspots:** User scrolls down to see "Where is my money going?" bar chart.
3.  **Top Actions:** 3 Cards showing specific recommendations. User taps "View" to expand.

## 3. Chatbot Flow (Voice First)
1.  **Entry:** User taps the generic "Microphone" Floating Action Button (FAB) in bottom right.
2.  **Listening State:**
    - Overlay appears or chat window expands.
    - Big central circle pulses (CSS animation).
    - Text "Listening..." appears.
3.  **Processing State:**
    - Circle spins or morphs.
    - Text "Thinking...".
4.  **Response State:**
    - Text appears in chat bubble.
    - Audio automatically plays (if voice mode on).
    - "Replay" button available.
    - User can tap Mic again to reply.

## 4. Scenario Comparison Flow
1.  User navigates to "Simulator" tab.
2.  User sees current baseline.
3.  User adjusts "Nitrogen Fertilizer" slider from 100% down to 80%.
4.  **Live Update:** Cost bar drops (Green highlight). Emission bar drops (Green highlight).
5.  User taps "How do I do this?" -> Links to relevant Recommendation.

## 5. Visual Style & Animations
- **Theme:** "Modern Agritech".
- **Palette:**
  - Primary: `#2E7D32` (Leaf Green)
  - Secondary: `#81C784` (Light Green)
  - Accent: `#FFB74D` (Warm Orange for 'Actions')
  - Background: `#FAFAFA` (Off-white)
  - Text: `#263238` (Dark Blue-Grey)
- **Animations:**
  - **Cards:** `transform: translateY(-5px)` on hover. `transition: all 0.3s ease`.
  - **Mic Button:** CSS `@keyframe pulse { 0% { box-shadow: 0 0 0 0 rgba(46, 125, 50, 0.7); } 70% { box-shadow: 0 0 0 10px rgba(46, 125, 50, 0); } }`.
  - **Charts:** Bars grow from height 0% to actual % on load.

