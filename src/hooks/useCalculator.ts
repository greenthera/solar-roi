// ─── Calculator State Hook ────────────────────────────────────────────────────
// Manages calculator form state, runs the ROI calculation, and handles
// URL-based sharing of inputs.

import { useState, useCallback, useEffect } from 'react';
import {
  calculateROI,
  encodeToURL,
  decodeFromURL,
  type ROIInputs,
  type ROIResults,
} from '../utils/roiCalculator';
import type { CompanySettings } from '../utils/storage';

/** Build default inputs from company settings */
export function defaultInputsFromSettings(s: CompanySettings): ROIInputs {
  return {
    systemSize: 10,
    systemCost: s.defaultCostPerKW * 10,
    electricityPrice: s.defaultElectricityPrice,
    specificYield: s.specificYield,
    degradationRate: s.panelDegradation,
    electricityInflation: s.electricityInflation,
    systemLifetime: s.systemLifetime,
    selfConsumption: 70,
    exportTariff: s.defaultElectricityPrice * 0.5,
  };
}

export interface UseCalculatorReturn {
  inputs: ROIInputs;
  results: ROIResults | null;
  setInput: (field: keyof ROIInputs, value: number) => void;
  resetInputs: (settings: CompanySettings) => void;
  shareURL: string;
}

export function useCalculator(settings: CompanySettings): UseCalculatorReturn {
  const [inputs, setInputs] = useState<ROIInputs>(() => {
    // Try to restore from URL hash first (for shared links)
    const hash = window.location.hash.replace('#share=', '');
    if (hash) {
      const decoded = decodeFromURL(hash);
      if (decoded) return decoded;
    }
    return defaultInputsFromSettings(settings);
  });

  const [results, setResults] = useState<ROIResults | null>(null);

  // Recalculate whenever inputs change
  useEffect(() => {
    try {
      setResults(calculateROI(inputs));
    } catch {
      setResults(null);
    }
  }, [inputs]);

  const setInput = useCallback((field: keyof ROIInputs, value: number) => {
    setInputs((prev) => ({ ...prev, [field]: value }));
  }, []);

  const resetInputs = useCallback((s: CompanySettings) => {
    setInputs(defaultInputsFromSettings(s));
  }, []);

  // Build a shareable URL with current inputs encoded in the hash
  const shareURL = `${window.location.origin}${window.location.pathname}#share=${encodeToURL(inputs)}`;

  return { inputs, results, setInput, resetInputs, shareURL };
}
