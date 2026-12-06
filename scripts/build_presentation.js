// builds reports/presentation.pptx from the charts in reports/
// run it with: cd scripts, npm install, node build_presentation.js (or node scripts/build_presentation.js from the project root)

// the library that writes powerpoint files
const pptxgen = require("pptxgenjs");

// node's built-in tools for reading files and joining folder paths
const fs = require("fs");
const path = require("path");

// the pptx skill's helper that writes our colours into the deck's theme
const { applyTheme } = require("./apply_theme.js");

// where the charts live and where the deck goes (worked out from this file's folder, so it runs from anywhere)
const REPORTS = path.join(__dirname, "..", "reports");
const OUT = path.join(REPORTS, "presentation.pptx");

// our colours and font, written into the deck's theme so the whole deck can be restyled in one place
const THEME = {
  name: "Credit Risk",
  headFontFace: "Calibri",
  bodyFontFace: "Calibri",
  colors: {
    dk1: "555555",      // muted grey for body text
    lt1: "FFFFFF",      // white background
    dk2: "1F3A5F",      // deep navy for titles and headers
    lt2: "F3F5F8",      // very light grey-blue for cards
    accent1: "1F3A5F",  // navy
    accent2: "C0392B",  // red, only for key risk numbers
    accent3: "2E8B57",  // green, only for safe numbers
    accent4: "8A9BB0",  // soft blue-grey for lines
    accent5: "D9DEE5",  // pale grey for borders
    accent6: "7F7F7F",  // mid grey for footnotes
    hlink: "1F3A5F",
    folHlink: "555555",
  },
};

// the same navy as plain hex, only for options that can't take theme colours (backgrounds)
const NAVY_HEX = THEME.colors.dk2;

// the footer and source lines used on many slides
const FOOTER = "Credit Risk Analysis | Yuvraj Bidarkote";
const SOURCE = "Source: Home Credit application data, n = 307,507";

// read a png's width and height in pixels (a png stores them at bytes 16 and 20), so we keep its shape
function pngSize(file) {
  const bytes = fs.readFileSync(path.join(REPORTS, file));
  return [bytes.readUInt32BE(16), bytes.readUInt32BE(20)];
}

// one new presentation (never reuse it for a second file)
const pres = new pptxgen();

// 16:9 widescreen, 13.33 x 7.5 inches
pres.layout = "LAYOUT_WIDE";

// one font family for headings and body
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };

// who made the deck
pres.author = "Yuvraj Bidarkote";
pres.title = "Credit Risk Analysis: What Drives Loan Default?";

// short names for the theme colours
const C = pres.SchemeColor;

// ---------- layouts (the frames every slide sits on) ----------

// title slide: full navy background, big white title
pres.defineSlideMaster({
  title: "TITLE_SLIDE",
  background: { color: NAVY_HEX },
  objects: [
    // a short red line between the title and the subtitle
    { line: { x: 0.8, y: 3.65, w: 1.6, h: 0, line: { color: C.accent2, width: 3 } } },
    // the title box
    { placeholder: { options: { name: "title", type: "title", x: 0.8, y: 1.9, w: 11.7, h: 1.6,
        fontSize: 40, bold: true, color: C.background1, align: "left", valign: "bottom", margin: 0 }, text: "" } },
    // the subtitle box
    { placeholder: { options: { name: "body", type: "body", x: 0.8, y: 3.9, w: 11.7, h: 0.9,
        fontSize: 20, color: C.accent5, valign: "top", margin: 0 }, text: "" } },
  ],
});

// content slide: white background, title at the top, thin line under it, footer and slide number
pres.defineSlideMaster({
  title: "CONTENT",
  background: { color: THEME.colors.lt1 },
  margin: [0.5, 0.5, 0.6, 0.5],
  objects: [
    // the thin navy line under the title
    { line: { x: 0.5, y: 1.2, w: 12.333, h: 0, line: { color: C.accent1, width: 1.25 } } },
    // footer text on the bottom left
    { text: { text: FOOTER, options: { x: 0.5, y: 6.98, w: 6, h: 0.3, fontSize: 11, color: C.accent6, margin: 0 } } },
    // the slide title box, same place on every content slide
    { placeholder: { options: { name: "title", type: "title", x: 0.5, y: 0.35, w: 12.333, h: 0.75,
        fontSize: 30, bold: true, color: C.text2, align: "left", valign: "bottom", margin: 0 }, text: "" } },
  ],
  // slide number on the bottom right
  slideNumber: { x: 12.333, y: 6.98, w: 0.5, h: 0.3, fontSize: 11, color: C.accent6, align: "right", margin: 0 },
});

// closing slide: navy background like the title slide, but with a footer and slide number
pres.defineSlideMaster({
  title: "CLOSING",
  background: { color: NAVY_HEX },
  objects: [
    // a short red line under the title
    { line: { x: 0.5, y: 1.55, w: 1.6, h: 0, line: { color: C.accent2, width: 3 } } },
    // footer text in a pale colour so it shows on navy
    { text: { text: FOOTER, options: { x: 0.5, y: 6.98, w: 6, h: 0.3, fontSize: 11, color: C.accent4, margin: 0 } } },
    // the closing title box
    { placeholder: { options: { name: "title", type: "title", x: 0.5, y: 0.5, w: 12.333, h: 0.9,
        fontSize: 32, bold: true, color: C.background1, align: "left", valign: "bottom", margin: 0 }, text: "" } },
  ],
  // slide number in pale colour
  slideNumber: { x: 12.333, y: 6.98, w: 0.5, h: 0.3, fontSize: 11, color: C.accent4, align: "right", margin: 0 },
});

