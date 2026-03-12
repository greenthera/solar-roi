// ─── Client-Side PDF Report Generator ────────────────────────────────────────
// Uses jsPDF to build a professional branded solar proposal report entirely
// in the browser — no server required.

import jsPDF from 'jspdf';
import type { ROIInputs, ROIResults } from './roiCalculator';
import type { CompanySettings } from './storage';
import type { Translations } from '../i18n/translations';
import { formatDate, formatNumber } from './formatters';

interface PDFOptions {
  inputs: ROIInputs;
  results: ROIResults;
  settings: CompanySettings;
  translations: Translations;
  chartImageDataURL?: string; // PNG data URL from Chart.js canvas
  customerName?: string;
  customerAddress?: string;
}

/** Convert a hex color "#rrggbb" into [r, g, b] integers 0-255 */
function hexToRGB(hex: string): [number, number, number] {
  const clean = (hex || '#f59e0b').replace('#', '');
  return [
    parseInt(clean.substring(0, 2), 16),
    parseInt(clean.substring(2, 4), 16),
    parseInt(clean.substring(4, 6), 16),
  ];
}

/** Format a number with thousand separators */
function fmt(n: number, locale: string, decimals = 0): string {
  return formatNumber(n, locale, decimals);
}

// Page constants
const PAGE_W = 210;
const PAGE_H = 297;
const MARGIN = 15;
const CONTENT_W = PAGE_W - MARGIN * 2;
const FOOTER_H = 18;           // reserved at bottom of every page
const SAFE_BOTTOM = PAGE_H - FOOTER_H - 4;

