# ICANQuest · Study Bloom

A lavender-themed ICAN Foundation study companion built as an installable Progressive Web App (PWA).

## Features
- Four ICAN Foundation papers: Business Law, Management Accounting, Financial Accounting and Business Environment.
- Lessons, practice questions, examiner traps, flashcards, matching games and revision vault.
- Local progress and study data saved in the browser.
- Installable on Android from Chrome after deployment over HTTPS.
- AI Lesson Studio connected to Gemini through a secure Netlify Function (API key stays on the server).

## Deploy to Netlify and enable the AI Studio

1. Upload this project to a GitHub repository.
2. In Netlify, choose **Add new site → Import an existing project**, connect the repository and deploy.
3. Build command: `npm run build`. Publish directory: `dist`.
4. In Netlify, open **Site configuration → Environment variables** and add:
   - Key: `GEMINI_API_KEY`
   - Value: your Gemini API key from Google AI Studio.
5. Save the variable, then trigger a fresh deploy. Netlify Functions are deployed from `netlify/functions/` automatically.
6. Open the deployed HTTPS site on Android Chrome. Use the three-dot menu → **Install app** (or **Add to Home screen**).

Do not paste the Gemini API key into `src/`, `public/`, or any browser code. Keep it only in Netlify environment variables. Anyone with access to the deployed app may be able to use the AI feature, so check Google's current API pricing, quotas and terms before enabling it. Set usage limits/alerts where available.

## Local development

```bash
npm install
npm run dev
```

The AI endpoint requires Netlify Functions and the `GEMINI_API_KEY` environment variable. To test functions locally, install the Netlify CLI and run `netlify dev` after setting the environment variable.