// ---------- small helpers ----------

// put a chart inside a box without stretching it: shrink it to fit and centre it in the box
function addChart(slide, file, x, y, w, h) {
  // the chart's own width and height in pixels
  const [pw, ph] = pngSize(file);
  // pick the biggest size that still fits both the box width and the box height
  const scale = Math.min(w / pw, h / ph);
  const cw = pw * scale;
  const ch = ph * scale;
  // centre it inside the box
  slide.addImage({ path: path.join(REPORTS, file), x: x + (w - cw) / 2, y: y + (h - ch) / 2, w: cw, h: ch,
    altText: file.replace(".png", "").replace(/_/g, " ") + " chart", objectName: file });
}

// a light card (rounded box) behind content
function addCard(slide, x, y, w, h, name) {
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.08,
    fill: { color: C.background2 }, line: { color: C.accent5, width: 0.75 }, objectName: name });
}

// the small source line at the bottom of chart slides
function addSource(slide) {
  slide.addText(SOURCE, { x: 0.5, y: 6.62, w: 8, h: 0.28, fontSize: 10, color: C.accent6, margin: 0,
    isTextBox: true, objectName: "source" });
}

// one takeaway under a chart: "risky% vs safe%" in big numbers, then a short line explaining it
function addTakeaway(slide, x, y, w, risky, safe, line) {
  slide.addText([
    { text: risky, options: { fontSize: 28, bold: true, color: C.accent2 } },
    { text: "  vs  ", options: { fontSize: 18, color: C.text1 } },
    { text: safe, options: { fontSize: 28, bold: true, color: C.accent3, breakLine: true } },
    { text: line, options: { fontSize: 16, color: C.text1 } },
  ], { x, y, w, h: 0.95, valign: "top", margin: 0, isTextBox: true, objectName: "takeaway" });
}

// a two-chart slide: two equal cards side by side, each with a chart and a takeaway under it
function twoChartSlide(title, left, right, notes) {
  const slide = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Findings" });
  slide.addText(title, { placeholder: "title" });
  // left and right card positions (same size, same top edge)
  const xs = [0.5, 6.833];
  const parts = [left, right];
  for (let i = 0; i < 2; i++) {
    const p = parts[i];
    // the card behind the chart and takeaway
    addCard(slide, xs[i], 1.45, 6.0, 5.05, "card " + (i + 1));
    // the chart in the top part of the card
    addChart(slide, p.file, xs[i] + 0.15, 1.55, 5.7, 3.8);
    // the takeaway in the bottom part of the card
    addTakeaway(slide, xs[i] + 0.3, 5.45, 5.4, p.risky, p.safe, p.line);
  }
  addSource(slide);
  slide.addNotes(notes);
  return slide;
}

// ---------- slide 1: title ----------
pres.addSection({ title: "Introduction" });
let s = pres.addSlide({ masterName: "TITLE_SLIDE", sectionTitle: "Introduction" });
s.addText("Credit Risk Analysis: What Drives Loan Default?", { placeholder: "title" });
s.addText("Exploratory Data Analysis & Hypothesis Testing on 3 lakh loan applications", { placeholder: "body" });
// name and date near the bottom
s.addText("Yuvraj Bidarkote  |  December 2026", { x: 0.8, y: 5.9, w: 8, h: 0.5, fontSize: 18,
  color: C.background1, margin: 0, isTextBox: true, objectName: "author" });
s.addNotes("Good morning. This project looks at about 3 lakh loan applications to find out what makes a customer more likely to miss payments. " +
  "I cleaned the data, explored it with charts, checked the main patterns with statistical tests, and turned the results into lending rules. " +
  "Everything in this deck comes straight from the analysis notebook.");

// ---------- slide 2: business problem ----------
s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Introduction" });
s.addText("Every lending decision risks two costly mistakes", { placeholder: "title" });
// the context line
s.addText("Many applicants have little or no credit history, so the lender has to judge risk from other details.",
  { x: 0.5, y: 1.5, w: 12.333, h: 0.5, fontSize: 18, color: C.text1, margin: 0, isTextBox: true, objectName: "context" });
