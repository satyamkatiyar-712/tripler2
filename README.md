# Tripler.ai - Your Elite AI Trip Planner

This is a frontend AI application built for the Frontend Internship Assignment. Tripler.ai takes a free-form text input about a desired trip, sends it to an AI model, and renders a fully interactive, day-by-day structured itinerary. 

## 🎥 Demo / Screen Recording
[Drag and drop your .mp4 recording here OR paste your YouTube/Loom link here to show the app working]

## 🚀 Setup & Installation

To run this project locally, follow these steps:

1. **Clone the repository:**
   ```bash
   git clone [Your-Repo-Link-Here]
   cd [Your-Repo-Name]
Install dependencies:

Bash
npm install
Environment Variables:
Create a .env file in the root directory and add your Groq API key:

Code snippet
VITE_GROQ_API_KEY=your_groq_api_key_here
Run the app:

Bash
npm start
(Note: Ensure your package.json has "start": "vite" under scripts to make this command work).

💡 Usage
Open the app in your browser (usually http://localhost:5173).

Enter a prompt like "Plan a 5-day trip to Kyoto under 1 lakh rupees" in the search panel.

Watch the AI process the request with custom loading states.

View the interactive itinerary where you can drag-and-drop activities to reorder them, view budget breakdowns, and see packing lists.

If you enter non-travel queries (e.g., "write a code"), the app gracefully handles the AI's structured error response without crashing and returns you to the search screen.

🤖 AI-Usage Note
Groq API: Used as the primary LLM provider to ensure lightning-fast generation of structured JSON data.

Gemini: Used during the development process to brainstorm solutions, refine complex GSAP animations (like the progressive preloading canvas sequence), and optimize the React component structure. I ensured I fully understood every line of code implemented.

🚧 Known Limitations & Handling Bad Output
Handling Bad AI Output: The core focus was ensuring the app never crashes on unpredictable AI output. If the AI returns malformed JSON, hallucinates, or the user asks non-travel questions, the application intercepts the error state at the JSON parsing level. It displays a clean error toast to the user and safely resets the state.

Limitations: Currently, the app does not save sessions to local storage or a database, so refreshing the page will clear the generated itinerary.

⏱️ Time Spent
Total Time: ~7.5 hours

Breakdown:

UI/UX & React Setup: ~3 hours

Prompt Engineering & Groq AI Integration: ~2 hours

Error Handling (Structured JSON fallbacks): ~1.5 hours

Polish (GSAP Animations, Drag & Drop, Mobile Responsiveness): ~1 hour