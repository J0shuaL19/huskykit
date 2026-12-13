const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = 'http://127.0.0.1:' + (process.env.PORT || 3000);
const shots = path.resolve(__dirname, '../docs/screenshots');
const reports = [];
async function run() {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  const K = (key) => page.keyboard.press(key);
  const wait = (selector) => page.locator(selector).first().waitFor();
  const type = (text) => page.keyboard.type(text);
  async function tab(selector) {
    for (let i = 0; i < 45; i++) {
      if (await page.evaluate((s) => document.activeElement.matches(s), selector)) return;
      await K('Tab');
    }
    throw Error('Tab target missing: ' + selector + ' on ' + page.url());
  }
  async function activate(selector) {
    await tab(selector);
    await K('Enter');
  }
  async function shot(name) {
    if (process.env.SCREENSHOTS) await page.screenshot({ path: path.join(shots, name + '.png') });
  }
  async function audit(name) {
    await page.evaluate(() => document.fonts.ready);
    if (!(await page.evaluate(() => !!window.axe)))
      await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
    const result = await page.evaluate(async () => {
      const { violations, incomplete, passes } = await window.axe.run();
      const summary = (rules) =>
        rules.map((r) => [r.id, r.nodes.map((n) => n.target.join(' ')).slice(0, 3)]);
      return {
        version: window.axe.version,
        passes: passes.length,
        violations: summary(violations),
        review: summary(incomplete),
        overflow: document.documentElement.scrollWidth > innerWidth,
      };
    });
    reports.push({ name, ...result });
    console.log(name, JSON.stringify(result));
    await shot(name);
  }
  try {
    await page.goto(root);
    await wait('a[href="/register"]');
    await audit('home');
    await K('Tab');
    assert.match(await page.locator(':focus').innerText(), /Skip to content/);
    await K('Enter');
    await activate('main a[href="/academic"]');
    await wait('article');
    await audit('academic-browse');
    await tab('[name=keyword]');
    await type('project');
    await K('Tab');
    await K('g');
    await activate('button[type=submit]');
    await wait('[aria-label="Active filters"]');
    await wait('article');
    await page.waitForSelector('#results-heading:focus');
    await page.evaluate(() => window.scrollTo(0, 0));
    await audit('academic-list');
    await activate('article a');
    await wait('dl');
    await audit('academic-detail');
    await activate('main a[href^="/academic?"]');
    await wait('article');
    assert.match(page.url(), /topic=group-projects/);
    await tab('input[name=keyword]');
    await K('Control+a');
    await type('zzz-no-such-post');
    assert.equal(await page.locator('[name=keyword]').inputValue(), 'zzz-no-such-post');
    await activate('button[type=submit]');
    await page.getByText(/No posts match/).waitFor();
    await audit('empty');
    await activate('[aria-label="Active filters"] button:last-child');
    await wait('#results-heading:focus');
    await wait('article');
    await activate('nav[aria-label="Results pages"] button:last-child');
    await page.waitForURL(/page=2/);
    await page.waitForSelector('#results-heading:focus');
    assert.match(page.url(), /page=2/);
    await page.goto(root + '/campus');
    await wait('article');
    await tab('[name=keyword]');
    await type('Fenway');
    await K('Tab');
    await K('c');
    await activate('button[type=submit]');
    await wait('[aria-label="Active filters"]');
    await wait('article');
    await page.evaluate(() => window.scrollTo(0, 0));
    await audit('campus-list');
    await activate('article a');
    await wait('dl');
    await audit('campus-detail');
    await page.goto(root + '/academic/new');
    await wait('input[name=username]');
    await audit('login');
    await activate('main a[href^="/register"]');
    await wait('input[name=displayName]');
    await audit('register');
    const user = 'sample_' + Date.now();
    await tab('[name=displayName]');
    await type('Sample Student');
    await K('Tab');
    await type(user);
    await K('Tab');
    const password = require('node:crypto').randomUUID();
    await type(password);
    await K('Enter');
    for (const area of ['academic', 'campus']) {
      const academic = area === 'academic';
      if (!academic) await page.goto(root + '/campus/new');
      await wait('[name=title]');
      await audit(area + '-form');
      await page.setViewportSize({ width: 320, height: 800 });
      await audit(area + '-mobile-form');
      await page.setViewportSize({ width: 1440, height: 900 });
      await tab('[name=title]');
      await type(academic ? 'A weekly check-in for project teams' : 'Timing the walk to campus');
      await K('Tab');
      await K(academic ? 'g' : 'c');
      await K('Tab');
      if (academic) {
        await K('c');
        await K('Tab');
        await type('CS 5610');
      } else {
        await type('Fenway');
        await K('Tab');
        await K('l');
        await K('Tab');
        await type('Boston');
      }
      await K('Tab');
      await type(
        academic
          ? 'We met on Fridays to agree on the next task and name its owner.'
          : 'I walked to class before the semester started to see how long it took.',
      );
      await K('Tab');
      await type(
        academic
          ? 'End each meeting with one next step per person.'
          : 'Try the walk at the same time as your first class.',
      );
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await shot(area + '-filled');
      await activate('button[type=submit]');
      await wait('dl');
      await audit(area + '-owned');
      await activate('a[href*="/edit"]');
      await wait('[name=title]');
      await audit(area + '-edit');
      await tab('textarea[name=tips]');
      await K('End');
      await type(' Write it down.');
      await activate('button[type=submit]');
      await page.getByText(/Write it down/).waitFor();
      await activate('article button');
      await wait('dialog[open]');
      assert.equal(await page.locator(':focus').innerText(), 'Cancel');
      await audit(area + '-delete');
      await K('Escape');
      assert.equal(await page.locator(':focus').innerText(), 'Delete experience');
      await K('Enter');
      await K('Tab');
      await K('Enter');
      await wait('article h3');
    }
    await activate('header button');
    await wait('a[href="/login"]');
    await activate('a[href="/login"]');
    await wait('[name=username]');
    await tab('[name=username]');
    await type(user);
    await K('Tab');
    await type(password);
    await K('Enter');
    await wait('article h3');
    await activate('header button');
    await wait('a[href="/login"]');
    await page.setViewportSize({ width: 390, height: 844 });
    for (const area of ['', 'academic', 'campus', 'login', 'register', 'missing']) {
      await page.goto(root + '/' + area);
      await wait('h1');
      if (['academic', 'campus'].includes(area)) await wait('article');
      await audit((area || 'home') + '-mobile');
    }
    assert.deepEqual(errors, []);
    assert.equal(
      reports.some((r) => r.overflow || r.violations.length || r.review.length),
      false,
    );
  } catch (e) {
    console.error(page.url(), (await page.locator('body').innerText()).slice(0, 350));
    throw e;
  } finally {
    fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(reports, null, 2) + '\n');
    await browser.close();
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
