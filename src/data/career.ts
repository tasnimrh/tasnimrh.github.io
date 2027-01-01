// Work experience and education, newest first. The home page lists every point.
// `light` is the bead that glows on the strand while the entry is on screen (0 KPMG ... 5 McGill, -9 none).
// Points may contain <b> for emphasis.
export type Entry = { light: number; title: string; org: string; when: string; points: string[]; study?: boolean; figures?: { value: string; label: string }[]; courses?: { group: string; names: string[] }[] };

export const career: Entry[] = [
  {
    "light": 6,
    "title": "Team Lead and Solutions Architect",
    "org": "Novartis Pharma Canada, McGill capstone",
    "when": "Sep 2026 to present",
    "points": [
      "Lead a sales analytics proof of concept for a <b>global pharmaceutical client</b>",
      "Own the solution architecture, the scope and the statement of work",
      "Run client meetings as the <b>single point of contact</b>"
    ],
    "study": true
  },
  {
    "light": 5,
    "title": "Finance Analyst",
    "org": "Informa PLC, London",
    "when": "May 2024 to Sep 2025",
    "points": [
      "Owned month-end <b>P&amp;L and cash flow reporting</b> across multiple entities",
      "Partnered with the <b>CFO</b> on cost control and forecast accuracy",
      "Assessed <b>credit risk</b>: checked customers’ ability to pay, set credit limits and reviewed refunds",
      "Engineered financial models for budgeting, forecasting and KPIs in <b>SAP and TM1</b>"
    ],
    "figures": [
      {
        "value": "£120M+",
        "label": "revenue portfolio"
      },
      {
        "value": "7+",
        "label": "cost centre heads"
      }
    ]
  },
  {
    "light": 4,
    "title": "Business Controller (Interim)",
    "org": "Informa PLC, London",
    "when": "Sep 2023 to Apr 2024",
    "points": [
      "Directed finance and <b>risk management</b> for an entire business unit through a leadership transition, within <b>13 months</b> of joining",
      "Closed P&amp;L, balance sheet and cash flow under IFRS, and enforced accrual, VAT and capex policy",
      "Built new budgets, <b>3-year strategic models</b> and incentive frameworks"
    ],
    "figures": [
      {
        "value": "3 days",
        "label": "to close the books"
      },
      {
        "value": "30%",
        "label": "better forecast accuracy"
      }
    ]
  },
  {
    "light": 3,
    "title": "Graduate Finance Analyst",
    "org": "Informa PLC, London",
    "when": "Aug 2022 to Aug 2023",
    "points": [
      "Standardized planning and performance reporting across business units",
      "Built <b>TM1</b> financial models and <b>Power BI</b> dashboards for performance and risk management"
    ]
  },
  {
    "light": 2,
    "title": "Finance Associate",
    "org": "Assembly Global (Stagwell), London",
    "when": "Jan 2022 to Jul 2022",
    "points": [
      "Managed risk and multi-entity balance sheet reconciliations in <b>Sage</b>, clearing discrepancies <b>ahead of audit</b>",
      "Used <b>Refinitiv</b> alongside Sage; consolidated trial balances into reporting packs for leadership reviews",
      "Ran data quality checks across entities"
    ]
  },
  {
    "light": 1,
    "title": "Consulting Summer Intern",
    "org": "KPMG UK, London",
    "when": "Jun 2021 to Aug 2021",
    "points": [
      "Delivered benchmarking, data analysis and market research that shaped <b>client transformation strategy</b>",
      "Assessed <b>market risk and liquidity risk</b> with consultants; supported business transformation and audit readiness"
    ]
  },
  {
    "light": 6,
    "title": "Master of Management in Analytics",
    "org": "McGill University, Desautels",
    "when": "2026 to 2027",
    "points": [
      "GPA <b>4.0</b>, Entrance Scholarship",
      "Teaching Assistant, Fundamentals of Entrepreneurship, from January 2027"
    ],
    "study": true,
    "courses": [
      {
        "group": "Selected courses",
        "names": [
          "Enterprise Machine Learning in Production",
          "AI and Deep Learning",
          "Enterprise Data Science",
          "Database and Distributed Systems",
          "Analytics and Solution Consulting Practicum"
        ]
      },
      {
        "group": "8 more courses",
        "names": [
          "Text Analytics",
          "Data Mining and Visualization",
          "Decision Analytics",
          "Multivariate Statistical Analysis",
          "Mathematical and Statistical Foundations",
          "Coding Foundations",
          "Managing Data Analytics Teams",
          "Ethical Leadership and Leading Change"
        ]
      }
    ]
  },
  {
    "light": 0,
    "title": "BA (Hons) Business Management and Finance",
    "org": "De Montfort University, UK",
    "when": "",
    "points": [
      "<b>First-Class Honours</b>, top of cohort in major, Dean’s List",
      "<b>Highest mark in the cohort</b> in Statistics and Probability Theory",
      "<b>Teaching Assistant</b> for Corporate Finance and Organisational Management",
      "<b>President</b>, Finance and Business Club"
    ],
    "study": true,
    "courses": [
      {
        "group": "Selected courses",
        "names": [
          "Econometrics",
          "Financial Econometrics",
          "Statistics and Probability Theory",
          "Risk Management",
          "Working Capital Management"
        ]
      }
    ]
  }
];
