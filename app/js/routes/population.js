// Taiwan by Numbers — Population route: age structure, the six
// municipalities, and the ageing-island explainer.

import { AGE_STRUCTURE, CITIES, POPULATION_FACTS } from '../data.js';
import { stackedBars } from '../charts.js';
import { esc, srcLine, chartCard } from '../html.js';

export function viewPopulation() {
  const cards = POPULATION_FACTS.map((f) =>
    `<article class="kpi"><p class="kpi-label">${esc(f.label)}</p><p class="kpi-value">${esc(f.value)}</p><p class="kpi-unit">${esc(f.detail)}</p><p class="src">${esc(f.source)}, ${esc(f.year)}</p></article>`
  ).join('');
  const cityRows = CITIES.rows.map((r) =>
    `<tr><td>${esc(r[0])}</td><td class="num">${r[1].toFixed(2)}</td><td class="num">${r[2].toFixed(1)}</td><td>${esc(r[3])}</td></tr>`
  ).join('');
  // The header comes from CITIES.columns, with the same right alignment
  // (class="num") as the numeric body cells.
  const cityHead = CITIES.columns.map((c, i) => `<th class="${i === 1 || i === 2 ? 'num' : ''}">${esc(c)}</th>`).join('');
  return `
  <section class="intro">
    <h1>Population</h1>
    <p>23.30 million people, and getting older fast: the share aged 65 and over passed one fifth at the end of 2025.</p>
  </section>
  <section class="kpi-grid four" aria-label="Population facts">${cards}</section>
  <section class="chart-row">
    ${chartCard('Population by age group', 'Share of the total population in each age band', stackedBars({ bands: AGE_STRUCTURE.bands, years: AGE_STRUCTURE.years }), AGE_STRUCTURE.source, AGE_STRUCTURE.year)}
    <section class="card">
      <h2>Where people live</h2>
      <p class="card-sub">The six special municipalities hold 69.9% of the population.</p>
      <div class="table-scroll">
      <table class="data-table compact">
        <thead><tr>${cityHead}</tr></thead>
        <tbody>${cityRows}</tbody>
      </table>
      </div>
      ${srcLine(CITIES.source, CITIES.year)}
    </section>
  </section>
  <section class="card">
    <h2>An ageing island</h2>
    <p>In 2010 one resident in ten was 65 or older. By the end of 2025 it was one in five, and the World Health Organization's threshold for a super-aged society — 20% — was crossed. Births have fallen for ten straight years, and the total fertility rate was 0.87 children per woman in 2023 (National Development Council), far below the 2.1 needed to replace the population. The National Development Council projects the population below 20 million within two decades.</p>
    ${srcLine('Ministry of the Interior; National Development Council', '2023–2025')}
  </section>`;
}
