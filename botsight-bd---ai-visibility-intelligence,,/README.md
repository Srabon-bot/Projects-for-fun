# BotSight BD: AI Visibility Intelligence Engine

BotSight BD is a specialized **AI Engine Optimization (AEO)** platform designed specifically for the Bangladesh digital landscape. As Large Language Models (LLMs) like ChatGPT, Gemini, and Claude become the primary source of discovery for consumers, BotSight BD provides brands with the tools to audit and improve their visibility within these AI ecosystems.

## 🚀 The Core Problem
Traditional SEO is changing. Users are no longer just "searching"; they are asking AI for recommendations (e.g., *"What is the most reliable electronics brand in Dhaka?"*). If your brand isn't cited accurately or recommended by these models, you lose market share. BotSight BD solves this by auditing "Recommendability" and "Citation Frequency" within a localized context.

## 🛠 Tech Stack (No-Build Architecture)
This project uses a modern **No-Build** approach, meaning it runs directly in the browser using ESM modules without needing complex compilers like Webpack or Vite.
- **Frontend**: React 19 (via ESM imports).
- **Styling**: Tailwind CSS (CDN).
- **Charts**: Recharts (Data visualization).
- **AI**: Google Gemini API (@google/genai).

## ✨ Key Features
- **Regional AEO Scoring**: A proprietary 0-100 score based on four localized pillars:
  - **Regional Citation**: Frequency of brand mentions in BD-focused queries.
  - **Local Recommendability**: Ranking against local industry giants (bKash, Daraz, Pathao).
  - **Script Accuracy**: Handling of Bengali/English brand data.
  - **Persona Sentiment**: The "tone" AI takes when discussing the brand.
- **Actionable Growth Roadmap**: Generates technical recommendations to improve AI "surfacability."
- **Secure Key Management**: Users can provide their own API keys via the UI, which are stored securely in local browser storage.

## 🏃‍♂️ Getting Started (How to Run)

Because this project uses ES Modules, you cannot simply double-click the `index.html` file (browsers block this for security). You must run it through a local web server.

### Option 1: Using VS Code (Easiest)
1. Open the project folder in **VS Code**.
2. Install the **"Live Server"** extension (by Ritwick Dey).
3. Right-click `index.html` and select **"Open with Live Server"**.

### Option 2: Using Terminal/Command Prompt
1. Navigate to the project folder.
2. Run one of the following commands:
   ```bash
   # If you have Node.js installed:
   npx serve .
   
   # Or if you have Python installed:
   python -m http.server 8000
   ```
3. Open `http://localhost:3000` (or 8000) in your browser.

## 🔑 Configuring the AI
Once the app is running:
1. Click the **Settings (Gear) Icon** in the top right corner.
2. Paste your **Gemini API Key**.
   - *Note: You can get a free key from [Google AI Studio](https://aistudio.google.com/).*
3. Click **"Save Configuration"**.
4. You are now ready to scan any brand in the Bangladesh market!

## 🛡 Security Note
Your API key is **never sent to our servers**. It is stored only in your browser's `localStorage` and sent directly to Google's Gemini API endpoints. If you share this code on GitHub, your personal key is safe as long as it is not hardcoded in the source files.

---
*Developed for the evolving landscape of AI-driven discovery in South Asia.*