# dsh-whalemaid-hider

[简体中文（默认）](README.md)

Hides the **whale-maid figures shown on the left and right of conversations by the Maid Atelier skin** (`@smalltailqwq/dsh-client-ui-skin-maid-atelier`) in DeepSeek Harness, lets the right whale maid switch between her regular and glasses artwork, and adjusts the sidebar: workspace banner height, navigation row height, conversation list row height, section spacing, and independent font sizes (navigation labels, the Workspaces heading, workspace names, conversation names). It is a narrow tool for that skin, not a general UI manager.

The plugin's display name is **Whale maid figure hider & small-screen compact mode** (Chinese: **鲸鱼娘立绘隐藏及小屏紧凑模式**).

**A fresh install is already in compact mode.** Since 0.1.7 the plugin defaults ARE the compact set (banner 30 px, navigation row 24 px, conversation row 24 px, section spacing −5 px, every font group 13 px, landing trim on the conversation page at 65 px). To return the sidebar to the skin's / DSH's own sizes, click **Non-compact (native)** in the compact-mode card (card title: “Small-screen compact mode”) of the settings page, or **Restore native** next to an individual slider. The presets change only that card; the figure switches, brightness and the compatibility switches are left alone.

## Switches and behavior

The settings page has these cards, top to bottom:

1. **Whale-maid figures** — the figure switches, always visible.
2. **Small-screen compact mode** — the preset buttons (“Compact mode (default)”, “Non-compact (native)”) in its header, always visible; below them the per-setting details (Caption bar and top trim, Sidebar heights and spacing, Font sizes), **collapsed at first**. The Show details button at the bottom of the card opens them (the number in brackets is generated from the actual row count), “Hide details” folds them back, and the last choice is remembered.
3. **Light background brightness** — a slider on its own, part of no preset.
4. **Compatibility with other plugins** — switches whose titles name the full package they affect (`dsh-always-on-top`, `@kenz1117/dsh-ui-usage-billing`).

The settings inside those cards, in page order once the details are expanded:

| Setting | Default (fresh install) | Native (skin / DSH) | Effect |
| --- | --- | --- | --- |
| Hide the left whale maid | On | On | Hides the whale-maid figure at the lower left of the conversation area (`data-maid-character="left"`). |
| Hide the right whale maid | On | On | Hides the whale-maid figure at the lower right (`right`), including her glasses variant (`vision`). |
| Show glasses on the right whale maid | Off | Off | On: the right whale maid uses her glasses artwork (`vision`). Off: she uses her regular artwork (`right`). |
| Edge-to-edge top · immersive title bar (experimental) | On | — | Windows desktop window only: the sidebar and conversation column start at the very top edge, see below. |
| Right-aligned caption menu (experimental) | On | — | Moves the 应用 / 编辑 menu to the window's top right, see below. |
| Use the new-session top trim during conversations (experimental) | **On** | Off | On: the conversation page keeps the new-session deep-blue band + bow + white lace. Off: the conversation page returns to the skin's native gold-lined damask ornament. |
| Workspace banner height | **30 px** | 54 px | 22–54 px slider, step 1 px: minimum height of each workspace banner in the sidebar; smaller is more compact. |
| Sidebar navigation row height | **24 px** | 32 px | 24–48 px slider, step 1 px: height of each navigation row in the expanded sidebar (Plugins, Plugins market, … More). The collapsed icon rail is unchanged. |
| Conversation list row height | **24 px** | 32 px | 24–48 px slider, step 1 px: height of each conversation row in the sidebar list. Only the row height changes — text size, times, icons and “Show N more conversations” are untouched. |
| Sidebar section spacing | **−5 px** | 0 px | −8…+8 px slider, step 1 px, for the vertical gaps New session → navigation list, between navigation rows, and navigation list → Workspaces. **Negative tightens** (up to 8 px is taken from each native gap, never below zero); **positive loosens**. |
| Navigation text font size | **13 px** | 14 px | 12–18 px; only the navigation item labels in the expanded sidebar (Plugins, Plugins market, … More). |
| “Workspaces” heading font size | **13 px** | 15 px | 12–18 px; only the small Workspaces heading; its search/view/add buttons and the workspace list are untouched. |
| Workspace name font size | **13 px** | 15 px | 12–18 px; only each workspace name in the sidebar (nested workspaces included; skin native 15 px, nested 14 px); conversation names and icons are untouched. |
| Conversation name font size | **13 px** | 13 px | 12–18 px; only each conversation name in the sidebar; times, icons and “Show N more conversations” are untouched. |
| Light background brightness | **80 %** | 80 % | 60–100 % slider, step 1, see below. **A card of its own, between the compact-mode card and “Compatibility with other plugins”.** |
| `@kenz1117/dsh-ui-usage-billing`: blend its sidebar usage card into the skin (experimental) | On | — | Switch, see below. Part of the “Compatibility with other plugins” card; the very last item on the page. |
| `dsh-always-on-top`: keep the pin button visible while unpinned (experimental) | On | — | Switch, see below. Part of the “Compatibility with other plugins” card. |

