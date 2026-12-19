import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

// The public site sync (tools/estate/public_sync.py) copies tools/*.mjs to the public repository and
// blocks the whole push if any of them names an internal reference. Catch that here, at PR time,
// instead of after merge. Keep this pattern in step with CODE_FORBIDDEN in public_sync.py.
const FORBIDDEN = /GOAL-\d+|estate-comms|provider-queue|claude-lenovo|ghp_[A-Za-z0-9]{20}|github_pat_|-----BEGIN [A-Z ]*PRIVATE KEY|AKIA[0-9A-Z]{16}/;

test('shared site code carries no internal markers that would block the public sync', () => {
  const dir = new URL('./', import.meta.url);
  const hits = [];
  for (const name of readdirSync(dir)) {
    if (!name.endsWith('.mjs') || name.endsWith('.test.mjs')) continue;
    readFileSync(new URL(name, dir), 'utf8').split(/\r?\n/).forEach((line, i) => {
      if (FORBIDDEN.test(line)) hits.push(`tools/${name}:${i + 1}`);
    });
  }
  assert.deepEqual(hits, [], `Reword these lines: the public sync would block on them:\n${hits.join('\n')}`);
});
