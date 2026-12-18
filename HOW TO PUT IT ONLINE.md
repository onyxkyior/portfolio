# Put your portfolio online

The code is already on your GitHub (private repo: portfolio).

1. Go to vercel.com/new and sign in with GitHub.
2. Find `portfolio`, click Import, then Deploy.
3. Get a free Gemini API key at aistudio.google.com (Get API key, then Create API key).
4. In Vercel, open the project, then Settings, then Environment Variables. Add `GEMINI_API_KEY` with your key. Then go to Deployments and click Redeploy.
5. Your site is live at the address Vercel shows. You can add your own domain later.

Never paste the key into any file or chat. It only goes in Vercel's settings.

## To change anything later
Push to the `main` branch of the repo and Vercel updates the same link in about a minute.
If the key ever stops working, the chat still answers by quoting the closest lines from `knowledge.md`.
