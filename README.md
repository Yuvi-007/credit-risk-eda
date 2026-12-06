<h1 align="center">Credit Risk Analysis: What Drives Loan Default?</h1>

<p align="center">
  Exploratory data analysis and 6 hypothesis tests on 307,511 loan applications, turned into lending rules.
</p>

<!-- Animated banner from readme-typing-svg.demolab.com, an external service. If it fails to load,
     GitHub shows the alt text instead, and the tagline above still carries the message. -->
<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=500&size=22&duration=2800&pause=900&color=4A7BB7&center=true&vCenter=true&width=520&lines=8%25+of+borrowers+default;Which+ones%2C+and+why%3F;EDA+%2B+6+hypothesis+tests" alt="8% of borrowers default. Which ones, and why? EDA + 6 hypothesis tests." />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.12-1F3A5F?style=flat-square&logo=python&logoColor=white" alt="Python 3.12" />
  <img src="https://img.shields.io/badge/pandas-data-1F3A5F?style=flat-square&logo=pandas&logoColor=white" alt="pandas" />
  <img src="https://img.shields.io/badge/SciPy-stats-1F3A5F?style=flat-square&logo=scipy&logoColor=white" alt="SciPy" />
  <img src="https://img.shields.io/badge/statsmodels-z--tests-1F3A5F?style=flat-square" alt="statsmodels" />
  <img src="https://img.shields.io/badge/Jupyter-notebook-1F3A5F?style=flat-square&logo=jupyter&logoColor=white" alt="Jupyter" />
  <img src="https://img.shields.io/badge/Hypothesis%20tests-6-1F3A5F?style=flat-square" alt="Hypothesis tests: 6" />
  <img src="https://img.shields.io/badge/Records-307K-1F3A5F?style=flat-square" alt="Records: 307K" />
</p>

<p align="center">
  <a href="#video"><img src="reports/video/preview.gif" width="800" alt="Preview: 8% of borrowers default; credit score is the strongest warning sign, 28.2% vs 2.9%" /></a>
</p>

<a id="video"></a>
<h2 align="center">🎬 Credit Risk Analysis: What Drives Loan Default?</h2>

<p align="center">A 90-second walkthrough of the data, findings, tests and lending recommendations.</p>

<!-- VIDEO: drag Credit-Risk-Analysis-What-Drives-Loan-Default.mp4 here on GitHub and
     replace the line below with the link GitHub gives you -->
VIDEO_LINK_HERE

<p align="center">
  <a href="reports/video/Credit-Risk-Analysis-What-Drives-Loan-Default.mp4" title="Credit Risk Analysis: What Drives Loan Default? (video)"><img src="reports/video/brag.jpg" width="720" alt="Credit Risk Analysis: What Drives Loan Default? (video)" title="Credit Risk Analysis: What Drives Loan Default? (video)" /></a>
  <br />
  <sub>▶ Click to open the full video</sub>
</p>

## At a glance

| 8.07% | 307,511 | 9.7× | 6 |
|:---:|:---:|:---:|:---:|
| overall default rate | loan applications | credit score risk gap | hypothesis tests |

## Problem and goal

A lender wants to know which customer details are linked to loan default, so it can approve good customers faster and handle risky ones more carefully. Approving a bad loan loses money; rejecting a good customer loses business. The goal is to find the real drivers of default and turn them into simple lending rules.

## Data

- **Applicants** (`credit_risk_applicants.csv`): 307,511 rows × 122 columns, one row per loan. The overall default rate is **8.07%**.
- **Previous applications** (`credit_risk_previous_loans.csv`): about 1.67 million past loan applications by the same customers.
- **Metadata** (`credit_risk_metadata.csv`): what each column means.

The data is **not included** in this repository because the files are too big. Put the three CSV files in the `data/` folder before running the notebook.

## Approach

```mermaid
flowchart LR
    A[Raw data<br/>307,511 × 122] --> B[Cleaning<br/>307,507 × 79]
    B --> C[EDA<br/>uni / bi / multivariate]
    C --> D[Hypothesis tests<br/>6 tests]
    D --> E[Key drivers<br/>risk gap ranking]
    E --> F[Recommendations<br/>lending rules]
```

