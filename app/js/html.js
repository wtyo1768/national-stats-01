// Taiwan by Numbers — shared HTML helpers.
//
// The small builders every view uses: escaping, table cells, source lines
// and the two card wrappers. Kept in one place so charts.js and views.js
// do not each define their own esc().

export function esc(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Format a table cell: numbers print with their column's decimals, so
// 12.00 does not show up as a bare "12" and 2.0 does not show as "2".
// Column 0 is the row label and is never right-aligned.
export function fmtCell(value, decimals) {
  if (typeof value === 'number' && typeof decimals === 'number') return value.toFixed(decimals);
  return esc(value);
}

export function srcLine(source, year) {
  return `<p class="src">Source: ${esc(source)}, ${esc(year)}</p>`;
}

export function kpiCard(kpi) {
  return `<article class="kpi">
    <p class="kpi-label">${esc(kpi.label)}</p>
    <p class="kpi-value">${esc(kpi.value)}</p>
    <p class="kpi-unit">${esc(kpi.unit)}</p>
    <p class="src">${esc(kpi.source)}, ${esc(kpi.year)}</p>
  </article>`;
}

export function chartCard(title, subtitle, chartHtml, source, year) {
  return `<section class="card chart-card">
    <h2>${esc(title)}</h2>
    <p class="card-sub">${esc(subtitle)}</p>
    <div class="chart">${chartHtml}</div>
    ${srcLine(source, year)}
  </section>`;
}
