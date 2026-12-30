// Everything about Tasnim that appears in more than one place lives here.
// Edit this file (and projects.ts) to update the site; the layout reads from them.

export const site = {
  name: 'Tasnim Hassan',
  role: 'Data and AI',
  lead: 'I build data pipelines, machine learning and AI tools for business decisions. Working alongside a CFO and seven cost-centre heads taught me what decision-makers need from the numbers, and what they ignore.',
  looking: 'Always glad to talk data engineering, applied AI and data science, and the business decisions they feed.',
  description:
    'Tasnim Hassan builds data pipelines, machine learning and AI tools for business decisions, backed by four years on the business side at Informa, Assembly Global and KPMG. McGill MMA, graduating August 2027.',
  email: 'tasnim.hassan@mail.mcgill.ca',
  linkedin: 'https://www.linkedin.com/in/tasnimhassan/',
  github: 'https://github.com/tasnimrh',
  repo: 'https://github.com/tasnimrh/tasnimrh.github.io',
  resume: '/Tasnim_Hassan_Resume.pdf',
  photo: '/tasnim.jpg',
};

// The track record strip on the first screen: recognisable organisations, one line each.
export const track = [
  { org: 'Informa PLC', note: 'Finance, 2022 to 2025' },
  { org: 'KPMG UK', note: 'Consulting intern' },
  { org: 'Stagwell', note: 'Assembly Global, finance' },
  { org: 'Novartis', note: 'Capstone client, team lead' },
  { org: 'McGill Desautels', note: 'MMA, GPA 4.0, 2027' },
];

// The numbers strip. Each one is backed by a project or the resume.
export const stats = [
  { to: 120, dec: 0, pre: '£', suf: 'M+', label: 'multi-entity revenue portfolio reported each month at Informa', href: '#experience' },
  { to: 15, dec: 0, suf: '%', label: 'better forecast accuracy from budgets and three-year models', href: '#experience' },
  { to: 359699, dec: 0, suf: '', label: 'live social posts streamed through Kafka and Databricks in one evening', href: '/work/brand-pulse/' },
  { to: 13, dec: 0, suf: '/13', label: 'private-file reads caught at runtime in an AI skill a static scanner rated safe', href: '/work/skillguard/' },
];

export type Role = { title: string; when: string; points: string[] };
export type Job = { org: string; parent?: string; place: string; roles: Role[] };

export const experience: Job[] = [
  {
    org: 'McGill University x Novartis',
    parent: 'MMA capstone project',
    place: 'Montreal',
    roles: [
      {
        title: 'Team Lead and Solutions Architect',
        when: 'Sep 2026 – Present',
        points: [
          'Leading an AI-powered sales analytics proof of concept for Novartis Pharma Canada: customer segmentation, territory optimization and field activity insights in one dashboard.',
          'Designing the solution architecture across data, modelling and BI. Leading client meetings and owning the statement of work, scope and timelines.',
        ],
      },
    ],
  },
  {
    org: 'Informa Connect',
    parent: 'Informa PLC',
    place: 'London',
    roles: [
      {
        title: 'Finance Analyst',
        when: 'May 2024 – Sep 2025',
        points: [
          'Owned month-end P&L and cash flow reporting for a £120M+ multi-entity revenue portfolio, ensuring statutory compliance.',
          'Partnered with the CFO and 7+ cost centre heads to strengthen cost control and forecast accuracy.',
          'Built budgeting, forecasting and KPI tracking in SAP and TM1, improving reporting efficiency.',
        ],
      },
      {
        title: 'Business Controller (Interim)',
        when: 'Sep 2023 – Apr 2024',
        points: [
          'Stepped up from graduate analyst within 13 months to run end-to-end finance for a £30M business unit through a leadership transition.',
          'Delivered a 3-day IFRS close across P&L, balance sheet and cash flow; enforced accrual, VAT and CAPEX policy.',
          'Developed budgets, 3-year strategic models and incentive frameworks, improving forecast accuracy by 15%.',
        ],
      },
      {
        title: 'Graduate Finance Analyst',
        when: 'Aug 2022 – Aug 2023',
        points: ['Standardized planning and performance reporting across business units, building TM1 and Power BI solutions.'],
      },
    ],
  },
  {
    org: 'Assembly Global',
    parent: 'Stagwell Inc.',
    place: 'London',
    roles: [
      {
        title: 'Finance Associate',
        when: 'Jan 2022 – Jul 2022',
        points: [
          'Managed multi-entity balance sheet reconciliations, resolving intercompany discrepancies ahead of audit.',
          'Consolidated trial balances into reporting packs and variance analysis for leadership performance reviews.',
        ],
      },
    ],
  },
  {
    org: 'KPMG UK',
    place: 'London',
    roles: [
      {
        title: 'Consulting Summer Intern',
        when: 'Jun 2021 – Aug 2021',
        points: [
          'Conducted benchmarking, data analysis and market research informing client transformation strategy.',
          'Supported consultants across workstreams on business transformation, risk assessment and audit readiness.',
        ],
      },
    ],
  },
];

