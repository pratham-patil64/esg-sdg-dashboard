// data/walmart.js
export const walmartData = {
  name: "Walmart",
  sector: "Retail",
  data_source: "Walmart ESG Report 2023",
  esg: {
    environmental: [
      { metric: "Scope 1 Emissions", value: 5500000, unit: "tCO2e", framework: "GRI 305-1", sdg_links: [13], source: "Walmart ESG Report 2023", normalizedScore: 40 },
      { metric: "Scope 2 Emissions", value: 12000000, unit: "tCO2e", framework: "GRI 305-2", sdg_links: [13], source: "Walmart ESG Report 2023", normalizedScore: 45 },
      { metric: "Scope 3 Emissions", value: 180000000, unit: "tCO2e", framework: "GRI 305-3", sdg_links: [13], source: "Walmart Project Gigaton", normalizedScore: 30 },
      { metric: "Renewable Energy Usage", value: 47, unit: "%", framework: "SASB CG-EC-130a.1", sdg_links: [7, 13], source: "Walmart ESG Report 2023", normalizedScore: 47 },
      { metric: "Waste Diverted from Landfill", value: 78, unit: "%", framework: "GRI 306-2", sdg_links: [11, 12], source: "Walmart Zero Waste Initative", normalizedScore: 78 },
      { metric: "Acres of Land Conserved", value: 50000000, unit: "Acres", framework: "TCFD Metrics", sdg_links: [14, 15], source: "Walmart Nature Initative", normalizedScore: 95 },
      { metric: "Sustainable Packaging", value: 65, unit: "%", framework: "SASB CG-EC-410a.1", sdg_links: [12], source: "Walmart ESG Report 2023", normalizedScore: 65 },
      { metric: "Food Waste Reduction", value: 18, unit: "%", framework: "GRI 306-2", sdg_links: [2, 12], source: "Walmart Zero Waste Initative", normalizedScore: 60 },
      { metric: "Water Efficiency Improvement", value: 8, unit: "%", framework: "GRI 303-3", sdg_links: [6], source: "Walmart ESG Report 2023", normalizedScore: 50 },
      { metric: "Deforestation-Free Commodities", value: 70, unit: "%", framework: "SASB CG-EC-410a.2", sdg_links: [15], source: "Walmart ESG Report 2023", normalizedScore: 70 }
    ],
    social: [
      { metric: "Women in Workforce", value: 54, unit: "%", framework: "GRI 405-1", sdg_links: [5, 10], source: "Walmart CDI Report", normalizedScore: 100 },
      { metric: "Women in Management", value: 44, unit: "%", framework: "GRI 405-1", sdg_links: [5], source: "Walmart CDI Report", normalizedScore: 88 },
      { metric: "People of Color in US Workforce", value: 50, unit: "%", framework: "SASB CG-EC-330a.3", sdg_links: [10], source: "Walmart CDI Report", normalizedScore: 100 },
      { metric: "Average Hourly Wage", value: 17.5, unit: "$/hr", framework: "GRI 202-1", sdg_links: [1, 8], source: "Walmart 10-K", normalizedScore: 65 },
      { metric: "Total Training Hours", value: 5000000, unit: "Hours", framework: "GRI 404-1", sdg_links: [4, 8], source: "Walmart Academy Info", normalizedScore: 90 },
      { metric: "Community Grants", value: 120, unit: "$M", framework: "GRI 413-1", sdg_links: [1, 2], source: "Walmart Foundation Report", normalizedScore: 95 },
      { metric: "Meal Donations", value: 700, unit: "Million Meals", framework: "GRI 413-1", sdg_links: [2], source: "Walmart ESG Report 2023", normalizedScore: 100 },
      { metric: "Safety Incident Rate", value: 1.8, unit: "TRIR", framework: "GRI 403-9", sdg_links: [3, 8], source: "Walmart OSHA Submissions", normalizedScore: 50 },
      { metric: "Supplier Responsibility Audits", value: 14000, unit: "Audits", framework: "SASB CG-EC-430a.1", sdg_links: [8, 16], source: "Walmart Supply Chain Report", normalizedScore: 90 },
      { metric: "Access to Healthcare Offerings", value: 85, unit: "% US stores", framework: "GRI 203-1", sdg_links: [3], source: "Walmart Health", normalizedScore: 85 }
    ],
    governance: [
      { metric: "Board Independence", value: 75, unit: "%", framework: "GRI 102-22", sdg_links: [16], source: "Walmart Proxy Statement", normalizedScore: 75 },
      { metric: "Diverse Board Members", value: 45, unit: "%", framework: "GRI 405-1", sdg_links: [5, 10], source: "Walmart Proxy Statement", normalizedScore: 90 },
      { metric: "Ethics Training Completion", value: 100, unit: "%", framework: "GRI 205-2", sdg_links: [16], source: "Walmart ESG Report 2023", normalizedScore: 100 },
      { metric: "Whistleblower Reports Resolved", value: 100, unit: "%", framework: "GRI 102-17", sdg_links: [16], source: "Walmart ESG Report 2023", normalizedScore: 100 },
      { metric: "Data Privacy Training", value: 100, unit: "%", framework: "SASB CG-EC-220a.1", sdg_links: [16], source: "Walmart ESG Report 2023", normalizedScore: 100 },
      { metric: "Anti-Bribery Risk Assessments", value: 100, unit: "% ops", framework: "GRI 205-1", sdg_links: [16], source: "Walmart ESG Report 2023", normalizedScore: 100 },
      { metric: "Tax Transparency Reporting", value: "Partial", unit: "Status", framework: "GRI 207-1", sdg_links: [16], source: "Walmart ESG Report 2023", normalizedScore: 50 },
      { metric: "Executive Pay Tied to ESG", value: "Yes", unit: "Y/N", framework: "TCFD Metrics", sdg_links: [16], source: "Walmart Proxy Statement", normalizedScore: 100 },
      { metric: "ESG Committee on Board", value: "Yes", unit: "Y/N", framework: "GRI 102-18", sdg_links: [16], source: "Walmart Proxy Statement", normalizedScore: 100 },
      { metric: "Public Policy Lobbying Disclosure", value: 75, unit: "% transparency", framework: "GRI 415-1", sdg_links: [17], source: "Walmart PAC Report", normalizedScore: 75 }
    ]
  }
};
