'use strict';
// node --test hooks/session-sync/test-here.js
// This repository's own check of the session-start hook (BL-025): the session starts, whatever is wrong. It runs the
// hook as Claude Code does, through compat/door.js, on throwaway projects. The shared kit is compat/kit.js.

const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const repo = path.resolve(__dirname, '../..');
const temp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'session-sync-'));
const git = (folder, ...args) => assert.strictEqual(spawnSync('git', ['-C', folder, ...args]).status, 0, `git ${args[0]}`);

// A project whose messages.sh is a stand-in, or none.
function project(script) {
  const folder = temp();
  fs.mkdirSync(path.join(folder, 'Messages'));
  if (script !== null) fs.writeFileSync(path.join(folder, 'Messages', 'messages.sh'), script);
  return folder;
}

// Starts a session: the answer the host reads, and how long it waited.
function start(folder, env = {}) {
  const home = temp();
  const all = { ...process.env, CLAUDE_PROJECT_DIR: folder, AI_AGENT: '', AGENTJIG_OFF: '', AGENTJIG_HOME: home, LOCALAPPDATA: home };
  // Windows takes the names of variables in any case, so Path must go before PATH can be set.
  if ('PATH' in env) for (const name of Object.keys(all)) if (name.toUpperCase() === 'PATH') delete all[name];
  const started = Date.now();
  const run = spawnSync(process.execPath, [path.join(repo, 'compat/door.js'), __dirname], {
    input: JSON.stringify({ hook_event_name: 'SessionStart', source: 'startup', cwd: folder }),
    env: { ...all, ...env },
    encoding: 'utf8',
    timeout: 60000, // the limit in .claude/settings.json
  });
  assert.strictEqual(run.status, 0, `the session would not start cleanly: ${run.error || run.stderr}`);
  return { answer: run.stdout ? JSON.parse(run.stdout) : null, ms: Date.now() - started };
}

test('no sh on the computer', () => {
  assert.match(start(project('exit 0\n'), { PATH: temp() }).answer.systemMessage, /session-sync is off line/);
});

test('no messages.sh', () => {
  assert.match(start(project(null)).answer.systemMessage, /session-sync is off line/);
});

test('a sync that hangs', () => {
  const { answer, ms } = start(project('sleep 55\n'));
  assert.match(answer.systemMessage, /session-sync is off line/);
  assert.ok(ms < 60000, `the session waited ${ms} ms`);
});

test('a fetch that fails, with the real messages.sh', () => {
  const folder = temp();
  fs.cpSync(path.join(repo, 'Messages'), path.join(folder, 'Messages'), { recursive: true });
  git(folder, 'init', '--quiet', '--initial-branch=master');
  git(folder, 'remote', 'add', 'origin', path.join(folder, 'no-such-repository'));
  const { answer } = start(folder);
  assert.match(answer.hookSpecificOutput.additionalContext, /reach/i);
});
