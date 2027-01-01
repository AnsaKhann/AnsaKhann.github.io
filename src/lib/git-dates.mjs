// Plain JavaScript so the type check does not need Node's type definitions.
import { execFileSync } from 'node:child_process';

// Real dates from git, so the sitemap never claims a page changed when it did not.
// They need the full history: the deploy workflow checks out with fetch-depth: 0. In a shallow clone
// every file looks new, so the dates are left out instead of guessed.
/** @param {string[]} args */
function git(...args) {
  try {
    return execFileSync('git', args, {
      encoding: 'utf8',
      env: { ...process.env, TZ: 'UTC' },
      maxBuffer: 64 * 1024 * 1024,
      stdio: ['ignore', 'pipe', 'ignore']
    }).trim();
  } catch {
    return '';
  }
}

const hasHistory = git('rev-parse', '--is-shallow-repository') === 'false';
const dateFormat = ['--date=format-local:%Y-%m-%d', '--format=%cd'];

/**
 * The day any of these files last changed, as YYYY-MM-DD.
 * @param {string[]} files
 * @returns {string | undefined}
 */
export const lastChanged = (...files) =>
  (hasHistory && git('log', '-1', ...dateFormat, '--', ...files)) || undefined;

/**
 * The day each file in a folder was first committed, keyed by path.
 * @param {string} folder
 * @returns {Map<string, string>}
 */
export function firstCommitted(folder) {
  const dates = new Map();
  if (!hasHistory) return dates;
  let date = '';
  // Newest first, so the oldest commit that added a file is the one kept.
  for (const line of git('log', '--diff-filter=A', '--name-only', ...dateFormat, '--', folder).split('\n')) {
    if (/^\d{4}-\d{2}-\d{2}$/.test(line)) date = line;
    else if (line) dates.set(line, date);
  }
  return dates;
}
