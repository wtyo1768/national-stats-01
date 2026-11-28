// Taiwan by Numbers — hand-rolled SVG charts.
//
// No chart library: every chart is a small SVG string built from a series,
// which keeps the first load small and the site working offline. Each
// builder returns a complete <svg> with labelled axes, gridlines and
// value labels, so the charts read on their own in a screenshot.

import { esc } from './html.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

// Nice round step for an axis: 1, 2 or 5 times a power of ten.
function niceStep(range, targetSteps) {
  const raw = range / targetSteps;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const norm = raw / mag;
  const step = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  return step * mag;
}

function axisTicks(min, max, targetSteps = 4) {
  const step = niceStep(max - min || 1, targetSteps);
  const lo = Math.floor(min / step) * step;
  const hi = Math.ceil(max / step) * step;
  const ticks = [];
  for (let v = lo; v <= hi + step * 0.001; v += step) ticks.push(Math.round(v * 100) / 100);
  return { ticks, lo, hi };
}

function gridlines(ticks, lo, hi, width, height, padL, padT, padB, fmt) {
  return ticks
    .map((t) => {
      const y = padT + (1 - (t - lo) / (hi - lo)) * (height - padT - padB);
      return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${width - 8}" y2="${y.toFixed(1)}" stroke="#e3ddd0" stroke-width="1"/>` +
        `<text x="${padL - 6}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#6b7280">${esc(fmt(t))}</text>`;
    })
    .join('');
}

