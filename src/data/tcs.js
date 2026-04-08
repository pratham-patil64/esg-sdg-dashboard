// data/tcs.js
export const tcsData = {
  name: "TCS",
  sector: "IT Services",
  data_source: "TCS Integrated Annual Report 2022-23",
  esg: {
    environmental: [
      { metric: "Scope 1 Emissions", value: 20000, unit: "tCO2e", framework: "GRI 305-1", sdg_links: [13], source: "TCS Annual Report", normalizedScore: 88 },
      { metric: "Scope 2 Emissions", value: 250000, unit: "tCO2e", framework: "GRI 305-2", sdg_links: [13], source: "TCS Annual Report", normalizedScore: 85 },
      { metric: "Scope 3 Emissions", value: 400000, unit: "tCO2e", framework: "GRI 305-3", sdg_links: [13], source: "TCS Annual Report", normalizedScore: 85 },
      { metric: "Renewable Energy Usage", value: 55, unit: "%", framework: "SASB TC-SI-130a.1", sdg_links: [7, 13], source: "TCS Annual Report", normalizedScore: 55 },
      { metric: "Energy Intensity", value: 0.8, unit: "MWh/FTE", framework: "GRI 302-3", sdg_links: [7, 12], source: "TCS Annual Report", normalizedScore: 90 },
      { metric: "Water Recycled/Reused", value: 15, unit: "%", framework: "GRI 303-3", sdg_links: [6], source: "TCS Annual Report", normalizedScore: 65 },
      { metric: "Rainwater Harvesting Facilities", value: 35, unit: "Facilities", framework: "GRI 303-1", sdg_links: [6], source: "TCS Annual Report", normalizedScore: 70 },
      { metric: "Solid Waste Recycled", value: 95, unit: "%", framework: "GRI 306-2", sdg_links: [11, 12], source: "TCS Annual Report", normalizedScore: 95 },
      { metric: "LEED Certified Offices", value: 25, unit: "Campus", framework: "SASB TC-SI-130a.1", sdg_links: [11], source: "TCS Real Estate", normalizedScore: 75 },
      { metric: "Paper Savings through Digital", value: 85, unit: "% reduction", framework: "GRI 301-2", sdg_links: [12, 15], source: "TCS Annual Report", normalizedScore: 85 }
    ],
    social: [
      { metric: "Women in Workforce", value: 35.7, unit: "%", framework: "GRI 405-1", sdg_links: [5, 10], source: "TCS Annual Report", normalizedScore: 70 },
      { metric: "Total Employees", value: 614000, unit: "FTEs", framework: "GRI 102-8", sdg_links: [8], source: "TCS Annual Report", normalizedScore: 100 },
      { metric: "Learning Hours Logged", value: 48000000, unit: "Hours", framework: "GRI 404-1", sdg_links: [4, 8], source: "TCS Annual Report", normalizedScore: 98 },
      { metric: "Youth Skilling Impact", value: 7, unit: "Million lives", framework: "GRI 413-1", sdg_links: [4, 8, 10], source: "TCS CSR Report", normalizedScore: 95 },
      { metric: "Attrition Rate (LTM)", value: 20.1, unit: "%", framework: "SASB TC-SI-330a.2", sdg_links: [8], source: "TCS Earnings", normalizedScore: 40 },
      { metric: "Employee Health & Wellness Programs", value: 100, unit: "% cov", framework: "GRI 403-6", sdg_links: [3], source: "TCS Annual Report", normalizedScore: 100 },
      { metric: "CSR Spend", value: 95, unit: "$M", framework: "GRI 413-1", sdg_links: [1, 4, 10], source: "TCS Annual Report", normalizedScore: 85 },
      { metric: "Human Rights Training", value: 95, unit: "%", framework: "GRI 412-2", sdg_links: [8, 16], source: "TCS Annual Report", normalizedScore: 95 },
      { metric: "Local Hiring Globally", value: 70, unit: "%", framework: "GRI 202-2", sdg_links: [8, 10], source: "TCS Annual Report", normalizedScore: 70 },
      { metric: "IT Accessibility for PwD", value: 100, unit: "%", framework: "SASB TC-SI-330a.1", sdg_links: [10], source: "TCS Accessibility Policy", normalizedScore: 100 }
    ],
    governance: [
      { metric: "Board Independence", value: 55, unit: "%", framework: "GRI 102-22", sdg_links: [16], source: "TCS Proxy Statement", normalizedScore: 55 },
      { metric: "Women on Board", value: 20, unit: "%", framework: "GRI 405-1", sdg_links: [5, 10], source: "TCS Proxy Statement", normalizedScore: 40 },
      { metric: "Tata Code of Conduct Sign-off", value: 100, unit: "%", framework: "GRI 205-2", sdg_links: [16], source: "TCS Annual Report", normalizedScore: 100 },
      { metric: "InfoSec ISO 27001 Certs", value: 100, unit: "% facilities", framework: "SASB TC-SI-220a.1", sdg_links: [9, 16], source: "TCS Annual Report", normalizedScore: 100 },
      { metric: "Anti-Corruption Training", value: 98, unit: "%", framework: "GRI 205-2", sdg_links: [16], source: "TCS Annual Report", normalizedScore: 98 },
      { metric: "Supplier Code Implementation", value: 100, unit: "% core", framework: "GRI 414-1", sdg_links: [12, 16], source: "TCS Annual Report", normalizedScore: 100 },
      { metric: "ESG Linked Management KPI", value: "Yes", unit: "Y/N", framework: "TCFD Metrics", sdg_links: [16], source: "TCS Annual Report", normalizedScore: 100 },
      { metric: "Zero Tolerance Policy violations", value: 0, unit: "Count", framework: "GRI 205-3", sdg_links: [16], source: "TCS Annual Report", normalizedScore: 100 },
      { metric: "Data Privacy Breaches", value: 0, unit: "Count", framework: "SASB TC-SI-220a.1", sdg_links: [9, 16], source: "TCS Annual Report", normalizedScore: 100 },
      { metric: "ESG Committee at Board Level", value: "Yes", unit: "Y/N", framework: "GRI 102-18", sdg_links: [16], source: "TCS Proxy Statement", normalizedScore: 100 }
    ]
  }
};
