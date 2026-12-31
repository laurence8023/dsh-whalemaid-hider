# dsh-whalemaid-hider

[简体中文](README.zh.md)

Hides the **two whale-maid figures shown on the left and right of conversations by the Maid Atelier skin** (`@smalltailqwq/dsh-client-ui-skin-maid-atelier`) in DeepSeek Harness, lets the right whale maid switch between her regular and glasses artwork, and adjusts the sidebar workspace banner height. It is a narrow tool for that skin, not a general UI manager.

## Switches and behavior

The settings appear directly on this plugin's page in Plugins:

| Switch | Default | Effect |
| --- | --- | --- |
| Hide the left whale maid | On | Hides the whale-maid figure at the lower left of the conversation area (the skin's character node marked `data-maid-character="left"`). |
| Hide the right whale maid | On | Hides the whale-maid figure at the lower right (`right`), including her glasses variant (`vision`). |
| Show glasses on the right whale maid | **Off** | On: the right whale maid uses her glasses artwork (`vision`). Off: she uses her regular artwork (`right`). |
| Workspace banner height | **54 px** | A 22–54 px slider (step 1 px, default 54 px) for the minimum height of each workspace banner in the sidebar; smaller is more compact. |

- Both hiding switches are on by default, so the figures are hidden as soon as the plugin is installed; clearing one restores that figure immediately. The two sides are independent: you can keep only the left, only the right, or hide both.
- **The glasses switch is off by default.** It only switches the right figure's artwork, applies immediately, and takes precedence over the skin's own **“Glasses for Flash”** option: while that skin option normally hides the regular right artwork and shows the glasses artwork, this plugin shows whichever artwork you picked here.
- It only works while the right whale maid would be shown anyway. With **Hide the right whale maid** on, or while the skin itself hides the artwork (for example the skin's “match the model on desktop” mode selecting a model other than the right-side Flash, the skin's scheduled artwork hiding, or the skin's own narrow-screen exit), this switch does not force the right figure into view.
- **Workspace banner height** reuses the skin's own `--maid-workspace-row-height` variable (the skin's own range is 22–54 px, default 54 px) and only affects workspaces, not conversations. Dragging previews the change live; releasing the slider or moving focus away saves it. When set here it overrides the skin manager's or the skin's own setting of the same name.
- All settings apply immediately and save to this plugin's own configuration; no reinstall is needed.

## What stays untouched

- The palace backdrop (a background on the character stage itself), the sidebar chibi ornament, composer lace, titlebar, sidebar, and all other skin decorations.
- Native DSH UI, other plugins' UI, and the skin's error-page figure ornaments when it fails to load.
- The skin's code, stylesheet, settings, and internal storage are never modified or read. The banner height only overrides the CSS variable the skin consumes while this plugin is active; disabling or uninstalling the plugin restores the skin's own value.

## Requirements

- The `@smalltailqwq/dsh-client-ui-skin-maid-atelier` skin installed and enabled. The plugin matches the data attributes the skin puts on its own figures rather than pinning a skin version; the glasses variant was checked against skin `0.4.0-rc.1` (which carries the separate `vision` figure node). With no active skin there is nothing to hide or switch and no error.
- No DSH host version is declared: use the plugin on the DSH builds that load it.

## Install and use

Install from npm:

```sh
dsh plugin --profile desktop add dsh-whalemaid-hider
```

Or install/update it in the DSH plugin manager. Then open **Plugins → Whale maid hider, glasses switch and banner height** (Chinese UI: **鲸鱼娘立绘隐藏、眼镜切换与横幅高度**): directly after the description you should see the settings above. The defaults in `cordis.patch.yml` are `hideLeftMaid: true`, `hideRightMaid: true`, `rightMaidGlasses: false`, `workspaceRowHeight: 54`.

## Scope

- Presentation only: the Host declares three live-editable boolean settings and one 22–54 numeric setting, and the browser half keeps just one `<style>` element of its own plus the settings page. No network access, no data collection, no files changed, no Cordis business events emitted.
- Hiding uses `visibility:hidden` + `opacity:0` instead of `display:none`, keeping each figure's box in layout so the skin's own character-fit measurement is unaffected and the remaining figure does not jump when the other side is hidden. The glasses switch likewise only changes which right-side node is visible while the skin allows it to show; no skin attributes are written.

## License

[MIT](LICENSE)

This plugin bundles no code or artwork from the Maid Atelier skin. The names “DeepSeek Harness” and “Maid Atelier” are used only to describe compatibility.
