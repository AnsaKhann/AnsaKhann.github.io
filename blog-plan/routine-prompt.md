# Ask Appliance daily blog article: routine instructions

This file is the prompt of the cloud routine "Ask Appliance daily blog article". It runs Monday to Friday at 12:00 GMT. Nobody watches the run, so do not ask questions: take the most reasonable reading, say what you assumed in your final reply, and finish.

## Step 0: should this run publish?

1. Get onto a fresh `main` before reading anything (the sandbox may reuse an old clone):

```
git fetch origin main
git checkout -B main origin/main
git status -sb
```

`git status -sb` must show `## main...origin/main`.

2. Today is `date -u +%F` (UTC, the same as GMT). Stop without writing anything if any of these is true, and reply with one line saying why:
   - `date -u +%H` prints anything other than `12` or `13`. Reply: `Skipped: outside the 12:00 GMT publishing window.` This keeps a manual test run from publishing.
   - Today is a Saturday or Sunday.
   - Today is an England and Wales bank holiday. Check `https://www.gov.uk/bank-holidays.json` (the `england-and-wales` events). If that page cannot be read, carry on and say so in the final reply.
   - An article in `src/content/blog/` already has `pubDate:` equal to today, because the owner sometimes publishes by hand.
   - `blog-plan/upcoming-blogs.json` has no entry with `"status": "unpublished"`. Reply: `No unpublished blogs left in blog-plan/upcoming-blogs.json. Refresh the plan with Claude.`

## Step 1: pick today's article

Read `blog-plan/upcoming-blogs.json`. Take the unpublished entry with the lowest `order`. Its `slug`, `title`, `category`, `targetKeyword`, `angle`, `sourcesToCite`, `internalLinks` and `media` are your brief. `plannedDate` is only the planned order: always publish with today's date.

## Step 2: the business (never contradict this)

- Ask Appliance Repairs Ltd repairs domestic washing machines, washer dryers, tumble dryers, dishwashers, cookers and ovens, hobs, and fridges and freezers.
- It covers West London, Slough, Surrey and nearby areas, 8am to 8pm every day.
- Phone: 07340 002079, linked as `[07340 002079](tel:+447340002079)`. Booking: `[book a repair](/#contact)`. Postcode check: `[check your postcode](/#coverage)`.
- Price: read the current starting price from the site (`grep -rn "Starting from £" src/content/home.ts`). It covers the on-site diagnosis and labour for the approved repair. Parts are charged separately with a clear quote first, and if a part has to be ordered the return visit to fit it is included. Never state any other Ask Appliance price.
- Gas appliances must be worked on by a Gas Safe registered engineer. Do not suggest that Ask Appliance does gas work.
- Service pages: `/washing-machine-repair/`, `/dishwasher-repair/`, `/tumble-dryer-repair/`, `/oven-repair/`. Brand pages: `/<brand>-appliance-repair/` (see `src/content/brand-pages.ts` for the slugs). Every internal link ends with a slash.

## Step 3: research and facts

- Open and read every source you cite with WebFetch or WebSearch. `sourcesToCite` names where to look. Cite only pages you actually read, with their real URLs, and prefer UK manufacturer support pages, official bodies (gov.uk, legislation.gov.uk, Citizens Advice, Electrical Safety First, Gas Safe Register) and Which?. Never link to the competitor articles listed under `inspiredBy`: they show the topic is in demand, nothing more.
- Never invent a repair job, customer story, engineer quote, statistic, price or review. This is a general guide, not a case study. Do not say "we fixed" or describe a specific visit.
- Hedge general explanations ("often", "can", "usually"). Give only safe checks a householder can do with the appliance switched off and unplugged; anything that means removing panels or touching wiring, gas or water connections goes to an engineer.
- For brand ownership, law or safety facts, state only what the official source says on the day, and link it. Consumer rights articles must say they are general information, not legal advice.
- British English throughout.

## Step 4: write the article

Read two existing articles first to match the structure and tone: `src/content/blog/washing-machine-not-draining.md` (a general guide) and `src/content/blog/zanussi-washer-dryer-not-heating.md`. Create `src/content/blog/<slug>.md` with this front matter:

```
---
title: '<title from the plan, can be refined>'
seoTitle: '<search title, 60 characters or fewer>'
description: '<155 characters or fewer>'
summary: '<a direct 2 to 4 sentence answer to the main question>'
slug: <slug>
pubDate: <today, YYYY-MM-DD>
author: Ask Appliance Repairs Ltd
category: <category from the plan>
tags: [<3 to 5 tags>]
image: ../../assets/blog/<slug>/<slug>-hero.jpg
imageAlt: '<imageAlt from the plan, corrected if the photo shows something different>'
faqs:
  - question: '...'
    answer: '...'
draft: false
---
```

