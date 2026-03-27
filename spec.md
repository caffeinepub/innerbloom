# InnerBloom

## Current State
New project — no existing application files.

## Requested Changes (Diff)

### Add
- Secure login/signup system with authorization
- AI-based chat interface for emotional support (simulated supportive responses using keyword matching and rotating empathetic messages)
- Mood tracking: daily mood log with emoji-based input and line/bar chart trend view
- Self-care section: meditation timer, 4-7-8 breathing exercise, and stress relief activity cards
- Emergency support screen: "Call Helpline" button (tel: link) and "Chat with Therapist" link
- Progress dashboard: streak counter, mood history summary, weekly mood chart, self-care activity counts
- Bottom navigation bar: Home, Chat, Mood, Self-Care, Dashboard

### Modify
N/A — new project

### Remove
N/A — new project

## Implementation Plan
1. Backend: user accounts (via authorization component), mood log entries (store date, mood score, note), chat message history, self-care activity completions
2. Backend APIs: logMood, getMoodHistory, saveChatMessage, getChatHistory, logActivity, getActivityHistory, getUserStats
3. Frontend screens: Login/Signup, Home, Chat, Mood Tracker, Self-Care, Dashboard, Emergency Support
4. Mood chart rendered with a simple SVG line chart (no external charting library needed)
5. Breathing exercise: animated circle with inhale/hold/exhale phases
6. AI chat: client-side supportive response engine with empathetic keyword matching
