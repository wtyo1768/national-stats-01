// Taiwan by Numbers — the figures behind the site.
//
// Every figure here was checked against a published source before it was
// written in. Nothing is invented: each KPI and each series carries the
// publisher and the reference year, and the Sources page lists them all.
// Figures are shown as published; a later revision by the publisher may
// change a number, and the site says so on the Sources page.

export const META = {
  siteName: 'Taiwan by Numbers',
  tagline: "The island's official statistics, in one place.",
  updated: '28 November 2026',
  note: 'Figures are as published by the agencies named. Later revisions may change a number.',
};

// Headline indicators for the Overview dashboard.
export const KPIS = [
  { id: 'population', label: 'Population', value: '23.30m', unit: 'people', source: 'Ministry of the Interior', year: 'Dec 2025' },
  { id: 'gdp', label: 'Nominal GDP', value: 'US$920.6bn', unit: 'IMF estimate', source: 'IMF', year: '2025' },
  { id: 'gdp_pc', label: 'GDP per capita', value: 'US$39,512', unit: 'IMF estimate', source: 'IMF World Economic Outlook', year: '2025' },
  { id: 'cpi', label: 'Consumer prices', value: '+1.66%', unit: 'year on year', source: 'DGBAS', year: '2025' },
  { id: 'unemployment', label: 'Unemployment rate', value: '3.35%', unit: 'annual average', source: 'DGBAS', year: '2025' },
  { id: 'exports', label: 'Exports of goods', value: 'US$640.8bn', unit: 'record high', source: 'Ministry of Finance', year: '2025' },
];

// Annual series. `points` are [year, value] pairs in chronological order.
export const SERIES = {
  gdpGrowth: {
    label: 'Real GDP growth',
    unit: '% per year',
    source: 'DGBAS, Table 1-1 (National Accounts)',
    year: '2019–2025',
    points: [[2019, 3.06], [2020, 3.42], [2021, 6.72], [2022, 2.68], [2023, 1.08], [2024, 5.29], [2025, 8.94]],
  },
  gdpNominal: {
    label: 'Nominal GDP',
    unit: 'US$ billion',
    source: 'IMF World Economic Outlook',
    year: '2019–2025',
    points: [[2019, 613.5], [2020, 676.9], [2021, 777.1], [2022, 765.5], [2023, 757.3], [2024, 801.5], [2025, 920.6]],
  },
  gdpPerCapita: {
    label: 'GDP per capita',
    unit: 'US$',
    source: 'IMF World Economic Outlook',
    year: '2019–2025',
    points: [[2019, 25993], [2020, 28728], [2021, 33239], [2022, 32909], [2023, 32339], [2024, 34252], [2025, 39512]],
  },
  cpi: {
    label: 'Consumer price inflation',
    unit: '% per year (annual average)',
    source: 'DGBAS',
    year: '2019–2025',
    points: [[2019, 0.55], [2020, -0.23], [2021, 1.97], [2022, 2.95], [2023, 2.49], [2024, 2.18], [2025, 1.66]],
  },
  unemployment: {
    label: 'Unemployment rate',
    unit: '% of labour force (annual average)',
    source: 'DGBAS',
    year: '2019–2025',
    points: [[2019, 3.73], [2020, 3.85], [2021, 3.95], [2022, 3.67], [2023, 3.48], [2024, 3.38], [2025, 3.35]],
  },
};

// Age structure: share of the population in each band, in percent.
// 2010–2020 from the census series; 2024 from the CIA World Factbook
// estimates; 2025 from the Ministry of the Interior, December 2025.
export const AGE_STRUCTURE = {
  label: 'Population by age group',
  unit: '% of total population',
  source: 'Ministry of the Interior; CIA World Factbook (2024)',
  year: '2010–2025',
  bands: [
    { name: 'Aged 0–14', color: '#0e7a6b', values: [15.65, 13.6, 12.6, 12.1, 11.5] },
    { name: 'Aged 15–64', color: '#d98e04', values: [73.61, 73.9, 71.4, 69.0, 68.4] },
    { name: 'Aged 65 and over', color: '#c65b4e', values: [10.74, 12.5, 16.0, 18.8, 20.1] },
  ],
  years: [2010, 2015, 2020, 2024, 2025],
};

// Exports of goods in 2025, by destination (Ministry of Finance, Annual
// External Trade Report in 2025, 23 Feb 2026). The United States passed
// China and Hong Kong as the largest market for the first time since 2000.
export const EXPORT_DESTINATIONS = {
  label: 'Exports by destination',
  unit: 'US$ billion, 2025',
  source: 'Ministry of Finance; WTO',
  year: '2025',
  total: 640.8,
  rows: [
    { name: 'United States', value: 198.3, share: 30.9 },
    { name: 'China and Hong Kong', value: 170.5, share: 26.6 },
    { name: 'ASEAN', value: 119.0, share: 18.6 },
    { name: 'Europe', value: 41.3, share: 6.4 },
    { name: 'Japan', value: 30.0, share: 4.7 },
    { name: 'South Korea', value: 26.6, share: 4.2 },
    { name: 'Rest of the world', value: 55.1, share: 8.6 },
  ],
};

