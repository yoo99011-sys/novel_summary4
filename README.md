# Novel Summary App (Gemini 1.5 Flash)
Next.js app that summarizes novels using Google Gemini (gemini-1.5-flash).

## Setup
1. Download and extract the project.
2. Create `.env.local` in project root with:
   ```
   GEMINI_API_KEY=YOUR_API_KEY_HERE
   ```
   Or set `GEMINI_API_KEY` in Vercel Environment Variables.
3. Install and run locally:
   ```bash
   npm install
   npm run dev
   ```
4. Deploy to Vercel (connect GitHub or upload zip). Ensure `GEMINI_API_KEY` is set in Vercel.

## Notes
- If you see errors about empty responses, check your API key/quota and inspect the raw response via the '원시 응답(raw) 보기' in the app.
