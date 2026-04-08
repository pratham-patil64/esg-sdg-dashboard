// data/oracle.js
export const oracleData = {
  name: "Oracle",
  sector: "Technology",
  data_source: "Oracle Corporate Citizenship Report 2023",
  esg: {
    environmental: [
      { metric: "Scope 1 Emissions", value: 45000, unit: "tCO2e", framework: "GRI 305-1", sdg_links: [13], source: "Oracle CC Report 2023", normalizedScore: 78 },
      { metric: "Scope 2 Emissions", value: 310000, unit: "tCO2e", framework: "GRI 305-2", sdg_links: [13], source: "Oracle CC Report 2023", normalizedScore: 82 },
      { metric: "Scope 3 Emissions", value: 1200000, unit: "tCO2e", framework: "GRI 305-3", sdg_links: [13], source: "Oracle CC Report 2023", normalizedScore: 75 },
      { metric: "Renewable Energy Usage", value: 65, unit: "%", framework: "SASB TC-SI-130a.1", sdg_links: [7, 13], source: "Oracle CC Report 2023", normalizedScore: 65 },
      { metric: "Total Energy Consumed", value: 1.5, unit: "GWh", framework: "GRI 302-1", sdg_links: [7, 12], source: "Oracle CC Report 2023", normalizedScore: 72 },
      { metric: "Water Withdrawal", value: 2.1, unit: "Megaliters", framework: "GRI 303-3", sdg_links: [6], source: "Oracle CC Report 2023", normalizedScore: 85 },
      { metric: "E-Waste Recycled", value: 99.5, unit: "%", framework: "SASB TC-SI-410a.1", sdg_links: [12], source: "Oracle E-Waste Policy", normalizedScore: 99 },
      { metric: "Data Center PUE", value: 1.34, unit: "Ratio", framework: "TCFD Metrics", sdg_links: [9, 13], source: "Oracle OCI Sustainability", normalizedScore: 80 },
      { metric: "Greenhouse Gas Intensity", value: 15.2, unit: "tCO2e/$M", framework: "SASB TC-SI-130a.2", sdg_links: [13], source: "Oracle CC Report 2023", normalizedScore: 70 },
      { metric: "Paper Certified Sustainably Sourced", value: 85, unit: "%", framework: "GRI 301-1", sdg_links: [15], source: "Oracle CC Report 2023", normalizedScore: 85 }
    ],
    social: [
      { metric: "Women in Workforce", value: 33, unit: "%", framework: "GRI 405-1", sdg_links: [5, 10], source: "Oracle D&I Report 2023", normalizedScore: 65 },
      { metric: "Women in Leadership", value: 28, unit: "%", framework: "SASB TC-SI-330a.3", sdg_links: [5], source: "Oracle D&I Report 2023", normalizedScore: 60 },
      { metric: "Employee Training Hours", value: 42, unit: "Hours/FTE", framework: "GRI 404-1", sdg_links: [4, 8], source: "Oracle CC Report 2023", normalizedScore: 85 },
      { metric: "Voluntary Turnover Rate", value: 12.5, unit: "%", framework: "SASB TC-SI-330a.2", sdg_links: [8], source: "Oracle CC Report 2023", normalizedScore: 75 },
      { metric: "Health & Safety Incidents", value: 0.1, unit: "TRIR", framework: "GRI 403-9", sdg_links: [3], source: "Oracle CC Report 2023", normalizedScore: 95 },
      { metric: "Community Investment", value: 25, unit: "$M", framework: "GRI 413-1", sdg_links: [1, 2, 4], source: "Oracle Philanthropy", normalizedScore: 70 },
      { metric: "Employee Satisfaction Score", value: 82, unit: "%", framework: "SASB TC-SI-330a.1", sdg_links: [8], source: "Oracle Internal Survey", normalizedScore: 82 },
      { metric: "Human Rights Screened Suppliers", value: 100, unit: "%", framework: "GRI 414-1", sdg_links: [8, 16], source: "Oracle Supplier Code", normalizedScore: 100 },
      { metric: "Pay Equity Gap", value: 1.2, unit: "%", framework: "GRI 405-2", sdg_links: [5, 10], source: "Oracle D&I Report 2023", normalizedScore: 88 },
      { metric: "STEM Education Outreach", value: 1.5, unit: "Million Students", framework: "GRI 413-1", sdg_links: [4], source: "Oracle Education Foundation", normalizedScore: 90 }
    ],
    governance: [
      { metric: "Board Independence", value: 80, unit: "%", framework: "GRI 102-22", sdg_links: [16], source: "Oracle Proxy Statement 2023", normalizedScore: 80 },
      { metric: "Women on Board", value: 35, unit: "%", framework: "GRI 405-1", sdg_links: [5, 16], source: "Oracle Proxy Statement 2023", normalizedScore: 70 },
      { metric: "Ethics Training Completion", value: 99, unit: "%", framework: "GRI 205-2", sdg_links: [16], source: "Oracle CC Report 2023", normalizedScore: 99 },
      { metric: "Anti-Corruption Incidents", value: 0, unit: "Count", framework: "GRI 205-3", sdg_links: [16], source: "Oracle CC Report 2023", normalizedScore: 100 },
      { metric: "Data Breaches", value: 0, unit: "Count", framework: "SASB TC-SI-220a.1", sdg_links: [9, 16], source: "Oracle Security Report", normalizedScore: 100 },
      { metric: "Supplier Code of Conduct Signed", value: 100, unit: "%", framework: "GRI 308-1", sdg_links: [12, 16], source: "Oracle Supply Chain Report", normalizedScore: 100 },
      { metric: "Political Contributions", value: 1.2, unit: "$M", framework: "GRI 415-1", sdg_links: [16], source: "Oracle PAC Report", normalizedScore: 60 },
      { metric: "Executive Pay Tied to ESG", value: "Yes", unit: "Y/N", framework: "TCFD Metrics", sdg_links: [16], source: "Oracle Proxy Statement 2023", normalizedScore: 100 },
      { metric: "Clawback Policy in Place", value: "Yes", unit: "Y/N", framework: "GRI 102-35", sdg_links: [16], source: "Oracle Proxy Statement 2023", normalizedScore: 100 },
      { metric: "ESG Committee on Board", value: "Yes", unit: "Y/N", framework: "GRI 102-18", sdg_links: [16], source: "Oracle Proxy Statement 2023", normalizedScore: 100 },
      { metric: "Public Policy Lobbying Disclosure", value: 85, unit: "% transparency", framework: "GRI 415-1", sdg_links: [17], source: "Oracle PAC Report", normalizedScore: 85 }
    ]
  }
};