// Exports of goods in 2025, by product group (Ministry of Finance, Annual
// External Trade Report in 2025, Table 1). `amount` is the US$ value;
// "All other goods" is the sum of the remaining MOF categories (electrical
// machinery, optical & precision instruments, mineral products, transport
// equipment, textiles and the residual).
export const EXPORT_PRODUCTS = {
  label: 'Exports by product group',
  unit: '% of total exports, 2025',
  source: 'Ministry of Finance',
  year: '2025',
  total: 640.8,
  rows: [
    { name: 'ICT and audiovisual products', value: 39.2, amount: 251.2 },
    { name: 'Electronic components', value: 34.8, amount: 222.9 },
    { name: 'Basic metals', value: 4.4, amount: 27.9 },
    { name: 'Machinery', value: 4.0, amount: 25.8 },
    { name: 'Chemicals', value: 2.8, amount: 18.3 },
    { name: 'Plastics and rubber', value: 2.8, amount: 18.0 },
    { name: 'All other goods', value: 12.0, amount: 76.6 },
  ],
};

// Labour force, participation and unemployment by year (DGBAS, Manpower
// Survey Yearbook, Table 1; unit: thousand persons, annual averages).
// Labour force and employed are shown in millions to three decimals —
// that is the yearbook's precision (1,000 persons) — and unemployed in
// thousands, so each row adds up exactly. The yearbook's annual averages
// are independently rounded means: in 2021 and 2022 the published
// employed figure is 1,000 below labour force minus unemployed (11,447 /
// 11,418), and in 2025 it is 1,000 above it (11,626); employed is shown
// as labour force minus unemployed (11.448 / 11.419 / 11.625) to keep the
// row adding up.
export const LABOUR_TABLE = {
  label: 'Labour force by year',
  unit: 'annual averages',
  source: 'DGBAS',
  year: '2019–2025',
  columns: ['Year', 'Labour force (m)', 'Participation rate (%)', 'Employed (m)', 'Unemployed (thousands)', 'Unemployment rate (%)'],
  // Decimals each numeric column is shown with, so 12.00 does not print as "12".
  decimals: [0, 3, 2, 3, 0, 2],
  rows: [
    [2019, 11.946, 59.17, 11.500, 446, 3.73],
    [2020, 11.964, 59.14, 11.504, 460, 3.85],
    [2021, 11.919, 59.02, 11.448, 471, 3.95],
    [2022, 11.853, 59.18, 11.419, 434, 3.67],
    [2023, 11.943, 59.22, 11.528, 415, 3.48],
    [2024, 12.001, 59.28, 11.595, 406, 3.38],
    [2025, 12.028, 59.43, 11.625, 403, 3.35],
  ],
};

// Six special municipalities, registered population (MOI, January 2026).
export const CITIES = {
  label: 'Six special municipalities',
  unit: 'registered population',
  source: 'Ministry of the Interior',
  year: 'Jan 2026',
  columns: ['Municipality', 'Population (m)', 'Share of Taiwan (%)', 'Region'],
  rows: [
    ['New Taipei', 4.04, 17.4, 'North'],
    ['Taichung', 2.87, 12.3, 'Central'],
    ['Kaohsiung', 2.72, 11.7, 'South'],
    ['Taipei', 2.44, 10.5, 'North'],
    ['Taoyuan', 2.36, 10.1, 'North'],
    ['Tainan', 1.85, 7.9, 'South'],
  ],
};

// People and society facts.
export const SOCIETY = [
  { label: 'Life expectancy', value: '81.6 years', detail: 'Female 84.7, male 78.6 years', source: 'CIA World Factbook', year: '2024 est.' },
  { label: 'Median age', value: '45.1 years', detail: 'Female 45.5, male 43.6 years', source: 'CIA World Factbook', year: '2025 est.' },
  { label: 'Total fertility rate', value: '0.87', detail: 'Children per woman, far below the 2.1 replacement level', source: 'National Development Council', year: '2023' },
  { label: 'Tertiary education, ages 25–64', value: '60%', detail: 'Second only to Canada (65%); OECD average 43%', source: 'MOI / OECD', year: '2024' },
  { label: 'Literacy, ages 15 and over', value: '99.4%', detail: '10.60 million people hold a college degree or above', source: 'Ministry of the Interior', year: '2025' },
  { label: 'Youth unemployment, ages 15–29', value: '7.9%', detail: 'Ages 20–24: 11.6%; national rate: 3.4%', source: 'DGBAS', year: '2024' },
  { label: 'Population density', value: '644 / km²', detail: '23.30 million people on 36,197 km² of land', source: 'Ministry of the Interior', year: '2025' },
  { label: 'Median monthly regular pay', value: 'NT$37,274', detail: 'All employees; average regular pay NT$46,450', source: 'DGBAS', year: '2024' },
];

