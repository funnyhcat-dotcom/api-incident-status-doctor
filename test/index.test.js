import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { auditIncidentStatusDocs, formatReport, parseArgs } from '../src/index.js';

const good = readFileSync(new URL('../examples/good.md', import.meta.url), 'utf8');
const bad = readFileSync(new URL('../examples/bad.md', import.meta.url), 'utf8');

test('good incident status docs score highly', () => {
  const report = auditIncidentStatusDocs(good, { minScore: 90 });
  assert.equal(report.passed, true);
  assert.ok(report.score >= 95);
});

test('bad docs fail with recommendations', () => {
  const report = auditIncidentStatusDocs(bad, { minScore: 80 });
  assert.equal(report.passed, false);
  assert.ok(report.score < 25);
  assert.ok(report.recommendations.some(r => r.includes('severity')));
});

test('warnings catch incident rough edges', () => {
  const report = auditIncidentStatusDocs('incident outage maintenance resolved', { minScore: 1 });
  assert.ok(report.warnings.length >= 2);
});

test('formats readable report', () => {
  assert.match(formatReport(auditIncidentStatusDocs(bad)), /api-incident-status-doctor score/);
});

test('parses args', () => {
  assert.deepEqual(parseArgs(['docs.md', '--min-score', '90', '--json']), { file: 'docs.md', minScore: 90, json: true, help: false, expectFail: false });
});
