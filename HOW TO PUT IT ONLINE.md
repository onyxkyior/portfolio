# Put your portfolio online (free, about 15 minutes)

The site runs on Vercel so the "Ask about me" chat works. Both steps are free.

## 1. Put the files on GitHub
1. Go to github.com. Click the + at the top right, then New repository.
2. Name it `portfolio`. Public or private both work. Click Create repository.
3. Click "uploading an existing file". Drag in everything from this folder. Click Commit changes.

## 2. Publish it on Vercel
1. Go to vercel.com and sign in with GitHub.
2. Click Add New, then Project, and pick `portfolio`. Click Deploy.
3. Get a free Gemini key at aistudio.google.com (Get API key). Don't add billing to that Google project, so it can never charge you.
4. In Vercel, open the project, then Settings, then Environment Variables. Add `GEMINI_API_KEY` with your key. Then go to Deployments and click Redeploy.
5. Your site is live at the address Vercel shows (like portfolio-jessica.vercel.app). You can add your own domain later.

## To change anything later
- Site text and projects: edit `content.js` on GitHub.
- What the chat knows: edit `knowledge.md` on GitHub. Only put things there you're happy for anyone to read.
Vercel updates the site about a minute after you commit.

If the Gemini key ever stops working, the chat still answers by quoting the closest lines from `knowledge.md`.
