// ─── Cumulative Savings Chart ─────────────────────────────────────────────────
// A Chart.js line chart showing net cash-flow position year-by-year,
// with a clear break-even marker.

import React, { useRef, useEffect } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  type ChartOptions,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import type { YearlyData } from '../utils/roiCalculator';
import type { Translations } from '../i18n/translations';
import { formatCurrency } from '../utils/formatters';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface SavingsChartProps {
  yearlyData: YearlyData[];
  systemCost: number;
  currencySymbol: string;
  primaryColor: string;
  secondaryColor: string;
  locale: string;
  translations: Translations;
  onChartReady?: (dataURL: string) => void; // for PDF export
}

export const SavingsChart = React.forwardRef<ChartJS, SavingsChartProps>(
  ({ yearlyData, systemCost, currencySymbol, primaryColor, secondaryColor, locale, translations, onChartReady }, ref) => {
    const internalRef = useRef<ChartJS<'line'>>(null);

    // Notify parent with PNG data URL when chart renders (used for PDF)
    useEffect(() => {
      if (!onChartReady) return;
      const timer = setTimeout(() => {
        const chart = internalRef.current;
        if (chart) {
          onChartReady(chart.toBase64Image());
        }
      }, 300);
      return () => clearTimeout(timer);
    }, [yearlyData, onChartReady]);

    const labels = yearlyData.map((d) => `${translations.calc.yr} ${d.year}`);
    const cumulativeValues = yearlyData.map((d) => d.cumulativeSavings);

    const positiveColor = secondaryColor || '#0ea5e9';
    const negativeColor = '#ef4444';

    // Find break-even year for annotation
    const breakEvenIdx = cumulativeValues.findIndex((v) => v >= 0);

    const data = {
      labels,
      datasets: [
        {
          label: `${translations.calc.netCol.replace('{symbol}', currencySymbol)}`,
          data: cumulativeValues,
          fill: true,
          tension: 0.35,
          borderColor: primaryColor,
          borderWidth: 2.5,
          pointRadius: (ctx: { dataIndex: number }) => (ctx.dataIndex === breakEvenIdx ? 6 : 3),
          pointBackgroundColor: cumulativeValues.map((v) =>
            v >= 0 ? positiveColor : negativeColor
          ),
          backgroundColor: (ctx: { chart: ChartJS }) => {
            const chart = ctx.chart;
            const { ctx: canvas, chartArea } = chart;
            if (!chartArea) return 'transparent';
            const gradient = canvas.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
            gradient.addColorStop(0, primaryColor + '55');
            gradient.addColorStop(1, primaryColor + '05');
            return gradient;
          },
        },
        // Zero baseline
        {
          label: translations.calc.breakEven,
          data: yearlyData.map(() => 0),
          borderColor: '#94a3b8',
          borderWidth: 1.5,
          borderDash: [6, 4],
          pointRadius: 0,
          fill: false,
        },
      ],
    };

    const options: ChartOptions<'line'> = {
      responsive: true,
      maintainAspectRatio: true,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: {
          display: false,
        },
        tooltip: {
          backgroundColor: '#1e293b',
          titleColor: '#f8fafc',
          bodyColor: '#cbd5e1',
          padding: 12,
          cornerRadius: 8,
          callbacks: {
            label: (ctx) => {
              if (ctx.datasetIndex === 1) return '';
              const val = ctx.raw as number;
              return ` ${formatCurrency(Math.abs(val), currencySymbol, locale)} ${val >= 0 ? `(${translations.pdf.profit.toLowerCase()})` : `(${translations.pdf.recovering.toLowerCase()})`}`;
            },
          },
        },
      },
      scales: {
        x: {
          grid: { color: '#f1f5f9' },
          ticks: { font: { size: 11 }, color: '#64748b' },
        },
        y: {
          grid: { color: '#f1f5f9' },
          ticks: {
            font: { size: 11 },
            color: '#64748b',
            callback: (val) => formatCurrency(Number(val), currencySymbol, locale),
          },
        },
      },
    };

    return (
      <div className="relative">
        {breakEvenIdx >= 0 && (
          <div className="absolute top-2 right-3 text-xs font-medium text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 z-10">
            {translations.calc.breakEvenYear.replace('{year}', String(yearlyData[breakEvenIdx]?.year))}
          </div>
        )}
        <Line
          ref={internalRef}
          data={data}
          options={options}
        />
      </div>
    );
  }
);

SavingsChart.displayName = 'SavingsChart';
