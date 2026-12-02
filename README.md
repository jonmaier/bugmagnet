![](screenshots/chrome-medium-tile.png)

Exploratory testing assistant for Chrome. Adds common problematic values and edge cases to the context menu (right-click), so you can keep them handy during exploratory testing sessions.

This is a personal Manifest V3 rebuild of the original [Bug Magnet](https://bugmagnet.org) by Gojko Adzic. It has no build step and no dependencies.

## Install

1. Open `chrome://extensions` and turn on **Developer mode**.
2. Click **Load unpacked** and choose the `extension/` folder.

After changing any file in `extension/`, click the reload icon on the extension's card.

## Usage

Right-click a text field, open **Bug Magnet**, and pick a value. It is typed in at the caret of the field you right-clicked. Selected text is replaced, as with Paste. On macOS, right-clicking directly on a word selects it, so right-click in empty space to add without replacing.

Works on inputs, text areas, content-editable elements, fields inside iframes (including cross-origin) and shadow DOM. It cannot run on `chrome://` pages or the Chrome Web Store.

### Modes

Switch in **Bug Magnet > Mode**. The choice is remembered.

- **Insert value**: types the value into the focused field, so frameworks such as React see real input events.
- **Copy to clipboard**: copies the value so you can paste it yourself.

### Customising the menu

Edit `extension/config.js`, then reload the extension. Objects become submenus, strings become items. See the comment at the top of `extension/menu.js` for the item types.

See [CONTRIBUTING.md](CONTRIBUTING.md) for how the code is laid out.

## Authors 

* [Gojko Adzic](https://gojko.net) 
* [@bbbco](http://twitter.com/bbbco) (old Firefox Addon)

----

## Icon credit

Magnet icon from [Woothemes Ultimate Icon Set by Nishan Sothilingam](http://iconfindr.com/1vSsaKB)
