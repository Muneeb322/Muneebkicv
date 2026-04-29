# Testing Portfolio Site

## Overview
Static portfolio site with dark glassmorphism theme, AI chatbot, PWA support, and animations. No backend — all vanilla HTML/CSS/JS with CDN libraries.

## Local Testing
- Serve locally with `python3 -m http.server 8080` (no npm/node required)
- Or deploy to devinapps: `deploy frontend /path/to/repo`
- `npx serve` might fail with module resolution issues; Python HTTP server is more reliable

## Deployment
- Deploy using `deploy frontend` tool pointing at the repo root
- Site is fully static — no build step needed
- After deploying, the URL pattern is `https://<slug>.devinapps.com`

## Key Features to Test

### AI Chatbot (`assets/js/chatbot.js`)
- Click the floating robot icon (bottom-right) to open the chatbot
- Chatbot uses **score-based pattern matching** — longer keyword matches win
- Test with single-keyword queries for reliable results: "education", "skills", "experience", "hello", "contact"
- Compound queries like "tell me about his education" may match the wrong category due to aggregate scoring — the "about" patterns can outscore specific domain patterns
- Knowledge data is hardcoded in the `PortfolioChatbot` class constructor

### PWA Install Banner
- The install banner (`#installBanner`) appears when Chrome fires `beforeinstallprompt`
- On desktop Chrome, the event fires automatically if PWA criteria are met (manifest + service worker + HTTPS)
- To manually test the banner UI: run `document.getElementById('installBanner').classList.add('visible')` in console
- Dismiss button removes the `visible` class
- The Install button calls `installPWA()` which triggers `deferredPrompt.prompt()`

### PWA Manifest (`manifest.json`)
- Validate via curl: `curl -s <url>/manifest.json | python3 -m json.tool`
- Key fields: `display: standalone`, `display_override`, `icons` (4 entries: 192+512, any+maskable), `screenshots` (wide+narrow), `shortcuts`
- Can also check in Chrome DevTools → Application → Manifest

### Service Worker (`sw.js`)
- Network-first caching strategy with fallback to cache
- Cache version is in `CACHE_NAME` constant — bump when deploying new assets
- Test offline: load page, disconnect network, reload — cached version should appear

### Animations & UI
- Preloader: Shows "MUNEEB" text with animated rings, auto-hides after load (4s fallback)
- Hero: Glitch text effect on name, typewriter cycles through roles
- Stats: Counter animation (3.61 CGPA, 10+ Skills, 3 Languages)
- Skills: 3 tabs (Technical/Soft Skills/Tools) with animated progress bars
- Custom cursor: dot + outline that follow mouse, changes on hover
- Particle background: Canvas-based neural network animation

## Browser Setup
- Maximize browser before recording: `wmctrl -r :ACTIVE: -b add,maximized_vert,maximized_horz`
- `wmctrl` might need installing: `sudo apt-get install -y wmctrl`

## No CI
This repo has no CI configured. Testing is manual via the deployed site.

## Devin Secrets Needed
None — this is a fully static site with no authentication or API keys required.
