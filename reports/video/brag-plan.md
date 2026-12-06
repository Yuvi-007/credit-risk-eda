# Brag Plan: Credit Risk Analysis

## What is this app?
A portfolio data-analysis case study (not an app): EDA plus 6 statistical hypothesis tests on 307,511 public loan applications and 1,670,214 previous applications, to find what drives loan default and turn it into lending rules.

## The angle
Calm, consulting-style explainer. The "product" is the insights, so every beat is one real number from the notebook, shown on its real chart. The video has to work with the sound off: on-screen text carries the whole story.

## Hook (first 2-3 seconds)
"8% of borrowers default." (with "8%" on a red marker), then "Which ones — and why?"

## Key moments (the middle)
- Data at scale: three counters (307,511 / 122 / 1,670,214).
- The "1,000-year job": DAYS_EMPLOYED = 365243 turns out to mark 55,374 rows, almost all pensioners.
- Five findings, one per beat, each on its real chart from `reports/`: credit score, occupation, age, job tenure, past refusals.
- Proof: 6 tests, 5 confirm real patterns; 8.07% is in line with the 8.2% industry benchmark.

## Outro / punchline
Five lending rules, then "Never use gender in lending rules.", then "Credit Risk Analysis | Yuvraj Bidarkote" and github.com/Yuvi-007/credit-risk-eda.