// Vertical bar chart with a value label above every bar.
// `padL` is the left padding for the Y-axis labels; when omitted it is
// sized from the longest tick label, because the labels are right-aligned
// at x = padL - 6 and a fixed 44px clips "$1000.0bn" (nominal GDP) and
// "$40,000" (GDP per capita). 7.5px/char covers the widest system sans
// at 11px, plus a 10px gap.
export function barChart({ points, color = '#0e7a6b', width = 560, height = 250, fmt = (v) => `${v}%`, yLabel = '', padL = null }) {
  const padR = 10, padT = 26, padB = 26;
  const values = points.map((p) => p[1]);
  const max = Math.max(...values, 0);
  const min = Math.min(...values, 0);
  const { ticks, lo, hi } = axisTicks(min, max);
  const pad = padL ?? Math.max(44, Math.ceil(Math.max(...ticks.map((t) => fmt(t).length)) * 7.5 + 10));
  const plotW = width - pad - padR;
  const plotH = height - padT - padB;
  const slot = plotW / points.length;
  const barW = Math.min(44, slot * 0.62);
  const y = (v) => padT + (1 - (v - lo) / (hi - lo)) * plotH;
  const zeroY = y(0);
  const bars = points.map(([year, v], i) => {
    const x = pad + slot * i + (slot - barW) / 2;
    const top = Math.min(y(v), zeroY);
    const h = Math.max(1, Math.abs(y(v) - zeroY));
    return `<rect x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${color}"/>` +
      `<text x="${(x + barW / 2).toFixed(1)}" y="${(top - 6).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="#1c2420" style="paint-order:stroke;stroke:#fff;stroke-width:3px;stroke-linejoin:round">${esc(fmt(v))}</text>` +
      `<text x="${(x + barW / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#6b7280">${year}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="${esc(yLabel)} bar chart" xmlns="${SVG_NS}">` +
    gridlines(ticks, lo, hi, width, height, pad, padT, padB, fmt) +
    `<line x1="${pad}" y1="${zeroY.toFixed(1)}" x2="${width - padR}" y2="${zeroY.toFixed(1)}" stroke="#9aa3a7" stroke-width="1"/>` +
    bars + `</svg>`;
}

// Line chart with dots and a value label above every point.
// The first label is left-anchored and the last right-anchored so neither
// collides with the Y axis or the right edge; every value label carries a
// white halo (paint-order stroke) so the line never shows through the text.
// Pass ymin+ymax together for a fixed range (no auto padding).
export function lineChart({ points, color = '#0e7a6b', width = 560, height = 250, fmt = (v) => `${v}%`, yLabel = '', ymin = null, ymax = null, padL = 44 }) {
  const padR = 16, padT = 26, padB = 26;
  const values = points.map((p) => p[1]);
  let min = ymin !== null ? ymin : Math.min(...values);
  let max = ymax !== null ? ymax : Math.max(...values);
  if (min === max) { min -= 1; max += 1; }
  const fixed = ymin !== null && ymax !== null;
  const pad = fixed ? 0 : (max - min) * 0.15;
  const { ticks, lo, hi } = axisTicks(min - pad, max + pad);
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const x = (i) => padL + (plotW * i) / (points.length - 1);
  const y = (v) => padT + (1 - (v - lo) / (hi - lo)) * plotH;
  const line = points.map(([_, v], i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const area = `${line} L${x(points.length - 1).toFixed(1)},${(padT + plotH).toFixed(1)} L${x(0).toFixed(1)},${(padT + plotH).toFixed(1)} Z`;
  const halo = ' style="paint-order:stroke;stroke:#fff;stroke-width:3px;stroke-linejoin:round"';
  const dots = points.map(([year, v], i) => {
    const isFirst = i === 0;
    const isLast = i === points.length - 1;
    const anchor = isFirst ? 'start' : isLast ? 'end' : 'middle';
    const lx = isFirst ? x(i) + 8 : isLast ? x(i) - 8 : x(i);
    return `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="4" fill="#fff" stroke="${color}" stroke-width="2.5"/>` +
    `<text x="${lx.toFixed(1)}" y="${(y(v) - 10).toFixed(1)}" text-anchor="${anchor}" font-size="12" font-weight="700" fill="#1c2420"${halo}>${esc(fmt(v))}</text>` +
    `<text x="${x(i).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#6b7280">${year}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="${esc(yLabel)} line chart" xmlns="${SVG_NS}">` +
    gridlines(ticks, lo, hi, width, height, padL, padT, padB, fmt) +
    `<path d="${area}" fill="${color}" opacity="0.08"/>` +
    `<path d="${line}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>` +
    dots + `</svg>`;
}

// 100% stacked bars: one bar per year, each band a share of the whole.
// The legend sits above the chart (it used to float between the bars and
// the year axis). Segment labels print inside any band tall enough for
// 11px type (13px); every band in the data clears that, so all 15 show.
export function stackedBars({ bands, years, width = 560, height = 250 }) {
  const padL = 8, padR = 8, padT = 34, padB = 30;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const slot = plotW / years.length;
  const barW = Math.min(72, slot * 0.58);
  const barH = plotH;
  const bars = years.map((year, i) => {
    const x = padL + slot * i + (slot - barW) / 2;
    let yOff = padT;
    const segs = bands.map((band) => {
      const v = band.values[i];
      const h = (v / 100) * barH;
      const rect = `<rect x="${x.toFixed(1)}" y="${yOff.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" fill="${band.color}"/>`;
      const label = h > 13
        ? `<text x="${(x + barW / 2).toFixed(1)}" y="${(yOff + h / 2 + 4).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">${v.toFixed(1)}%</text>`
        : '';
      yOff += h;
      return rect + label;
    }).join('');
    return segs + `<text x="${(x + barW / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#6b7280">${year}</text>`;
  }).join('');
  const legend = bands.map((band, i) =>
    `<rect x="${(padL + i * 150).toFixed(1)}" y="8" width="12" height="12" rx="2" fill="${band.color}"/>` +
    `<text x="${(padL + i * 150 + 17).toFixed(1)}" y="18" font-size="11" fill="#374151">${esc(band.name)}</text>`
  ).join('');
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Population by age group, stacked bars" xmlns="${SVG_NS}">` +
    legend + bars + `</svg>`;
}

// Horizontal bars, one row per item, value at the end of the bar.
// `maxScale` fixes the denominator for every chart that shares it, so two
// charts on one page are comparable (31.7% must look shorter than 37.3%);
// a row's `amount` (US$bn) is printed beside its share.
export function hbarChart({ rows, unit = '%', width = 640, rowH = 34, fmt = null, color = '#0e7a6b', maxScale = null }) {
  // Size the label column from the longest row name (12px type, 7.2px/char
  // covers the widest system sans) so "ICT and audiovisual products" is
  // never clipped on non-macOS fonts.
  const padL = Math.max(120, Math.ceil(Math.max(...rows.map((r) => r.name.length)) * 7.2) + 12), padR = 140, padT = 8;
  const height = padT + rows.length * rowH + 6;
  const max = maxScale !== null ? maxScale : Math.max(...rows.map((r) => r.value));
  const plotW = width - padL - padR;
  const format = fmt ?? ((v) => `${v.toFixed(1)}${unit}`);
  const bars = rows.map((row, i) => {
    const y = padT + i * rowH;
    const w = Math.max(2, (row.value / max) * plotW);
    const valueText = row.amount !== undefined && row.amount !== null
      ? `${format(row.value)} · $${row.amount.toFixed(1)}bn`
      : format(row.value);
    return `<text x="${padL - 8}" y="${(y + rowH / 2 + 4).toFixed(1)}" text-anchor="end" font-size="12" fill="#1c2420">${esc(row.name)}</text>` +
      `<rect x="${padL}" y="${(y + 6).toFixed(1)}" width="${w.toFixed(1)}" height="${(rowH - 12).toFixed(1)}" rx="3" fill="${row.color ?? color}"/>` +
      `<text x="${(padL + w + 6).toFixed(1)}" y="${(y + rowH / 2 + 4).toFixed(1)}" font-size="12" font-weight="700" fill="#1c2420">${esc(valueText)}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Horizontal bar chart" xmlns="${SVG_NS}">${bars}</svg>`;
}
