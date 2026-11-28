// Taiwan by Numbers — the Data tables page controls.
//
// Sort, search and CSV download for the table explorer. Wired by
// bindTables() after the tables view is rendered; the datasets live in
// data.js (TABLE_DATASETS) so the rows are never typed twice.

import { TABLE_DATASETS } from './data.js';
import { esc, fmtCell } from './html.js';

function sortValue(cell) {
  const text = cell.textContent.trim().replace(/,/g, '');
  const num = parseFloat(text);
  return Number.isNaN(num) ? text.toLowerCase() : num;
}

function renderDataset(key) {
  const d = TABLE_DATASETS[key];
  const wrap = document.getElementById('table-wrap');
  const head = d.columns.map((c, i) => `<th data-col="${i}" data-dir="-1" tabindex="0" aria-sort="none" aria-label="Sort by ${esc(c)}" class="${i > 0 ? 'num' : ''}">${esc(c)} <span class="sort-arrow idle"> ↕</span></th>`).join('');
  const body = d.rows.map((r) =>
    `<tr>${r.map((c, i) => `<td class="${i > 0 && typeof c === 'number' ? 'num' : ''}">${fmtCell(c, d.decimals ? d.decimals[i] : undefined)}</td>`).join('')}</tr>`
  ).join('');
  wrap.innerHTML = `<table class="data-table sortable"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`;
  document.getElementById('table-src').textContent = `Source: ${d.source}, ${d.year}`;
  document.getElementById('table-note').textContent = d.note;
  updateTableCount();
  const glance = document.getElementById('glance');
  if (glance && d.glance) {
    glance.innerHTML = d.glance.map((g) =>
      `<article class="kpi"><p class="kpi-label">${esc(g.label)}</p><p class="kpi-value">${esc(g.value)}</p><p class="kpi-unit">${esc(g.unit)}</p><p class="src">${esc(g.source)}</p></article>`
    ).join('');
  }
  const search = document.getElementById('table-search');
  if (search && search.value) filterTable(search.value);
}

function downloadCsv() {
  const select = document.getElementById('dataset');
  const key = select ? select.value : 'economy';
  const d = TABLE_DATASETS[key];
  const table = document.querySelector('#table-wrap table');
  if (!table) return;
  const csvCell = (text) => {
    const s = String(text);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const lines = [];
  lines.push(d.columns.map(csvCell).join(','));
  [...table.querySelectorAll('tbody tr')]
    .filter((row) => row.style.display !== 'none')
    .forEach((row) => {
      lines.push([...row.cells].map((cell) => csvCell(cell.textContent.trim())).join(','));
    });
  const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `taiwan-by-numbers-${key}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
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

// Wire the tables page after it is rendered: dataset selector, search,
// click-to-sort headers (keyboard: Enter/Space on a header), CSV download.
export function bindTables() {
  const select = document.getElementById('dataset');
  const search = document.getElementById('table-search');
  renderDataset(select.value);
  select.addEventListener('change', () => {
    search.value = '';
    renderDataset(select.value);
  });
  search.addEventListener('input', () => filterTable(search.value));
  document.getElementById('download-csv').addEventListener('click', downloadCsv);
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
    table.querySelectorAll('th').forEach((h) => { h.dataset.dir = '-1'; h.querySelector('.sort-arrow').textContent = ' ↕'; h.querySelector('.sort-arrow').classList.add('idle'); h.setAttribute('aria-sort', 'none'); });
    th.dataset.dir = String(dir);
    th.setAttribute('aria-sort', dir === 1 ? 'ascending' : 'descending');
    th.querySelector('.sort-arrow').textContent = dir === 1 ? ' ▲' : ' ▼';
    th.querySelector('.sort-arrow').classList.remove('idle');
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