// two cost cards side by side
const costs = [
  ["Cost 1: approving a bad loan", "The customer doesn't repay, and the bank loses the money it lent."],
  ["Cost 2: rejecting a good customer", "A customer who would have repaid goes elsewhere, and the bank loses business."],
];
for (let i = 0; i < 2; i++) {
  const x = 0.5 + i * 6.333;
  addCard(s, x, 2.3, 6.0, 2.2, "cost card " + (i + 1));
  // card heading (red for the loss, navy for the missed business)
  s.addText(costs[i][0], { x: x + 0.35, y: 2.5, w: 5.3, h: 0.5, fontSize: 22, bold: true,
    color: i === 0 ? C.accent2 : C.text2, margin: 0, isTextBox: true, objectName: "cost heading" });
  // card text
  s.addText(costs[i][1], { x: x + 0.35, y: 3.1, w: 5.3, h: 1.2, fontSize: 18, color: C.text1,
    valign: "top", margin: 0, isTextBox: true, objectName: "cost text" });
}
// the goal band in navy
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.5, y: 4.9, w: 12.333, h: 1.3, rectRadius: 0.08,
  fill: { color: C.accent1 }, line: { type: "none" }, objectName: "goal band" });
s.addText([
  { text: "Our goal:  ", options: { bold: true } },
  { text: "find the drivers of default and turn them into simple lending rules" },
], { x: 0.85, y: 4.9, w: 11.6, h: 1.3, fontSize: 22, color: C.background1, valign: "middle", margin: 0,
  isTextBox: true, objectName: "goal text" });
s.addNotes("The bank lends to many people who have little or no credit history, so it can't simply look up their track record. " +
  "That creates two kinds of mistakes. If we approve someone who doesn't repay, we lose the money. If we reject someone who would have repaid, we lose a good customer to a competitor. " +
  "So the goal is not just to reject more people, but to find which details really predict default and use them to make smarter rules.");

// ---------- slide 3: data and approach ----------
s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Introduction" });
s.addText("Five steps turn 3 lakh applications into lending rules", { placeholder: "title" });
// three stat cards across the top
const stats = [
  ["307,511", "loan applicants"],
  ["122", "details about each applicant"],
  ["1.67M", "previous loan applications"],
];
for (let i = 0; i < 3; i++) {
  const x = 0.5 + i * 4.2165;
  addCard(s, x, 1.5, 3.9, 1.65, "stat card " + (i + 1));
  // the big number
  s.addText(stats[i][0], { x: x + 0.3, y: 1.62, w: 3.3, h: 0.85, fontSize: 40, bold: true, color: C.text2,
    margin: 0, isTextBox: true, objectName: "stat number" });
  // what the number means
  s.addText(stats[i][1], { x: x + 0.3, y: 2.47, w: 3.3, h: 0.5, fontSize: 18, color: C.text1,
    margin: 0, isTextBox: true, objectName: "stat label" });
}
// the heading for the process
s.addText("Our approach", { x: 0.5, y: 3.5, w: 6, h: 0.45, fontSize: 20, bold: true, color: C.text2,
  margin: 0, isTextBox: true, objectName: "approach heading" });
// the five steps as arrows that point to the next step
const steps = [
  ["Cleaning", "Fix gaps and impossible values"],
  ["EDA", "Default rate by group and by mix of groups"],
  ["6 Hypothesis Tests", "Check the patterns are real, not chance"],
  ["Key Drivers", "Rank factors by how much they split risk"],
  ["Recommendations", "Turn findings into lending rules"],
];
for (let i = 0; i < 5; i++) {
  // each arrow starts 2.43" after the last one and is a bit wider, so they slot together and end at the right margin
  const x = 0.5 + i * 2.4267;
  const w = 2.6267;
  // first step is a flat-backed arrow, the rest are chevrons that slot into each other
  s.addShape(i === 0 ? pres.shapes.PENTAGON : pres.shapes.CHEVRON, { x, y: 4.05, w, h: 0.75,
    fill: { color: C.accent1 }, line: { type: "none" }, objectName: "step " + (i + 1) });
  // the step number inside the arrow
  s.addText(String(i + 1), { x, y: 4.05, w, h: 0.75, fontSize: 22, bold: true, color: C.background1,
    align: "center", valign: "middle", margin: 0, isTextBox: true, objectName: "step number" });
  // the step name under the arrow
  s.addText(steps[i][0], { x: x + 0.1, y: 4.95, w: 2.2, h: 0.4, fontSize: 18, bold: true, color: C.text2,
    align: "center", margin: 0, isTextBox: true, objectName: "step name" });
  // a short caption under the name
  s.addText(steps[i][1], { x: x + 0.1, y: 5.4, w: 2.2, h: 0.8, fontSize: 14, color: C.text1, align: "center",
    valign: "top", margin: 0, isTextBox: true, objectName: "step caption" });
}
s.addNotes("We worked with two files. The main one has 307,511 loan applications with 122 details about each person, like income, age, job and credit scores. " +
  "The second file has 1.67 million earlier loan applications made by the same customers, which tells us about their past behaviour. " +
  "The work followed five steps: clean the data, explore it with charts, run six statistical tests, rank the factors, and finally write recommendations. " +
  "EDA stands for exploratory data analysis, which simply means looking at the data with charts and tables to find patterns.");