1. **Cleaning:** dropped columns more than 40% empty (kept `EXT_SOURCE_1`), filled small gaps, fixed the impossible `DAYS_EMPLOYED` value, capped income at the 99th percentile, removed 4 rows with unknown gender. Final table: 307,507 customers × 79 columns.
2. **Previous loans:** summarised past applications per customer (approved, refused, cancelled) and joined them to the main table.
3. **EDA:** univariate charts, default rate by group (bivariate), heatmaps of two factors together (multivariate) and a correlation check.
4. **Hypothesis testing:** 6 statistical tests to check that the patterns are real and not luck.
5. **Key drivers:** ranked each factor by its risk gap (riskiest group's default rate ÷ safest group's).
6. **Recommendations:** turned the findings into lending rules.

## Key findings

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="reports/bi_score.png" width="100%" alt="Default rate by external credit score" /><br />
      <b>1. Credit score is the strongest warning sign.</b> Very Low scores default at 28.2% vs 2.9% for High, a 9.7× gap.
    </td>
    <td width="50%" valign="top">
      <img src="reports/bi_occupation.png" width="100%" alt="Default rate by occupation" /><br />
      <b>2. Occupation.</b> Low-skill Laborers default at 17.2% vs 4.8% for Accountants, a 3.6× gap.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="reports/bi_age.png" width="100%" alt="Default rate by age group" /><br />
      <b>3. Age.</b> Default falls steadily with age: 11.4% at 20–30 vs 4.9% at 60–70, a 2.3× gap.
    </td>
    <td width="50%" valign="top">
      <img src="reports/bi_job_tenure.png" width="100%" alt="Default rate by years in current job" /><br />
      <b>4. Years in current job.</b> 11.4% at 1–2 years (11.0% under 1 year) vs 5.2% at 10+ years, a 2.2× gap.
    </td>
  </tr>
  <tr>
    <td colspan="2" valign="top">
      <img src="reports/key_drivers.png" width="100%" alt="Key drivers of default ranked by risk gap" /><br />
      <b>All drivers ranked by risk gap.</b> Income on its own is a weak signal (only a 1.4 times gap).
    </td>
  </tr>
</table>

| Rank | Factor | Riskiest group | Safest group | Risk gap |
|---|---|---|---|---|
| 1 | External credit score | Very Low: 28.2% | High: 2.9% | 9.7 times |
| 2 | Occupation | Low-skill Laborers: 17.2% | Accountants: 4.8% | 3.6 times |
| 3 | Age | 20–30: 11.4% | 60–70: 4.9% | 2.3 times |
| 4 | Years in current job | 1–2 years: 11.4% | 10+ years: 5.2% | 2.2 times |
| 5 | Education | Lower secondary: 10.9% | Higher education: 5.4% | 2.0 times |

## Hypothesis test summary

| # | Question | Test | p-value | Decision | Business meaning |
|---|---|---|---|---|---|
| 1 | Do defaulters earn less? | Welch's t-test | ≈ 0 | Reject H0 | Yes, but only about 4% less, so income alone is a weak signal |
| 2 | Does default differ by gender? | Chi-square | ≈ 0 | Reject H0 | Men 10.1% vs women 7.0%, but gender can't be used in lending rules |
| 3 | Is education linked to default? | Chi-square | ≈ 0 | Reject H0 | Graduates default at about half the rate of lower secondary |
| 4 | Do past refusals predict default? | Two-proportion z-test | ≈ 0 | Reject H0 | Refused before: 10.3% vs 7.0%, about 1.5 times riskier |
| 5 | Is our default rate above industry (8.2%)? | One-sample proportion z-test | 0.995 | Fail to reject H0 | Our 8.07% is in line with the industry |
| 6 | Do credit scores differ by job? | ANOVA + Kruskal-Wallis | ≈ 0 | Reject H0 | Low-score jobs are the high-default jobs |

## Recommendations