## User flow worth showing
None: this is an analysis project with no app UI. The real charts from `reports/` stand in as the product (brag's "show the thing" rule).

## Tone
- Preset: polished
- Creative direction: fintech / consulting brand film (user-provided)
- Interpretation: one idea per beat, long holds, slow blur crossfades on one navy stage, restrained SFX, no hype words.

## Format: landscape — 1920x1080, 30 fps
## Duration: 89.5 s (the user asked for 60-90 s; that is treated as an explicit `--duration`, so brag's 15-25 s default does not apply)

## Visual identity (from the project's deck and the user's brief)
- Background: #1F3A5F (navy)
- Risk numbers: #C0392B (red), only on white cards or as a red marker with white text (red on navy fails contrast)
- Safe numbers: #2E8B57 (green), only on white cards
- Text: #FFFFFF on navy; #555555 body text on white cards
- Font: Lato (one clean sans; bundled with HyperFrames; closest bundled match to the deck's Calibri)
- Strongest visual element: the real 200-dpi charts on white cards

## Share copy (draft)
EDA + 6 hypothesis tests on 307,511 loan applications: credit score is the strongest warning sign of default (28.2% vs 2.9%).

## Audio direction
- Role: warm bed, sparse professional accents
- Music: happy-beats-business-moves-vol-12 (steady and clean, 117 s, about 110 BPM), CC BY 4.0, ende.app
- Music treatment: volume 0.3, 0.8 s fade-in, 3 s fade-out under the close
- Music cue guidance: bundled preset `assets/music/cues/happy-beats-business-moves-vol-12-by-ende-dot-app.music-cues.json`. Strong cues used: 32.74 s (credit-score number), 72.02 s (industry-benchmark line). Everything else uses natural timing for readability.
- Audio-reactive treatment: subtle; music RMS drives the brightness of a soft radial glow behind every scene. No waveform or equalizer visuals.
- SFX posture: sparse (about 8 cues in 89 s), all low high-frequency risk.
- Audio-coupled moments: hook marker (soft impact), each chart card landing (soft drop), "5 of 6 confirmed" (bong), close title (soft bell).
- Restraint rule: no SFX on counters or list rows; nothing louder than the music bed's peaks.

## Storyboard (times are absolute)

### Scene 1 — Hook — 0.0-5.5 s
"8% of borrowers default." Words blur in; "8%" sits on a red marker. At 2.4 s: "Which ones — and why?"
Sequential/interaction: two lines, one after the other. Audio: soft impact on the marker. Transition: blur swap.

### Scene 2 — The problem — 5.5-14.0 s
"Many borrowers have thin credit history." Two white cards: "Approve a bad loan: the bank loses the money it lent." / "Reject a good customer: the bank loses the business." Line: "Goal: find what really drives default."
Sequential: card A, then card B, then the goal line. Transition: blur swap.

### Scene 3 — The data — 14.0-21.0 s
Counters: 307,511 loan applications · 122 details per applicant · 1,670,214 previous applications.
Sequential: three counters staggered. Transition: blur swap.

### Scene 4 — Cleaning — 21.0-31.0 s
Three rows, held: "48 mostly empty columns dropped (over 40% missing)"; "DAYS_EMPLOYED = 365243, a 1,000-year job: 55,374 rows, almost all pensioners (55,352). Flagged, not deleted."; "Income capped at the 99th percentile (4,72,500)".
Sequential: rows about 3 s apart. Transition: blur swap.

### Scene 5 — Finding 1: credit score — 31.0-39.5 s
Chart `bi_score.png`. Card: 28.2% (Very Low score) vs 2.9% (High score). Line: "9.7× gap, the strongest driver".
Beat-locked: 28.2% at 32.74 s. Audio: soft drop on the chart card.

### Scene 6 — Finding 2: occupation — 39.5-46.0 s
Chart `bi_occupation.png`. 17.2% Low-skill Laborers vs 4.8% Accountants.

### Scene 7 — Finding 3: age — 46.0-52.5 s
Chart `bi_age.png`. 11.4% ages 20-30 vs 4.9% ages 60-70.

### Scene 8 — Finding 4: job tenure — 52.5-59.0 s
Chart `bi_job_tenure.png`. About 11% under 2 years in the job (11.0% / 11.4%) vs 5.2% for 10+ years.

### Scene 9 — Finding 5: past refusals — 59.0-65.0 s
No chart for this in `reports/`, so two bars are drawn to scale from the notebook values: refused before 10.3% vs never refused 7.0%, with the 8.07% average line. "About 1.5× riskier."

### Scene 10 — Proof — 65.0-75.0 s
"Are these patterns real? 6 statistical tests." Six rows (test · question). "5 of 6 confirmed real patterns." Then (beat-locked 72.02 s): "Our 8.07% default rate is in line with the 8.2% industry benchmark."

### Scene 11 — Recommendations — 75.0-84.0 s
Five rules, one by one: credit score as the first filter; risk tiers by score, age, job and housing; risk-based pricing; extra documents for past refusals and 10+ applicants; verify employment under 2 years in the job. Red band: "Never use gender in lending rules."

### Scene 12 — Close — 84.0-89.5 s
"Credit Risk Analysis | Yuvraj Bidarkote", "github.com/Yuvi-007/credit-risk-eda". Soft bell. Hold.

**Music mood for this video:** calm, confident, corporate-clean
**Audio summary:** a steady bed fades in under the hook, a few soft accents mark the big reveals, and the music fades out under the closing card.

## Number sources (all from notebooks/credit_risk_eda.ipynb outputs)
- 8.07%: TARGET value_counts(normalize) 8.0729
- 307,511 × 122: app.shape; 1,670,214: prev.shape
- 48 columns dropped: len(drop_cols); 40% rule: Cleaning decision 1
- 365243 / 55,374 / 55,352 pensioners: fake_emp cell
- 4,72,500: cap_value at the 99th percentile
- 28.2 / 2.9 / 9.7×: score_rate (28.24, 2.93), drivers table
- 17.2 / 4.8: occ_rate (17.16, 4.83)
- 11.4 / 4.9: age_rate (11.43, 4.93)
- 11.0 / 11.4 / 5.2: tenure_rate (10.97, 11.42, 5.19)
- 10.3 / 7.0 / 1.5×: EVER_REFUSED rates (10.32, 6.98), Test 4 markdown
- 6 tests, 5 reject H0; 8.2% benchmark; p = 0.9951: Tests 1-6 and the summary table
- Recommendations and "never use gender": section 7 markdown