// ---------- slide 4: cleaning ----------
s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Introduction" });
s.addText("Cleaning kept almost every customer and invented no values", { placeholder: "title" });
// four cleaning cards in a 2 x 2 grid: big number, heading, one line
const clean = [
  ["48", "mostly empty columns dropped", "Each was over 40% empty. We kept one credit score (EXT_SOURCE_1) because scores matter most."],
  ["96,391", "missing jobs set to \"Unknown\"", "31% had no occupation. We labelled them rather than guess a job for them."],
  ["55,374", "fake job-length values flagged", "The 365243-day placeholder marks mostly pensioners. We flagged it and kept them."],
  ["4,72,500", "income cap (99th percentile)", "Incomes up to 117 million were capped, not deleted, so averages aren't distorted."],
];
for (let i = 0; i < 4; i++) {
  const x = 0.5 + (i % 2) * 6.333;
  const y = 1.45 + Math.floor(i / 2) * 2.3;
  addCard(s, x, y, 6.0, 2.05, "cleaning card " + (i + 1));
  // the big number and heading on one line
  s.addText([
    { text: clean[i][0] + "  ", options: { fontSize: 32, bold: true, color: C.text2 } },
    { text: clean[i][1], options: { fontSize: 18, bold: true, color: C.text2 } },
  ], { x: x + 0.3, y: y + 0.15, w: 5.4, h: 0.75, valign: "middle", margin: 0, isTextBox: true, objectName: "cleaning headline" });
  // the explanation
  s.addText(clean[i][2], { x: x + 0.3, y: y + 0.95, w: 5.4, h: 0.95, fontSize: 16, color: C.text1, valign: "top",
    margin: 0, isTextBox: true, objectName: "cleaning text" });
}
// the final table size
s.addText([
  { text: "Final table:  ", options: { bold: true, color: C.text2 } },
  { text: "307,507 customers × 79 columns  (only 4 rows with unknown gender removed)", options: { color: C.text1 } },
], { x: 0.5, y: 6.15, w: 12.333, h: 0.45, fontSize: 18, margin: 0, isTextBox: true, objectName: "final size" });
s.addNotes("Real data is messy, so I made four cleaning decisions, one per card. " +
  "First, I dropped 48 columns that were over 40% empty, mostly building details, but kept the EXT_SOURCE_1 credit score because scores are the strongest signal. " +
  "Second, about 96,000 people had no occupation, so I labelled them Unknown instead of guessing; third, 55,374 rows had an impossible job length of 365,243 days, which almost always meant a pensioner, so I flagged it rather than delete anyone. " +
  "Fourth, I capped income at the 99th percentile, the value 99% of customers are below, so a few huge incomes can't distort the averages. " +
  "The final table has 307,507 customers and 79 columns.");

// ---------- slide 5: the 8% baseline ----------
pres.addSection({ title: "Findings" });
s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Findings" });
s.addText("8% of customers had payment trouble", { placeholder: "title" });
// chart on the left (about 60% of the width)
addCard(s, 0.5, 1.45, 7.4, 5.05, "chart card");
addChart(s, "target_distribution.png", 0.65, 1.55, 7.1, 4.85);
// big red number
s.addText("8.07%", { x: 8.3, y: 1.55, w: 4.5, h: 1.2, fontSize: 72, bold: true, color: C.accent2, margin: 0,
  isTextBox: true, objectName: "big number" });
s.addText("had payment trouble (24,825 of 307,511)", { x: 8.3, y: 2.75, w: 4.5, h: 0.45, fontSize: 18, color: C.text1,
  margin: 0, isTextBox: true, objectName: "big number label" });
// green number for those who paid
s.addText("91.93%", { x: 8.3, y: 3.45, w: 4.5, h: 0.8, fontSize: 44, bold: true, color: C.accent3, margin: 0,
  isTextBox: true, objectName: "paid number" });
s.addText("paid on time (282,686)", { x: 8.3, y: 4.25, w: 4.5, h: 0.45, fontSize: 18, color: C.text1,
  margin: 0, isTextBox: true, objectName: "paid label" });
// the baseline message
s.addText("8.07% is our baseline: any group above it is riskier than average.", { x: 8.3, y: 5.15, w: 4.5, h: 1.0,
  fontSize: 18, bold: true, color: C.text2, valign: "top", margin: 0, isTextBox: true, objectName: "baseline note" });
addSource(s);
s.addNotes("Out of 307,511 customers, 24,825, or 8.07%, had trouble repaying, and the other 92% paid on time. " +
  "Because the split is so uneven, I never compare raw counts. Instead I compare default rates, meaning the percentage of each group that had trouble. " +
  "The 8.07% line is the benchmark for the rest of the deck: if a group sits above it, it is riskier than the average customer. " +
  "You'll see this as a red dashed line on every chart.");

