# Contributing to CivicPulse

## Claim an issue

1. Browse [open issues](https://github.com/CoderSoham345/CivicPulse/issues). For WOCS or SWoC '27, check the program and difficulty labels. Ask the maintainer if the labels and description disagree.
2. Check assignees, comments and linked pull requests for work already in progress.
3. Comment `/claim` on the issue with a short plan and the program you are joining. Check for assignment or maintainer confirmation before starting. If you need to step away, leave a comment so someone else can pick it up.

## Run the app locally

Install Git and a current Node.js LTS release with npm. Fork CivicPulse on GitHub, then replace YOUR-USERNAME and the example branch name below.

```sh
git clone https://github.com/YOUR-USERNAME/CivicPulse.git
cd CivicPulse
git remote add upstream https://github.com/CoderSoham345/CivicPulse.git
git fetch upstream
git switch -c fix/42-ward-filter upstream/main
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:3000). Try the map and change the ward filter. No personal API key or environment file is required. The map supports a CARTO fallback.

To use your own MapTiler key, put `VITE_MAP_API_KEY=your_key_here` in a local `.env.local` file and restart Vite. Vite exposes this value to the browser. Use a browser-safe key and keep the file out of your commit.

## Check and submit your change

1. Test the behavior described in the issue. For UI changes, capture a screenshot or short recording.
2. Run `npm run lint` for TypeScript checks and `npm run build` for a production build. Report any problems in your PR.
3. Review `git status` and stage only the files for this issue. Use a short imperative commit message with a prefix such as `fix:`, `feat:` or `docs:`.

```sh
git add src/components/TopBar.tsx
git diff --cached
git commit -m "fix: label the ward filter"
git push -u origin HEAD
```

4. Open a pull request from your branch to `CoderSoham345/CivicPulse` on `main`. Fill in the template, replace `Closes #42` with your issue number, and mention the applicable program so maintainers can check the labels.
5. Push review fixes to the same branch. Start each new issue on a fresh branch from the latest `upstream/main`.
