// Tells IndexNow search engines (Bing and others, not Google) which blog pages a push added, changed or
// removed. The deploy workflow runs it after the site is live:
//   node scripts/indexnow.mjs <commit before the push> <commit after the push>
// Without a usable starting commit, such as a manual run, it sends every address in the live sitemap.
// Add --dry-run to print the addresses without sending them.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const site = 'https://askappliancerepairs.com';
// IndexNow keys are public: the same value is served at /<key>.txt to prove who owns the site.
const key = 'e4084ee78feec553096170c80e1d6127';
const blogFolder = 'src/content/blog/';

const dryRun = process.argv.includes('--dry-run');
const [before = '', after = 'HEAD'] = process.argv.slice(2).filter((arg) => arg !== '--dry-run');
const git = (...args) => execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });

function isCommit(ref) {
  if (!/^[0-9a-f]{7,40}$/.test(ref) || /^0+$/.test(ref)) return false;
  try {
    git('cat-file', '-e', `${ref}^{commit}`);
    return true;
  } catch {
    return false;
  }
}

const sitemapUrls = async () => {
  const response = await fetch(`${site}/sitemap.xml`);
  if (!response.ok) throw new Error(`Sitemap returned ${response.status}`);
  return [...(await response.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
};

function changedPosts() {
  const files = git('diff', '--name-status', '--no-renames', before, after, '--', blogFolder)
    .split('\n')
    .filter((line) => line.endsWith('.md'));
  const urls = files.flatMap((line) => {
    const [status, file] = line.split('\t');
    const source = status === 'D' ? git('show', `${before}:${file}`) : readFileSync(file, 'utf8');
    const frontMatter = source.split('---')[1] ?? '';
    if (!/^draft: false\b/m.test(frontMatter)) return [];
    const slug = /^slug: ['"]?([a-z0-9-]+)/m.exec(frontMatter)?.[1] ?? file.slice(blogFolder.length, -3);
    return [`${site}/blog/${slug}/`];
  });
  return urls.length ? [...urls, `${site}/blog/`] : [];
}

const urlList = isCommit(before) ? changedPosts() : await sitemapUrls();

if (!urlList.length) {
  console.log('No blog pages changed, so there is nothing to send.');
} else if (dryRun) {
  console.log(`${urlList.length} addresses would be sent:\n${urlList.join('\n')}`);
} else {
  const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: new URL(site).host, key, keyLocation: `${site}/${key}.txt`, urlList })
  });
  if (!response.ok) throw new Error(`IndexNow returned ${response.status}: ${await response.text()}`);
  console.log(`IndexNow accepted ${urlList.length} addresses (${response.status}).`);
}
