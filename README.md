<p align="center"><img src="banner.svg" alt="Reel Audio Lab, reels audio checker" width="100%"/></p>
<p align="center"><img src="https://img.shields.io/badge/free-no_sign_up-059669?style=for-the-badge"/> <img src="https://img.shields.io/badge/data-stays_in_your_browser-2563eb?style=for-the-badge"/> <img src="https://img.shields.io/badge/license-MIT-7c3aed?style=for-the-badge"/> <img src="https://img.shields.io/github/stars/MisterYuvrajPathak/reel-audio-lab?style=for-the-badge"/> <img src="https://img.shields.io/github/forks/MisterYuvrajPathak/reel-audio-lab?style=for-the-badge"/></p>

# Reel Audio Lab: free reels audio checker, loudness checker and silence detector

**Check your reel sound before the feed does it for you.** Drop an audio or video file in the browser and get loudness estimate, peak, silence gaps, voice versus music balance and a plain fix checklist. Nothing is uploaded.

## Try it in 30 seconds
Open `index.html`, or the GitHub Pages demo once enabled. Click **Try the demo**, see the score and waveform, then drop your own file. No build step, no account.

## What it checks
- Loudness estimate against the minus 14 short video target, with suggested gain
- Peak clipping risk and crest factor
- Silence gaps longer than 0.35 seconds, where viewers swipe away
- Voice and music balance, with the exact dB to drop music
- Phone speaker clarity checklist, because most viewers have no headphones

## Fork it and build your version
This repo is a starter kit, not a locked product. Fork it, rename it for your niche, podcast clips, gaming edits, teaching videos, tune the presets in `examples/presets.json`, turn on GitHub Pages, and share your live link in Discussions. The full guide is in CONTRIBUTING.md.

## Contribute, even as a beginner
Good first issues are listed in CONTRIBUTING.md: add a preset, add Hindi labels, colour silence gaps on the waveform. Bug and feature templates are ready. Every merged contributor is listed below.

## Why star and fork?
Star it so the next creator searching "reels audio checker" finds a free local tool instead of a paywall. Fork it if you want your own version, that is the point.

## Contributors
- Yuvraj Pathak, creator. Your name lands here with your first merged pull request.

Built by [Yuvraj Pathak](https://github.com/MisterYuvrajPathak), independent freelance developer, UI/UX, web tools and AI products. Method: docs/methodology.md. Tests: `node tests/core.test.js`.
