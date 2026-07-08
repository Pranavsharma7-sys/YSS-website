const fs = require('fs');
const jsdom = require("jsdom");
const { JSDOM } = jsdom;

const html = fs.readFileSync('index.html', 'utf8');
let script = fs.readFileSync('main.js', 'utf8');
script = script.replace("fetch('./portfolio-data.json?t=' + Date.now())", "console.log('Fetching!'); fetch('./portfolio-data.json?t=' + Date.now())");
script = script.replace("renderGrid();", "console.log('renderGrid called!'); renderGrid();");

const fetchMock = async (url) => {
  console.log('Fetch mock called for', url);
  return {
    ok: true,
    json: async () => JSON.parse(fs.readFileSync('portfolio-data.json', 'utf8'))
  };
};

const dom = new JSDOM(html, {
  runScripts: "dangerously",
  beforeParse(window) {
    window.fetch = fetchMock;
    window.Lenis = class {
      constructor() {}
      on() {}
      resize() {}
      scrollTo() {}
      start() {}
      stop() {}
      raf() {}
    };
    window.HTMLMediaElement.prototype.play = function() {
      return Promise.resolve();
    };
    window.IntersectionObserver = class {
      constructor(callback) { this.callback = callback; }
      observe() {}
      unobserve() {}
    };
    window.console.log = console.log;
    window.console.error = console.error;
    window.requestAnimationFrame = (cb) => setTimeout(cb, 16);
    window.cancelAnimationFrame = (id) => clearTimeout(id);
  }
});

dom.window.eval(`
  const scriptEl = document.createElement('script');
  scriptEl.textContent = ${JSON.stringify(script)};
  document.body.appendChild(scriptEl);
`);

setTimeout(() => {
  const grid = dom.window.document.getElementById('portfolioGrid');
  console.log('Cards:', grid.querySelectorAll('.portfolio-card').length);
}, 1000);
