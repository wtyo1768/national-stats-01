// Taiwan by Numbers — Labour route: unemployment chart, pay cards,
// and the labour-force table.

import { SERIES, LABOUR_TABLE, EARNINGS } from '../data.js';
import { lineChart } from '../charts.js';
import { esc, fmtCell, srcLine, chartCard } from '../html.js';

export function viewLabour() {
  const earnCards = EARNINGS.map((e) =>
    `<article class="kpi"><p class="kpi-label">${esc(e.label)}</p><p class="kpi-value">${esc(e.value)}</p><p class="kpi-unit">${esc(e.note)}</p><p class="src">${esc(e.source)}, ${esc(e.year)}</p></article>`
  ).join('');
  const rows = LABOUR_TABLE.rows.map((r) =>
    `<tr>${r.map((c, i) => `<td class="${i > 0 && typeof c === 'number' ? 'num' : ''}">${fmtCell(c, LABOUR_TABLE.decimals[i])}</td>`).join('')}</tr>`
  ).join('');
  return `
  <section class="intro">
    <h1>Labour</h1>
    <p>A labour force of 12.03 million and unemployment at 3.35% — near a 25-year low — but young workers face a much tougher market.</p>
  </section>
  <section class="chart-row">
    ${chartCard('Unemployment rate', 'Annual average, % of the labour force', lineChart({ points: SERIES.unemployment.points, color: '#0e7a6b', fmt: (v) => `${v.toFixed(2)}%`, yLabel: 'Unemployment rate', ymin: 3 }), SERIES.unemployment.source, SERIES.unemployment.year)}
    <section class="card">
      <h2>What workers earn</h2>
      <p class="card-sub">Industry and services, monthly pay, 2024.</p>
      <div class="earn-list">${earnCards}</div>
      <p>The median worker earns NT$37,274 a month in regular pay — well below the NT$46,450 average, because a small number of very high earners pulls the average up.</p>
      ${srcLine('DGBAS', '2024')}
    </section>
  </section>
  <section class="card">
    <h2>Labour force by year</h2>
    <div class="table-scroll">
    <table class="data-table">
      <thead><tr>${LABOUR_TABLE.columns.map((c, i) => `<th class="${i > 0 ? 'num' : ''}">${esc(c)}</th>`).join('')}</tr></thead>
      <tbody>${rows}</tbody>
    </table>
    </div>
    ${srcLine(LABOUR_TABLE.source, LABOUR_TABLE.year)}
    <p>Youth unemployment (ages 15–29) was 7.9% in 2024 — about 2.3 times the national rate of 3.4% — and 11.6% for ages 20–24, about 3.4 times the national rate (DGBAS Manpower Survey, 2024). The labour-force participation rate was 59.3% in 2024, with 91.9% of 25–29 year olds in the labour force.</p>
  </section>`;
}