// ---------- slide 6: who our customers are ----------
s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Findings" });
s.addText("Most customers have modest incomes and short job histories", { placeholder: "title" });
// four charts in a 2 x 2 grid, all in equal-size cells
const grid = ["uni_income.png", "uni_age.png", "uni_years_employed.png", "uni_education.png"];
for (let i = 0; i < 4; i++) {
  const x = 0.5 + (i % 2) * 4.2;
  const y = 1.45 + Math.floor(i / 2) * 2.6;
  addCard(s, x, y, 4.0, 2.45, "grid card " + (i + 1));
  addChart(s, grid[i], x + 0.08, y + 0.06, 3.84, 2.33);
}
// the facts panel on the right
addCard(s, 9.0, 1.45, 3.833, 5.05, "facts card");
s.addText([
  { text: "1.47 lakh", options: { fontSize: 24, bold: true, color: C.text2, breakLine: true } },
  { text: "median yearly income", options: { fontSize: 16, color: C.text1, breakLine: true } },
  { text: "25 to 65", options: { fontSize: 24, bold: true, color: C.text2, breakLine: true } },
  { text: "ages spread evenly across this range", options: { fontSize: 16, color: C.text1, breakLine: true } },
  { text: "4.5 years", options: { fontSize: 24, bold: true, color: C.text2, breakLine: true } },
  { text: "median time in current job", options: { fontSize: 16, color: C.text1, breakLine: true } },
  { text: "71%", options: { fontSize: 24, bold: true, color: C.text2, breakLine: true } },
  { text: "secondary education (24% higher)", options: { fontSize: 16, color: C.text1 } },
], { x: 9.3, y: 1.65, w: 3.3, h: 3.6, valign: "top", margin: 0, paraSpaceAfter: 2, isTextBox: true, objectName: "facts" });
// the one takeaway line at the bottom of the panel
s.addText("Takeaway: a typical customer is mid-career, with a modest income and under 5 years in the job.",
  { x: 9.3, y: 5.35, w: 3.3, h: 1.0, fontSize: 16, bold: true, color: C.text2, valign: "top", margin: 0,
    isTextBox: true, objectName: "takeaway" });
addSource(s);
s.addNotes("These four charts show who our customers are. Income is right-skewed, meaning most people earn modest amounts and a few earn a lot, so the median of about 1.47 lakh describes a typical customer better than the average. " +
  "Ages are spread fairly evenly from about 25 to 65, so every age group has enough people to compare fairly. " +
  "Most customers have been in their current job for under 5 years, with a median of 4.5 years. " +
  "And about 71% have secondary education, with 24% holding a higher degree.");

// ---------- slide 7: credit score ----------
s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Findings" });
s.addText("Credit score is the strongest warning sign of default", { placeholder: "title" });
// chart on the left
addCard(s, 0.5, 1.45, 7.4, 5.05, "chart card");
addChart(s, "bi_score.png", 0.65, 1.55, 7.1, 4.85);
// the big comparison: red for risky, green for safe
s.addText("28.2%", { x: 8.3, y: 1.55, w: 2.2, h: 1.0, fontSize: 54, bold: true, color: C.accent2, margin: 0,
  isTextBox: true, objectName: "risky number" });
s.addText("vs", { x: 10.5, y: 1.55, w: 0.5, h: 1.0, fontSize: 22, color: C.text1, align: "center", valign: "middle",
  margin: 0, isTextBox: true, objectName: "vs" });
s.addText("2.9%", { x: 11.0, y: 1.55, w: 1.85, h: 1.0, fontSize: 54, bold: true, color: C.accent3, margin: 0,
  isTextBox: true, objectName: "safe number" });
s.addText("Very Low score", { x: 8.3, y: 2.55, w: 2.2, h: 0.4, fontSize: 16, color: C.text1, margin: 0,
  isTextBox: true, objectName: "risky label" });
s.addText("High score", { x: 11.0, y: 2.55, w: 1.85, h: 0.4, fontSize: 16, color: C.text1, margin: 0,
  isTextBox: true, objectName: "safe label" });
// the three takeaways
s.addText([
  { text: "A 9.7× gap, the biggest of any factor", options: { bullet: true, breakLine: true } },
  { text: "Low scores (0.2–0.4): 16.1% default", options: { bullet: true, breakLine: true } },
  { text: "Scores of 0.4 and above stay under 7%", options: { bullet: true } },
], { x: 8.3, y: 3.35, w: 4.5, h: 2.6, fontSize: 18, color: C.text1, valign: "top", margin: 0, paraSpaceAfter: 12,
  isTextBox: true, objectName: "takeaways" });
addSource(s);
s.addNotes("This is the single most important chart. The external credit score comes from outside credit agencies and runs from 0 to 1. " +
  "Customers with a Very Low score default 28.2% of the time, more than three times the average, while customers with a High score default only 2.9% of the time. " +
  "That is a 9.7 times gap, far bigger than any other factor we looked at. " +
  "If asked about correlation: the scores have the strongest correlation with default of any numeric column, around minus 0.16 to minus 0.18, where minus means a higher score goes with lower default.");

// ---------- slides 8 to 11: two-chart slides ----------
twoChartSlide("Younger customers and manual jobs default more",
  { file: "bi_age.png", risky: "11.4%", safe: "4.9%", line: "Age 20–30 vs age 60–70: risk falls steadily with age" },
  { file: "bi_occupation.png", risky: "17.2%", safe: "4.8%", line: "Low-skill Laborers vs Accountants" },
  "On the left, default falls steadily with age: 11.4% for people in their twenties down to 4.9% for people in their sixties. " +
  "On the right, job type matters a lot. Low-skill Laborers default at 17.2%, and Drivers, Waiters and Security staff are all above 10%. Accountants are the safest at 4.8%, with Managers at 6.2%. " +
  "Each bar is a default rate, the share of people in that group who had payment trouble, and the red dashed line is the 8.07% average.");

