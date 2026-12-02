# Developing Bug Magnet

There is no build step. Chrome loads the `extension/` folder as-is.

## Layout

- `extension/manifest.json`: Manifest V3 definition.
- `extension/background.js`: the service worker. Builds the context menu and handles clicks by injecting a function into the frame that was right-clicked.
- `extension/menu.js`: pure helpers that turn `config.js` into menu items and turn a clicked menu id back into text.
- `extension/config.js`: the menu contents.
- `test/menu.test.js`: unit tests for `menu.js`.

## Rules that keep it stable

- The service worker holds no state. Chrome stops it after about 30 seconds idle, so a click must be resolvable from the menu item id, `config.js` and `chrome.storage` alone.
- Menu ids are derived from the item's position in `config.js` (for example `v:3/1/4`). Do not generate random ids.
- Event listeners are registered synchronously at the top level of `background.js`.
- Menus are built only in `onInstalled` and `onStartup`, one build at a time.

## Tests

```bash
npm test
```

Requires Node 22 or later. No `npm install` is needed.

## Debugging

Open `chrome://extensions`, find Bug Magnet and click **service worker** to see its console. Failed inserts are logged there with the reason.
