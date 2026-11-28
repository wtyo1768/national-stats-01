// Taiwan by Numbers — Society route: the fact cards plus the two
// explainers (education, longevity and low fertility).

import { SOCIETY } from '../data.js';
import { esc, srcLine } from '../html.js';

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
    <p>60% of Taiwanese aged 25–64 held a tertiary qualification at the end of 2024 — second only to Canada's 65% and far above the OECD average of 43%. Among 25–29 year olds the share reaches 81.8%. Yet the credential has not bought an easy start at work: youth unemployment runs at more than twice the national rate, and the population aged 15 and over with a college degree or above numbered 10.45 million at the end of 2024, half of all adults.</p>
    ${srcLine('MOI / OECD; DGBAS', '2024')}
  </section>
  <section class="card">
    <h2>Long lives, few births</h2>
    <p>Life expectancy reached 81.6 years in 2024 — 84.7 for women and 78.6 for men. At the same time births fell to the lowest on record, and the fertility rate of 0.87 in 2023 is among the lowest ever recorded anywhere. The two trends together are why the 65-and-over share rose from 10.7% in 2010 to 20.1% in 2025.</p>
    ${srcLine('CIA World Factbook; National Development Council', '2023–2024')}
  </section>`;
}
