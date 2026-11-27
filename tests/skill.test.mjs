import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const ruta = 'C:/Users/Yeferson/.opencode/skills/ui-ux-designer/SKILL.md';
const skill = readFileSync(ruta, 'utf8');

test('skill ui-ux-designer instalada localmente y actualizada', () => {
  assert.match(skill, /^---\nname: ui-ux-designer\ndescription:/);
  assert.match(skill, /#1A0B2E/);
  assert.match(skill, /#A855F7/);
  assert.match(skill, /#E879F9/);
  assert.match(skill, /Candara/);
  assert.match(skill, /Checklist/);
  assert.match(skill, /prefers-reduced-motion/);
  assert.doesNotMatch(skill, /#F3F0E8/);
});
