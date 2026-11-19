# SMART CoMM-R website

The public home of SMART CoMM-R: what it is, how to set it up, where to get the app, how to get help and how to contribute.

Next.js (App Router, Cache Components) + TypeScript + Tailwind CSS v4, Motion for animation, Radix primitives, and Fumadocs for the `/guides` section. Built to deploy on Vercel.

## Run it

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # production build
pnpm lint
pnpm test:e2e  # builds, then checks every page on desktop and phone widths: loads, no sideways scroll, no serious WCAG 2.1 AA issues (needs Chrome installed)
```

## Where things are

```
src/config/site.ts        ONE place for emails, domain, repo links, Play Store URL, release tag
src/app/(site)/           the marketing pages: home, about, get-started, download, support, contribute, releases, privacy, terms
src/app/guides/           Fumadocs layout and page for /guides
content/guides/*.mdx      the user guides (sidebar order in meta.json)
src/components/home/      one component per home-page section
src/components/ui/        shared pieces: buttons, phone frame, code block, section headings, reveal animation
src/lib/github.ts         GitHub Releases for /releases, cached for an hour
public/screens/           the Figma-export app screens shown inside phone frames (+ OpenStreetMap tiles)
public/media/             hero loop, demo video and posters
```

### The videos

`public/media/` was cut from the explainer video with ffmpeg:

```bash
SRC="explainer.mp4"
# hero loop: 10 s from 0:17, muted
ffmpeg -ss 17 -t 10 -i "$SRC" -an -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p -movflags +faststart hero-loop.mp4
ffmpeg -ss 17 -t 10 -i "$SRC" -an -c:v libvpx-vp9 -b:v 0 -crf 38 -row-mt 1 hero-loop.webm
# full demo with sound
ffmpeg -i "$SRC" -c:v libx264 -preset slow -crf 23 -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart demo.mp4
ffmpeg -i "$SRC" -c:v libvpx-vp9 -b:v 0 -crf 34 -row-mt 1 -c:a libopus -b:a 64k demo.webm
# posters
ffmpeg -ss 17.5 -i "$SRC" -frames:v 1 -q:v 3 hero-poster.jpg
ffmpeg -ss 6 -i "$SRC" -frames:v 1 -q:v 3 demo-poster.jpg
```

## Deploy to Vercel

1. Push this folder to its own GitHub repo.
2. In Vercel, **Add New → Project**, import the repo. The framework is detected; no environment variables are needed.
3. Use a **Pro** team: the site is built and maintained as paid work, which Vercel's fair-use rules count as commercial.
4. **Settings → Domains**: add the domain bought on Namecheap, then in Namecheap's **Advanced DNS** set the records Vercel shows (an `A` record for `@` and a `CNAME` for `www`). Vercel issues and renews the HTTPS certificate itself; there is nothing to buy.
5. Turn on **Web Analytics** for the project (the site already includes `@vercel/analytics`; it is cookieless).

## Before launch

- [ ] **Make the app repo public.** `github.com/salimd10/smart_comm-r` returns 404 to visitors, so every GitHub link on the site, and `/releases`, is broken until it is.
- [ ] Set the real domain and mailboxes in `src/config/site.ts` (`url`, `email`, `securityEmail`).
- [ ] Tag a release in the app repo and set `releaseTag` (it says `v1.2.0`; the repo has no tags yet).
- [ ] Add the Play Store URL to `playStoreUrl` once Google approves the listing (until then the page says "coming soon").
- [ ] Add `CONTRIBUTING.md` and `CODE_OF_CONDUCT.md` to the app repo and enable GitHub Discussions; the Contribute page links to them.
- [ ] Have `/privacy` and `/terms` reviewed, then set their effective dates.
