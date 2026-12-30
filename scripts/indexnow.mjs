// Tells Bing and the other IndexNow engines that the pages changed. Run it after a deployment, not before.
// Usage: npm run indexnow          shows what would be sent
//        npm run indexnow -- --send
import site from '../site.config.js';
import { paths } from '../src/lib/routes.js';

if (!site.url || !site.indexNowKey) { console.error('Set SITE_URL and INDEXNOW_KEY in .env first.'); process.exit(1); }
const body = { host: new URL(site.url).host, key: site.indexNowKey, keyLocation: `${site.url}/${site.indexNowKey}.txt`, urlList: paths.map((p) => site.url + p) };
if (!process.argv.includes('--send')) { console.log(JSON.stringify(body, null, 2), '\nNothing was sent. Add -- --send to send it.'); process.exit(0); }
const key = await fetch(body.keyLocation).then((r) => r.ok && r.text()).catch(() => null);
if (key?.trim() !== site.indexNowKey) { console.error(`${body.keyLocation} does not answer with the key. Deploy first.`); process.exit(1); }
const res = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify(body) });
console.log(res.status, res.ok ? 'received' : await res.text());
process.exit(res.ok ? 0 : 1);
