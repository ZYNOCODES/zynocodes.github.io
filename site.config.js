// Everything that depends on where the site is published. Environment variables win over the values here.
// A .env file next to package.json is read too, see .env.example. Variables already set by the host win over it.
try { globalThis.process?.loadEnvFile?.(); } catch (e) { if (e.code !== 'ENOENT') throw e; }
const env = globalThis.process?.env ?? {};
export default {
  // The public address: https, no path. Canonical links, the sitemap and structured data use it. SITE_URL replaces it.
  url: (env.SITE_URL || 'https://zynocodes.github.io').replace(/\/+$/, ''),
  // Date of the last real content change. Search engines use it, so change it only when the text changes.
  updated: '2026-12-30',
  // Paste the content value of the verification tags here. Empty means no tag is written.
  googleVerification: env.GOOGLE_SITE_VERIFICATION || '',
  bingVerification: env.BING_SITE_VERIFICATION || 'C75330D115AB276A14060A0D021F0E90',
  // Optional key from https://www.bing.com/indexnow. The build then publishes the key file.
  indexNowKey: env.INDEXNOW_KEY || '',
};
