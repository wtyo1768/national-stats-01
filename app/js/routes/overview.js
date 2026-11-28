// Taiwan by Numbers — Overview route: the dashboard the cover
// screenshot shows. Headline KPIs, the two headline charts, highlights.

import { META, KPIS, SERIES, HIGHLIGHTS } from '../data.js';
import { barChart, lineChart } from '../charts.js';
import { esc, kpiCard, chartCard } from '../html.js';

export function viewOverview() {
  const cards = KPIS.map(kpiCard).join('');
  const highlights = HIGHLIGHTS.map((h) =>
    `<li><strong>${esc(h.text)}</strong> <span class="src-inline">${esc(h.source)}, ${esc(h.year)}</span></li>`
  ).join('');
  return `
  <section class="intro">
    <h1>Taiwan, in numbers</h1>
    <p>Population, the economy, work and daily life — the official figures, with the source and year beside every number. Updated ${esc(META.updated)}.</p>
  </section>
  <section class="kpi-grid" aria-label="Headline indicators">${cards}</section>
  <section class="chart-row">
    ${chartCard('Real GDP growth', 'Annual change in GDP at constant prices', barChart({ points: SERIES.gdpGrowth.points, color: '#0e7a6b', height: 170, fmt: (v) => `${v.toFixed(2)}%`, yLabel: 'Real GDP growth' }), SERIES.gdpGrowth.source, SERIES.gdpGrowth.year)}
    ${chartCard('Consumer price inflation', 'Annual average change in the CPI', lineChart({ points: SERIES.cpi.points, color: '#c65b4e', height: 170, fmt: (v) => `${v.toFixed(2)}%`, yLabel: 'CPI inflation', ymin: -1, ymax: 4, padL: 56 }), SERIES.cpi.source, SERIES.cpi.year)}
  </section>
  <section class="highlights-strip" aria-label="Latest highlights">
    <ul>${highlights}</ul>
  </section>`;
}
