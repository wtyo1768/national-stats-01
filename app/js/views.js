// Taiwan by Numbers — the page views (index).
//
// One module per hash route under routes/; this file wires them together
// into VIEWS and binds each page's controls after render. The shared
// builders live in html.js, the data in data.js, the charts in charts.js,
// and the table explorer's controls in table-controls.js.

import { viewOverview } from './routes/overview.js';
import { viewPopulation } from './routes/population.js';
import { viewEconomy, bindEconomy } from './routes/economy.js';
import { viewLabour } from './routes/labour.js';
import { viewSociety } from './routes/society.js';
import { viewTables } from './routes/tables.js';
import { viewSources } from './routes/sources.js';
import { bindTables } from './table-controls.js';

export const VIEWS = {
  '/': { title: 'Taiwan by Numbers', render: viewOverview },
  '/population': { title: 'Population | Taiwan by Numbers', render: viewPopulation },
  '/economy': { title: 'Economy | Taiwan by Numbers', render: viewEconomy },
  '/labour': { title: 'Labour | Taiwan by Numbers', render: viewLabour },
  '/society': { title: 'Society | Taiwan by Numbers', render: viewSociety },
  '/tables': { title: 'Data tables | Taiwan by Numbers', render: viewTables },
  '/sources': { title: 'Sources & method | Taiwan by Numbers', render: viewSources },
};

// Wire the controls of the view that was just rendered. Called by
// router.js after each render; only the economy and tables pages have
// controls to wire.
export function bindView(route) {
  if (route === '/economy') bindEconomy();
  if (route === '/tables') bindTables();
}