// Earnings in 2024 (DGBAS, industry and services).
export const EARNINGS = [
  { label: 'Median monthly regular earnings', value: 'NT$37,274', note: 'All employees, +3.29% on 2023', source: 'DGBAS', year: '2024' },
  { label: 'Average monthly regular earnings', value: 'NT$46,450', note: 'All employees, +2.77% on 2023', source: 'DGBAS', year: '2024' },
  { label: 'Average monthly total earnings', value: 'NT$60,984', note: 'Regular pay plus bonuses and overtime, +4.39% on 2023', source: 'DGBAS', year: '2024' },
];

// Latest highlights for the Overview page.
export const HIGHLIGHTS = [
  { text: 'Real GDP grew 5.29% in 2024 — and 8.94% in 2025.', source: 'DGBAS', year: '2024–2025' },
  { text: 'Super-aged at end-2025: 20.1% of residents are 65 or over.', source: 'Ministry of the Interior', year: 'Dec 2025' },
  { text: 'Exports hit a record US$640.8bn in 2025, up 34.9%; the US overtook China as the No. 1 market.', source: 'Ministry of Finance', year: '2025' },
];

// The full source list for the Sources page. Every publisher named here
// is cited somewhere on the site, the year range is the range of the data
// actually used, and nothing listed is absent from the site: nominal GDP
// in US dollars is the IMF's (DGBAS publishes it in NT dollars), and the
// site carries no PPP figures, so the IMF entry does not claim them.
export const SOURCES = [
  { publisher: 'Directorate-General of Budget, Accounting and Statistics (DGBAS)', covers: 'Real GDP growth (Table 1-1, National Accounts), consumer prices, unemployment and labour force, youth unemployment (Manpower Survey), earnings', year: '2019–2025' },
  { publisher: 'Ministry of the Interior, Department of Household Registration', covers: 'Total population, age structure, the six municipalities, land area and density', year: '2010–2026' },
  { publisher: 'Ministry of Finance, Customs Administration', covers: 'Exports and imports of goods, destinations and product groups', year: '2024–2025' },
  { publisher: 'Central Bank of the Republic of China (Taiwan)', covers: 'Current-account surplus', year: '2024' },
  { publisher: 'International Monetary Fund, World Economic Outlook', covers: 'Nominal GDP in US dollars and GDP per capita', year: '2019–2025' },
  { publisher: 'National Development Council', covers: 'Total fertility rate', year: '2023' },
  { publisher: 'CIA World Factbook', covers: 'Age structure estimates, median age, life expectancy', year: '2024–2025' },
  { publisher: 'Organisation for Economic Co-operation and Development (OECD)', covers: 'Tertiary education attainment, ages 25–64, international comparison', year: '2024' },
  { publisher: 'World Trade Organization, Tariff & Trade Data', covers: 'Exports by destination, cross-checked against Ministry of Finance figures', year: '2025' },
];

