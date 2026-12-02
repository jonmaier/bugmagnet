import test from 'node:test';
import assert from 'node:assert/strict';
import {listMenuItems, textForMenuId, leafText} from '../extension/menu.js';

import config from '../extension/config.js';

test('ids are unique and parents come before children', () => {
	const items = listMenuItems(config, 'root');
	const seen = new Set(['root']);
	for (const item of items) {
		assert.ok(seen.has(item.parentId), `parent of ${item.id} not created first`);
		assert.ok(!seen.has(item.id), `duplicate id ${item.id}`);
		assert.ok(typeof item.title === 'string' && item.title.length > 0, `empty title for ${item.id}`);
		seen.add(item.id);
	}
	assert.ok(items.length > 300);
});

test('ids are the same on every build', () => {
	assert.deepEqual(listMenuItems(config, 'root'), listMenuItems(config, 'root'));
});

test('every item resolves to text (leaf) or null (submenu)', () => {
	const items = listMenuItems(config, 'root');
	const parents = new Set(items.map((item) => item.parentId));
	for (const item of items) {
		const text = textForMenuId(config, item.id);
		if (parents.has(item.id)) {
			assert.equal(text, null, `${item.id} is a submenu`);
		} else {
			assert.equal(typeof text, 'string', `${item.id} (${item.title}) has no text`);
		}
	}
});

test('resolves strings, arrays, literals and sizes', () => {
	const sample = {
		Names: ['Bob', "O'Neil"],
		Nested: {Empty: {_type: 'literal', value: ''}, Long: {_type: 'size', size: '7', template: 'abc'}}
	};
	assert.equal(textForMenuId(sample, 'v:0/1'), "O'Neil");
	assert.equal(textForMenuId(sample, 'v:1/0'), '');
	assert.equal(textForMenuId(sample, 'v:1/1'), 'abcabca');
});

test('rejects unknown ids and bad size items', () => {
	assert.equal(textForMenuId(config, 'v:999'), null);
	assert.equal(textForMenuId(config, 'v:0/x'), null);
	assert.equal(textForMenuId(config, 'mode:copy'), null);
	assert.equal(textForMenuId(config, undefined), null);
	assert.equal(leafText({_type: 'size', size: 'lots', template: 'a'}), null);
	assert.equal(leafText({_type: 'size', size: 5, template: ''}), null);
	assert.equal(leafText({_type: 'size', size: 0, template: 'a'}), '');
});
