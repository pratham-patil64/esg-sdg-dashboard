// utils/normalization.js

// Normalizes a value between 0 and 100 based on the industry/dataset min and max
export const normalize = (value, min, max, inverse = false) => {
  if (min === max) return 100; // Avoid division by zero
  
  let normalized = ((value - min) / (max - min)) * 100;
  
  // If inverse is true (e.g., Emissions, where lower is better)
  if (inverse) {
    normalized = 100 - normalized;
  }
  
  // Ensure bounds
  return Math.max(0, Math.min(100, normalized));
};
