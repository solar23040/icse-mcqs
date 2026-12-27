# ICSE Class 10 MCQ Practice

A static practice site for ICSE Class 10 multiple-choice questions, covering seven live subjects: History & Civics, Economics, Geography, Maths, English Literature, Physics, and Physical Education. Chemistry and Computer Applications have placeholder pages and are next in line. Pick a session length, answer one question at a time, and see explanations at the end. Progress is stored in the browser with `localStorage`; there is no login. The optional next-subject poll uses a small Vercel function with free Upstash Redis; without it, the poll falls back to local-only voting.

Built with Astro, Svelte, Tailwind CSS, and TypeScript. The production build is a plain static site in `dist/`.

> **Placeholder content:** each subject currently contains five questions marked `PLACEHOLDER:`. They exist so the app and validator work end-to-end. They are **not** real board questions. Replace them with checked content before publishing.

## Requirements

- Node.js **22.23 or newer** (Node 24 LTS recommended)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the URL printed by Astro (usually <http://localhost:4321>).

To build and preview the production output:

```bash
npm run build
npx astro preview
```

The build output is written to `dist/`.

## Subjects and data files

| Subject slug | Title              | Data file                      | ID prefix |
| ------------ | ------------------ | ------------------------------ | --------- |
| `history`    | History & Civics   | `src/data/history.json`        | `hist`    |
| `economics`  | Economics          | `src/data/economics.json`      | `eco`     |
| `geography`  | Geography          | `src/data/geography.json`      | `geo`     |
| `maths`      | Maths              | `src/data/maths.json`          | `math`    |
| `english-lit`| English Literature | `src/data/english-lit.json`    | `lit`     |
| `physics`    | Physics            | `src/data/physics.json`        | `phy`     |
| `chemistry`  | Chemistry (coming soon) | `src/data/chemistry.json` | `chem`    |
| `computer-applications` | Computer Applications (coming soon) | `src/data/computer-applications.json` | `comp` |
| `physical-education` | Physical Education | `src/data/physical-education.json` | `pe` |

Each file is a JSON array of question objects. Keep it valid JSON: no comments and no trailing commas.

## Practice mistakes

After a session, the start screen shows a **Practice mistakes** mode with a count of questions you answered wrong. It replays only those questions, in a shuffled order with shuffled options. Answering a mistake correctly removes it from the list; getting it wrong again keeps it there for another attempt. A **Clear practice mistakes** button wipes the list for the current subject.

Mistake practice is a study aid: it does not change the saved `attempted`/`correct` stats or the seen-question progress. The wrong-question ids are stored per subject under `mcq:<subject>:wrong` in `localStorage`, next to `mcq:<subject>:seen` and `mcq:<subject>:stats`.

## Bookmarked questions

Every question has a **Save question** button, both in normal practice and in challenge mode. Saved ids are listed under `icse:bookmarks:v1` in `localStorage`, and the subject start screen shows a **Practise bookmarked (n)** button that runs a shuffled session from that list. Saving and unsaving is instant and works without an account. Bookmarks travel with progress export and cross-device sync.

## Topic drills and weak topics

Each question is tagged with a `topic` slug from `src/lib/topics.ts`. The subject page shows a **Topics** panel with per-topic accuracy and mastery, and a **Practise weakest topic** button. Topic links use `?topic=<slug>` on the subject page, which starts a shuffled drill using only that topic.

Weak-topic detection needs at least five answers before it trusts an accuracy figure; until then it falls back to the least-mastered topic you have started. The `general` topic is never recommended.

Tags are assigned by the heuristic rules in `scripts/tag-topics.ts`. Re-run it after adding questions, then review the reported `general` fallbacks by hand:

```bash
npx tsx scripts/tag-topics.ts
```

## Mock exam

`/mock` runs a timed, mixed-subject paper. Choose 10, 25, or 50 questions; the timer allows one minute per question. You can change answers and jump around with the question palette until you submit, then the paper is marked at once with:

- overall score, wrong and unanswered counts, time used, and XP gained;
- a per-subject and per-topic breakdown, weakest first;
- the correct answer and explanation for every question;
- a link that starts a drill on your weakest topic.

Only answered questions are written to stats, mastery, mistakes, and the leaderboard at submit time. Leaving the page mid-exam asks for confirmation first, and running out of time submits automatically.

## 2027 Compiled Papers (`/papers/`)

`/papers/` hosts a standalone, print-friendly hub of compiled full-marks board-pattern papers (`80` marks, or `100` marks theory for Physical Education) with marking schemes, interactive MCQs, source-year filtering, exam/reading countdown timers, inline SVG diagrams, Devanagari Hindi rendering, official 2027 specimen availability, and 2016–2026 PYQ archive links. Static files live in `public/papers/` and are copied straight into `dist/papers/` during `astro build` without altering any MCQ JSON data or API routes:

- **History & Civics** (Code 501 — 2 sets, 80m, 2 hrs)
- **English Language** (Paper 1, Code 011 — 80m, 2 hrs)
- **Literature in English** (Paper 2, Code 012 — 80m, 2 hrs)
- **Geography** (Code 502 — 80m, 2 hrs; 2027 Q2 6-mark + 4-identify checklist & SVG diagrams)
- **Economics** (Code 641 — 80m, 2 hrs; SVG curves; notes no new 2027 specimen)
- **Hindi** (Code 051 — 80m, 3 hrs; Devanagari script; notes no new 2027 specimen)
- **Physical Education** (Code 721 — 100m theory, 2 hrs; all 6 games & SVG courts; notes no new 2027 specimen)
- **Mathematics** (Code 511 / T27 511 — 80m, 3 hrs; compiled 2017–2027 syllabus-matched paper with formatted fractions/matrices, 9 SVG diagrams, full step-by-step solutions & Syllabus Audit appendix)
- **Physics** (Science Paper 1, Code 521 — 80m, 2 hrs; convex lens & circuit SVGs)
- **Chemistry** (Science Paper 2, Code 522 — 80m, 2 hrs; HCl fountain setup SVG)
- **Biology** (Science Paper 3, Code 523 — 80m, 2 hrs; stomatal apparatus SVG)
- **Mass Media & Communication** (Code 901 — 100m theory, 2 hrs; communication cycle & Rule of Thirds SVGs)

Clicking **Refresh Paper** inside `/papers/` runs a deterministic seeded reshuffler (`public/papers/generator.js`) backed by `public/papers/data/syllabus-rules.js` and `public/papers/data/reshuffle-pool.js` (1,241 real ICSE MCQs exported from `src/data/*.json`, lazy-loaded on demand to keep initial load fast). It enforces each subject's 2027-compatible year window, cuts any discontinued/out-of-syllabus items, swaps in equal-mark replacements to preserve exact `80/80` (`100/100` for PE & Mass Media) marks, shows the generation seed & blended years, and lets you restore the original compiled set in one click. Re-run `node scripts/build-papers-pool.mjs` after adding new MCQs to `src/data/`.

The **Chapter Search** tab (`public/papers/search.js`) lets you search any chapter or keyword across all 12 subjects — surfacing both structured 80m/100m compiled paper questions and deduplicated board/specimen MCQs, with quick chapter chips, year/type/saved filters, **☆ Save** bookmarks (`localStorage`), interactive MCQ checking, answer toggles, and shareable deep-link URLs. `/papers/` also includes synced **dark mode**, **self-grading marks per subpart** with a live combined total score chip, separate **Print Paper** vs **Print Key** buttons, and offline caching via `public/sw.js`.

## Weekly summary

The home page's **This week** card shows the last seven local days: questions answered, accuracy, active days, a small day-by-day bar chart, and the subjects practised. It also counts mistake and retry practice, so it reflects everything you did rather than only scored sessions.

Activity is stored in `icse:activity:v1` in `localStorage`, alongside the per-subject last-practised timestamps. Only the latest 90 days are kept.

## Timer and session length

Every practice session shows a stopwatch (elapsed session time) next to the question counter, and the results screen reports total time and average time per question.

The start screen also offers a **Timer** choice:

- **Practice (no limit)** — answer at your own pace; the stopwatch still runs.
- **Timed · 30s each** — each question has a 30-second countdown. When it reaches zero the correct answer and explanation are revealed, the question is marked wrong (counted in stats, practice mistakes and review), and you press **Next** to continue. Nothing advances on its own.

Session lengths are 10, 16, 20, 30, or all unseen questions.

## Next-subject poll

The `/poll` page asks visitors which subject to add next. Options and ids live in `src/lib/poll.ts`, and the home page and footer link to the page. Visitors can change or remove their vote.

The poll works in two modes:

| Mode | When | Behaviour |
| --- | --- | --- |
| Shared | `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` are set | Votes go through the Vercel function in `api/poll.ts`, totals are shared by all visitors, and results appear after voting. |
| Local | The function is not configured or unreachable | The vote stays in `localStorage` (`icse:poll-next-subject`) on that device. No totals are shown. |

The shared mode uses an anonymous, `HttpOnly` cookie to count one vote per browser. No IP addresses or personal data are stored; Redis only holds the option counters and a random vote token. Changing a vote moves the count from the old option to the new one, and removing it decrements the count.

### Free setup on Vercel

Vercel Hobby and Upstash Redis both have free tiers (Upstash: 256 MB and 500,000 commands per month), which is plenty for this poll.

1. In the Vercel dashboard, open **Storage** (Marketplace) and add **Upstash for Redis**, choosing the free plan. Connect it to this project.
2. Make sure the project has `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` for Production, Preview, and Development. The older `KV_REST_API_URL` / `KV_REST_API_TOKEN` names are also supported.
3. Redeploy the project. The poll switches to shared mode automatically.

For local testing with the API function:

```bash
npx vercel link
npx vercel env pull .env.local
npx vercel dev
```

`npm run dev` serves the Astro site only, so `/api/poll` is unavailable there and the poll uses local mode. `.env.example` lists the variable names; never commit `.env.local`.

Editing `POLL_OPTIONS` is enough to change the list. Never reuse an id for a different subject because existing votes are matched by id.

## Adding questions

1. Open the JSON file for the subject.
2. Add one object to the array, using the schema below.
3. Give it a unique ID with the subject prefix, for example `hist-006`.
4. Keep `verified` as `false` until a person has checked the question, answer, and explanation.
5. Run `npm run validate` and fix any errors.
6. Run the app with `npm run dev` and try the question.

### Question schema

| Field         | Type       | Required | Rules |
| ------------- | ---------- | -------- | ----- |
| `id`          | `string`   | yes      | Non-empty and unique across all data files. Use the subject prefix. |
| `question`    | `string`   | yes      | Non-empty. Must be unique after ignoring case, whitespace, and punctuation. |
| `options`     | `string[]` | yes      | Exactly 4 non-empty strings. Options within one question must be unique after normalisation. |
| `answer`      | `number`   | yes      | Integer index into `options`, from `0` to `3`. |
| `explanation` | `string`   | yes      | Non-empty. Shown after answering. |
| `topic`       | `string`   | yes      | A topic slug for that subject from `src/lib/topics.ts`, or `general`. |
| `verified`    | `boolean`  | yes      | `true` only after the content has been checked. |
| `source`      | `string`   | no       | Internal note about where the question came from. Never rendered in the UI. |

Do **not** add fields named `year` or `paper`, at any nesting level. The validator rejects them so exam year/paper information cannot leak into the UI.

### Example question

```json
{
  "id": "hist-006",
  "topic": "civics",
  "question": "Replace this with the question text.",
  "options": [
    "First option",
    "Second option",
    "Third option",
    "Fourth option"
  ],
  "answer": 2,
  "explanation": "Explain briefly why the third option is correct.",
  "verified": false,
  "source": "internal reference, if useful"
}
```

`answer` is zero-based, so `"answer": 2` means the third option is correct.

## Validation

```bash
npm run validate
```

The validator (`scripts/validate.ts`, run with `tsx`) checks every data file and exits with a non-zero status if it finds:

- invalid JSON
- a missing required field, or a field of the wrong type
- an `options` array that does not contain exactly 4 non-empty strings
- answers that are not integers between 0 and 3
- duplicate options inside one question (case/whitespace/punctuation ignored)
- duplicate IDs anywhere in the data set
- exact duplicate questions after normalising case, whitespace, and punctuation
- any field named `year` or `paper`

It prints a per-subject question count and a `PASS`/`FAIL` summary.

Near-duplicate questions are reported as **warnings**, not failures. Similarity uses a dependency-free Jaccard comparison of normalised words. Any pair scoring above `0.90` is written to `dupes-report.txt` in the project root so you can review it. The report is generated output and should not be committed.

Typical output:

```text
Question counts by subject:
  History & Civics    5
  Economics           5
  Geography           5
  Maths               5
  English Literature  5
  TOTAL               25

PASS: 25 question(s) are valid.
Near-duplicates: none (report: dupes-report.txt).
```

## Tests

```bash
npm test
```

To run only the validator tests:

```bash
npx vitest run scripts/validate.test.ts
```

The tests cover every validation rule, the near-duplicate report, report formatting, and the shipped placeholder files.

## Installable app and offline use

The site is a PWA. `public/manifest.webmanifest` provides the install metadata and icons, and a hand-written `public/sw.js` caches the app shell. On Chrome/Edge/Android use the browser's **Install app** action; on iOS use **Share → Add to Home Screen**. The installed app opens in its own window and keeps the theme colour.

The service worker is registered in production builds only, so `npm run dev` never serves stale files. It precaches the home page and its hashed bundles, caches pages as you visit them, and serves them network-first. API calls (`/api/*`) and `/dev` are never cached. If you are offline and open a page you have not visited, the cached home page is shown instead.

To test offline behaviour, run `npm run build && npx astro preview`, load a page, then switch the browser to offline mode. If you change the caching strategy, bump `VERSION` in `public/sw.js` so old caches are cleared on activation.

## Deploy

Run `npm run build` first if you want to check the output locally. All three hosts below serve the static `dist/` directory; no runtime environment variables or server code are required.

### Netlify

1. Push the repository to GitHub, GitLab, or Bitbucket and import it in Netlify.
2. Set **Build command** to `npm run build`.
3. Set **Publish directory** to `dist`.
4. Set the build environment variable `NODE_VERSION=22` if Netlify's default Node version is older than 22.23.
5. Deploy.

Equivalent `netlify.toml` settings:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "22"
```

### Vercel

1. Import the repository in Vercel.
2. Choose the **Astro** framework preset (or set the build command to `npm run build`).
3. Set the **Output Directory** to `dist`.
4. Select Node.js 22.x or newer in the project settings.
5. Deploy.

From the command line:

```bash
npm install -g vercel
vercel
vercel --prod
```

### GitHub Pages

GitHub Pages needs two things that other hosts do not: a `base` path for project pages, and a workflow that publishes the build.

1. In `astro.config.mjs`, set `site` and (for a project page) `base`:

   ```js
   export default defineConfig({
     site: 'https://YOUR_USERNAME.github.io',
     base: '/YOUR_REPOSITORY/',
     // ...existing integrations and vite config
   });
   ```

   Use `base: '/'` for a user/organisation page or a custom domain. The `base` value must match the URL path or assets will 404.

2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.

3. Add `.github/workflows/deploy.yml`:

   ```yaml
   name: Deploy to GitHub Pages

   on:
     push:
       branches: [main]
     workflow_dispatch:

   permissions:
     contents: read
     pages: write
     id-token: write

   concurrency:
     group: pages
     cancel-in-progress: true

   jobs:
     build:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v4
         - uses: actions/setup-node@v4
           with:
             node-version: 22
             cache: npm
         - run: npm ci
         - run: npm run build
         - uses: actions/upload-pages-artifact@v3
           with:
             path: dist

     deploy:
       needs: build
       runs-on: ubuntu-latest
       environment:
         name: github-pages
         url: ${{ steps.deployment.outputs.page_url }}
       steps:
         - id: deployment
           uses: actions/deploy-pages@v4
   ```

4. Push to `main`. The workflow builds the site and publishes `dist/`.

If you deploy from a `gh-pages` branch instead of Actions, add an empty `.nojekyll` file to the published output so GitHub Pages does not ignore Astro's `_astro/` directory.

## Local accounts and optional cross-device sync

Open **Settings** in the header (or `/settings`) to manage accounts. Progress is stored locally, and each account has its own game state, seen questions, mistakes, accuracy, display name and leaderboard settings.

- The first account keeps the original unscoped keys (`mcq:*`, `icse:game:v1`, `icse:username:v1`, `icse:leaderboard:v1`), so existing visitors keep their progress. Additional accounts use the same key names with an `::acct:<id>` suffix.
- Adding an account creates an empty profile. Switching accounts reloads the page so every component reads the right keys.
- Any account can be renamed. An account can be deleted when more than one exists; deleting it removes only that account's local progress. Deleting the original account removes the legacy unscoped progress keys.

Cross-device sync is **off by default** and requires a deliberate opt-in per account. A visitor can create a sync login (username + password) or sign in to an existing one on another device.

- The browser never stores the password. It stores a random bearer token, and the password is sent once over HTTPS for verification.
- Passwords are hashed server-side with scrypt and a random salt. The server stores the username, password hash, and the account's progress snapshot in Upstash Redis.
- Signing in on a device that already has progress merges both snapshots: XP is the maximum, seen/wrong sets are unioned, and counters/stats take the larger value. XP is never summed, so repeated syncs cannot inflate it.
- **Sync now** pulls, merges, applies locally, then pushes the merged snapshot. Automatic sync, when enabled, repeats this when the page opens or the tab becomes visible.
- Turning sync off removes the token from that device but leaves the server copy. The password is not recoverable through the app, so choose one you can remember.
- Sync requires the same `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` variables as the poll and leaderboard. Without them, the Settings page reports that sync is not configured and local accounts continue to work.
- The API is `api/account.ts` with `register`, `login`, `pull`, `push` and `logout` actions. Sessions expire after 30 days.

## Gamification

Progress is stored locally under `icse:game:v1`. It is separate from seen questions and accuracy, so resetting seen questions never clears XP, levels, streaks or badges. Use **Reset game progress** on the home page to clear game state only.

| Rule | Value |
| --- | --- |
| Correct answer | 2 XP |
| Daily challenge correct answer | 10 XP (flat, first play each day) |
| Combo | x1 for 1-2 in a row, x1.5 from 3, x2 from 6 (cap x2) |
| Missed-question bonus | +1 XP the first time you get a previously missed question right |
| Wrong answer | 0 XP (never negative) |
| Session completion | +4 XP |
| Level | `floor(sqrt(xp / 50)) + 1` |
| Streak | Counts a day when you complete a session or hit your daily goal |
| Streak gap | One missed day is free; longer gaps spend one freeze per missed day |
| Freezes | Earn one every 7 streak days, maximum 2 |
| Daily goal | 10, 20 or 30 answers, chosen on the home page |

### Badges

Badges are idempotent and never revoked: First Steps (10 answered), Perfect Ten (10/10 session), Week Warrior (7-day streak), Subject Sweep (all questions in a subject seen), Comeback (5 previously missed questions mastered), All-Rounder (attempted every live subject), Century (100 correct), Dedicated (25 sessions), Marathon (50 sessions), Sharpshooter (15 correct in a row in one session), Flawless Twenty (20/20 session), Mastermind (50 questions mastered), Specialist (25 mastered in one subject), Comeback King (25 missed questions mastered), Grand Slam (3 subjects swept), Fortnight (14-day streak), Daily Devotee (7 daily challenges), Speed Demon (sprint score 150+), Goal Getter (daily goal reached on 7 days), Night Owl (answer after 10 pm), Early Bird (answer before 7 am), Collector (10 badges).

### Challenge modes

- **Daily Challenge**: ten mixed-subject questions, identical for every user on the same local day. Counts for XP the first time each day; replayable for fun afterwards.
- **Timed Sprint**: sixty seconds, no pause on tab blur, score `correct * 10 - wrong * 5 + (60 - seconds)` (minimum 0). Time is announced at 30 and 10 seconds; it never auto-submits.

### Weekly leaderboard

Everyone is enrolled on the weekly leaderboard automatically; there is no separate join step. XP already saved in the browser is never reset — first-time visitors start with their current total as the baseline, so only XP earned afterwards counts towards the weekly board. Weekly XP that was already submitted is preserved.

- The server stores an anonymous random id in an `HttpOnly` cookie (`icse_lb_id`). No email or IP address is stored, and there is no free-text input.
- Display names such as "Brave Owl 42" are generated server-side from the anonymous id.
- Weekly XP is submitted to `api/leaderboard.ts`, which keeps a Redis sorted set per ISO week (`leaderboard:week:<YYYY-Www>`) with a 14-day TTL. The top 10 are public; each caller also sees their own rank and percentile.
- Every player also gets a public profile at `/profile?id=<public-id>`. Clicking a name on the leaderboard opens it and shows earned badges, recently practised subjects with answer counts, and the last time they were online. Profiles are stored for 90 days under `leaderboard:profile:<public-id>`. Older players without a stored profile still get a basic profile (name only) from the current week's board until their next visit fills in the details.
- The public id is derived from the cookie token with a one-way hash, so profile links never expose the cookie value. Last-online is updated at most every five minutes while a player uses the site.
- The server caps each submission at 500 XP and each browser at 2000 XP per day. This blocks casual tampering but the leaderboard is **not cheat-proof**.
- Entries and profiles expire automatically when their Redis keys lapse.
- Without Upstash configured the page shows an "unavailable" state; the rest of the site keeps working. `npm run dev` serves the Astro site only, so the leaderboard is unavailable locally unless you use `npx vercel dev`.
- Configuration uses the same `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` variables as the poll (the older `KV_REST_API_URL` / `KV_REST_API_TOKEN` names are also supported).

### Progress export and import

Progress can be exported as a base64 code containing game state, seen ids and stats, with a version and checksum. Tampered or unknown-version codes are rejected. The export/import controls live in **Backup & restore** on the home page and operate on the active account. Use **Settings** if you want automatic cross-device sync instead of copying a code.

### Developer panel (`/dev`)

`/dev` is a hidden, `noindex` login for adjusting **credits** (spendable XP), lifetime XP and level for the browser you are using. It is meant for development and demos: game progress is local-only, so it cannot change another visitor's credits.

Credentials use a salted SHA-256 hash committed in `src/lib/dev.ts`, so `/dev` works on hosts that build without extra environment variables (Vercel never sees the gitignored `.env.local`). The hash ships in the public JavaScript bundle and a short PIN can be brute-forced offline, so treat this as a casual-access gate rather than a secret. To change the login without editing code, set the build-time variables `PUBLIC_DEV_USERNAME` and `PUBLIC_DEV_PASSWORD` in the host's environment settings; they override the baked hash. To rotate the baked credentials, update `DEV_USERNAME_HASH` and `DEV_PASSWORD_HASH` with:

```bash
node -e "const c=require('crypto');const s='icse-dev-v1:';console.log(c.createHash('sha256').update(s+process.argv[1]).digest('hex'))" YOUR_VALUE
```

The salt is `DEV_SALT` in `src/lib/dev.ts`; keep it in sync with that command.

After signing in, the **All players** tab lists every shared leaderboard account. You can rename a player, set their weekly XP, or remove them. These actions go through `/api/admin`, which uses the same Upstash Redis storage as the leaderboard and a short-lived server session (12 hours, kept in `sessionStorage`). Local credits, badges and streaks are stored in each visitor's browser, so they cannot be changed remotely.

The admin endpoint keeps its own copy of the credential hash in `api/admin.ts`; update it together with `src/lib/dev.ts` (or override both with `DEV_USERNAME` / `DEV_PASSWORD` on the host).

### Mastery and ranks

Each question sits in a Leitner box. A wrong answer sends it to box 0 (and onto the review list); each correct answer moves it up one box, to a maximum of box 3. Box 3 questions count as mastered. Answering an already-mastered question gives only 1 XP, so repeating mastered questions cannot farm XP.

**Review weak spots** draws box 0-1 questions first, then box 2, then unseen questions. Mastery percentage per subject is `mastered / total questions`. Ranks are: below 25% Beginner, below 50% Learner, below 75% Scholar, 75% or more Topper. Placeholder subjects never show a rank.

## Question ids and the ids snapshot

Question `id`s are the keys for seen and mastery progress. Never rename or remove one. `npm run validate` fails if any id in `scripts/ids.snapshot.json` disappears, and warns (without failing) when an id does not look like `prefix-001`. When you add questions, append new ids and refresh the snapshot after reviewing the diff:

```bash
npm run validate
```

## Before going live

- Replace all 25 `PLACEHOLDER:` questions with reviewed content.
- Set `verified` to `true` only for questions you have checked.
- Run `npm run validate`, `npm test`, and `npm run build`.
- Check a deployed preview on a phone, since the site is designed for quick practice sessions.
- Change the baked hash in `src/lib/dev.ts` (or override it with `PUBLIC_DEV_USERNAME` / `PUBLIC_DEV_PASSWORD`) if the `/dev` panel should not use the current credentials in production.