export const education = [
  {
    org: 'McGill University, Desautels Faculty of Management',
    degree: 'Master of Management in Analytics',
    when: '2026 – 2027',
    detail: 'GPA 4.0/4.0. Entrance Scholarship. Enterprise data science, machine learning in production, AI and deep learning, text analytics, databases and distributed systems, multivariate statistics, decision analytics.',
  },
  {
    org: 'De Montfort University',
    degree: 'BA (Hons) Business Management and Finance',
    when: '',
    detail: "First-Class Honours, top of cohort in major. Dean's List. DMU International Scholarship. Teaching assistant.",
  },
];

export const leadership = [
  { org: 'McGill Case Competition Association', role: 'Vice President, Finance', when: '2026 – Present' },
  { org: 'Thinkr Consulting', role: 'Consultant, OsteoVie engagement', when: '2026 – Present' },
  { org: 'Desautels Graduate Women’s Association', role: 'MMA Representative', when: '2026 – Present' },
  { org: 'Enactus UK', role: 'Project Manager', when: '' },
];

export const capabilities = [
  { area: 'Modelling', items: ['Python', 'scikit-learn', 'pandas', 'NumPy', 'R', 'Statistics'] },
  { area: 'AI engineering', items: ['LLM APIs', 'AI agents', 'MCP', 'LangGraph', 'RAG'] },
  { area: 'Data', items: ['SQL', 'Spark', 'Kafka', 'Databricks', 'Delta Lake'] },
  { area: 'BI and reporting', items: ['Power BI', 'Tableau', 'Advanced Excel'] },
  { area: 'Finance systems', items: ['SAP', 'TM1', 'Salesforce', 'Sage'] },
  { area: 'Tooling', items: ['Docker', 'Git', 'TypeScript', 'Matplotlib', 'Seaborn'] },
];

export const certifications = [
  { name: 'Machine Learning Specialization', by: 'Stanford and DeepLearning.AI', when: 'Nov 2026' },
  { name: 'Generative AI Fundamentals', by: 'Databricks', when: 'Nov 2026' },
  { name: 'Databricks Fundamentals', by: 'Databricks', when: 'Oct 2026' },
  { name: 'AWS Cloud Practitioner Essentials', by: 'Amazon Web Services', when: 'Oct 2026' },
];

// Work in progress, shown under the case studies. Only checked facts are stated.
export const ongoing = [
  {
    title: 'Price Check: comparing hospital prices',
    context: 'Cognizant Open Agentic Web Challenge, Dec 2026 to present',
    role: 'Solo',
    text: 'A network of AI agents that compares what US hospitals charge for the same procedure, using the price files they must publish by law. It covers cash prices at 674 hospitals so far, and a visitor’s insurance details stay in the browser.',
    stack: ['JavaScript', 'AI agents'] as string[],
  },
  {
    title: 'Sales analytics for Novartis Pharma Canada',
    context: 'McGill capstone with Novartis, Sep 2026 to present',
    role: 'Team lead and solutions architect',
    text: 'A sales analytics proof of concept. I own the solution architecture, the client meetings and the statement of work.',
    stack: [] as string[],
  },
];
