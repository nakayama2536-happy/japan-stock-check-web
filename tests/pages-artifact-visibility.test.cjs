const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

test('Pages deployment checks uploaded artifact visibility after privacy gate',()=>{
 const w=fs.readFileSync('.github/workflows/deploy-pages.yml','utf8');
 assert(w.includes('actions: read'));
 assert(w.indexOf('Pre-deploy public safety gate') < w.indexOf('actions/upload-pages-artifact@'));
 assert(w.indexOf('actions/upload-pages-artifact@') < w.indexOf('Wait for Pages artifact API visibility'));
 assert(w.indexOf('Wait for Pages artifact API visibility') < w.indexOf('actions/deploy-pages@'));
 assert(w.includes('/actions/runs/${GITHUB_RUN_ID}/artifacts?per_page=100'));
 assert(w.includes('select(.name=="github-pages" and .expired==false)'));
 assert(w.includes('Pages artifact not visible within 90 seconds'));
 assert(w.includes('exit 1'));
 assert(!w.includes('cancel-in-progress: false')); // deployment must not race older versions
});