twoChartSlide("Short job tenure and frequent loan applications signal risk",
  { file: "bi_job_tenure.png", risky: "11.4%", safe: "5.2%", line: "1–2 years in current job vs 10+ years (under 1 year: 11.0%)" },
  { file: "bi_prev_apps.png", risky: "9.9%", safe: "6.0%", line: "10+ previous applications vs none" },
  "On the left, people who have been in their job for under two years default at about 11%, roughly twice the 5.2% of people with ten or more years. Pensioners aren't in this chart because they have no current job. " +
  "On the right, customers who have applied for loans ten or more times before default at 9.9%, compared with 6.0% for customers with no earlier applications. " +
  "Both point to stability: steady jobs and fewer loan applications go with safer borrowers.");

twoChartSlide("Renters and medium-size loans are riskier",
  { file: "bi_housing.png", risky: "12.3%", safe: "6.6%", line: "Rented vs office apartment (with parents: 11.7%)" },
  { file: "bi_credit.png", risky: "9.5%", safe: "5.9%", line: "Loans of 5L–7.5L vs loans of 10L and above" },
  "On the left, customers in rented apartments default at 12.3% and those living with parents at 11.7%, about 1.5 times the average. " +
  "On the right, medium loans between 2.5 and 7.5 lakh are the riskiest, at about 9.3% to 9.5%. Surprisingly, the biggest loans, 10 lakh and above, are the safest at 5.9%, probably because they go through stricter checks. " +
  "Income on its own is a weak signal, which is why it isn't on these slides.");

twoChartSlide("Risk is highest when risky factors combine",
  { file: "multi_age_occupation.png", risky: "19.1%", safe: "3.2%", line: "Low-skill Laborers aged 20–30 vs Core staff aged 60–70" },
  { file: "multi_income_credit.png", risky: "10.2%", safe: "4.8%", line: "1.5L–2L income + 5L–7.5L loan vs 3L+ income + 10L+ loan" },
  "These heatmaps show two factors at once, and darker red means higher default. " +
  "On the left, default falls with age in almost every job, but job type still matters. Young Low-skill Laborers are the riskiest at 19.1%, while older Core staff are the safest at 3.2%. " +
  "On the right, the riskiest mix is middle income, 1.5 to 2 lakh, with a 5 to 7.5 lakh loan, at 10.2%, while high earners stay safe even with big loans, at 4.8%. " +
  "This is multivariate analysis, which simply means looking at more than one factor at a time.");

// ---------- slide 12: key drivers ----------
s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Findings" });
s.addText("Credit score, occupation and age matter most", { placeholder: "title" });
// chart on the left, in a card that fits the wide chart snugly
addCard(s, 0.5, 1.45, 7.4, 3.9, "chart card");
addChart(s, "key_drivers.png", 0.65, 1.55, 7.1, 3.7);
// what the risk gap means, under the chart
s.addText("Risk gap = riskiest group's default rate ÷ safest group's. Groups with under 1,000 customers are left out.",
  { x: 0.5, y: 5.55, w: 7.4, h: 0.8, fontSize: 16, color: C.text1, valign: "top", margin: 0, isTextBox: true, objectName: "gap note" });
// the top three drivers in red, then the weakest ones in grey
const top3 = [
  ["9.7×", "Credit score", "Very Low 28.2% vs High 2.9%", C.accent2],
  ["3.6×", "Occupation", "Low-skill Laborers 17.2% vs Accountants 4.8%", C.accent2],
  ["2.3×", "Age", "20–30 years 11.4% vs 60–70 years 4.9%", C.accent2],
  ["1.4×", "Income and gender", "The weakest; gender can't be used anyway", C.accent6],
];
for (let i = 0; i < 4; i++) {
  const y = 1.45 + i * 1.25;
  // the risk gap as a big number
  s.addText(top3[i][0], { x: 8.3, y, w: 1.5, h: 1.05, fontSize: 40, bold: true, color: top3[i][3], valign: "middle",
    margin: 0, isTextBox: true, objectName: "gap number" });
  // the factor name and its two rates
  s.addText([
    { text: top3[i][1], options: { fontSize: 20, bold: true, color: C.text2, breakLine: true } },
    { text: top3[i][2], options: { fontSize: 16, color: C.text1 } },
  ], { x: 9.9, y, w: 2.95, h: 1.05, valign: "middle", margin: 0, isTextBox: true, objectName: "gap label" });
}
addSource(s);
s.addNotes("To compare factors fairly, I calculated a risk gap for each one: the default rate of its riskiest group divided by the default rate of its safest group. Groups with fewer than 1,000 customers were ignored so tiny groups can't mislead us. " +
  "Credit score is far ahead at 9.7 times, then occupation at 3.6 times and age at 2.3 times, with years in the current job close behind at 2.2 times. " +
  "Income and gender are the weakest at 1.4 times each, and gender can't legally be used anyway. " +
  "So a good lending rule should start with credit score, then add job, age and job stability.");

