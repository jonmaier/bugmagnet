// Pure helpers shared by the service worker and the tests. No chrome.* here.
//
// A config node is one of:
//   - a string                      -> a menu item that inserts that string
//   - {_type: 'literal', value}     -> a menu item that inserts `value`
//   - {_type: 'size', size, template} -> a menu item that inserts `template`
//                                        repeated/cut to exactly `size` chars
//   - an array                      -> items titled by their own value
//   - any other object              -> a submenu, titled by its key
//
// Menu ids are the path of child indexes from the config root ("v:3/1/4"),
// so a click can be resolved from the id alone. The service worker keeps
// no state between wake-ups.

export const VALUE_PREFIX = 'v:';

const isLeaf = (node) =>
	typeof node === 'string' ||
	(node !== null && typeof node === 'object' && !Array.isArray(node) && '_type' in node);

const isBranch = (node) => node !== null && typeof node === 'object' && !isLeaf(node);

// Children of a branch as [title, node] pairs, in a stable order.
function children(node) {
	if (Array.isArray(node)) {
		return node.map((child) => [typeof child === 'string' ? child : JSON.stringify(child), child]);
	}
	return Object.entries(node);
}

// Flat list of menu items to create, parents always before their children.
export function listMenuItems(config, rootId) {
	const items = [];
	const walk = (node, parentId, path) => {
		children(node).forEach(([title, child], index) => {
			const childPath = path.concat(index);
			const id = VALUE_PREFIX + childPath.join('/');
			if (isLeaf(child)) {
				items.push({id, parentId, title});
			} else if (isBranch(child)) {
				items.push({id, parentId, title});
				walk(child, id, childPath);
			}
		});
	};
	walk(config, rootId, []);
	return items;
}

// The text for a leaf node, or null if the node is not a valid leaf.
export function leafText(node) {
	if (typeof node === 'string') {
		return node;
	}
	if (!isLeaf(node)) {
		return null;
	}
	if (node._type === 'literal') {
		return typeof node.value === 'string' ? node.value : null;
	}
	if (node._type === 'size') {
		const size = parseInt(node.size, 10);
		if (!Number.isFinite(size) || size < 0 || typeof node.template !== 'string' || !node.template) {
			return null;
		}
		return node.template.repeat(Math.ceil(size / node.template.length)).substring(0, size);
	}
	return null;
}

// The text for a clicked menu id, or null if the id does not name a leaf.
export function textForMenuId(config, menuId) {
	if (typeof menuId !== 'string' || !menuId.startsWith(VALUE_PREFIX)) {
		return null;
	}
	let node = config;
	for (const part of menuId.slice(VALUE_PREFIX.length).split('/')) {
		if (!isBranch(node)) {
			return null;
		}
		const entry = children(node)[Number(part)];
		if (!entry) {
			return null;
		}
		node = entry[1];
	}
	return leafText(node);
}
