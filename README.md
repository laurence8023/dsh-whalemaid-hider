# dsh-whalemaid-hider

[简体中文](README.zh.md)

Hides only the **two whale-maid figures shown on the left and right of conversations by the Maid Atelier skin** (`@smalltailqwq/dsh-client-ui-skin-maid-atelier`) in DeepSeek Harness. It is a narrow hider for those figures, not a general UI manager.

## What it hides

The switches appear directly on this plugin's page in Plugins:

| Switch | Default | Effect when on |
| --- | --- | --- |
| Hide the left whale maid | On | Hides the left whale-maid figure at the lower left of the conversation area (the skin's character node marked `data-maid-character="left"`). |
| Hide the right whale maid | On | Hides the right whale-maid figure at the lower right (`right`), including the glasses variant she uses in some model modes (`vision`). |

Both switches are on by default, so the figures are hidden as soon as the plugin is installed. Clearing a switch restores that figure immediately and saves the choice to this plugin's own configuration; no reinstall is needed. The two sides are independent: you can keep only the left, only the right, or hide both.

## What stays untouched

- The palace backdrop (a background on the character stage itself), the sidebar chibi ornament, composer lace, titlebar, sidebar, and all other skin decorations.
- Native DSH UI, other plugins' UI, and the skin's error-page figure ornaments when it fails to load.
- The skin's code, stylesheet, configuration, and internal storage are never modified or read.

## Requirements

- The `@smalltailqwq/dsh-client-ui-skin-maid-atelier` skin installed and enabled. The plugin matches the data attributes the skin puts on its own figures rather than pinning a skin version; it was checked against `0.3.0-rc.4`. With no active skin there is nothing to hide and no error.
- No DSH host version is declared: use the plugin on the DSH builds that load it.

## Install and use

Install this plugin as a DSH bundle (for example from a local tgz or the package directory in this repository in the plugin manager). Then open **Plugins → Installed → Whale maid figure hider**: directly after the description you should see the two switches “Hide the left whale maid” and “Hide the right whale maid”, both checked by default. Clearing one restores its figure. Both defaults in the bundle patch (`cordis.patch.yml`) are `true` as well.

This repository has not been published to npm or dsh-market yet; installing it therefore requires a copy of the package.

## Scope

- Presentation only: the Host declares two live-editable boolean settings, and the browser half keeps just one `<style>` element of its own plus the settings page. No network access, no data collection, no files changed, no Cordis business events emitted.
- Hiding uses `visibility:hidden` + `opacity:0` instead of `display:none`, keeping each figure's box in layout so the skin's own character-fit measurement is unaffected and the remaining figure does not jump when the other side is hidden.

## License

[MIT](LICENSE)

This plugin bundles no code or artwork from the Maid Atelier skin. The names “DeepSeek Harness” and “Maid Atelier” are used only to describe compatibility.
