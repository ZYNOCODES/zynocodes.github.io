// Commits dist/ on top of the `main` branch that GitHub Pages serves, then pushes `main` and `source`.
// The working folder and the current branch are not touched. Run through: npm run deploy
import { execFileSync } from 'node:child_process';
import { rmSync } from 'node:fs';
import { resolve } from 'node:path';

const index = resolve('.git/deploy-index');
const git = (args, opts = {}) => (execFileSync('git', args, { encoding: 'utf8', stdio: ['inherit', 'pipe', 'inherit'], ...opts }) ?? '').trim();
const push = !process.argv.includes('--no-push');

if (git(['branch', '--show-current']) !== 'source') throw new Error('Switch to the `source` branch first.');
if (git(['status', '--porcelain'])) throw new Error('Commit your changes on `source` first.');
git(['fetch', 'origin', 'main']);
const parent = git(['rev-parse', 'origin/main']);
const env = { ...process.env, GIT_INDEX_FILE: index, GIT_DIR: resolve('.git'), GIT_WORK_TREE: resolve('dist') };
rmSync(index, { force: true });
git(['add', '--all', '--force', '.'], { env, cwd: 'dist' });
const tree = git(['write-tree'], { env });
rmSync(index, { force: true });
if (tree === git(['rev-parse', `${parent}^{tree}`])) console.log('The published pages are already up to date.');
else {
  const commit = git(['commit-tree', tree, '-p', parent, '-m', `Publish ${git(['rev-parse', '--short', 'HEAD'])}`]);
  git(['branch', '--force', 'main', commit]);
}
if (push) git(['push', '--set-upstream', 'origin', 'source', 'main'], { stdio: 'inherit' });
else console.log('Ready. Publish with: git push -u origin source main');
