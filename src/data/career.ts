// Work experience and education, newest first. The home page lists every point.
// `light` is the bead that glows on the strand while the entry is on screen (0 KPMG ... 5 McGill, -9 none).
// Points may contain <b> for emphasis.
export type Entry = { light: number; title: string; org: string; when: string; points: string[]; study?: boolean; courses?: { group: string; names: string[] }[] };

export const career: Entry[] = [
  {
    "light": 4,
    "title": "Finance Analyst",
    "org": "Informa PLC, London",
    "when": "2024 to 2025",
    "points": [
      "Owned month-end P&amp;L and cash flow reporting for a <b>£120M+</b> multi-entity revenue portfolio",
      "Partnered with the <b>CFO and 7+ cost centre heads</b> on cost control and forecast accuracy",
      "Built budgeting, forecasting and KPI tracking in SAP and TM1"
    ]
  },
  {
    "light": 3,
    "title": "Business Controller (Interim)",
    "org": "Informa PLC, London",
    "when": "2023 to 2024",
    "points": [
      "Stepped up from graduate analyst within <b>13 months</b> to run finance for a <b>£30M</b> business unit",
      "Delivered a <b>3-day</b> IFRS close across P&amp;L, balance sheet and cash flow; enforced accrual, VAT and capex policy",
      "Improved forecast accuracy by <b>15%</b> with new budgets, 3-year strategic models and incentive frameworks"
    ]
  },
  {
    "light": 2,
    "title": "Graduate Finance Analyst",
    "org": "Informa PLC, London",
    "when": "2022 to 2023",
    "points": [
      "Standardized planning and performance reporting across business units",
      "Built <b>TM1</b> planning models and <b>Power BI</b> dashboards to track business unit performance"
    ]
  },
  {
    "light": 1,
    "title": "Finance Associate",
    "org": "Assembly Global (Stagwell), London",
    "when": "2022",
    "points": [
      "Managed multi-entity balance sheet reconciliations, resolving intercompany discrepancies <b>ahead of audit</b>",
      "Consolidated trial balances into reporting packs and variance analysis for leadership reviews",
      "Ran data quality checks across entities"
    ]
  },
  {
    "light": 0,
    "title": "Consulting Summer Intern",
    "org": "KPMG UK, London",
    "when": "2021",
    "points": [
      "Delivered benchmarking, data analysis and market research that shaped <b>client transformation strategy</b>",
      "Supported business transformation, risk assessment and audit readiness work"
    ]
  },
  {
    "light": 5,
    "title": "Master of Management in Analytics",
    "org": "McGill University, Desautels",
    "when": "2026 to 2027",
    "points": [
      "GPA <b>4.0</b>, Entrance Scholarship",
      "Incoming Teaching Assistant, Fundamentals of Entrepreneurship, January 2027"
    ],
    "study": true,
    "courses": [
      {
        "group": "Data science and AI",
        "names": [
          "Enterprise Data Science",
          "Enterprise Machine Learning in Production",
          "AI and Deep Learning",
          "Text Analytics",
          "Data Mining and Visualization"
        ]
      },
      {
        "group": "Data, statistics and decisions",
        "names": [
          "Database and Distributed Systems",
          "Multivariate Statistical Analysis",
          "Mathematical and Statistical Foundations",
          "Decision Analytics",
          "Coding Foundations"
        ]
      },
      {
        "group": "Consulting and leadership",
        "names": [
          "Analytics and Solution Consulting Practicum",
          "Managing Data Analytics Teams",
          "Ethical Leadership and Leading Change"
        ]
      }
    ]
  },
  {
    "light": -9,
    "title": "BA (Hons) Business Management and Finance",
    "org": "De Montfort University, UK",
    "when": "",
    "points": [
      "<b>First-Class Honours</b>, top of cohort in major, Dean’s List"
    ],
    "study": true
  }
];