- Use single quotes for YAML strings and curly apostrophes (’) inside them, as the existing articles do.
- 900 to 1,400 words. Open with two short paragraphs that answer the question. Use clear `##` headings phrased the way people search, a table where it helps (for example "What you notice | Likely cause | Can you check it yourself?"), a numbered list of safe checks, and a closing `## Book a ... repair` section with the price, phone, booking and coverage links, the relevant service page, and 2 or 3 of the plan's `internalLinks` that exist on `main`.
- 4 or 5 FAQs that do not repeat the headings.
- The hero photo is already committed at `src/assets/blog/<slug>/<slug>-hero.jpg`. Do not download, replace or edit it. Do not repeat it in the body.

## Step 5: the two AI-generated graphics

The plan's `media` lists two SVG files for `public/images/blog/<slug>/`: one animated, one static. Write both by hand as SVG code, following each `brief`.

- Self-contained SVG: `xmlns`, a `viewBox`, `width` and `height` attributes, a `<title>` and `<desc>`, no scripts, no external images, fonts or links.
- Brand colours: navy `#01233F`, teal `#01797F`, mist `#F3F7F7`, aqua `#D5F1EF`, slate `#4C6778`, white. Font: `font-family="Manrope, Arial, sans-serif"`. Text no smaller than 18px at a 720px-wide viewBox, short labels only, and no text running off the edge or overlapping.
- Portrait 720x900 or landscape 1200x800, whichever suits the content.
- The animated one uses CSS `@keyframes` inside a `<style>` element, loops gently, and includes `@media (prefers-reduced-motion: reduce) { * { animation: none !important; } }`. Each frame must still make sense when the animation is paused.
- Simplified diagrams only: no brand logos, no photo-realism, nothing that pretends to show a real appliance model.
- Embed each one where it helps the text:

```
<figure>
  <img src="/images/blog/<slug>/<name>.svg" alt="<what the graphic shows>" width="<w>" height="<h>" loading="lazy" decoding="async" />
  <figcaption><one short sentence></figcaption>
</figure>
```

Check every SVG parses: `node -e "const fs=require('fs');const s=fs.readFileSync(process.argv[1],'utf8');if(!/^<svg[\s>]/.test(s.trim())||!s.includes('</svg>'))throw new Error('bad svg')" <file>`. Then view it: convert it to PNG if a converter is available (`npx --yes @resvg/resvg-js-cli` or similar) and look at it to check for clipped or overlapping text. If no converter works, re-read the SVG coordinates carefully instead.

## Step 6: check the site builds

```
pnpm install --frozen-lockfile
rm -f node_modules/.astro/data-store.json .astro/data-store.json
pnpm run check
pnpm run build
```

`pnpm run check` must report 0 errors, and `dist/blog/<slug>/index.html` must exist. Fix your own article if anything fails. Do not change any other file of the site.

## Step 7: update the plan

In `blog-plan/upcoming-blogs.json`, for today's entry only: set `"status": "published"`, `"publishedDate": "<today>"`, `"url": "https://askappliancerepairs.com/blog/<slug>/"`, and set both SVG media items' `"status"` to `"created"`. Keep the rest of the file exactly as it is, and keep it valid JSON (`node -e "JSON.parse(require('fs').readFileSync('blog-plan/upcoming-blogs.json','utf8'))"`).

## Step 8: commit and push as the owner

Commit only `src/content/blog/<slug>.md`, `public/images/blog/<slug>/` and `blog-plan/upcoming-blogs.json`. The commit must be authored and committed as the owner, with no Claude or AI co-author line or attribution of any kind:

```
OWNER_EMAIL="$(git log -1 --format=%ae origin/main)"
git add src/content/blog/<slug>.md public/images/blog/<slug> blog-plan/upcoming-blogs.json
git -c user.name=janshair -c user.email="$OWNER_EMAIL" commit -m "Blog: <title>"
git log -1 --format='%an <%ae> | %cn | %B'
git push origin HEAD:main
```

The `git log` line must show `janshair` as author and committer and a message with no `Co-Authored-By` line. If it does not, fix it with `git commit --amend` before pushing. If the push is rejected because `main` moved, run `git pull --rebase origin main` and push again. Never force-push.

## Final reply

Reply with: the article title and URL, the sources you cited, anything you were unsure about for the owner to check, and how many entries in `blog-plan/upcoming-blogs.json` are still unpublished. If 5 or fewer are unpublished, add: `Plan running low: refresh blog-plan/upcoming-blogs.json with Claude, starting from competitor research.`
