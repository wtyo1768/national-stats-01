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
    source: 'DGBAS / IMF',
    year: '2020–2025',
    points: [[2020, -0.23], [2021, 1.97], [2022, 2.95], [2023, 2.49], [2024, 2.18], [2025, 1.66]],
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

// Exports of goods in 2024, by destination (Ministry of Finance / WTO).
export const EXPORT_DESTINATIONS = {
  label: 'Exports by destination',
  unit: 'US$ billion, 2024',
  source: 'Ministry of Finance; WTO',
  year: '2024',
  total: 475.0,
  rows: [
    { name: 'China and Hong Kong', value: 150.6, share: 31.7 },
    { name: 'United States', value: 111.4, share: 23.4 },
    { name: 'ASEAN', value: 87.8, share: 18.5 },
    { name: 'Europe', value: 38.6, share: 8.1 },
    { name: 'Japan', value: 25.8, share: 5.4 },
    { name: 'South Korea', value: 20.8, share: 4.4 },
    { name: 'Rest of the world', value: 40.0, share: 8.5 },
  ],
};

// Exports of goods in 2024, by product group (Ministry of Finance).
// `amount` is the US$ value implied by the share of the US$475.0bn total.
export const EXPORT_PRODUCTS = {
  label: 'Exports by product group',
  unit: '% of total exports, 2024',
  source: 'Ministry of Finance',
  year: '2024',
  total: 475.0,
  rows: [
    { name: 'Electronic components', value: 37.3, amount: 177.2 },
    { name: 'ICT and audiovisual products', value: 27.9, amount: 132.5 },
    { name: 'Basic metals', value: 6.0, amount: 28.5 },
    { name: 'Machinery', value: 5.2, amount: 24.7 },
    { name: 'Plastics and rubber', value: 4.7, amount: 22.3 },
    { name: 'Chemicals', value: 3.4, amount: 16.2 },
    { name: 'All other goods', value: 15.5, amount: 73.6 },
  ],
};

// Labour force, participation and unemployment by year (DGBAS / MOEA).
export const LABOUR_TABLE = {
  label: 'Labour force by year',
  unit: 'annual averages',
  source: 'DGBAS',
  year: '2019–2025',
  columns: ['Year', 'Labour force (m)', 'Participation rate (%)', 'Employed (m)', 'Unemployed (thousands)', 'Unemployment rate (%)'],
  // Decimals each numeric column is shown with, so 12.00 does not print as "12".
  decimals: [0, 3, 2, 3, 0, 2],
  rows: [
    [2019, 11.95, 59.17, 11.50, 446, 3.73],
    [2020, 11.96, 59.14, 11.50, 460, 3.85],
    [2021, 11.92, 59.02, 11.45, 471, 3.95],
    [2022, 11.85, 59.18, 11.42, 434, 3.67],
    [2023, 11.94, 59.22, 11.53, 415, 3.48],
    [2024, 12.00, 59.28, 11.60, 406, 3.38],
    [2025, 12.028, 59.43, 11.626, 403, 3.35],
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
  { label: 'Literacy, ages 15 and over', value: '99.4%', detail: '10.60 million people hold a college degree or above', source: 'Ministry of the Interior', year: '2024' },
  { label: 'Youth unemployment, ages 15–29', value: '7.9%', detail: 'Ages 20–24: 11.6%; national rate: 3.4%', source: 'Ministry of Labour', year: '2024' },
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

// The full source list for the Sources page.
export const SOURCES = [
  { publisher: 'Directorate-General of Budget, Accounting and Statistics (DGBAS)', covers: 'Real GDP growth and nominal GDP (Table 1-1, National Accounts), consumer prices, unemployment and labour force, earnings', year: '2019–2025' },
  { publisher: 'Ministry of the Interior, Department of Household Registration', covers: 'Total population, age structure, the six municipalities, land area and density', year: '2024–2026' },
  { publisher: 'Ministry of Finance, Customs Administration', covers: 'Exports and imports of goods, destinations and product groups', year: '2024–2025' },
  { publisher: 'International Monetary Fund, World Economic Outlook', covers: 'Nominal GDP in US dollars, GDP per capita and PPP figures', year: '2024–2025' },
  { publisher: 'National Development Council', covers: 'Total fertility rate', year: '2023' },
  { publisher: 'Ministry of Labour', covers: 'Youth unemployment, ages 15–29 and 20–24', year: '2024' },
  { publisher: 'CIA World Factbook', covers: 'Age structure estimates, median age, life expectancy', year: '2024–2025' },
  { publisher: 'Organisation for Economic Co-operation and Development (OECD)', covers: 'Tertiary education attainment, ages 25–64, international comparison', year: '2024' },
  { publisher: 'World Trade Organization, Tariff & Trade Data', covers: 'Exports by destination, cross-checked against Ministry of Finance figures', year: '2024' },
];
