// ─── ROI Calculator Core Logic ───────────────────────────────────────────────
// All financial calculations for solar system return-on-investment analysis.

export interface ROIInputs {
  systemSize: number;          // kW installed capacity
  systemCost: number;          // total installation cost (in local currency)
  electricityPrice: number;    // grid electricity price per kWh
  specificYield: number;       // kWh generated per kW installed per year
  degradationRate: number;     // panel performance loss % per year
  electricityInflation: number; // annual electricity price increase %
  systemLifetime: number;      // years of system operation
  selfConsumption: number;     // % of generated power used on-site
  exportTariff: number;        // payment per kWh exported to grid
}

export interface YearlyData {
  year: number;
  generation: number;          // kWh generated this year
  savings: number;             // monetary savings/earnings this year
  cumulativeSavings: number;   // running total of savings (minus initial cost)
  netCashflow: number;         // same as cumulativeSavings (net position)
}

export interface ROIResults {
  annualGeneration: number;    // first-year generation in kWh
  annualSavings: number;       // first-year monetary savings
  paybackPeriod: number;       // years to recoup initial investment
  totalSavings: number;        // gross savings over system lifetime
  netProfit: number;           // total savings minus system cost
  co2Reduction: number;        // tonnes of CO₂ avoided over lifetime
  yearlyData: YearlyData[];
  roi: number;                 // return on investment %
}

/**
 * Calculate solar ROI with compound degradation and electricity price inflation.
 * Each year accounts for:
 *   - Panel degradation reducing output
 *   - Electricity price inflation increasing savings value
 *   - Split between self-consumed (valued at retail price) and exported (at tariff)
 */
export function calculateROI(inputs: ROIInputs): ROIResults {
  const {
    systemSize,
    systemCost,
    electricityPrice,
    specificYield,
    degradationRate,
    electricityInflation,
    systemLifetime,
    selfConsumption,
    exportTariff,
  } = inputs;

  // Year-1 base values
  const annualGeneration = systemSize * specificYield;
  const selfKwh = annualGeneration * (selfConsumption / 100);
  const exportKwh = annualGeneration * (1 - selfConsumption / 100);
  const annualSavings = selfKwh * electricityPrice + exportKwh * exportTariff;

  // Simple payback (using year-1 savings – conservative estimate)
  const paybackPeriod = annualSavings > 0 ? systemCost / annualSavings : Infinity;

  const yearlyData: YearlyData[] = [];
  let cumulativeSavings = -systemCost; // start in negative (investment)

  for (let year = 1; year <= systemLifetime; year++) {
    // Compound degradation: output falls each year
    const degradationFactor = Math.pow(1 - degradationRate / 100, year - 1);
    // Compound inflation: electricity becomes more valuable each year
    const inflationFactor = Math.pow(1 + electricityInflation / 100, year - 1);

    const yearGeneration = annualGeneration * degradationFactor;
    const yearPrice = electricityPrice * inflationFactor;
    const yearExportTariff = exportTariff * inflationFactor;

    const yearSelfKwh = yearGeneration * (selfConsumption / 100);
    const yearExportKwh = yearGeneration * (1 - selfConsumption / 100);
    const yearSavings = yearSelfKwh * yearPrice + yearExportKwh * yearExportTariff;

    cumulativeSavings += yearSavings;

    yearlyData.push({
      year,
      generation: yearGeneration,
      savings: yearSavings,
      cumulativeSavings,
      netCashflow: cumulativeSavings,
    });
  }

  const totalSavings = yearlyData.reduce((sum, y) => sum + y.savings, 0);
  const netProfit = totalSavings - systemCost;
  const roi = systemCost > 0 ? (netProfit / systemCost) * 100 : 0;

  // CO₂ avoidance: uses a standard grid emission factor of 0.5 kg CO₂/kWh
  // (adjustable per country, but 0.5 is a conservative global average)
  const co2Reduction =
    yearlyData.reduce((sum, y) => sum + y.generation, 0) * 0.5 / 1000; // in tonnes

  return {
    annualGeneration,
    annualSavings,
    paybackPeriod,
    totalSavings,
    netProfit,
    co2Reduction,
    yearlyData,
    roi,
  };
}

/** Format a number as currency with given symbol */
export function formatCurrency(value: number, symbol: string, decimals = 0): string {
  return `${symbol}${value.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}`;
}

/** Encode calculator inputs into a URL-safe base64 string for sharing */
export function encodeToURL(inputs: ROIInputs): string {
  const json = JSON.stringify(inputs);
  return btoa(encodeURIComponent(json));
}

/** Decode calculator inputs from a URL-safe base64 string */
export function decodeFromURL(encoded: string): ROIInputs | null {
  try {
    const json = decodeURIComponent(atob(encoded));
    return JSON.parse(json) as ROIInputs;
  } catch {
    return null;
  }
}
