// utils/scoring.js

export const calculateCompanyScore = (companyData) => {
  if (!companyData || !companyData.esg) return { E: 0, S: 0, G: 0, total: 0 };
  
  // NOTE: In a real system, we would calculate min/max across ALL companies globally first.
  // For this dataset, we assume 'normalizedValue' is pre-calculated or we use a simplified average of raw 0-100 indicators.
  // Our mock data will provide a 'score' property representing the normalized 0-100 value per metric.
  
  const extractAverage = (pillarKey) => {
    const kpis = companyData.esg[pillarKey] || [];
    if (kpis.length === 0) return 0;
    const sum = kpis.reduce((acc, kpi) => acc + (kpi.normalizedScore || 0), 0);
    return sum / kpis.length;
  };

  const E = extractAverage('environmental');
  const S = extractAverage('social');
  const G = extractAverage('governance');

  // Weights specified in instruction
  const total = (0.4 * E) + (0.3 * S) + (0.3 * G);

  return {
    E: Math.round(E * 10) / 10,
    S: Math.round(S * 10) / 10,
    G: Math.round(G * 10) / 10,
    total: Math.round(total * 10) / 10
  };
};

export const calculateSdgScores = (companyData) => {
  const sdgMap = {};
  
  // Initialize map
  for (let i = 1; i <= 17; i++) {
    sdgMap[i] = { kips: [], totalScore: 0 };
  }

  const allKpis = [
    ...(companyData.esg.environmental || []),
    ...(companyData.esg.social || []),
    ...(companyData.esg.governance || [])
  ];

  allKpis.forEach(kpi => {
    (kpi.sdg_links || []).forEach(sdg => {
      if (sdgMap[sdg]) {
        sdgMap[sdg].kips.push(kpi);
        sdgMap[sdg].totalScore += (kpi.normalizedScore || 0);
      }
    });
  });

  const processedMap = {};
  Object.keys(sdgMap).forEach(key => {
    const count = sdgMap[key].kips.length;
    const sources = [...new Set(sdgMap[key].kips.map(k => k.source))];
    processedMap[key] = {
      score: count > 0 ? Math.round(sdgMap[key].totalScore / count) : null,
      mappedKPIs: count,
      sources: sources
    };
  });

  return processedMap;
};