// ---------- slide 13: hypothesis tests table ----------
s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Findings" });
s.addText("Tests confirm the patterns are real, and our rate matches industry", { placeholder: "title" });
// the six tests from the notebook's summary table: question, test, rejected or not, business meaning
const tests = [
  ["1", "Do defaulters earn less?", "Welch's t-test", true, "Yes, but only about 4% less, so income alone is a weak signal"],
  ["2", "Does default differ by gender?", "Chi-square", true, "Men 10.1% vs women 7.0%, but gender can't be used in lending rules"],
  ["3", "Is education linked to default?", "Chi-square", true, "Graduates default at about half the rate of lower secondary"],
  ["4", "Do past refusals predict default?", "Two-proportion z-test", true, "Refused before: 10.3% vs 7.0%, about 1.5 times riskier"],
  ["5", "Is our default rate above industry (8.2%)?", "One-sample proportion z‑test", false, "Our 8.07% is in line with the industry"],
  ["6", "Do credit scores differ by job?", "ANOVA + Kruskal-Wallis", true, "Low-score jobs are the high-default jobs"],
];
// the header row in navy with white text
const headerStyle = { bold: true, color: C.background1, fill: { color: C.accent1 }, fontSize: 15, valign: "middle" };
const rows = [[
  { text: "#", options: headerStyle },
  { text: "Question", options: headerStyle },
  { text: "Test", options: headerStyle },
  { text: "Decision", options: headerStyle },
  { text: "Business meaning", options: headerStyle },
]];
// one row per test, with light stripes and a coloured decision cell
for (let i = 0; i < tests.length; i++) {
  const t = tests[i];
  const stripe = { fill: { color: i % 2 === 0 ? C.background1 : C.background2 }, color: C.text1, fontSize: 14, valign: "middle" };
  rows.push([
    { text: t[0], options: { ...stripe, align: "center" } },
    { text: t[1], options: { ...stripe, bold: true, color: C.text2 } },
    { text: t[2], options: stripe },
    { text: t[3] ? "Reject H0" : "Fail to reject H0", options: { bold: true, color: C.background1, fontSize: 14,
      valign: "middle", align: "center", fill: { color: t[3] ? C.accent1 : C.accent6 } } },
    { text: t[4], options: stripe },
  ]);
}
s.addTable(rows, { x: 0.5, y: 1.45, w: 12.333, colW: [0.45, 3.0, 2.95, 1.75, 4.183], rowH: 0.66,
  border: { type: "solid", pt: 0.75, color: C.accent5 }, margin: [0.05, 0.1, 0.05, 0.1], objectName: "tests table" });
// plain-english footnote for the decision column
s.addText("Reject H0 = the pattern is real, not chance (p-value below 0.05).  Fail to reject H0 = no evidence of a difference.",
  { x: 0.5, y: 6.3, w: 12.333, h: 0.35, fontSize: 12, color: C.accent6, margin: 0, isTextBox: true, objectName: "table note" });
s.addNotes("Charts can show patterns that are just luck, so I checked six of them with statistical tests, where H0, the null hypothesis, is the 'nothing is going on' statement, like 'men and women default at the same rate'. " +
  "The p-value is the chance of seeing a difference this big if H0 were true, and below 0.05 we reject H0 and call the pattern real. " +
  "Five of the six tests rejected H0, so income, gender, education, past refusals and job-linked credit scores all have real links to default. " +
  "The one exception is Test 5: our 8.07% default rate is not higher than the industry benchmark of 8.2%. " +
  "If asked about F-tests: ANOVA in Test 6 gives an F-statistic, and Levene's test, used in Tests 1 and 6 to check equal spread, is also an F-type test.");

// ---------- slide 14: recommendations ----------
pres.addSection({ title: "Recommendations" });
s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Recommendations" });
s.addText("Five rule changes put the findings to work", { placeholder: "title" });
// the five recommendations: heading, one line, and the number behind it
const recs = [
  ["Approval criteria", "Credit score first: reject below 0.2, review 0.2–0.4, fast‑track 0.4+", "Very Low score: 28.2% default"],
  ["Customer risk tiers", "Group by score, age, job and housing to set how much checking", "Riskiest profile: up to 19.1%"],
  ["Risk-based interest rates", "Higher rates for high-risk tiers, lower rates to keep good customers", "Riskiest loan mix: 10.2%"],
  ["Required documents", "Ask past refusals and 10+ applicants for bank statements and loan details", "10+ applications: 9.9% vs 6.0%"],
  ["Employment verification", "Verify employer and tenure for anyone under 2 years in their job", "Under 2 years: about 11% vs 5.2%"],
];
for (let i = 0; i < 5; i++) {
  const x = 0.5 + i * 2.5167;
  addCard(s, x, 1.45, 2.267, 4.0, "rec card " + (i + 1));
  // the number in a navy circle
  s.addShape(pres.shapes.OVAL, { x: x + 0.2, y: 1.65, w: 0.5, h: 0.5, fill: { color: C.accent1 },
    line: { type: "none" }, objectName: "rec circle" });
  s.addText(String(i + 1), { x: x + 0.2, y: 1.65, w: 0.5, h: 0.5, fontSize: 18, bold: true, color: C.background1,
    align: "center", valign: "middle", margin: 0, isTextBox: true, objectName: "rec number" });
  // the heading
  s.addText(recs[i][0], { x: x + 0.2, y: 2.3, w: 1.9, h: 0.75, fontSize: 18, bold: true, color: C.text2, valign: "top",
    margin: 0, isTextBox: true, objectName: "rec heading" });
  // the one-line recommendation
  s.addText(recs[i][1], { x: x + 0.2, y: 3.1, w: 1.9, h: 1.55, fontSize: 16, color: C.text1, valign: "top",
    margin: 0, isTextBox: true, objectName: "rec text" });
  // the evidence number in red
  s.addText(recs[i][2], { x: x + 0.2, y: 4.7, w: 1.9, h: 0.6, fontSize: 14, bold: true, color: C.accent2, valign: "top",
    margin: 0, isTextBox: true, objectName: "rec evidence" });
}
// the clearly marked gender rule, in a red-bordered band
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.5, y: 5.75, w: 12.333, h: 0.75, rectRadius: 0.08,
  fill: { color: C.accent2, transparency: 90 }, line: { color: C.accent2, width: 1.5 }, objectName: "gender band" });
