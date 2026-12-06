# Credit Risk Analysis: What Drives Loan Default?

## Problem
A lender wants to know which customer details are linked to loan default, so it can approve good customers faster and handle risky ones more carefully.

## Data
- **Applicants** (`credit_risk_applicants.csv`): 307,511 rows × 122 columns, one row per loan. The overall default rate is **8.07%**.
- **Previous applications** (`credit_risk_previous_loans.csv`): about 1.67 million past loan applications by the same customers.
- **Metadata** (`credit_risk_metadata.csv`): what each column means.

The data is **not included** in this repository because the files are too big. Put the three CSV files in the `data/` folder before running the notebook.

## Approach
1. **Cleaning:** dropped columns more than 40% empty (kept `EXT_SOURCE_1`), filled small gaps, fixed the impossible `DAYS_EMPLOYED` value, capped income at the 99th percentile, removed 4 rows with unknown gender. Final table: 307,507 customers × 79 columns.
2. **Previous loans:** summarised past applications per customer (approved, refused, cancelled) and joined them to the main table.
3. **EDA:** univariate charts, default rate by group (bivariate), heatmaps of two factors together (multivariate) and a correlation check.
4. **Hypothesis testing:** 6 statistical tests to check that the patterns are real and not luck.
5. **Key drivers:** ranked each factor by its risk gap (riskiest group's default rate ÷ safest group's).
6. **Recommendations:** turned the findings into lending rules.

## Key findings (top 5 drivers)
| Rank | Factor | Riskiest group | Safest group | Risk gap |
|---|---|---|---|---|
| 1 | External credit score | Very Low: 28.2% | High: 2.9% | 9.7 times |
| 2 | Occupation | Low-skill Laborers: 17.2% | Accountants: 4.8% | 3.6 times |
| 3 | Age | 20–30: 11.4% | 60–70: 4.9% | 2.3 times |
| 4 | Years in current job | 1–2 years: 11.4% | 10+ years: 5.2% | 2.2 times |
| 5 | Education | Lower secondary: 10.9% | Higher education: 5.4% | 2.0 times |

Income on its own is a weak signal (only a 1.4 times gap).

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

## How to run
```
pip install -r requirements.txt
```
Then put the CSV files in `data/`, open `notebooks/credit_risk_eda.ipynb` in Jupyter and choose **Run All**. Charts are saved to `reports/`.

## Presentation
The final deck is at `reports/presentation.pptx` (15 slides, with speaker notes). It is built from the charts in `reports/`, so run the notebook first if you change any chart. To rebuild it (needs Node.js):
```
cd scripts
npm install
node build_presentation.js
```
`python-pptx`, `Pillow`, `defusedxml` and `lxml` in `requirements.txt` are only needed for checking the slides, not for running the notebook.
