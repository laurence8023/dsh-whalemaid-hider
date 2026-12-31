# dsh-whalemaid-hider

[简体中文](README.zh.md)

Hides the **two whale-maid figures shown on the left and right of conversations by the Maid Atelier skin** (`@smalltailqwq/dsh-client-ui-skin-maid-atelier`) in DeepSeek Harness, lets the right whale maid switch between her regular and glasses artwork, and adjusts the sidebar: workspace banner height, navigation row height, conversation list row height, section spacing, and four independent font sizes (navigation labels, the Workspaces heading, workspace names, conversation names). It is a narrow tool for that skin, not a general UI manager.

The plugin's display name is always **Whale maid figure hider** (Chinese: **鲸鱼娘立绘隐藏**); it does not grow with new settings.

## Switches and behavior

The settings appear directly on this plugin's page in Plugins:

| Switch | Default | Effect |
| --- | --- | --- |
| Hide the left whale maid | On | Hides the whale-maid figure at the lower left of the conversation area (the skin's character node marked `data-maid-character="left"`). |
| Hide the right whale maid | On | Hides the whale-maid figure at the lower right (`right`), including her glasses variant (`vision`). |
| Show glasses on the right whale maid | **Off** | On: the right whale maid uses her glasses artwork (`vision`). Off: she uses her regular artwork (`right`). |
| Workspace banner height | **54 px** | A 22–54 px slider (step 1 px, default 54 px) for the minimum height of each workspace banner in the sidebar; smaller is more compact. |
| Sidebar navigation row height | **32 px** | A 24–48 px slider (step 1 px, default 32 px = DSH's native height) for each navigation row in the expanded sidebar (Plugins, Plugins market, … More); smaller is more compact. The collapsed icon rail is unchanged. |
| Conversation list row height | **32 px** | A 24–48 px slider (step 1 px, default 32 px = the skin's/native row height) for the height of each conversation row in the sidebar list (e.g. dsh-whalemaid-hider, newAPI兼容层-2 …); smaller is more compact. Only the row height changes — text size, times, icons and “Show N more conversations” are untouched. |
| Sidebar section spacing | **0 px** | A −8…+8 px slider (step 1 px, default 0 = leave as-is) for the vertical gaps New session → navigation list, between navigation rows, and navigation list → Workspaces. **Negative tightens** (smaller is tighter; up to 8 px is taken from each native gap, never below zero); **positive loosens** (larger means more space). |
| Navigation text font size | **14 px** | 12–18 px; only the navigation item labels in the expanded sidebar (Plugins, Plugins market, … More; DSH native 14 px). |
| “Workspaces” heading font size | **15 px** | 12–18 px; only the small Workspaces heading (skin native 15 px); its search/view/add buttons and the workspace list are untouched. |
| Workspace name font size | **15 px** | 12–18 px; only each workspace name in the sidebar (AI_test, Default workspace, nested workspaces included; skin native 15 px, nested 14 px); conversation names and icons are untouched. |
| Conversation name font size | **13 px** | 12–18 px; only each conversation name in the sidebar (skin native 13 px); times, icons and “Show N more conversations” are untouched. |

- Both hiding switches are on by default, so the figures are hidden as soon as the plugin is installed; clearing one restores that figure immediately. The two sides are independent: you can keep only the left, only the right, or hide both.
- **The glasses switch is off by default.** It only switches the right figure's artwork, applies immediately, and takes precedence over the skin's own **“Glasses for Flash”** option: while that skin option normally hides the regular right artwork and shows the glasses artwork, this plugin shows whichever artwork you picked here.
- It only works while the right whale maid would be shown anyway. With **Hide the right whale maid** on, or while the skin itself hides the artwork (for example the skin's “match the model on desktop” mode selecting a model other than the right-side Flash, the skin's scheduled artwork hiding, or the skin's own narrow-screen exit), this switch does not force the right figure into view.
- **Workspace banner height** reuses the skin's own `--maid-workspace-row-height` variable (the skin's own range is 22–54 px, default 54 px) and only affects workspaces, not conversations. Dragging previews the change live; releasing the slider or moving focus away saves it. When set here it overrides the skin manager's or the skin's own setting of the same name.
- **Sidebar navigation row height** only affects the expanded sidebar's navigation rows (including the More button, which shares the native row style). At 32 px (the default) the plugin emits no rule and DSH stays exactly native; smaller values make the list more compact. The collapsed icon rail keeps its native 36 px round-icon layout.
- **Conversation list row height** only affects the conversation rows of the sidebar list (the nodes the skin marks `data-maid-session-row`, under workspaces and in the flat list). At 32 px (the default) no rule is emitted; smaller values make conversations more compact, larger gives more spacing. Row content stays vertically centred; conversation name size, times, icons and the “Show N more conversations” button are untouched.
- **Sidebar section spacing** defaults to 0 px (leave as-is) and emits no rule at that value. Each native separator (new-session button margin-bottom 8, new-session row margin-bottom 6, scroll region margin-top 4, the scroll grid's top row 8, gap between navigation rows 2, navigation-list margin-bottom 8, the scroll grid's 2 px row before Workspaces) gets the slider value added: **negative tightens** (e.g. −8 zeros them all and never goes below zero), **positive loosens** (larger means more space).
- The four **font size** sliders are independent, one per text group: navigation labels (native 14 px), the Workspaces heading (skin 15 px), workspace names (skin 15 px, nested 14 px), conversation names (skin 13 px). Each default equals the native value and emits no rule for that group; other values override only that group's selector, never another group's. The brand title, New session button, row times / counters and everything else are outside these four sliders and stay as they are. Native 22 px row line height is kept, so labels up to 18 px still fit the native 32 px rows.
- **Every slider has a “Reset to default” button** on its right: it is disabled while the value already equals the default; clicking it restores the default, previews it immediately, saves it, and clears any unsaved drag draft. It is also disabled while read-only or while a save is in progress.
- All settings apply immediately and save to this plugin's own configuration; no reinstall is needed.

## What stays untouched

- The palace backdrop (a background on the character stage itself), the sidebar chibi ornament, composer lace, titlebar, sidebar, and all other skin decorations.
- Native DSH UI (apart from the navigation row height, conversation list row height, the three separators and four font sizes that the sliders explicitly adjust), other plugins' UI, and the skin's error-page figure ornaments when it fails to load.
- The skin's code, stylesheet, settings, and internal storage are never modified or read. The banner height only overrides the CSS variable the skin consumes, and the two sidebar spacing sliders only add rules to this plugin's own `<style>`; disabling or uninstalling the plugin restores everything.

## Requirements

- The `@smalltailqwq/dsh-client-ui-skin-maid-atelier` skin installed and enabled. The plugin matches the data attributes the skin puts on its own figures rather than pinning a skin version; the glasses variant was checked against skin `0.4.0-rc.1` (which carries the separate `vision` figure node). With no active skin there is nothing to hide or switch and no error. The navigation row height, conversation list row height, section spacing and the four font sizes match the DSH 0.4.0-rc.2 sidebar class suffixes and the skin's row markers, and only apply to the expanded sidebar while the Maid Atelier skin is active.
- No DSH host version is declared: use the plugin on the DSH builds that load it.

## Install and use

Install from npm:

```sh
dsh plugin --profile desktop add dsh-whalemaid-hider
```

Or install/update it in the DSH plugin manager. Then open **Plugins → Whale maid figure hider** (Chinese UI: **鲸鱼娘立绘隐藏**): directly after the description you should see the settings above. The defaults in `cordis.patch.yml` are `hideLeftMaid: true`, `hideRightMaid: true`, `rightMaidGlasses: false`, `workspaceRowHeight: 54`, `sidebarNavRowHeight: 32`, `sidebarSessionRowHeight: 32`, `sidebarSectionGap: 0`, `sidebarNavFontSize: 14`, `sidebarSectionFontSize: 15`, `sidebarWorkspaceFontSize: 15`, `sidebarSessionFontSize: 13`.

## Scope

- Presentation only: the Host declares three live-editable boolean settings and eight numeric settings (22–54, 24–48, 24–48, −8…8, four of 12–18), and the browser half keeps just one `<style>` element of its own plus the settings page. No network access, no data collection, no files changed, no Cordis business events emitted.
- Hiding uses `visibility:hidden` + `opacity:0` instead of `display:none`, keeping each figure's box in layout so the skin's own character-fit measurement is unaffected and the remaining figure does not jump when the other side is hidden. The glasses switch likewise only changes which right-side node is visible while the skin allows it to show; no skin attributes are written.

## License

[MIT](LICENSE)

This plugin bundles no code or artwork from the Maid Atelier skin. The names “DeepSeek Harness” and “Maid Atelier” are used only to describe compatibility.
