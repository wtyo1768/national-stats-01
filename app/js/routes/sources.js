// Taiwan by Numbers — Sources & method route: the full source list
// and how the numbers were handled.

import { META, SOURCES } from '../data.js';
import { esc } from '../html.js';

export function viewSources() {
  const rows = SOURCES.map((s) =>
    `<tr><td>${esc(s.publisher)}</td><td>${esc(s.covers)}</td><td>${esc(s.year)}</td></tr>`
  ).join('');
  return `
  <section class="intro">
    <h1>Sources &amp; method</h1>
    <p>Every figure on this site names its publisher and year where it appears. This page lists them all, and how the numbers were handled.</p>
  </section>
  <section class="card">
    <h2>Sources</h2>
    <div class="table-scroll">
    <table class="data-table">
      <thead><tr><th>Publisher</th><th>What it covers</th><th>Years</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    </div>
  </section>
  <section class="card">
    <h2>Method</h2>
    <ul class="method-list">
      <li><strong>As published.</strong> Figures are shown exactly as the agency published them. A later revision may change a number — the 2024 real GDP growth of 5.29% is from the DGBAS annual revision of November 2026, for example.</li>
      <li><strong>Annual averages.</strong> Unemployment, CPI and earnings are annual averages unless a month is named. GDP growth is the year-on-year change in real (chained 2021 dollars) GDP.</li>
      <li><strong>Household registration.</strong> Population counts are the Ministry of the Interior's household-registration figures, not census estimates; they exclude Taiwanese living abroad who have not registered.</li>
      <li><strong>Rounding.</strong> Shares are shown to one decimal place and may not add to exactly 100%. Consumer prices and GDP growth are shown to two decimals, as published.</li>
      <li><strong>Currency.</strong> US-dollar GDP figures use the IMF World Economic Outlook conversion; NT$ figures are the DGBAS originals.</li>
      <li><strong>No network.</strong> This site loads nothing from the internet: every figure, chart and style is a file inside the site itself.</li>
    </ul>
    <p class="src">Compiled ${esc(META.updated)} · ${esc(META.note)}</p>
  </section>`;
}