s.addText([
  { text: "Do not use gender in lending rules.", options: { bold: true, color: C.accent2 } },
  { text: "  Men default more (10.1% vs 7.0%), but lending laws don't allow it.", options: { color: C.text1 } },
], { x: 0.8, y: 5.75, w: 11.8, h: 0.75, fontSize: 18, valign: "middle", margin: 0, isTextBox: true, objectName: "gender text" });
s.addNotes("First, make the credit score the first filter: below 0.2 reject or ask for a guarantor, 0.2 to 0.4 manual review, and 0.4 and above fast-track. " +
  "Second, sort customers into risk tiers using score, age, job and housing, and third, price by risk, with higher rates where losses are likelier and lower rates to keep good customers. " +
  "Fourth, ask customers refused before, or with ten or more past applications, for bank statements and existing loan details. " +
  "Fifth, verify the employer and job tenure for anyone under two years in their job. " +
  "And one firm rule: even though men default more, gender must not be used, because lending laws don't allow it.");

// ---------- slide 15: conclusion ----------
s = pres.addSlide({ masterName: "CLOSING", sectionTitle: "Recommendations" });
s.addText("Lead with credit score, then tighten rules for risky segments", { placeholder: "title" });
// left column heading
s.addText("Key takeaways", { x: 0.5, y: 1.95, w: 6.5, h: 0.5, fontSize: 22, bold: true, color: C.background1,
  margin: 0, isTextBox: true, objectName: "takeaways heading" });
// three takeaways, numbered
s.addText([
  { text: "Credit score is the strongest signal: 28.2% vs 2.9%", options: { bullet: { type: "number" }, breakLine: true } },
  { text: "Age, job type and job tenure add a second layer", options: { bullet: { type: "number" }, breakLine: true } },
  { text: "Overall 8.07% matches industry: fix risky groups", options: { bullet: { type: "number" } } },
], { x: 0.5, y: 2.6, w: 6.4, h: 2.4, fontSize: 20, color: C.background1, valign: "top", margin: 0, paraSpaceAfter: 16,
  isTextBox: true, objectName: "takeaways" });
// next steps on a lighter panel on the right
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 7.2, y: 1.95, w: 5.633, h: 3.05, rectRadius: 0.08,
  fill: { color: C.background1, transparency: 88 }, line: { color: C.accent4, width: 0.75 }, objectName: "next steps panel" });
s.addText("Next steps", { x: 7.55, y: 2.15, w: 5.0, h: 0.5, fontSize: 22, bold: true, color: C.background1,
  margin: 0, isTextBox: true, objectName: "next steps heading" });
s.addText([
  { text: "Build a credit scoring model", options: { bullet: true, breakLine: true } },
  { text: "Pilot new rules on a small batch first", options: { bullet: true, breakLine: true } },
  { text: "Track default rates monthly", options: { bullet: true } },
], { x: 7.55, y: 2.8, w: 5.0, h: 2.0, fontSize: 20, color: C.background1, valign: "top", margin: 0, paraSpaceAfter: 16,
  isTextBox: true, objectName: "next steps" });
// a closing line across the bottom
s.addText("Thank you. Questions welcome.", { x: 0.5, y: 5.75, w: 12.333, h: 0.6, fontSize: 24, bold: true,
  color: C.accent5, margin: 0, isTextBox: true, objectName: "thank you" });
s.addNotes("To sum up: the credit score is by far the strongest warning sign, so it should lead every lending decision. " +
  "Age, job type and how long someone has been in their job add a useful second layer. " +
  "The overall default rate of 8.07% is in line with the industry, so the portfolio isn't in trouble; the gains come from tightening rules for the risky segments. " +
  "Next, I'd build a proper credit scoring model, test the new rules on a small batch of applications before rolling them out, and track default rates every month to check they're working. Thank you, I'm happy to take questions.");

// ---------- write the file, then apply our theme colours ----------
pres.writeFile({ fileName: OUT })
  .then(() => applyTheme(OUT, THEME))
  .then(() => console.log("saved " + OUT));