// The table explorer's datasets: one entry per table, each with its
// columns, decimals, rows, note and "At a glance" cards. The rows reuse
// the series above so a number is never typed twice.
export const TABLE_DATASETS = {
  economy: {
    name: 'Economy by year',
    source: 'DGBAS / IMF', year: '2019–2025',
    columns: ['Year', 'Real GDP growth (%)', 'Nominal GDP (US$bn)', 'CPI (% y/y)', 'Unemployment (%)'],
    decimals: [0, 2, 1, 2, 2],
    rows: [
      [2019, 3.06, 613.5, 0.55, 3.73],
      [2020, 3.42, 676.9, -0.23, 3.85],
      [2021, 6.72, 777.1, 1.97, 3.95],
      [2022, 2.68, 765.5, 2.95, 3.67],
      [2023, 1.08, 757.3, 2.49, 3.48],
      [2024, 5.29, 801.5, 2.18, 3.38],
      [2025, 8.94, 920.6, 1.66, 3.35],
    ],
    note: '2025 GDP growth is the DGBAS revised estimate (Nov 2026); nominal GDP 2025 is the IMF estimate.',
    glance: [
      { label: 'Real GDP growth', value: '8.94%', unit: '2025, year on year', source: 'DGBAS' },
      { label: 'Nominal GDP', value: 'US$920.6bn', unit: '2025', source: 'IMF' },
      { label: 'Consumer prices', value: '+1.66%', unit: '2025, year on year', source: 'DGBAS' },
      { label: 'Unemployment rate', value: '3.35%', unit: '2025, annual average', source: 'DGBAS' },
    ],
  },
  labour: {
    name: 'Labour force by year',
    source: 'DGBAS', year: '2019–2025',
    columns: LABOUR_TABLE.columns,
    decimals: LABOUR_TABLE.decimals,
    rows: LABOUR_TABLE.rows,
    note: 'Annual averages; figures exclude Kinmen and Lienchiang counties.',
    glance: [
      { label: 'Labour force', value: '12.03m', unit: 'people, annual average', source: 'DGBAS, 2025' },
      { label: 'Participation rate', value: '59.43%', unit: '2025, annual average', source: 'DGBAS' },
      { label: 'Employed', value: '11.63m', unit: 'people, annual average', source: 'DGBAS, 2025' },
      { label: 'Unemployment rate', value: '3.35%', unit: '2025, annual average', source: 'DGBAS' },
    ],
  },
  age: {
    name: 'Population by age group',
    source: 'MOI; CIA World Factbook (2024)', year: '2010–2025',
    columns: ['Year', 'Aged 0–14 (%)', 'Aged 15–64 (%)', 'Aged 65+ (%)'],
    decimals: [0, 2, 2, 2],
    rows: AGE_STRUCTURE.years.map((y, i) => [y, AGE_STRUCTURE.bands[0].values[i], AGE_STRUCTURE.bands[1].values[i], AGE_STRUCTURE.bands[2].values[i]]),
    note: 'Shares of the total population, in percent.',
    glance: [
      { label: 'Aged 65 and over', value: '20.1%', unit: 'of the population, end-2025', source: 'Ministry of the Interior' },
      { label: 'Aged 0–14', value: '11.5%', unit: 'of the population, end-2025', source: 'Ministry of the Interior' },
      { label: 'Aged 15–64', value: '68.4%', unit: 'of the population, end-2025', source: 'Ministry of the Interior' },
      { label: 'Population', value: '23.30m', unit: 'people', source: 'Ministry of the Interior, Dec 2025' },
    ],
  },
  exports: {
    name: 'Exports by destination, 2025',
    source: 'Ministry of Finance', year: '2025',
    columns: ['Destination', 'Value (US$bn)', 'Share (%)'],
    decimals: [null, 1, 1],
    rows: EXPORT_DESTINATIONS.rows.map((r) => [r.name, r.value, r.share]),
    note: 'Total exports of goods in 2025: US$640.8 billion — a record high, up 34.9% on 2024 (US$475.0bn, the second-highest on record after 2022). The United States passed China and Hong Kong as the largest market for the first time since 2000.',
    glance: [
      { label: 'Exports of goods', value: 'US$640.8bn', unit: '2025, record high', source: 'Ministry of Finance' },
      { label: 'United States', value: '30.9%', unit: 'of exports, 2025', source: 'Ministry of Finance' },
      { label: 'China and Hong Kong', value: '26.6%', unit: 'of exports, 2025', source: 'Ministry of Finance' },
      { label: 'ASEAN', value: '18.6%', unit: 'of exports, 2025', source: 'Ministry of Finance' },
    ],
  },
  cities: {
    name: 'Six special municipalities',
    source: 'Ministry of the Interior', year: 'Jan 2026',
    columns: CITIES.columns,
    decimals: [null, 2, 1, null],
    rows: CITIES.rows,
    note: 'Registered population; the six municipalities hold 69.9% of Taiwan’s population.',
    glance: [
      { label: 'Six municipalities', value: '69.9%', unit: 'of the population', source: 'Ministry of the Interior, Jan 2026' },
      { label: 'New Taipei', value: '4.04m', unit: 'people', source: 'Ministry of the Interior, Jan 2026' },
      { label: 'Taichung', value: '2.87m', unit: 'people', source: 'Ministry of the Interior, Jan 2026' },
      { label: 'Kaohsiung', value: '2.72m', unit: 'people', source: 'Ministry of the Interior, Jan 2026' },
    ],
  },
};

// The four fact cards on the Population page (Ministry of the Interior
// household registration, Dec 2025; CIA World Factbook estimates).
export const POPULATION_FACTS = [
  { label: 'Population', value: '23.30m', detail: 'Household registration', source: 'Ministry of the Interior', year: 'Dec 2025' },
  { label: 'Aged 65 and over', value: '20.1%', detail: 'Super-aged society since end-2025', source: 'Ministry of the Interior', year: 'Dec 2025' },
  { label: 'Median age', value: '45.1 years', detail: 'Female 45.5, male 43.6', source: 'CIA World Factbook', year: '2025 est.' },
  { label: 'Life expectancy', value: '81.6 years', detail: 'Female 84.7, male 78.6', source: 'CIA World Factbook', year: '2024 est.' },
];
