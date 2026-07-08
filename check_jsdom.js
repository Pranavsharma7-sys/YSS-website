const fs = require('fs');
const jsdom = require("jsdom");
const { JSDOM } = jsdom;

const html = fs.readFileSync('index.html', 'utf8');
const script = fs.readFileSync('main.js', 'utf8');

// Mock fetch
const fetchMock = async (url) => {
  if (url.includes('portfolio-data.json')) {
    return {
      ok: true,
      json: async () => JSON.parse(fs.readFileSync('portfolio-data.json', 'utf8'))
    };
  }
  throw new Error('404');
};

const dom = new JSDOM(html, {
  runScripts: "dangerously",
  resources: "usable",
  beforeParse(window) {
    window.fetch = fetchMock;
    window.IntersectionObserver = class {
      constructor(callback) { this.callback = callback; }
      observe(element) {
        setTimeout(() => this.callback([{ isIntersecting: true, target: element }]), 10);
      }
      unobserve() {}
    };
  }
});

// Mock lenis
dom.window.Lenis = class {
  constructor() {}
  on() {}
  resize() {}
  scrollTo() {}
  start() {}
  stop() {}
};

dom.window.eval(`
  const scriptEl = document.createElement('script');
  scriptEl.textContent = ${JSON.stringify(script)};
  document.body.appendChild(scriptEl);
`);

setTimeout(() => {
  const grid = dom.window.document.getElementById('portfolioGrid');
  console.log('Grid innerHTML length:', grid.innerHTML.length);
  console.log('Cards count:', grid.querySelectorAll('.portfolio-card').length);
  const firstCard = grid.querySelector('.portfolio-card');
  if (firstCard) {
    console.log('First card classes:', firstCard.className);
  } else {
    console.log('No cards found in grid!');
  }
}, 1000);
