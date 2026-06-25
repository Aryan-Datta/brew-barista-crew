import puppeteer from 'puppeteer';
const b = await puppeteer.launch({ headless: true, executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', args: ['--no-sandbox'] });
const p = await b.newPage();
await p.setViewport({ width: 1440, height: 900 });
await p.goto('http://localhost:3000', { waitUntil: 'networkidle2' });
const data = await p.evaluate(() => ({
  totalHeight: document.body.scrollHeight,
  sections: ['#about','#menu','#atmosphere','#visit'].map(sel => {
    const el = document.querySelector(sel);
    return { id: sel, top: el ? el.offsetTop : -1 };
  })
}));
console.log(JSON.stringify(data, null, 2));
await b.close();
