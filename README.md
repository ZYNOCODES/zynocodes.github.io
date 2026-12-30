# Zineeddine Boumrar, portfolio

React and Vite. The build writes one complete HTML file for each address, so search engines and AI crawlers can read every page without running JavaScript.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Builds `dist/` with all pages |
| `npm run check` | Checks titles, descriptions, headings, canonical links, structured data, sitemap, links and sharing pictures in `dist/` |
| `npm run deploy` | Builds, checks and publishes |
| `npm run preview` | Serves `dist/` locally |
| `npm run images`, `npm run social` | Rebuild the screenshots and the sharing pictures |
| `npm run indexnow` | Lists the pages to announce to Bing. Add `-- --send` to send |

## Where to edit

- Skills: `src/data/skills.js`. `proof` names the projects or jobs that show the skill, `near` the related skills.
- Projects: `src/data/projects.js` (main facts) and `src/data/details.js` (page text, title, description).
- Profile and links: `src/data/profile.js`. Pages: `src/pages/`.
- Titles and descriptions: `src/lib/meta.js`. Structured data: `src/lib/head.js`.
- Public address and verification: `.env`. Copy `.env.example`, which says where to get each value.

Change `updated` in `site.config.js` only when the content really changes. The sitemap uses this date.

## Publish

The site is published by GitHub Pages at https://zynocodes.github.io. The repository has two branches:

- `source`: this code. Work here.
- `main`: the built pages that GitHub Pages serves. Never edit it by hand.

After a change, commit it on `source`, then:

```bash
npm run deploy
```

It builds, runs the checks, adds one commit to `main` and pushes both branches. It never overwrites the history. `npm run deploy -- --no-push` prepares the commit without pushing.

In the repository settings, Pages must use **Deploy from a branch**, `main`, `/ (root)`.

To move to your own domain, set `SITE_URL` in `.env`, add a file `public/CNAME` with the domain, and set the domain in the Pages settings.

## Search engines

These steps need your accounts and the published site.

1. **Google Search Console**: add `https://zynocodes.github.io` as a URL prefix property and choose HTML tag. Put the `content` value in `GOOGLE_SITE_VERIFICATION`, then run `npm run deploy`.
2. Submit `https://zynocodes.github.io/sitemap.xml` under Sitemaps.
3. In URL Inspection, test `/`, `/about/`, `/research/` and the main projects, then choose Request indexing.
4. In the settings, check that the site is included in Search generative AI features.
5. **Bing Webmaster Tools**: import the site from Search Console, or use `BING_SITE_VERIFICATION`. Submit the sitemap there too.
6. **IndexNow** (optional): create a key with `openssl rand -hex 16`, set `INDEXNOW_KEY`, publish, then run `npm run indexnow -- --send`.
7. Test one project and `/about/` in the [Rich Results Test](https://search.google.com/test/rich-results) and in [PageSpeed Insights](https://pagespeed.web.dev/).
8. Put the new address on GitHub, LinkedIn and in the resume. These links help search engines connect the profiles to the site.

`robots.txt` allows every crawler, including OAI-SearchBot, PerplexityBot and Bingbot. `llms.txt` is a courtesy file: [Google does not use it](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).

## Follow the results

Once a month, look at Search Console:

- **Pages**: which addresses are indexed, and why others are not.
- **Performance**: searches with many impressions and few clicks need a better title or description. Pages between positions 8 and 20 are the best candidates for more useful text.
- **Core Web Vitals**: only appears once there are enough visitors.

In Bing Webmaster Tools, look at the AI Performance report if it is available for the site. Nobody can guarantee a position or a mention in an AI answer.

## Ideas that would help most

- Write articles about things few people have documented: decoding GPS trackers over TCP, traceability on a television line, idempotent QR payments, federated learning on smart contracts.
- Add a link to the portfolio in the README of each public repository.
- Add measured results to project pages when they can be shared.
