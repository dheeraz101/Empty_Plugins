export const meta = {
  id: 'about',
  name: 'About Blank Board',
  version: '1.0.0',
  compat: '>=5.0.0'
};

export function setup(api) {
  const root = api.container;
  const style = api.injectCSS(`
    :host { color-scheme: light dark; }
    .about-card { min-height:100%; box-sizing:border-box; padding:clamp(20px,5vw,40px); color:#191a22; background:linear-gradient(145deg,#fff,#f0efff); font:15px/1.5 system-ui,sans-serif; }
    @media(prefers-color-scheme:dark){.about-card{color:#f4f2ff;background:linear-gradient(145deg,#23232d,#17171e)}}
    .about-label { color:#6759db; font-size:12px; font-weight:700; letter-spacing:.12em; text-transform:uppercase }
    h1 { margin:.35em 0; font-size:clamp(27px,5vw,42px); line-height:1.1; letter-spacing:-.04em }
    .about-lede { max-width:48ch; opacity:.78 }
    .about-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(130px,1fr)); gap:10px; margin:24px 0 }
    .about-feature { padding:14px; border:1px solid #8883; border-radius:14px; background:#fff6 }
    .about-feature strong { display:block; margin-bottom:4px }
    .about-actions { display:flex; flex-wrap:wrap; gap:10px; margin-top:20px }
    .about-actions button { border:0; border-radius:10px; padding:10px 14px; font:inherit; font-weight:650; color:white; background:#6759db; cursor:pointer }
    .about-version { margin-top:24px; font-size:12px; opacity:.62 }
  `);

  root.replaceChildren();
  const card = document.createElement('section');
  card.className = 'about-card';
  card.setAttribute('aria-label', 'About Blank Board');
  const label = document.createElement('div');
  label.className = 'about-label';
  label.textContent = 'Blank Board';
  const heading = document.createElement('h1');
  heading.textContent = 'Start empty. Build your own workspace.';
  const lede = document.createElement('p');
  lede.className = 'about-lede';
  lede.textContent = 'A playful, customizable canvas. Add tools, themes, and experiences as plugins, and keep the workspace yours.';
  const grid = document.createElement('div');
  grid.className = 'about-grid';
  for (const [title, description] of [
    ['Modular', 'Everything can be a plugin.'],
    ['Personal', 'Arrange your board your way.'],
    ['Open', 'Build and share new ideas.']
  ]) {
    const item = document.createElement('article');
    item.className = 'about-feature';
    const strong = document.createElement('strong');
    strong.textContent = title;
    const text = document.createElement('span');
    text.textContent = description;
    item.append(strong, text);
    grid.append(item);
  }
  const actions = document.createElement('div');
  actions.className = 'about-actions';
  const close = document.createElement('button');
  close.type = 'button';
  close.textContent = 'Hide this card';
  actions.append(close);
  const version = document.createElement('div');
  version.className = 'about-version';
  version.textContent = `About v${meta.version} · Isolated API v6`;
  card.append(label, heading, lede, grid, actions, version);
  root.append(card);
  const hideCard = () => { card.hidden = true; };
  close.addEventListener('click', hideCard);

  return () => {
    close.removeEventListener('click', hideCard);
    style.remove();
    root.replaceChildren();
  };
}
