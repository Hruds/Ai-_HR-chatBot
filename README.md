# AI Internal HR Assistant

A full-stack, AI-powered HR Chatbot built to answer employee queries regarding leave policies, working hours, IT support, and more. This project demonstrates a decoupled architecture, a custom rule-based NLP engine, and a clean, responsive UI.

## Features
- **Smart Chat Interface:** A sleek, ChatGPT-like interface built with pure HTML/CSS/JS.
- **Custom NLP Engine:** Uses string similarity algorithms to match user questions to pre-defined intents, eliminating the need for expensive API keys.
- **Admin Analytics Dashboard:** Tracks all questions asked and identifies unresolved queries, allowing HR to improve the knowledge base over time.
- **RESTful API Backend:** A robust Node.js and Express backend.

## Tech Stack
- **Frontend:** HTML5, CSS3 (Custom Properties, Flexbox/Grid), Vanilla JavaScript
- **Backend:** Node.js, Express.js
- **NLP/Logic:** `string-similarity` NPM package for intent matching
- **Database:** Local JSON storage (`data/hr_knowledge.json`)

## How to Run Locally

1. **Start the Backend Server:**
   ```bash
   cd backend
   npm install
   npm start
   ```
   The backend will start running on `http://localhost:5000`.

2. **Open the Frontend:**
   - Simply open `frontend/index.html` in your web browser.
   - You can also open `frontend/admin.html` to view the analytics dashboard.

---

## 🎯 Interview Talking Points

When presenting this project in an interview, focus on these key engineering decisions:

1. **Why didn't you use an LLM API (like OpenAI)?**
   * "I wanted to understand the fundamentals of NLP intent-matching first. By using Dice's Coefficient (via the string-similarity library), I built a free, fast, and completely local rule-based engine. This handles variations in user input well. However, the architecture is decoupled—if we wanted to upgrade to OpenAI later, I'd only need to change one function in the backend, while the frontend remains exactly the same."*

2. **How does the system handle questions it doesn't understand?**
   * "It calculates a confidence score for the best match. If the score falls below a threshold (e.g., 20%), it returns a fallback 'unresolved' message. Crucially, I built an Admin Dashboard that logs these 'unresolved' queries. This means an HR admin can look at the dashboard, see what employees are asking that the bot doesn't know, and add those answers to the JSON file to make the bot smarter over time. It's a continuous improvement loop."*

3. **Why did you use Vanilla JS and JSON instead of React and MongoDB?**
   * "For a prototype of this scale, Vanilla JS and a JSON file were the most efficient choice, preventing over-engineering. It demonstrates my grasp of core web fundamentals (DOM manipulation, Fetch API, CSS Grid/Flexbox). The system is fully RESTful, so migrating to MongoDB or building a React frontend in the future would be a straightforward integration."*

## 🚀 Free Deployment Guide

To put this project on your resume, deploy it for free:

### 1. Deploy the Backend (Render)
1. Push your code to a GitHub repository.
2. Create an account on [Render.com](https://render.com/).
3. Create a new **Web Service**, connect your GitHub repo.
4. Set the Root Directory to `backend`, Build Command to `npm install`, and Start Command to `npm start`.
5. Render will give you a live URL (e.g., `https://my-hr-backend.onrender.com`).

### 2. Update Frontend API URL
In your `frontend/app.js` and `frontend/admin.js`, change `http://localhost:5000/api/...` to your new Render URL.

### 3. Deploy the Frontend (Vercel or GitHub Pages)
1. On Vercel or GitHub Pages, select the `frontend` folder as the root.
2. Deploy. You now have a fully live, full-stack application!
