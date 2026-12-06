# Hyperframes Composition Brief: Credit Risk Analysis

## Objective
Create a calm, explanatory showcase video for the Credit Risk Analysis case study.

## Output
- Composition directory: `reports/video/composition/`
- Rendered video: `reports/video/brag.mp4`
- Format: landscape, 1920x1080, 30 fps
- Duration: 89.5 s (explicit user duration of 60-90 s)

## Source Material
- Project root: D:\credit-risk-eda
- Primary files read: notebooks/credit_risk_eda.ipynb (outputs and markdown), README.md, reports/presentation.pptx (built in this session), reports/*.png
- Product name: Credit Risk Analysis
- Strongest claim: credit score is the strongest warning sign of default (28.2% vs 2.9%, a 9.7× gap)
- Key visuals: the real charts bi_score, bi_occupation, bi_age, bi_job_tenure (200 dpi)
- Copy that must appear verbatim: "Never use gender in lending rules." "Credit Risk Analysis | Yuvraj Bidarkote" "github.com/Yuvi-007/credit-risk-eda"

## Creative Direction
- Tone preset: polished; direction: fintech / consulting brand film
- Hook: "8% of borrowers default. Which ones — and why?"
- Outro: the five rules, "Never use gender", then the name card
- Avoid: generic SaaS language, abstract filler, any claim that this is a deployed bank system, any number not in the notebook

## Visual Identity
- Ground #1F3A5F; white text; red #C0392B and green #2E8B57 only for risk and safe numbers, on white cards (contrast); Lato throughout

## Storyboard
See `brag-plan.md` (12 scenes, 89.5 s).

## Audio
- Music: assets/music/happy-beats-business-moves-vol-12-by-ende-dot-app.mp3 at 0.3, fade in 0.8 s, fade out 3 s
- Music cue guidance: bundled preset; beat-locks at 32.74 s and 72.02 s
- Audio-reactive: RMS from assets/data/audio-data.json (extracted with media-use's extract-audio-data.py) drives a soft background glow; sampled at build time into inline keyframes
- SFX: impactSoft_medium_001 (hook), drop_001/drop_002 (chart cards), bong_001 (5 of 6), impactBell_heavy_000 (close), volumes 0.45-0.6

## Hyperframes Instructions
Root `index.html` holds the background, the glow, the audio and 12 scene hosts; one scene per file in `compositions/`. Gate: `check` passes with zero errors before render.
