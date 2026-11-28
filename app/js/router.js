// Taiwan by Numbers — the router.
//
// Hash routes, one per section, each reached by a link in the header:
//   #/            Overview dashboard
//   #/population  Population
//   #/economy     Economy
//   #/labour      Labour
//   #/society     Society
//   #/tables      Data tables
//   #/sources     Sources & method
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { VIEWS, bindView } from './views.js';

const app = document.getElementById('app');
const nav = document.getElementById('main-nav');
const menuButton = document.getElementById('menu-button');

const NAV_LINKS = [
  ['#/', 'Overview'],
  ['#/population', 'Population'],
  ['#/economy', 'Economy'],
  ['#/labour', 'Labour'],
  ['#/society', 'Society'],
  ['#/tables', 'Data tables'],
  ['#/sources', 'Sources'],
];

nav.innerHTML = NAV_LINKS.map(([href, label]) =>
  `<a href="${href}" data-route="${href.slice(1)}">${label}</a>`
).join('');

// The skip link moves focus to <main> without setting the hash: letting
// the browser follow href="#app" would make currentRoute() fall back to
// '/' (there is no VIEWS['app']) and drag the reader back to Overview.
document.querySelector('.skip-link').addEventListener('click', (event) => {
  event.preventDefault();
  app.focus();
});

function currentRoute() {
  const hash = location.hash.replace(/^#/, '') || '/';
  return VIEWS[hash] ? hash : '/';
}

function render() {
  window.__shotReady = false;
  const route = currentRoute();
  const view = VIEWS[route];
  document.title = view.title;
  app.innerHTML = view.render();
  bindView(route);
  nav.querySelectorAll('a').forEach((a) => {
    a.classList.toggle('active', a.dataset.route === route);
    if (a.dataset.route === route) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open menu');
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});

window.addEventListener('hashchange', render);
render();
