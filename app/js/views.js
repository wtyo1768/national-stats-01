// Taiwan by Numbers — the page views.
//
// One function per hash route. Each returns an HTML string; `bindView`
// wires the controls of the view that was just rendered (metric switcher,
// year-range selector, sortable tables, table search). Every figure shown
// carries its source and year next to it.

import { META, KPIS, SERIES, AGE_STRUCTURE, EXPORT_DESTINATIONS, EXPORT_PRODUCTS, LABOUR_TABLE, CITIES, SOCIETY, EARNINGS, HIGHLIGHTS, SOURCES } from './data.js';
import { barChart, lineChart, stackedBars, hbarChart } from './charts.js';

function esc(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function srcLine(source, year) {
  return `<p class="src">Source: ${esc(source)}, ${esc(year)}</p>`;
}

function kpiCard(kpi) {
  return `<article class="kpi">
    <p class="kpi-label">${esc(kpi.label)}</p>
    <p class="kpi-value">${esc(kpi.value)}</p>
    <p class="kpi-unit">${esc(kpi.unit)}</p>
    <p class="src">${esc(kpi.source)}, ${esc(kpi.year)}</p>
  </article>`;
}

function chartCard(title, subtitle, chartHtml, source, year) {
  return `<section class="card chart-card">
    <h2>${esc(title)}</h2>
    <p class="card-sub">${esc(subtitle)}</p>
    <div class="chart">${chartHtml}</div>
    ${srcLine(source, year)}
  </section>`;
}

// ---- Overview: the dashboard the cover screenshot shows. ----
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
    ${chartCard('Consumer price inflation', 'Annual average change in the CPI', lineChart({ points: SERIES.cpi.points, color: '#c65b4e', height: 170, fmt: (v) => `${v.toFixed(1)}%`, yLabel: 'CPI inflation', ymin: -1 }), SERIES.cpi.source, SERIES.cpi.year)}
  </section>
  <section class="highlights-strip" aria-label="Latest highlights">
    <ul>${highlights}</ul>
  </section>`;
}

// ---- Population ----
export function viewPopulation() {
  const facts = [
    { label: 'Population', value: '23.36m', detail: 'Household registration', source: 'Ministry of the Interior', year: 'Apr 2025' },
    { label: 'Aged 65 and over', value: '20.1%', detail: 'Super-aged society since end-2025', source: 'Ministry of the Interior', year: 'Dec 2025' },
    { label: 'Median age', value: '45.1 years', detail: 'Female 45.5, male 43.6', source: 'CIA World Factbook', year: '2025 est.' },
    { label: 'Life expectancy', value: '81.6 years', detail: 'Female 84.7, male 78.6', source: 'CIA World Factbook', year: '2024 est.' },
  ];
  const cards = facts.map((f) =>
    `<article class="kpi"><p class="kpi-label">${esc(f.label)}</p><p class="kpi-value">${esc(f.value)}</p><p class="kpi-unit">${esc(f.detail)}</p><p class="src">${esc(f.source)}, ${esc(f.year)}</p></article>`
  ).join('');
  const cityRows = CITIES.rows.map((r) =>
    `<tr><td>${esc(r[0])}</td><td>${r[1].toFixed(2)}</td><td>${r[2].toFixed(1)}</td><td>${esc(r[3])}</td></tr>`
  ).join('');
  return `
  <section class="intro">
    <h1>Population</h1>
    <p>23.36 million people, and getting older fast: the share aged 65 and over passed one fifth at the end of 2025.</p>
  </section>
  <section class="kpi-grid four" aria-label="Population facts">${cards}</section>
  <section class="chart-row">
    ${chartCard('Population by age group', 'Share of the total population in each age band', stackedBars({ bands: AGE_STRUCTURE.bands, years: AGE_STRUCTURE.years }), AGE_STRUCTURE.source, AGE_STRUCTURE.year)}
    <section class="card">
      <h2>Where people live</h2>
      <p class="card-sub">The six special municipalities hold 69.9% of the population.</p>
      <table class="data-table compact">
        <thead><tr><th>Municipality</th><th>Population (m)</th><th>Share (%)</th><th>Region</th></tr></thead>
        <tbody>${cityRows}</tbody>
      </table>
      ${srcLine(CITIES.source, CITIES.year)}
    </section>
  </section>
  <section class="card">
    <h2>An ageing island</h2>
    <p>In 2010 one resident in ten was 65 or older. By the end of 2025 it was one in five, and the World Health Organization's threshold for a super-aged society — 20% — was crossed. Births have fallen for ten straight years, and the total fertility rate was 0.87 children per woman in 2023 (National Development Council), far below the 2.1 needed to replace the population. The National Development Council projects the population below 20 million within two decades.</p>
    ${srcLine('Ministry of the Interior; National Development Council', '2023–2025')}
  </section>`;
}

// ---- Economy ----
const ECON_METRICS = {
  gdpGrowth: { series: SERIES.gdpGrowth, kind: 'bar', color: '#0e7a6b', fmt: (v) => `${v.toFixed(2)}%` },
  gdpNominal: { series: SERIES.gdpNominal, kind: 'bar', color: '#5b7a8c', fmt: (v) => `$${v.toFixed(1)}bn` },
  gdpPerCapita: { series: SERIES.gdpPerCapita, kind: 'bar', color: '#d98e04', fmt: (v) => `$${v.toLocaleString('en-US')}` },
};

function econChart(metric, range) {
  const cfg = ECON_METRICS[metric];
  const all = cfg.series.points;
  const points = range === 'all' ? all : range === 'early' ? all.slice(0, 3) : all.slice(3);
  return barChart({ points, color: cfg.color, width: 920, height: 210, fmt: cfg.fmt, yLabel: cfg.series.label });
}

export function viewEconomy() {
  const destRows = EXPORT_DESTINATIONS.rows.map((r) => ({ name: r.name, value: r.share, color: '#0e7a6b' }));
  const prodRows = EXPORT_PRODUCTS.rows.map((r) => ({ name: r.name, value: r.value, color: '#5b7a8c' }));
  return `
  <section class="intro">
    <h1>Economy</h1>
    <p>Nominal GDP of US$801.5 billion in 2024 — the 22nd-largest economy in the world — built on semiconductors, servers and a record export year.</p>
  </section>
  <section class="card">
    <h2>Output, 2019–2024</h2>
    <p class="card-sub">Switch the measure, or narrow the years. Real growth rebounded to 5.27% in 2024 after the 2023 inventory correction.</p>
    <div class="controls" role="group" aria-label="Chart measure">
      <button class="pill active" data-metric="gdpGrowth">Real GDP growth (%)</button>
      <button class="pill" data-metric="gdpNominal">Nominal GDP (US$bn)</button>
      <button class="pill" data-metric="gdpPerCapita">GDP per capita (US$)</button>
      <span class="controls-sep"></span>
      <button class="pill active" data-range="all">2019–2024</button>
      <button class="pill" data-range="early">2019–2021</button>
      <button class="pill" data-range="late">2022–2024</button>
    </div>
    <div class="chart" id="econ-chart">${econChart('gdpGrowth', 'all')}</div>
    <p class="src" id="econ-src">Source: ${esc(SERIES.gdpGrowth.source)}, ${esc(SERIES.gdpGrowth.year)}</p>
  </section>
  <section class="chart-row">
    ${chartCard('Exports by destination', 'Share of goods exports, 2024 — total US$475.0bn', hbarChart({ rows: destRows, unit: '%' }), EXPORT_DESTINATIONS.source, EXPORT_DESTINATIONS.year)}
    ${chartCard('Exports by product group', 'Share of goods exports, 2024 — electronic components lead', hbarChart({ rows: prodRows, unit: '%' }), EXPORT_PRODUCTS.source, EXPORT_PRODUCTS.year)}
  </section>
  <section class="card">
    <h2>Trade in 2024</h2>
    <p>Exports grew 9.9% to US$475.0 billion and imports 12.2% to US$394.4 billion, both records, for total trade of US$869.4 billion. China and Hong Kong remained the largest market at 31.7% of exports — the lowest share in 23 years — while exports to the United States jumped 46.1% to a record US$111.4 billion, passing ASEAN into second place. The current-account surplus was about US$113 billion.</p>
    ${srcLine('Ministry of Finance; Central Bank', '2024')}
  </section>`;
}

// ---- Labour ----
export function viewLabour() {
  const earnCards = EARNINGS.map((e) =>
    `<article class="kpi"><p class="kpi-label">${esc(e.label)}</p><p class="kpi-value">${esc(e.value)}</p><p class="kpi-unit">${esc(e.note)}</p><p class="src">${esc(e.source)}, ${esc(e.year)}</p></article>`
  ).join('');
  const rows = LABOUR_TABLE.rows.map((r) =>
    `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`
  ).join('');
  return `
  <section class="intro">
    <h1>Labour</h1>
    <p>A labour force of 12.0 million and unemployment at 3.35% — near a 25-year low — but young workers face a much tougher market.</p>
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
    <table class="data-table">
      <thead><tr>${LABOUR_TABLE.columns.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead>
      <tbody>${rows}</tbody>
    </table>
    ${srcLine(LABOUR_TABLE.source, LABOUR_TABLE.year)}
    <p>Youth unemployment (ages 15–29) was 7.9% in 2024, and 11.6% for ages 20–24 — about 2.4 times the national rate (Ministry of Labour, 2024). The labour-force participation rate was 59.3% in 2024, with 91.9% of 25–29 year olds in the labour force.</p>
  </section>`;
}

// ---- Society ----
export function viewSociety() {
  const cards = SOCIETY.map((s) =>
    `<article class="kpi tall"><p class="kpi-label">${esc(s.label)}</p><p class="kpi-value">${esc(s.value)}</p><p class="kpi-unit">${esc(s.detail)}</p><p class="src">${esc(s.source)}, ${esc(s.year)}</p></article>`
  ).join('');
  return `
  <section class="intro">
    <h1>Society</h1>
    <p>Long-lived, highly educated, and shrinking: the numbers behind daily life in Taiwan.</p>
  </section>
  <section class="kpi-grid four" aria-label="Society facts">${cards}</section>
  <section class="card">
    <h2>Education leads the world</h2>
    <p>60% of Taiwanese aged 25–64 held a tertiary qualification at the end of 2024 — second only to Canada's 65% and far above the OECD average of 43%. Among 25–29 year olds the share reaches 81.8%. Yet the credential has not bought an easy start at work: youth unemployment runs at more than twice the national rate, and the population aged 15 and over with a college degree or above numbered 10.45 million, half of all adults.</p>
    ${srcLine('MOI / OECD; Ministry of Labour', '2024')}
  </section>
  <section class="card">
    <h2>Long lives, few births</h2>
    <p>Life expectancy reached 81.6 years in 2024 — 84.7 for women and 78.6 for men. At the same time births fell to the lowest on record, and the fertility rate of 0.87 in 2023 is among the lowest ever recorded anywhere. The two trends together are why the 65-and-over share rose from 10.7% in 2010 to 20.1% in 2025.</p>
    ${srcLine('CIA World Factbook; National Development Council', '2023–2024')}
  </section>`;
}

// ---- Tables ----
const TABLE_DATASETS = {
  economy: {
    name: 'Economy by year',
    source: 'DGBAS / IMF', year: '2019–2025',
    columns: ['Year', 'Real GDP growth (%)', 'Nominal GDP (US$bn)', 'CPI (% y/y)', 'Unemployment (%)'],
    rows: [
      [2019, 3.06, 613.5, 0.6, 3.73],
      [2020, 3.42, 676.9, -0.2, 3.85],
      [2021, 6.72, 777.1, 2.0, 3.95],
      [2022, 2.68, 765.5, 2.9, 3.67],
      [2023, 1.08, 757.3, 2.5, 3.48],
      [2024, 5.27, 801.5, 2.2, 3.38],
      [2025, 8.68, 920.6, 1.7, 3.35],
    ],
    note: '2025 GDP growth is the DGBAS preliminary estimate; nominal GDP 2025 is the IMF estimate.',
  },
  labour: {
    name: 'Labour force by year',
    source: 'DGBAS', year: '2019–2025',
    columns: LABOUR_TABLE.columns,
    rows: LABOUR_TABLE.rows,
    note: 'Annual averages; figures exclude Kinmen and Lienchiang counties.',
  },
  age: {
    name: 'Population by age group',
    source: 'MOI; CIA World Factbook (2024)', year: '2010–2025',
    columns: ['Year', 'Aged 0–14 (%)', 'Aged 15–64 (%)', 'Aged 65+ (%)'],
    rows: AGE_STRUCTURE.years.map((y, i) => [y, AGE_STRUCTURE.bands[0].values[i], AGE_STRUCTURE.bands[1].values[i], AGE_STRUCTURE.bands[2].values[i]]),
    note: 'Shares of the total population, in percent.',
  },
  exports: {
    name: 'Exports by destination, 2024',
    source: 'Ministry of Finance', year: '2024',
    columns: ['Destination', 'Value (US$bn)', 'Share (%)'],
    rows: EXPORT_DESTINATIONS.rows.map((r) => [r.name, r.value, r.share]),
    note: 'Total exports of goods in 2024: US$475.0 billion.',
  },
  cities: {
    name: 'Six special municipalities',
    source: 'Ministry of the Interior', year: 'Jan 2026',
    columns: CITIES.columns,
    rows: CITIES.rows,
    note: 'Registered population; the six municipalities hold 69.9% of Taiwan’s population.',
  },
};

export function viewTables() {
  const options = Object.entries(TABLE_DATASETS).map(([key, d]) =>
    `<option value="${key}">${esc(d.name)}</option>`
  ).join('');
  return `
  <section class="intro">
    <h1>Data tables</h1>
    <p>Every series on this site, in one place. Pick a table, search it, or click a column header to sort it.</p>
  </section>
  <section class="card">
    <div class="controls table-controls">
      <label for="dataset">Table</label>
      <select id="dataset" name="dataset">${options}</select>
      <label for="table-search">Search</label>
      <input id="table-search" name="table-search" type="search" placeholder="Type to filter rows…" autocomplete="off">
    </div>
    <div id="table-wrap"></div>
    <p class="src" id="table-src"></p>
    <p id="table-note" class="card-sub"></p>
    <p id="table-count" class="card-sub" aria-live="polite"></p>
  </section>
  <section class="kpi-grid four" aria-label="At a glance">
    <article class="kpi"><p class="kpi-label">Labour force</p><p class="kpi-value">12.03m</p><p class="kpi-unit">people, annual average</p><p class="src">DGBAS, 2025</p></article>
    <article class="kpi"><p class="kpi-label">Aged 65 and over</p><p class="kpi-value">20.1%</p><p class="kpi-unit">of the population</p><p class="src">Ministry of the Interior, Dec 2025</p></article>
    <article class="kpi"><p class="kpi-label">Exports of goods</p><p class="kpi-value">US$475.0bn</p><p class="kpi-unit">record high</p><p class="src">Ministry of Finance, 2024</p></article>
    <article class="kpi"><p class="kpi-label">Six municipalities</p><p class="kpi-value">69.9%</p><p class="kpi-unit">of the population</p><p class="src">Ministry of the Interior, Jan 2026</p></article>
  </section>`;
}

// ---- Sources ----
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
    <table class="data-table">
      <thead><tr><th>Publisher</th><th>What it covers</th><th>Years</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
  </section>
  <section class="card">
    <h2>Method</h2>
    <ul class="method-list">
      <li><strong>As published.</strong> Figures are shown exactly as the agency published them. A later revision may change a number — the 2024 real GDP growth of 5.27% is from the DGBAS table of February 2026, for example.</li>
      <li><strong>Annual averages.</strong> Unemployment, CPI and earnings are annual averages unless a month is named. GDP growth is the year-on-year change in real (chained 2021 dollars) GDP.</li>
      <li><strong>Household registration.</strong> Population counts are the Ministry of the Interior's household-registration figures, not census estimates; they exclude Taiwanese living abroad who have not registered.</li>
      <li><strong>Rounding.</strong> Shares are shown to one decimal place and may not add to exactly 100%.</li>
      <li><strong>Currency.</strong> US-dollar GDP figures use the IMF World Economic Outlook conversion; NT$ figures are the DGBAS originals.</li>
      <li><strong>No network.</strong> This site loads nothing from the internet: every figure, chart and style is a file inside the site itself.</li>
    </ul>
    <p class="src">Compiled ${esc(META.updated)} · ${esc(META.note)}</p>
  </section>`;
}

export const VIEWS = {
  '/': { title: 'Taiwan by Numbers', render: viewOverview },
  '/population': { title: 'Population | Taiwan by Numbers', render: viewPopulation },
  '/economy': { title: 'Economy | Taiwan by Numbers', render: viewEconomy },
  '/labour': { title: 'Labour | Taiwan by Numbers', render: viewLabour },
  '/society': { title: 'Society | Taiwan by Numbers', render: viewSociety },
  '/tables': { title: 'Data tables | Taiwan by Numbers', render: viewTables },
  '/sources': { title: 'Sources & method | Taiwan by Numbers', render: viewSources },
};

// ---- Controls: wired by app.js after each render. ----

function sortValue(cell) {
  const text = cell.textContent.trim().replace(/,/g, '');
  const num = parseFloat(text);
  return Number.isNaN(num) ? text.toLowerCase() : num;
}

function renderDataset(key) {
  const d = TABLE_DATASETS[key];
  const wrap = document.getElementById('table-wrap');
  const head = d.columns.map((c, i) => `<th data-col="${i}" data-dir="-1" tabindex="0" aria-sort="none" aria-label="Sort by ${esc(c)}">${esc(c)} <span class="sort-arrow"></span></th>`).join('');
  const body = d.rows.map((r) =>
    `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`
  ).join('');
  wrap.innerHTML = `<table class="data-table sortable"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`;
  document.getElementById('table-src').textContent = `Source: ${d.source}, ${d.year}`;
  document.getElementById('table-note').textContent = d.note;
  updateTableCount();
  const search = document.getElementById('table-search');
  if (search && search.value) filterTable(search.value);
}

function updateTableCount() {
  const wrap = document.getElementById('table-wrap');
  const count = document.getElementById('table-count');
  if (!wrap || !count) return;
  const total = wrap.querySelectorAll('tbody tr').length;
  const shown = [...wrap.querySelectorAll('tbody tr')].filter((r) => r.style.display !== 'none').length;
  count.textContent = shown === 0 ? 'No rows match your search.' : `Showing ${shown} of ${total} rows.`;
}

function filterTable(query) {
  const wrap = document.getElementById('table-wrap');
  if (!wrap) return;
  const q = query.trim().toLowerCase();
  wrap.querySelectorAll('tbody tr').forEach((row) => {
    row.style.display = !q || row.textContent.toLowerCase().includes(q) ? '' : 'none';
  });
  updateTableCount();
}

export function bindView(route) {
  // Economy page: metric switcher and year-range selector.
  if (route === '/economy') {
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

  // Tables page: dataset selector, search, click-to-sort headers.
  if (route === '/tables') {
    const select = document.getElementById('dataset');
    const search = document.getElementById('table-search');
    renderDataset(select.value);
    select.addEventListener('change', () => {
      search.value = '';
      renderDataset(select.value);
    });
    search.addEventListener('input', () => filterTable(search.value));
    document.getElementById('table-wrap').addEventListener('keydown', (event) => {
      if ((event.key !== 'Enter' && event.key !== ' ') || !event.target.closest('th[data-col]')) return;
      event.preventDefault();
      event.target.closest('th[data-col]').click();
    });
    document.getElementById('table-wrap').addEventListener('click', (event) => {
      const th = event.target.closest('th[data-col]');
      if (!th) return;
      const table = th.closest('table');
      const col = Number(th.dataset.col);
      const dir = Number(th.dataset.dir) * -1;
      table.querySelectorAll('th').forEach((h) => { h.dataset.dir = '-1'; h.querySelector('.sort-arrow').textContent = ''; h.setAttribute('aria-sort', 'none'); });
      th.dataset.dir = String(dir);
      th.setAttribute('aria-sort', dir === 1 ? 'ascending' : 'descending');
      th.querySelector('.sort-arrow').textContent = dir === 1 ? ' ▲' : ' ▼';
      const tbody = table.querySelector('tbody');
      const rows = [...tbody.querySelectorAll('tr')];
      rows.sort((a, b) => {
        const va = sortValue(a.cells[col]);
        const vb = sortValue(b.cells[col]);
        if (typeof va === 'number' && typeof vb === 'number') return (va - vb) * dir;
        return String(va).localeCompare(String(vb)) * dir;
      });
      rows.forEach((r) => tbody.appendChild(r));
    });
  }
}
