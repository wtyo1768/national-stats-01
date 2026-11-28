// Taiwan by Numbers — Data tables route: the table explorer shell.
// The dataset rendering, sorting, search and CSV live in table-controls.js.

import { TABLE_DATASETS } from '../data.js';
import { esc } from '../html.js';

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
      <button class="btn csv-btn" id="download-csv" type="button">Download CSV</button>
    </div>
    <div id="table-wrap"></div>
    <p class="src" id="table-src"></p>
    <p id="table-note" class="card-sub"></p>
    <p id="table-count" class="card-sub" aria-live="polite"></p>
  </section>
  <section class="kpi-grid four" id="glance" aria-label="At a glance"></section>`;
}
