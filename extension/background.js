import config from './config.js';
import {listMenuItems, textForMenuId} from './menu.js';

// The service worker is stateless: Chrome stops it after ~30s idle and starts
// it again for each event. Everything a click needs is derived from the menu
// item id, config.js, and chrome.storage.

const ROOT_ID = 'root';
const MODE_PREFIX = 'mode:';
const MODES = {insert: 'Insert value', copy: 'Copy to clipboard'};
const DEFAULT_MODE = 'insert';

async function getMode() {
	const {mode} = await chrome.storage.local.get('mode');
	return mode in MODES ? mode : DEFAULT_MODE;
}

function createItem(properties) {
	return new Promise((resolve) => {
		chrome.contextMenus.create(properties, () => {
			if (chrome.runtime.lastError) {
				console.error('[BugMagnet] menu item failed', properties.id, chrome.runtime.lastError.message);
			}
			resolve();
		});
	});
}

async function buildMenus() {
	await chrome.contextMenus.removeAll();
	const mode = await getMode();
	const contexts = ['all'];
	const pending = [createItem({id: ROOT_ID, title: 'Bug Magnet', contexts})];
	for (const item of listMenuItems(config, ROOT_ID)) {
		pending.push(createItem({...item, contexts}));
	}
	pending.push(createItem({id: 'sep', parentId: ROOT_ID, type: 'separator', contexts}));
	pending.push(createItem({id: 'modes', parentId: ROOT_ID, title: 'Mode', contexts}));
	for (const [key, title] of Object.entries(MODES)) {
		pending.push(createItem({
			id: MODE_PREFIX + key, parentId: 'modes', type: 'radio', checked: key === mode, title, contexts
		}));
	}
	await Promise.all(pending);
}

// Builds never overlap: each one waits for the previous one to finish.
let buildQueue = Promise.resolve();
function rebuildMenus() {
	buildQueue = buildQueue.then(buildMenus).catch((e) => console.error('[BugMagnet] menu build failed', e));
	return buildQueue;
}

// ---- Functions below run inside the page (injected), so they must be
// ---- self-contained and cannot use anything from this file.

// Types `text` into the focused field at the caret, the way typing or pasting
// would, so frameworks (React etc.) and rich-text editors see real input
// events. Selected text is replaced; note that on macOS a right-click on a
// word selects that word.
// Returns 'ok' or a short reason.
function insertIntoFocusedField(text) {
	let el = document.activeElement;
	while (el && el.shadowRoot && el.shadowRoot.activeElement) {
		el = el.shadowRoot.activeElement;
	}
	if (!el) {
		return 'nothing focused';
	}
	const typeText = () => {
		try {
			return document.execCommand('insertText', false, text);
		} catch (e) {
			return false;
		}
	};
	const nonTextInputs = ['checkbox', 'radio', 'file', 'button', 'submit', 'reset', 'image', 'range', 'color', 'hidden'];
	const isTextControl = el instanceof HTMLTextAreaElement ||
		(el instanceof HTMLInputElement && !nonTextInputs.includes(el.type));

	if (isTextControl) {
		if (el.disabled || el.readOnly) {
			return 'field is read-only';
		}
		const before = el.value;
		if (text === '') {
			return 'ok';
		}
		if (el.maxLength >= 0 && before.length >= el.maxLength) {
			return 'field is at its maximum length';
		}
		el.focus();
		// Some input types (number, email) do not expose a caret; append there.
		let start = null;
		let end = null;
		try {
			start = el.selectionStart;
			end = el.selectionEnd;
		} catch (e) {
			// No caret on this input type.
		}
		if (start === null || end === null) {
			start = end = before.length;
		}
		if (typeText() && el.value !== before) {
			return 'ok';
		}
		// Fallback for fields that refuse execCommand (e.g. type=number):
		// set the value through the native setter, which frameworks observe.
		const prototype = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
		Object.getOwnPropertyDescriptor(prototype, 'value').set.call(el, before.slice(0, start) + text + before.slice(end));
		try {
			el.setSelectionRange(start + text.length, start + text.length);
		} catch (e) {
			// No caret on this input type.
		}
		el.dispatchEvent(new InputEvent('input', {bubbles: true, composed: true, inputType: 'insertText', data: text}));
		el.dispatchEvent(new Event('change', {bubbles: true}));
		return el.value !== before ? 'ok' : 'field rejected the value';
	}

	if (el.isContentEditable) {
		if (text === '') {
			return 'ok';
		}
		el.focus();
		const selection = getSelection();
		if (!selection.rangeCount || !el.contains(selection.anchorNode)) {
			selection.selectAllChildren(el);
			selection.collapseToEnd();
		}
		if (!typeText()) {
			el.append(text);
			el.dispatchEvent(new InputEvent('input', {bubbles: true, composed: true, inputType: 'insertText', data: text}));
		}
		return 'ok';
	}

	const describe = `<${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}${el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).join('.') : ''}>`;
	return `focused element is not editable: ${describe}`;
}

async function copyInPage(text) {
	try {
		await navigator.clipboard.writeText(text);
		return 'ok';
	} catch (e) {
		// Falls through, e.g. when the document is not focused.
	}
	const onCopy = (event) => {
		event.clipboardData.setData('text/plain', text);
		event.preventDefault();
		event.stopImmediatePropagation();
	};
	window.addEventListener('copy', onCopy, true);
	try {
		return document.execCommand('copy') ? 'ok' : 'copy was blocked';
	} finally {
		window.removeEventListener('copy', onCopy, true);
	}
}

// ---- End of injected functions.

async function handleClick(info, tab) {
	const menuId = String(info.menuItemId);
	if (menuId.startsWith(MODE_PREFIX)) {
		await chrome.storage.local.set({mode: menuId.slice(MODE_PREFIX.length)});
		return;
	}
	const text = textForMenuId(config, menuId);
	if (text === null || !tab || typeof tab.id !== 'number') {
		console.warn('[BugMagnet] click ignored', {menuId, hasText: text !== null, tabId: tab && tab.id});
		return;
	}
	const mode = await getMode();
	const [injection] = await chrome.scripting.executeScript({
		target: {tabId: tab.id, frameIds: [info.frameId || 0]},
		func: mode === 'copy' ? copyInPage : insertIntoFocusedField,
		args: [text]
	});
	const result = injection && injection.result;
	const details = {menuId, frameId: info.frameId || 0, url: info.frameUrl || info.pageUrl, length: text.length};
	if (result === 'ok') {
		console.log(`[BugMagnet] ${mode} ok`, details);
	} else {
		console.warn(`[BugMagnet] ${mode} failed: ${result}`, details);
	}
}

// Listeners are registered synchronously at the top level so that Chrome
// delivers the event that woke the worker.
chrome.contextMenus.onClicked.addListener((info, tab) => {
	handleClick(info, tab).catch((e) => console.error('[BugMagnet] click failed', e));
});
// Menus persist across worker restarts, so they are only (re)built when the
// extension is installed/updated/reloaded and when the browser starts.
chrome.runtime.onInstalled.addListener(rebuildMenus);
chrome.runtime.onStartup.addListener(rebuildMenus);