export async function generatePDF(options: PDFOptions): Promise<void> {
  const {
    inputs,
    results,
    settings,
    translations,
    chartImageDataURL,
    customerName,
    customerAddress,
  } = options;

  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  const [pr, pg, pb] = hexToRGB(settings.primaryColor || '#f59e0b');
  const [sr, sg, sb] = hexToRGB(settings.secondaryColor || '#0ea5e9');
  const sym = settings.currencySymbol || '$';
  const locale = translations.locale;

  // ─────────────────────────────────────────────────────────────────────────
  // Helper: draw page footer on any page (called at the end across all pages)
  // ─────────────────────────────────────────────────────────────────────────
  const drawFooter = (pageNum: number, totalPages: number) => {
    doc.setFillColor(245, 247, 250);
    doc.rect(0, PAGE_H - FOOTER_H, PAGE_W, FOOTER_H, 'F');
    doc.setFillColor(pr, pg, pb);
    doc.rect(0, PAGE_H - FOOTER_H, PAGE_W, 1, 'F');

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(100, 110, 120);
    doc.text(
      settings.footerText || `${settings.companyName} - ${translations.pdf.reportTitle}`,
      MARGIN,
      PAGE_H - 10
    );
    doc.text(`${translations.pdf.page} ${pageNum} ${translations.pdf.of} ${totalPages}`, PAGE_W - MARGIN, PAGE_H - 10, { align: 'right' });

    // Shivantra credit line — "Shivantra" is a clickable link in the PDF
    doc.setFontSize(6.5);
    doc.setTextColor(160, 170, 180);
    const creditText = `${translations.pdf.developedBy} `;
    const linkText = translations.pdf.shivantra;
    const creditW = doc.getTextWidth(creditText);
    const linkW = doc.getTextWidth(linkText);
    const totalW = creditW + linkW;
    const creditX = PAGE_W / 2 - totalW / 2;
    doc.text(creditText, creditX, PAGE_H - 4);
    // Draw "Shivantra" in a slightly lighter colour to indicate it's a link
    doc.setTextColor(140, 155, 175);
    doc.text(linkText, creditX + creditW, PAGE_H - 4);
    // Attach a URI action to the "Shivantra" word so it is clickable in PDF viewers
    doc.link(creditX + creditW, PAGE_H - 7.5, linkW, 5, { url: 'https://shivantra.com' });
  };

  // ─────────────────────────────────────────────────────────────────────────
  // Helper: section title with coloured left bar
  // ─────────────────────────────────────────────────────────────────────────
  let y = 52;

  const sectionTitle = (title: string) => {
    doc.setFillColor(sr, sg, sb);
    doc.rect(MARGIN, y, 3, 7, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(30, 40, 55);
    doc.text(title, MARGIN + 6, y + 5.5);
    y += 12;
  };

  // ─────────────────────────────────────────────────────────────────────────
  // Helper: ensure there is at least `needed` mm before the safe bottom;
  // if not, add a new page and reset y.
  // ─────────────────────────────────────────────────────────────────────────
  const ensureSpace = (needed: number) => {
    if (y + needed > SAFE_BOTTOM) {
      doc.addPage();
      y = 22;
    }
  };

  // =========================================================================
  // PAGE 1 — HEADER
  // =========================================================================
  doc.setFillColor(pr, pg, pb);
  doc.rect(0, 0, PAGE_W, 44, 'F');

  // Company logo
  if (settings.logoBase64) {
    try {
      doc.addImage(settings.logoBase64, 'PNG', MARGIN, 8, 28, 28);
    } catch { /* skip */ }
  }
  const logoOffset = settings.logoBase64 ? 47 : MARGIN;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(255, 255, 255);
  doc.text(settings.companyName || 'Solar Pro', logoOffset, 20);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(255, 255, 255);
  const contactParts = [settings.phone, settings.email, settings.website].filter(Boolean);
  if (contactParts.length) doc.text(contactParts.join('   |   '), logoOffset, 28);
  if (settings.address) doc.text(settings.address, logoOffset, 34);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text(translations.pdf.reportTitle, PAGE_W - MARGIN, 20, { align: 'right' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text(
    formatDate(new Date(), locale),
    PAGE_W - MARGIN, 28, { align: 'right' }
  );

  y = 52;

  // ── CUSTOMER INFO ──────────────────────────────────────────────────────────
  if (customerName || customerAddress) {
    doc.setFillColor(245, 247, 250);
    doc.roundedRect(MARGIN, y, CONTENT_W, 20, 3, 3, 'F');
    doc.setFillColor(sr, sg, sb);
    doc.rect(MARGIN, y, 3, 20, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(80, 90, 100);
    doc.text(`${translations.pdf.preparedFor}:`, MARGIN + 6, y + 6);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(30, 40, 55);
    if (customerName) doc.text(customerName, MARGIN + 6, y + 12);
    if (customerAddress) {
      doc.setFontSize(8);
      doc.setTextColor(100, 110, 120);
      doc.text(customerAddress, MARGIN + 6, y + 17);
    }
    y += 26;
  }

  // =========================================================================
  // SECTION 1 — SYSTEM OVERVIEW
  // =========================================================================
  ensureSpace(60);
  sectionTitle(translations.pdf.systemOverview);

  const overviewItems: [string, string][] = [
    [translations.pdf.systemSize, `${fmt(inputs.systemSize, locale, 1)} kWp`],
    [translations.pdf.systemCost, `${sym}${fmt(inputs.systemCost, locale)}`],
    [translations.pdf.electricityPrice, `${sym}${fmt(inputs.electricityPrice, locale, 3)} / kWh`],
    [translations.pdf.exportTariff, `${sym}${fmt(inputs.exportTariff, locale, 3)} / kWh`],
    [translations.pdf.specificYield, `${fmt(inputs.specificYield, locale)} kWh/kWp/yr`],
    [translations.pdf.panelDegradation, `${fmt(inputs.degradationRate, locale, 2)}% / yr`],
    ['Inflation', `${fmt(inputs.electricityInflation, locale, 1)}% / yr`],
    [translations.pdf.selfConsumption, `${fmt(inputs.selfConsumption, locale)}%`],
    [translations.pdf.systemLifetime, `${fmt(inputs.systemLifetime, locale)} ${translations.common.years}`],
  ];

  const oColW = CONTENT_W / 3;
  overviewItems.forEach(([label, value], i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const cx = MARGIN + col * oColW;
    const cy = y + row * 16;
    doc.setFillColor(248, 250, 252);
    doc.roundedRect(cx, cy, oColW - 3, 14, 2, 2, 'F');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(110, 120, 130);
    doc.text(label, cx + 4, cy + 5);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(30, 40, 55);
    doc.text(value, cx + 4, cy + 11);
  });
  y += Math.ceil(overviewItems.length / 3) * 16 + 6;

  // =========================================================================
  // SECTION 2 — FINANCIAL RESULTS
  // =========================================================================
  ensureSpace(70);
  sectionTitle(translations.pdf.financialResults);

  const keyResults = [
    { label: translations.pdf.annualGeneration, value: `${fmt(results.annualGeneration, locale)} kWh`, sub: translations.pdf.year1Output, color: [pr, pg, pb] as [number,number,number] },
    { label: translations.pdf.annualSavings, value: `${sym}${fmt(results.annualSavings, locale)}`, sub: translations.pdf.year1Savings, color: [sr, sg, sb] as [number,number,number] },
    { label: translations.pdf.paybackPeriod, value: results.paybackPeriod < 100 ? `${fmt(results.paybackPeriod, locale, 1)} ${translations.calc.yr}` : translations.pdf.notAvailable, sub: translations.pdf.simplePayback, color: [139, 92, 246] as [number,number,number] },
    { label: translations.pdf.totalSavings, value: `${sym}${fmt(results.totalSavings, locale)}`, sub: translations.pdf.overYears.replace('{years}', String(inputs.systemLifetime)), color: [pr, pg, pb] as [number,number,number] },
    { label: translations.pdf.netProfit, value: `${sym}${fmt(results.netProfit, locale)}`, sub: translations.pdf.afterSystemCost, color: [34, 197, 94] as [number,number,number] },
    { label: translations.pdf.roi, value: `${fmt(results.roi, locale, 0)}%`, sub: translations.pdf.returnOnInvestment, color: [34, 197, 94] as [number,number,number] },
  ];

  const kColW = CONTENT_W / 3;
  keyResults.forEach((item, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const cx = MARGIN + col * kColW;
    const cy = y + row * 26;

    doc.setFillColor(248, 250, 252);
    doc.roundedRect(cx, cy, kColW - 3, 24, 3, 3, 'F');
    doc.setFillColor(...item.color);
    doc.roundedRect(cx, cy, kColW - 3, 3, 1.5, 1.5, 'F');

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(110, 120, 130);
    doc.text(item.label, cx + 4, cy + 10);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(30, 40, 55);
    doc.text(item.value, cx + 4, cy + 17);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.5);
    doc.setTextColor(140, 150, 160);
    doc.text(item.sub, cx + 4, cy + 22);
  });
  y += Math.ceil(keyResults.length / 3) * 26 + 6;

  // ── CO₂ BANNER ────────────────────────────────────────────────────────────
  ensureSpace(18);
  doc.setFillColor(220, 252, 231);
  doc.roundedRect(MARGIN, y, CONTENT_W, 14, 3, 3, 'F');
  doc.setFillColor(34, 197, 94);
  doc.rect(MARGIN, y, 3, 14, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(22, 101, 52);
  doc.text(
    `  ${translations.pdf.co2Banner
      .replace('{value}', fmt(results.co2Reduction, locale, 1))
      .replace('{years}', String(inputs.systemLifetime))
      .replace('{trees}', fmt(Math.round(results.co2Reduction * 45), locale))}`,
    MARGIN + 6,
    y + 9
  );
  y += 20;

  // =========================================================================
  // SECTION 3 — CUMULATIVE SAVINGS CHART
  // =========================================================================
  if (chartImageDataURL) {
    ensureSpace(80);
    sectionTitle(translations.pdf.savingsChart);
    const chartH = 70;
    ensureSpace(chartH);
    doc.addImage(chartImageDataURL, 'PNG', MARGIN, y, CONTENT_W, chartH);
    y += chartH + 8;
  }

  // =========================================================================
  // SECTION 4 — FULL YEAR-BY-YEAR BREAKDOWN (multi-page)
  // =========================================================================
  ensureSpace(30);
  sectionTitle(translations.pdf.yearlyBreakdown);

  // Table definition — 5 columns
  const tHeaders = [
    translations.pdf.year,
    translations.pdf.generation,
    translations.pdf.savings.replace('{symbol}', sym),
    translations.pdf.cumulative.replace('{symbol}', sym),
    translations.common.status,
  ];
  const tColW = [18, 42, 48, 48, CONTENT_W - 18 - 42 - 48 - 48];
  const rowH = 7;

  // Draw table header row on current page
  const drawTableHeader = () => {
    doc.setFillColor(pr, pg, pb);
    doc.rect(MARGIN, y, CONTENT_W, rowH, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(255, 255, 255);
    let cx = MARGIN + 2;
    tHeaders.forEach((h, i) => {
      doc.text(h, cx, y + 5);
      cx += tColW[i];
    });
    y += rowH;
  };

  drawTableHeader();

  results.yearlyData.forEach((row, idx) => {
    // Page break: if this row would overflow, add a new page and redraw header
    if (y + rowH > SAFE_BOTTOM) {
      doc.addPage();
      y = 22;
      // Continuation label
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(8);
      doc.setTextColor(130, 140, 150);
      doc.text(translations.pdf.continued, MARGIN, y);
      y += 6;
      drawTableHeader();
    }

    // Alternating row background
    const even = idx % 2 === 0;
    doc.setFillColor(even ? 248 : 255, even ? 250 : 255, even ? 252 : 255);
    doc.rect(MARGIN, y, CONTENT_W, rowH, 'F');

    // Highlight break-even year with a subtle green band
    const prevCumul = idx > 0 ? results.yearlyData[idx - 1].cumulativeSavings : -Infinity;
    const isBreakEven = prevCumul < 0 && row.cumulativeSavings >= 0;
    if (isBreakEven) {
      doc.setFillColor(220, 252, 231);
      doc.rect(MARGIN, y, CONTENT_W, rowH, 'F');
    }

    doc.setFont('helvetica', isBreakEven ? 'bold' : 'normal');
    doc.setFontSize(8);

    const cells: string[] = [
      String(row.year),
      fmt(Math.round(row.generation), locale),
      fmt(Math.round(row.savings), locale),
      (row.cumulativeSavings >= 0 ? '+' : '') + fmt(Math.round(row.cumulativeSavings), locale),
      isBreakEven ? translations.pdf.breakEven : row.cumulativeSavings >= 0 ? translations.pdf.profit : translations.pdf.recovering,
    ];

    let cx = MARGIN + 2;
    cells.forEach((cell, ci) => {
      // Colour: net position column
      if (ci === 3) {
        doc.setTextColor(
          row.cumulativeSavings < 0 ? 200 : 22,
          row.cumulativeSavings < 0 ? 50  : 101,
          row.cumulativeSavings < 0 ? 50  : 52
        );
      } else if (ci === 4) {
        doc.setTextColor(isBreakEven ? 22 : row.cumulativeSavings >= 0 ? 34 : 120,
                         isBreakEven ? 101 : row.cumulativeSavings >= 0 ? 150 : 130,
                         isBreakEven ? 52 : row.cumulativeSavings >= 0 ? 80  : 140);
      } else {
        doc.setTextColor(50, 60, 70);
      }
      doc.text(cell, cx, y + 5);
      cx += tColW[ci];
    });

    y += rowH;
  });

  // Table summary row
  ensureSpace(10);
  doc.setFillColor(pr, pg, pb);
  doc.rect(MARGIN, y, CONTENT_W, 8, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(255, 255, 255);
  doc.text(translations.pdf.total.replace('{years}', String(inputs.systemLifetime)), MARGIN + 2, y + 5.5);
  const totalSavingsX = MARGIN + 2 + tColW[0] + tColW[1];
  doc.text(`${sym}${fmt(Math.round(results.totalSavings), locale)}`, totalSavingsX, y + 5.5);
  const netX = totalSavingsX + tColW[2];
  doc.text(
    `+${sym}${fmt(Math.round(results.netProfit), locale)}`,
    netX,
    y + 5.5
  );
  y += 12;

  // =========================================================================
  // SECTION 5 — ASSUMPTIONS SUMMARY
  // =========================================================================
  ensureSpace(55);
  sectionTitle(translations.pdf.assumptions);

  const assumptions = translations.pdf.assumptionsList.map((line) =>
    line
      .replace('{degradation}', fmt(inputs.degradationRate, locale, 2))
      .replace('{inflation}', fmt(inputs.electricityInflation, locale, 1))
      .replace('{selfConsumption}', fmt(inputs.selfConsumption, locale))
      .replace('{exported}', fmt(100 - inputs.selfConsumption, locale))
      .replace('{tariff}', `${sym}${fmt(inputs.exportTariff, locale, 3)}`)
  );

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  assumptions.forEach((line) => {
    ensureSpace(8);
    doc.setTextColor(100, 110, 120);
    doc.text(`•  ${line}`, MARGIN + 3, y, { maxWidth: CONTENT_W - 6 });
    // Estimate line height: wrapped lines add ~4.5mm each
    const wrappedLines = doc.splitTextToSize(line, CONTENT_W - 10);
    y += wrappedLines.length * 4.5 + 1.5;
  });

  // =========================================================================
  // STAMP ALL FOOTERS NOW THAT PAGE COUNT IS KNOWN
  // =========================================================================
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    drawFooter(p, totalPages);
  }

  // =========================================================================
  // SAVE
  // =========================================================================
  const date = new Date().toISOString().split('T')[0];
  const company = (settings.companyName || 'Report').replace(/\s+/g, '-');
  const customer = customerName ? `-${customerName.replace(/\s+/g, '-')}` : '';
  doc.save(`Solar-ROI-Report-${company}${customer}-${date}.pdf`);
}
