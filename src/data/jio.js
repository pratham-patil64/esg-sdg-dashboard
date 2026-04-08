// data/jio.js
export const jioData = {
  name: "Reliance Jio",
  sector: "Telecommunication",
  data_source: "Reliance Industries Annual Report 22-23",
  esg: {
    environmental: [
      { metric: "Scope 1 Emissions", value: 450000, unit: "tCO2e", framework: "GRI 305-1", sdg_links: [13], source: "RIL Annual Report", normalizedScore: 70 },
      { metric: "Scope 2 Emissions", value: 2800000, unit: "tCO2e", framework: "GRI 305-2", sdg_links: [13], source: "RIL Annual Report", normalizedScore: 60 },
      { metric: "Scope 3 Emissions", value: 5000000, unit: "tCO2e", framework: "GRI 305-3", sdg_links: [13], source: "RIL Annual Report", normalizedScore: 75 },
      { metric: "Network Energy Efficiency", value: 30, unit: "% improvement", framework: "SASB TC-TL-130a.1", sdg_links: [9, 13], source: "RIL Annual Report", normalizedScore: 80 },
      { metric: "Renewable Energy Mix", value: 12, unit: "%", framework: "SASB TC-TL-130a.1", sdg_links: [7, 13], source: "RIL Annual Report", normalizedScore: 25 },
      { metric: "E-waste collection", value: 450, unit: "Tonnes", framework: "SASB TC-TL-440a.1", sdg_links: [12], source: "RIL Annual Report", normalizedScore: 60 },
      { metric: "Telecom Towers on Solar", value: 5, unit: "%", framework: "TCFD Metrics", sdg_links: [7, 9], source: "Jio Infrastructure Report", normalizedScore: 20 },
      { metric: "Water Consumption", value: 1.2, unit: "Megaliters", framework: "GRI 303-5", sdg_links: [6], source: "RIL Annual Report", normalizedScore: 75 },
      { metric: "Plastic Waste Reduction", value: 30, unit: "%", framework: "GRI 306-2", sdg_links: [12, 14], source: "RIL Annual Report", normalizedScore: 60 },
      { metric: "Transition to 5G Energy efficiency", value: 25, unit: "% better", framework: "SASB TC-TL-130a.1", sdg_links: [9, 13], source: "Jio 5G release", normalizedScore: 85 }
    ],
    social: [
      { metric: "Rural Network Coverage", value: 85, unit: "% population", framework: "SASB TC-TL-000.A", sdg_links: [9, 10], source: "TRAI filings", normalizedScore: 90 },
      { metric: "Digital Inclusion Users", value: 450, unit: "Millions", framework: "SASB TC-TL-000.B", sdg_links: [1, 9, 10], source: "Q1 Results", normalizedScore: 100 },
      { metric: "Women in Workforce", value: 18, unit: "%", framework: "GRI 405-1", sdg_links: [5], source: "RIL Annual Report", normalizedScore: 35 },
      { metric: "Atmanirbhar (Local) Procurement", value: 85, unit: "%", framework: "GRI 204-1", sdg_links: [8, 9], source: "RIL Annual Report", normalizedScore: 85 },
      { metric: "Employee Attrition", value: 15.4, unit: "%", framework: "SASB TC-TL-330a.1", sdg_links: [8], source: "RIL Annual Report", normalizedScore: 70 },
      { metric: "Customer Privacy Breaches", value: 0, unit: "Count", framework: "SASB TC-TL-220a.1", sdg_links: [16], source: "Jio Security", normalizedScore: 100 },
      { metric: "CSR Education Spend", value: 50, unit: "$M eq.", framework: "GRI 413-1", sdg_links: [4], source: "Reliance Foundation", normalizedScore: 75 },
      { metric: "Health & Safety TRIR", value: 0.8, unit: "Ratio", framework: "GRI 403-9", sdg_links: [3], source: "RIL Annual Report", normalizedScore: 80 },
      { metric: "Internet Affordability Index", value: 1, unit: "Rank", framework: "SASB TC-TL-000.C", sdg_links: [1, 10], source: "External Benchmarks", normalizedScore: 100 },
      { metric: "Local Employment Creation", value: 50000, unit: "Jobs", framework: "GRI 201-1", sdg_links: [8], source: "RIL Annual Report", normalizedScore: 80 }
    ],
    governance: [
      { metric: "Board Independence", value: 50, unit: "%", framework: "GRI 102-22", sdg_links: [16], source: "RIL Proxy", normalizedScore: 50 },
      { metric: "Women on Board", value: 15, unit: "%", framework: "GRI 405-1", sdg_links: [5], source: "RIL Proxy", normalizedScore: 30 },
      { metric: "Cybersecurity Training", value: 100, unit: "%", framework: "SASB TC-TL-230a.1", sdg_links: [16], source: "RIL Annual Report", normalizedScore: 100 },
      { metric: "Net Neutrality Compliance", value: 100, unit: "%", framework: "SASB TC-TL-520a.3", sdg_links: [16], source: "TRAI Filings", normalizedScore: 100 },
      { metric: "Code of Conduct signed", value: 100, unit: "%", framework: "GRI 205-2", sdg_links: [16], source: "RIL Annual Report", normalizedScore: 100 },
      { metric: "Law Enforcement Requests", value: "Disclosed", unit: "Status", framework: "SASB TC-TL-220a.4", sdg_links: [16], source: "Jio Transparency", normalizedScore: 80 },
      { metric: "Anti-Bribery Policy", value: "Yes", unit: "Y/N", framework: "GRI 205-1", sdg_links: [16], source: "RIL Annual Report", normalizedScore: 100 },
      { metric: "Risk Management Committee", value: "Yes", unit: "Y/N", framework: "GRI 102-30", sdg_links: [16], source: "RIL Proxy", normalizedScore: 100 },
      { metric: "Business Ethics Hotline", value: "Yes", unit: "Y/N", framework: "GRI 102-17", sdg_links: [16], source: "RIL Annual Report", normalizedScore: 100 },
      { metric: "Supplier ESG Screening", value: 40, unit: "%", framework: "GRI 414-1", sdg_links: [12, 16], source: "RIL Annual Report", normalizedScore: 40 }
    ]
  }
};