- **Use the external credit score as the first filter:** reject or require a guarantor below 0.2, manual review for 0.2–0.4, fast-track 0.4 and above.
- **Don't reject on income alone.** It is a weak signal.
- **Group customers into risk tiers** (credit score, age, job, housing) and decide how much checking each application needs.
- **Price by risk:** higher rates for high-risk tiers, lower rates for low-risk tiers.
- **Ask for extra documents** from customers refused before and customers with 10+ previous applications (bank statements, existing loan details).
- **Verify employer and job tenure** for applicants with under 2 years in their current job.
- **Never use gender** in lending rules.

<details>
<summary><b>Data cleaning decisions</b></summary>

<br />

| Decision | What we did | Why |
|---|---|---|
| Mostly empty columns | Dropped 48 columns more than 40% empty (122 → 74 columns). Kept `EXT_SOURCE_1` (56% empty). | Filling over 40% of a column means inventing most of it; credit scores are too important to drop. |
| Missing occupation | Filled 96,391 gaps (31%) with "Unknown". | Guessing a job for that many people would distort the results. |
| Small gaps | `NAME_TYPE_SUITE` (0.4%) got its most common value; number columns with small gaps got their median. Credit scores were not filled. | The median isn't pulled up by extreme values; nobody's credit score is invented. |
| Impossible `DAYS_EMPLOYED` | 55,374 rows had 365243 days (about 1,000 years), 55,352 of them pensioners. Flagged in `NO_JOB_FLAG` and set to missing. | It is a "no current job" placeholder, not a typo. This group defaults less (5.4% vs 8.7%). |
| Gender "XNA" | Removed 4 rows. | Too few to form a group. |
| Extreme incomes | Capped income at the 99th percentile (4,72,500); the maximum was 117 million. | Keeps averages and charts honest without deleting anyone. |
| **Result** | **307,507 customers × 79 columns** | |

</details>

<details>
<summary><b>Project structure</b></summary>

<br />

```
credit-risk-eda/
├── data/                       # the 3 CSV files go here (not in git)
├── notebooks/
│   └── credit_risk_eda.ipynb   # all analysis, tests and conclusions
├── reports/
│   ├── *.png                   # 21 charts saved by the notebook (200 dpi)
│   ├── presentation.pptx       # 15-slide deck with speaker notes
│   └── video/
│       ├── brag.mp4            # full showcase video (1080p)
│       ├── Credit-Risk-Analysis-What-Drives-Loan-Default.mp4  # 720p copy for GitHub
│       ├── brag.jpg            # video thumbnail
│       ├── preview.gif         # animated preview used above
│       ├── share-copy*.txt/.md # captions and credits
│       └── brag-plan.md, composition-brief.md  # video plan and brief
├── scripts/
│   ├── build_presentation.js   # rebuilds the deck
│   └── apply_theme.js          # writes the deck's theme colours
├── requirements.txt
└── README.md
```

</details>

<details>
<summary><b>Tech stack</b></summary>

<br />

- **Analysis:** Python 3.12, pandas, NumPy, matplotlib, seaborn, SciPy, statsmodels, Jupyter
- **Presentation:** Node.js with pptxgenjs (`scripts/build_presentation.js`)
- **Video:** HyperFrames (HTML rendered to video) and FFmpeg

</details>

## How to run

```bash
python -m venv .venv
# Windows: .venv\Scripts\activate    macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
```

Then put the CSV files in `data/`, open `notebooks/credit_risk_eda.ipynb` in Jupyter and choose **Run All**. Charts are saved to `reports/`.

## Presentation

The final deck is at `reports/presentation.pptx` (15 slides, with speaker notes). It is built from the charts in `reports/`, so run the notebook first if you change any chart. To rebuild it (needs Node.js):

```bash
cd scripts
npm install
node build_presentation.js
```

`python-pptx`, `Pillow`, `defusedxml` and `lxml` in `requirements.txt` are only needed for checking the slides, not for running the notebook.

## Credits

- **Music in the video:** "Happy Beats / Business Moves Vol. 12" by Sascha Ende (ende.app), licensed CC BY 4.0.
- **Data:** Home Credit loan application data (public dataset; not included in this repository).

## Author

**Yuvraj Bidarkote** · [github.com/Yuvi-007](https://github.com/Yuvi-007)
