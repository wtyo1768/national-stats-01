// Taiwan by Numbers — Economy route: the output chart with its measure
// and period switcher, the two export breakdowns, and the trade story.

import { SERIES, EXPORT_DESTINATIONS, EXPORT_PRODUCTS } from '../data.js';
import { barChart, hbarChart } from '../charts.js';
import { esc, srcLine, chartCard } from '../html.js';

const ECON_METRICS = {
  gdpGrowth: { series: SERIES.gdpGrowth, color: '#0e7a6b', fmt: (v) => `${v.toFixed(2)}%` },
  gdpNominal: { series: SERIES.gdpNominal, color: '#5b7a8c', fmt: (v) => `$${v.toFixed(1)}bn` },
  gdpPerCapita: { series: SERIES.gdpPerCapita, color: '#d98e04', fmt: (v) => `$${v.toLocaleString('en-US')}` },
};

function econChart(metric, range) {
  const cfg = ECON_METRICS[metric];
  const all = cfg.series.points;
  const points = range === 'all' ? all : range === 'early' ? all.slice(0, 3) : all.slice(3);
  return barChart({ points, color: cfg.color, width: 920, height: 210, fmt: cfg.fmt, yLabel: cfg.series.label });
}

export function viewEconomy() {
  const destRows = EXPORT_DESTINATIONS.rows.map((r) => ({ name: r.name, value: r.share, amount: r.value, color: '#0e7a6b' }));
  const prodRows = EXPORT_PRODUCTS.rows.map((r) => ({ name: r.name, value: r.value, amount: r.amount, color: '#5b7a8c' }));
  return `
  <section class="intro">
    <h1>Economy</h1>
    <p>Nominal GDP of US$920.6 billion in 2025 — the 22nd-largest economy in the world (IMF World Economic Outlook, October 2026) — built on semiconductors, servers and record exports.</p>
  </section>
  <section class="card">
    <h2>Output, 2019–2025</h2>
    <p class="card-sub">Switch the measure, or narrow the years. Real growth reached 8.94% in 2025, up from 5.29% in 2024 after the 2023 inventory correction.</p>
    <div class="controls" role="group" aria-label="Chart measure">
      <span class="controls-label" id="measure-label">Measure</span>
      <div class="controls-group" role="group" aria-labelledby="measure-label">
        <button class="pill active" data-metric="gdpGrowth">Real GDP growth (%)</button>
        <button class="pill" data-metric="gdpNominal">Nominal GDP (US$bn)</button>
        <button class="pill" data-metric="gdpPerCapita">GDP per capita (US$)</button>
      </div>
      <span class="controls-sep" aria-hidden="true"></span>
      <span class="controls-label" id="period-label">Period</span>
      <div class="controls-group" role="group" aria-labelledby="period-label">
        <button class="pill active" data-range="all">2019–2025</button>
        <button class="pill" data-range="early">2019–2021</button>
        <button class="pill" data-range="late">2022–2025</button>
      </div>
    </div>
    <div class="chart" id="econ-chart">${econChart('gdpGrowth', 'all')}</div>
    <p class="src" id="econ-src">Source: ${esc(SERIES.gdpGrowth.source)}, ${esc(SERIES.gdpGrowth.year)}</p>
  </section>
  <section class="chart-row">
    ${chartCard('Exports by destination', `Share of goods exports, ${EXPORT_DESTINATIONS.year} — total US$${EXPORT_DESTINATIONS.total.toFixed(1)}bn`, hbarChart({ rows: destRows, unit: '%', maxScale: 40 }), EXPORT_DESTINATIONS.source, EXPORT_DESTINATIONS.year)}
    ${chartCard('Exports by product group', `Share of goods exports, ${EXPORT_PRODUCTS.year} — total US$${EXPORT_PRODUCTS.total.toFixed(1)}bn; ICT products lead`, hbarChart({ rows: prodRows, unit: '%', maxScale: 40 }), EXPORT_PRODUCTS.source, EXPORT_PRODUCTS.year)}
  </section>
  <section class="card">
    <h2>Trade in 2025</h2>
    <p>In 2025 exports jumped 34.9% to a record US$640.8 billion, and the United States overtook China and Hong Kong as the largest market — 30.9% of exports (US$198.3bn) against 26.6% (US$170.5bn) — for the first time since 2000. Exports to ASEAN reached a record US$119.0 billion (18.6%). The year before, exports had grown 9.9% to US$475.0 billion and imports 12.2% to US$394.4 billion — both the second-highest on record, after 2022 — for total trade of US$869.4 billion. China and Hong Kong were then still the largest market at 31.7% of exports, while exports to the United States jumped 46.1% to a record US$111.4 billion, passing ASEAN into second place. The 2024 current-account surplus was about US$113 billion.</p>
    ${srcLine('Ministry of Finance; Central Bank', '2024–2025')}
  </section>`;
}

// Wire the economy page after it is rendered: metric switcher and
// year-range selector. Called by views.js bindView().
export function bindEconomy() {
  let metric = 'gdpGrowth';
  let range = 'all';
  const chart = document.getElementById('econ-chart');
  const src = document.getElementById('econ-src');
  const redraw = () => {
    chart.innerHTML = econChart(metric, range);
    const cfg = ECON_METRICS[metric];
    src.textContent = `Source: ${cfg.series.source}, ${cfg.series.year}`;
  };
  document.querySelectorAll('[data-metric]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-metric]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      metric = btn.dataset.metric;
      redraw();
    });
  });
  document.querySelectorAll('[data-range]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-range]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      range = btn.dataset.range;
      redraw();
    });
  });
}