- The hiding switches are on by default, so the figures are hidden as soon as the plugin is installed; clearing one restores that figure immediately. The two sides are independent: you can keep only the left, only the right, or hide both.
- **The glasses switch is off by default.** It only switches the right figure's artwork between regular and glasses, applies immediately, and takes precedence over the skin's own **“Glasses for Flash”** option. It only works while the right whale maid would be shown anyway: with Hide the right whale maid on, or while the skin itself hides the artwork (the skin's “match the model” mode selecting another model, its scheduled artwork hiding, or its narrow-screen exit), this switch does not force the right figure into view.
- **Workspace banner height** reuses the skin's own `--maid-workspace-row-height` variable and only affects workspaces, not conversations. Dragging previews live; releasing the slider or moving focus away saves it. When set here it overrides the skin manager's or the skin's own setting of the same name.
- **Sidebar navigation row height** only affects the expanded sidebar's navigation rows (including the More button, which shares the native row style): the native 32 px emits no rule; smaller values make the list more compact and scale down the “unpin” button. The collapsed icon rail keeps its native layout.
- **Conversation list row height** only affects the conversation rows of the sidebar list (the nodes the skin marks `data-maid-session-row`, under workspaces and in the flat list): the native 32 px emits no rule; other values set only those rows' `height`. Row content stays vertically centred; conversation name size, times, icons and the “Show N more conversations” button are untouched.
- **Sidebar section spacing** at the native 0 px emits no rule. Each native separator (new-session button margin-bottom 8, new-session row margin-bottom 6, scroll region margin-top 4, the scroll grid's top row 8, gap between navigation rows 2, navigation-list margin-bottom 8, the scroll grid's 2 px row before Workspaces) gets the slider value added: negative tightens and never goes below zero; positive loosens.
- The **font size** sliders are independent, one per text group: navigation labels (native 14 px), the Workspaces heading (skin 15 px), workspace names (skin 15 px, nested 14 px), conversation names (skin 13 px). A group at its native value emits no rule; other values override only that group's selector. The brand title, New session button, row times / counters and everything else are outside these sliders. Native 22 px row line height is kept, so labels up to 18 px still fit the native 32 px rows.
- **Every slider has a “Restore native” button** on its right: it goes back to the skin / DSH native value (banner 54, navigation row 32, conversation row 32, section spacing 0, fonts 14/15/15/13, trim height 65, caption inset 146, brightness 80 %), **not** the plugin's compact default. It is disabled while the value already equals the native value; clicking it previews immediately, saves, and clears any unsaved drag draft. It is also disabled while read-only or while a save is in progress.
- All settings apply immediately and save to this plugin's own configuration; no reinstall is needed.

## What stays untouched

- The palace backdrop (a background on the character stage itself), the sidebar chibi ornament, composer lace, titlebar, sidebar, and all other skin decorations.
- Native DSH UI (apart from the navigation row height, conversation list row height, spacing and the font sizes that the sliders explicitly adjust), other plugins' UI, and the skin's error-page figure ornaments when it fails to load.
- The skin's code, stylesheet, settings, and internal storage are never modified or read. The banner height only overrides the CSS variable the skin consumes; the sidebar spacing, fonts, brightness and pin-button polish only add rules to this plugin's own `<style>`; disabling or uninstalling the plugin restores everything.

## Requirements

- The `@smalltailqwq/dsh-client-ui-skin-maid-atelier` skin installed and enabled. The plugin matches the data attributes the skin puts on its own figures rather than pinning a skin version; the glasses variant was checked against skin `0.4.0-rc.1` (which carries the separate `vision` figure node). With no active skin there is nothing to hide or switch and no error. The navigation row height, conversation list row height, section spacing and the font sizes match the DSH 0.4.0-rc.2 sidebar class suffixes and the skin's row markers, and only apply to the expanded sidebar while the Maid Atelier skin is active.
- No DSH host version is declared: use the plugin on the DSH builds that load it.

## Install and use

Install from npm:

```sh
dsh plugin --profile desktop add dsh-whalemaid-hider
```

Or install/update it in the DSH plugin manager. Then open **Plugins → Whale maid figure hider & small-screen compact mode** (Chinese UI: **鲸鱼娘立绘隐藏及小屏紧凑模式**): directly after the description you should see the settings above. The bundled `cordis.patch.yml` template already carries the compact defaults: `hideLeftMaid: true`, `hideRightMaid: true`, `rightMaidGlasses: false`, `immersiveTop: true`, `captionRight: true`, `landingTrim: true`, `landingTrimHeight: 65`, `captionRightInset: 146`, `workspaceRowHeight: 30`, `sidebarNavRowHeight: 24`, `sidebarSessionRowHeight: 24`, `sidebarSectionGap: -5`, `sidebarNavFontSize: 13`, `sidebarSectionFontSize: 13`, `sidebarWorkspaceFontSize: 13`, `sidebarSessionFontSize: 13`, `sceneBrightnessLight: 80`, `pinButtonVisible: true`.

## Quick setup (since 0.1.7)

The header of the compact-mode card (its title reads “Small-screen compact mode”) offers one-click preset buttons that are always visible. A click submits that card's preset fields as **one atomic write**, applies immediately and saves. **A preset only acts on that compact-mode card:**

| Button | Effect |
| --- | --- |
| **Non-compact (native)** | Returns every setting in this card to the skin's / DSH's native values: Edge-to-edge top and the right-aligned menu stay on (menu 146 px from the right), **Use the new-session top trim during conversations off** (the conversation page returns to the native gold damask, trim height 65 px), banner 54 px, navigation row 32 px, conversation row 32 px, section spacing 0 px, font groups 14/15/15/13 px. |
| **Compact mode (default)** | Sets every setting in this card to the plugin's compact defaults: Edge-to-edge top and the right-aligned menu stay on (menu 146 px from the right), **Use the new-session top trim during conversations on** (trim height 65 px), banner 30 px, navigation row 24 px, conversation row 24 px, section spacing −5 px, every font group 13 px. |

- The preset buttons write **each field of the compact-mode card** as an explicit value (`set`): Edge-to-edge top, Right-aligned caption menu, Caption menu distance from right edge, Use the new-session top trim during conversations, New-session top trim height, Workspace banner height, Sidebar navigation row height, Conversation list row height, Sidebar section spacing, Navigation text font size, “Workspaces” heading font size, Workspace name font size and Conversation name font size. One click therefore lands exactly on the preset whatever was changed in this card before; there is never a half-applied state.
- When this card already equals a preset, that preset's button is outlined as the current state (after a fresh install it is **Compact mode (default)**); clicking it again only prints “already …” under the buttons and writes nothing. The other button is always clickable to switch in one go. The outline looks only at this card, never at the other cards.
- The preset buttons are unavailable while a save is in flight (they briefly grey out) or while the configuration is read-only.
- The preset buttons **never touch any setting in the other cards**:
  - **Whale-maid figures**: Hide the left whale maid, Hide the right whale maid and Show glasses on the right whale maid keep whatever you chose (even “only one side hidden” or glasses on is never reset).
  - **Light background brightness**: not in a preset, never previewed or written, your value stays; its own Restore native returns it to 80 %.
  - **Compatibility with other plugins**: the compatibility switches are plain toggles the presets never touch.

## Caption menu distance from the right edge (since 0.1.7)

While **Right-aligned caption menu** is on, the 应用 / 编辑 menu buttons sit at the top right. If buttons from **other plugins** (pin, toolbars, etc.) collide with them there, move the menu left with the slider right below the switch: **Caption menu distance from right edge** (`captionRightInset`).

- Meaning: distance from the window's right edge to the menu's right edge, **138–480 px, default 146 px, step 1 px**. The native minimise / maximise / close buttons take the rightmost 138 px; 146 px = 138 + an 8 px gap. Larger moves the menu further left.
- Same controls as every number setting above: slider | − | number box with `px` | + | Restore native.
- Coexistence with the `dsh-always-on-top` pin button (fixed at `right:146px`, 28 px wide): while that button is in the page, the menu automatically leaves at least its width plus a gap, so the distance is **never below 182 px** (the larger of your value and 182). Without that plugin there is no such floor: values down to 138 px apply as set.
- With **Right-aligned caption menu** off, this setting emits no rule (the menu is back at its native top-left position); the value is kept and used again when the switch is turned back on.

### Light background brightness (since 0.1.7)

- `sceneBrightnessLight`: slider 60–100%, default 80%, step 1, unit %. It mirrors the skin's own “Light background brightness” setting: this plugin declares the skin's own variable `--maid-scene-brightness-light` (the skin writes it inline on `<html>`, as a 0.60–1.00 factor) under `body[data-dsh-maid-atelier]` in its own stylesheet, overriding the skin's value for exactly what the skin does with it — `filter: brightness()` on `[data-skin-chrome=character-stage]` (the palace backdrop and the stage holding both figures) in the light theme. 100% is the original artwork brightness, smaller darkens; the dark theme uses other artwork and is not affected.
- Only the variable is overridden in this plugin's stylesheet; the skin's files, settings and skin-manager storage are not touched. Turning the plugin off returns the skin's own value.
- Restore native returns it to 80 %; no preset touches it, keeping your current choice.

### Blend the billing plugin’s sidebar card into the skin (experimental, since 0.1.9)

- `billingCardBlend`: switch, default on. The optional usage-billing plugin `dsh-ui-usage-billing` (`@kenz1117/dsh-ui-usage-billing`, verified against 1.8.18) puts a “Today’s tokens” card at the bottom of the sidebar; in the light theme it is a white card with dark text and blue icons, which looks out of place on the Maid Atelier’s deep-blue, gold-lined sidebar.
- While on (Maid Atelier skin only, `body[data-dsh-maid-atelier]`), this plugin **only re-declares the colour variables that card already reads**, so that at rest it almost disappears:
  - **Card — transparent at rest**: no fill, no border, no inset ring, no top hairline, no shadow — the card is fully transparent when not hovered or focused, leaving only the ivory big number `#f6ecd6`, the old-gold small label `#dfc998` and the warm-gold gauge and spark bars `#e8c57e` floating directly on the navy sidebar, fading into the night.
  - **Only the pointer surfaces it — and it follows the pointer at once**: on `:hover` or `:focus-visible` the deep-blue gradient backdrop `linear-gradient(145deg,#2c4484bd,#08173beb)` together with the previously removed warm-gold hairline frame `#f4daa4`, an inset dark ring `#050f2d`, a faint gold outer glow and a soft shadow fades in over ≈0.14 s; when the pointer leaves the card or focus moves away it fades back to transparent over the same short time — **the fade-out starts the moment the pointer leaves**. The reveal is driven directly by the pointer / focus (besides `:hover` / `:focus-visible`, capture-phase `pointerover` / `pointerout` and `focusin` / `focusout` listeners put a `data-wmh-card-hot` attribute on the hovered card), not by the billing plugin’s popover state: that plugin waits 120 ms after the pointer leaves before hiding its popover, and the popover itself takes 160 ms to fade out, so following it made the gold frame seem to linger. Pointer events land on the card itself, so the billing plugin’s own “border vanishes on hover” CSS rule never takes effect. (Two registered `@property` numbers, `--wmh-card-a1` and `--wmh-card-a2`, drive the gradient stops’ alpha; without `@property` support it snaps instead of fading. The billing plugin re-renders the card on hover and may replace the hovered node, after which the browser reports a `pointerout` / `mouseout` with a null or detached `relatedTarget`; the plugin re-checks `document.elementFromPoint(clientX, clientY)` and keeps the card lit when the element under the pointer is still that card or its icon, so it never flickers off.)
  - **Glint sweep switched off**: on hover or keyboard focus the billing plugin plays a left-to-right golden highlight sweep across the card (its own 0.9 s `KFXqYa_triggerScan` animation on the card’s `::after`). While this switch is on and the Maid Atelier skin is active, that sweep is turned off (`content:none; display:none; animation:none; background:none`, without modifying the billing plugin’s files); nothing plays when not hovered anyway. The billing plugin’s other animations (such as the over-budget pulse and the dashboard’s entrance) are unaffected.
  - **Icon forms of the same button** — the round usage button used when the sidebar is collapsed to the icon rail (and the card when the billing plugin squeezes it down to its icon at narrow widths) follow the same rule: transparent at rest; on hover/focus a navy fill `#14244f`, warm-gold frame and warm-gold glyph appear.
  - **Hover detail popover** — the detail popover the billing plugin portals to `<body>` above the card on hover is near-opaque navy glass with an antique-gold hairline, ivory values, old-gold labels and mint / gold / rose accents bright enough to read on the dark ground (it only shows on hover, so it keeps its frame).
  - Works on both the light and dark themes (same look). Only colours, radii, transitions and shadows change: **the card’s position, size, numbers and click area, the full dashboard modal and the billing plugin’s settings page it opens, and the popover’s content and behaviour** stay exactly as the billing plugin paints them; budget alerts keep working, with their warning red re-pointed to a brighter rose `#ff9aa3` so the over-budget number and pulsing border stay legible on navy. None of that plugin’s files or rules are modified. With the billing plugin absent, or when it does not show this card, nothing happens; turning the switch off restores its original white look immediately. No preset changes it.
- The billing plugin’s own display settings (card form, sidebar placement, hidden, …) still apply: if it shows only an icon, hides the card or moves it elsewhere, this plugin only colours whatever it shows and never changes where or how it appears.

### Keep the pin button visible while unpinned (experimental, since 0.1.7)

- `pinButtonVisible`: switch, default on. The optional `dsh-always-on-top` plugin's pin button (`#dsh-always-on-top`, 28 px, top right of the window) is natively `opacity:.55` with a colour inherited from the page (dark ink on the light theme), so on the Maid Atelier deep-blue caption band it is nearly invisible (brightest pixel about rgb(23,33,70) on a rgb(12,20,53) ground).
- While on, this plugin restyles only its **unpinned** state (no `.is-on` / `.is-busy` / `.is-error`) through its own stylesheet: a light icon on the caption band at 92% opacity, fully opaque on hover with a faint tinted tile, and fully visible on keyboard focus. Pinned (blue highlight), busy and error states keep `dsh-always-on-top`'s own styling untouched; with that plugin absent this switch has no effect. No file of that plugin is modified; turning the switch off restores its original look immediately.
- No preset touches it.

### Edge-to-edge top, landing trim and the upper hairline (since 0.1.7)

- **Edge-to-edge top · immersive title bar (experimental)** (`immersiveTop`, default on): Windows desktop window + Maid Atelier skin only. Sidebar and conversation column start at the very top edge instead of below the 40 px caption band. While on, the new-session page's deep-blue band, bow and white lace also follow the “New-session top trim height” slider so their lace edge lines up with the window buttons. It does **not** make the conversation page use the landing ornament — that is the next switch alone.
- **Use the new-session top trim during conversations (experimental)** (`landingTrim`, **default on** since 0.1.7): when on, the conversation page shows the new-session deep-blue band + bow + white lace at the slider height (whether or not Edge-to-edge top is on); when off it keeps the skin's native gold-lined damask ornament (native 76 px) even while Edge-to-edge top stays on. Non-compact (native) turns it off.
- **New-session top trim height** (`landingTrimHeight`, default 65 px, native 65 px, 65–120 px): total height of the deep-blue band + bow + white lace. Raising it never resizes or redraws the bow, gold line or lace — the whole group moves down and the extra height is same-colour deep-blue fill (`#091231`) above it; at 65 px it is back in its native place (65 px is also the minimum; a shorter band clips the ornament under Edge-to-edge top). It applies to the new-session page while Edge-to-edge top is on, and to the conversation page while Use the new-session top trim during conversations is on.
- **The thin gold line above the lace is held dim**: the skin's ornament artwork contains, above its bright gold band, one extra very fine gold hairline that shrinks to about a single screen pixel at the native 51 px tile height. Depending on the sub-pixel sampling phase (opening or closing the right sidebar changes it) that pixel flips between bright gold — reading as a second gold line — and a dim dark gold. While Edge-to-edge top or Use the new-session top trim during conversations is on, this plugin masks that one-pixel zone in its own stylesheet with the artwork's own navy gap colour and paints a steady dim dark-gold hairline there. The bow, bright gold band, white lace, line position and trim height are untouched; the dark damask ornament (the conversation page's native trim when both switches are off) is not affected.

## Scope

- Presentation only: the Host declares live-editable boolean settings (hide left / hide right / glasses / Edge-to-edge top / right-aligned menu / new-session trim on the conversation page / blend the billing sidebar card / pin-button visible while unpinned) and numeric settings (trim height 65–120, menu inset 138–480, banner 22–54, navigation row 24–48, conversation row 24–48, section spacing −8…8, font groups 12–18, light background brightness 60–100 %), and the browser half keeps just one `<style>` element of its own plus the settings page. No network access, no data collection, no Cordis business events emitted. No file other than this plugin's own configuration is modified; the compact-mode preset buttons only write this plugin's own compact-mode fields through one atomic multi-field form mutation. The billing-card compatibility likewise only adds rules to this plugin’s own `<style>` (matched through the billing plugin’s `data-testid` and `data-tone` attributes) and never modifies that plugin.
- Hiding uses `visibility:hidden` + `opacity:0` instead of `display:none`, keeping each figure's box in layout so the skin's own character-fit measurement is unaffected and the remaining figure does not jump when the other side is hidden. The glasses switch likewise only changes which right-side node is visible while the skin allows it to show; no skin attributes are written.

## License

[MIT](LICENSE)

This plugin bundles no code or artwork from the Maid Atelier skin. The names “DeepSeek Harness” and “Maid Atelier” are used only to describe compatibility.
