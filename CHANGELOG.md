# Changelog

## [0.1.7] — 2027-01-01

### Added

- **Compact mode is now the install default.** A fresh install — Host schema defaults, bundled `cordis.patch.yml`, and any field missing from the profile — resolves to banner 30 px, navigation row 24 px, conversation row 24 px, section spacing −5 px, all four font groups 13 px, and the new-session deep-blue bow/lace top trim kept on the conversation page at 65 px, with both figures hidden, the right figure not wearing glasses, Edge-to-edge top and the right-aligned caption menu on, the light-theme background brightness at 80 %, and the pin-button visibility switch on. The skin / DSH native layout (banner 54, rows 32/32, spacing 0, fonts 14/15/15/13, trim height 56, gold-lined damask on the conversation page) stays one click away. CSS overrides are only emitted for values that differ from the native ones.
- **Quick setup card** at the top of the settings page with two one-click buttons, each submitting its whole set as ONE atomic `configForms.mutate` write that applies immediately and saves:
  - **Non-compact (native)** — native skin / DSH sizes: figures hidden, glasses off, Edge-to-edge top and right-aligned menu on (menu 146 px from the right), Use the new-session top trim during conversations off (the conversation page returns to the native gold-lined damask, trim height 56 px), banner 54 px, navigation row 32 px, conversation row 32 px, section spacing 0 px, font groups 14/15/15/13 px.
  - **Compact mode (default)** — the install default: the same switch states with Use the new-session top trim during conversations on (trim height 65 px), banner 30 px, navigation row 24 px, conversation row 24 px, section spacing −5 px, all four font groups 13 px.
  - Both buttons explicitly set their 16 layout fields, so one click always lands exactly on the preset; neither previews nor writes `sceneBrightnessLight` or `pinButtonVisible` (those keep the user’s choice). A preset already matching the page is outlined as the current state and clicking it again only reports “already …” and writes nothing; both buttons are disabled only while a quick write is in flight or the config is read-only.
- **Caption menu distance from the right edge** (`captionRightInset`, 138–480 px, step 1 px, default 146 px, native 146 px): while the caption menu is right-aligned, this slider sets how far its right edge sits from the window’s right edge. Raising it moves the 应用 / 编辑 menu left so it can dodge buttons other plugins place at the top right. 146 px = the native 138 px minimise / maximise / close zone + 8 px gap. When the `dsh-always-on-top` pin button is present the menu keeps at least that button plus gaps (never below 182 px). Same slider / − / number box / + / restore controls as every other numeric setting; ignored while the menu is not right-aligned.
- **New-session top trim height** (`landingTrimHeight`, 56–120 px, default 65 px, native 56 px): total height of the deep-blue band + bow + white lace. Raising it never resizes or redraws the bow, gold line or lace — the whole ornament shifts down by (height − 56) and the extra height is same-colour deep-blue fill (`#091231`) above it; at 56 px it is back in its native place. Applies to the new-session page while Edge-to-edge top is on, and to the conversation page while Use the new-session top trim during conversations is on (on by default; off restores the native gold-lined damask even while Edge-to-edge top stays on).
- **Light background brightness** (`sceneBrightnessLight`, slider 60–100 %, step 1, default 80 %, second-to-last row): mirrors the skin’s own “Light background brightness” setting. The plugin declares the skin’s variable `--maid-scene-brightness-light` (the skin writes a 0.60–1.00 factor inline on `<html>`) under `body[data-dsh-maid-atelier]` in its own stylesheet, overriding what the skin does with it — `filter: brightness()` on `[data-skin-chrome=character-stage]` (palace backdrop and the stage holding both figures) in the light theme. 100 % is the original brightness; the dark theme is not affected. The skin’s files, settings and storage are not touched; disabling the plugin returns the skin’s value. Restore native returns 80 %; neither quick preset touches it.
- **Keep the pin button visible while unpinned** (`pinButtonVisible`, switch, default on, very last row): the optional `dsh-always-on-top` plugin’s pin button (`#dsh-always-on-top`, 28 px, top right) is natively `opacity:.55` with inherited dark ink on the light theme, so on the deep-blue caption band it is nearly invisible (brightest pixel about rgb(23,33,70) on a rgb(12,20,53) ground). While on, this plugin’s stylesheet restyles only the **unpinned** state (no `.is-on` / `.is-busy` / `.is-error`): light ink `#d7def0` at 92 % opacity, fully opaque on hover with a faint tinted tile, fully visible on keyboard focus. Pinned (blue highlight), busy and error states keep `dsh-always-on-top`’s own styling; no file of that plugin is changed, and with it absent the switch has no effect. Neither quick preset touches it.

### Changed

- **Per-slider button renamed “Restore native”** (恢复原生). Next to every numeric slider it returns that setting’s native skin / DSH value — trim height 56, caption inset 146, banner 54, navigation row 32, conversation row 32, section spacing 0, fonts 14/15/15/13, brightness 80 % — not the compact default. It is disabled while the value already equals the native value, previews immediately, saves through the existing queue, and clears any unsaved drag draft.
- **Docs: Simplified Chinese is the default introduction.** `README.md` is now the Chinese README (shown first on GitHub and npm); the English text lives in `README.en.md` as the optional English version, linked from the top of the Chinese README. `README.zh.md` is kept as a small link page for old links, the GitHub About description is in Chinese, and `package.json` ships `README.en.md`.
- **Plugin renamed** to **“鲸鱼娘立绘隐藏及小屏紧凑模式” / “Whale maid figure hider & small-screen compact mode”**; metadata descriptions, package description, READMEs, DETAIL documents and source comments updated. Example names in user-facing copy were generalised to generic descriptions.

### Fixed

- **The thin gold hairline above the lace no longer flickers into a second gold line.** The landing ornament tile contains, above its bright gold band, one extra very fine gold hairline that shrinks to about a single screen pixel at the native 51 px tile height. Depending on the sub-pixel sampling phase (opening or closing the right sidebar changed it) that pixel flipped between bright gold — reading as a second gold line — and a dim dark gold. While Edge-to-edge top or Use the new-session top trim during conversations is active, the plugin now paints that pixel zone as a steady dark gold `#46392c` over a navy cover (`#050c24`) with two extra background layers on `[data-skin-trim-layer=landing]` in both the new-session and conversation scopes. The tile size, position and repeat (`left 6px / auto 51px / repeat-x`), the bow, the bright band, the white lace and the trim height are unchanged. The native dark damask ornament (both switches off) is untouched. Measured on the light theme: the hairline row is rgb(70,57,44) with the right sidebar open or closed (previously rgb(144,117,94) when open).

## [0.1.6] — 2027-01-01

### Added

- Eighth persisted setting **“Conversation list row height”** (`sidebarSessionRowHeight`): a 24–48 px slider (step 1 px, **default 32 px = the skin's/native conversation row height**). It sets the `height` of the sidebar conversation rows the skin marks `data-maid-session-row` (sessions under workspaces and in the flat list). At the default 32 px no rule is emitted; other values only change the row height — the row content stays vertically centred and the conversation name size, times, icons and the “Show N more conversations” button are untouched.

### Changed

- Host Config gained `sidebarSessionRowHeight`; `cordis.patch.yml`, page summary, READMEs, DETAIL documents and metadata updated; `package.json` description covers the new slider. Version bumped to 0.1.6.

## [0.1.5] — 2027-01-01

### Added

- **Three more font sliders** so the sidebar text sizes are set independently instead of one shared slider (all 12–18 px, step 1 px, each defaulting to the skin's native size and emitting no rule at that default):
  - **“Workspaces” heading font size** (`sidebarSectionFontSize`, default **15 px**) — only the small Workspaces heading label (`[data-sidebar-workspace-header] [class*=_sectionLabel]`).
  - **Workspace name font size** (`sidebarWorkspaceFontSize`, default **15 px**) — only `[data-maid-workspace-row] [class*=title]`, nested workspaces included (nested are 14 px natively).
  - **Conversation name font size** (`sidebarSessionFontSize`, default **13 px**) — only `[data-maid-session-row] [class*=title]`.
- The previous `sidebarNavFontSize` slider (default 14 px) now covers only the navigation item labels (`panelRow`), no longer the heading or workspace names. The four sliders never overlap: each overrides only its own selector; brand title, New session button and row times/counters are outside all four.

### Changed

- **Sidebar section spacing now accepts negative values**: range **−8…+8 px** (default 0 px). Negative values tighten the native gaps around the navigation list (new session button margin-bottom 8, new-session row bottom 6, scroll-region top 4, scroll grid top row 8, gap between navigation rows 2, navigation-list bottom 8, scroll grid row 2) without ever going below zero; positive values loosen as before. This lets the gap between the New session button and the first navigation item be reduced further than the native spacing allowed.
- Host Config gained `sidebarSectionFontSize`, `sidebarWorkspaceFontSize`, `sidebarSessionFontSize`; `sidebarSectionGap` min changed 0 → −8; `cordis.patch.yml`, page copy, READMEs, DETAIL documents and metadata updated accordingly. Version bumped to 0.1.5.

## [0.1.4] — 2027-01-01

### Added

- Seventh persisted setting **“Sidebar navigation font size”** (`sidebarNavFontSize`): a 12–18 px slider (step 1 px, **default 14 px = DSH's native size**) for the navigation text in the expanded sidebar (Plugins, Plugins market, … More) and the Workspaces heading. At 14 px no rule is emitted; other values set the font size on the expanded sidebar root and on the navigation rows, so the row labels (`font: inherit`) and the heading (inherited) change together. Line height stays native (22 px), so a label up to 18 px still fits the native 32 px row. The brand title, the New session button, the conversation list and everything outside the sidebar are unaffected.
- **“Reset to default” button on every slider** (workspace banner height, navigation row height, section spacing, navigation font size): disabled while the value already equals the default (and while read-only or saving); clicking it clears any unsaved drag draft, restores the default value, previews it immediately and saves it.

### Changed

- **Sidebar section spacing now grows with the value.** The 0–8 px slider (default 0 px = native) previously *subtracted* pixels from the native separators; it now *adds* that many pixels (larger value = more space) to new session → navigation list (button margin-bottom 8, new-session row bottom 6, scroll-region top 4, grid row above the list 8), between navigation rows (gap 2) and navigation list → Workspaces (list bottom 8, grid row 2). Host description, page copy, READMEs, DETAIL documents updated accordingly.
- The plugin display name stays the original **“鲸鱼娘立绘隐藏” / “Whale maid figure hider”**; no name change in this release.

## [0.1.3] — 2027-01-01

### Added

- Fifth and sixth persisted settings, shown under the workspace banner height slider on the plugin's page:
  - **Sidebar navigation row height** (`sidebarNavRowHeight`): a 24–48 px slider (step 1 px, **default 32 px = DSH's native row height**) for the navigation rows in the expanded sidebar (Plugins, Plugins market, … More, which share the native `panelRow` style). At 32 px no rule is emitted; other values set the row's `min-height` and split the remaining pixels as block padding around the native 22 px line, and scale the native “Unpin” button so it stays inside the row. The collapsed icon rail is untouched.
  - **Sidebar section spacing** (`sidebarSectionGap`): a 0–8 px slider (step 1 px, **default 0 px = leave DSH's spacing as-is**). When raised, each native separator around the navigation list is reduced by that many pixels (never below zero): new-session button margin-bottom 8, new-session row margin-bottom 6, scroll-region margin-top 4, the scroll grid's top row 8; gap between navigation rows 2; navigation-list margin-bottom 8 and the scroll grid's 2 px row before Workspaces.
- Both sliders preview live while dragging and save on release / blur / arrow keys; both are declared as volatile Host Config numbers (`.min/.max/.step/.default`) and added to `cordis.patch.yml` with their native defaults. At those defaults the plugin emits **no** CSS for them, so a fresh install or upgrade changes nothing on screen until a slider is moved.
- The two new overrides are emitted only for the expanded sidebar inside the Maid Atelier body scope, match the DSH sidebar CSS-Module class suffixes (`_panelList`, `_panelRow`, `_panelUnpin`, `_newSessionRow`, `_newSession`, `_scrollRegion`, `_scrollArea`), and disappear when the plugin is disabled or removed.
- **Plugin display name restored** to the original **“鲸鱼娘立绘隐藏” / “Whale maid figure hider”** (it had grown with each feature in 0.1.1/0.1.2); the short description was updated for the two new sliders, and `package.json`, READMEs, DETAIL documents and metadata were updated.

## [0.1.2] — 2027-01-01

### Added

- Fourth persisted setting **“Workspace banner height”** (`workspaceRowHeight`), shown at the bottom of the plugin's page as a 22–54 px slider (step 1 px, **default 54 px**) with the current value shown beside it. It reuses the Maid Atelier skin's own `--maid-workspace-row-height` variable (min-height and paddings of every sidebar workspace banner, plus its crest/ribbon sizing), so smaller values make workspaces more compact; conversations are unaffected.
- The height is declared on the skin's `<body data-dsh-maid-atelier>` scope inside this plugin's own `<style>` element, which overrides the skin manager's / skin's inherited value while the plugin is active and restores it when the plugin is disabled or removed. No skin attribute, inline style or storage is written.
- The slider previews live while dragging and saves on release / blur / arrow keys; values are constrained to the skin's own range (22–54, default 54) in both the Host Config schema and the Client.
- Host `Config` gained the numeric field with `.min(22).max(54).step(1).default(54).volatile()`; `cordis.patch.yml` adds `workspaceRowHeight: 54`; metadata titles/descriptions, detail documents and both READMEs were updated for the fourth setting.

## [0.1.1] — 2026-12-30

### Added

- Third persisted switch **“Show glasses on the right whale maid”** (`rightMaidGlasses`), **off by default**, shown on the plugin's page beside the two hiding switches:
  - on: the right whale maid uses the skin's glasses artwork (`data-maid-character="vision"`);
  - off: she uses the regular right artwork (`data-maid-character="right"`).
- The glasses switch takes precedence for the right figure over the skin's own “Glasses for Flash” option without writing skin attributes, and only while the skin would show the right seat (it does not force the figure into view when the right hider is on, another model is selected in the skin's model mode, the skin hides the artwork, or the layout hides her).
- Updated metadata titles/descriptions, detail documents, READMEs (now with the npm package name and install command), and the Host Config schema/patch defaults (`rightMaidGlasses: false`).

## [0.1.0] — 2026-12-26

### Added

- New long-lived skin-companion plugin `dsh-whalemaid-hider` (MIT) for the Maid Atelier skin (`@smalltailqwq/dsh-client-ui-skin-maid-atelier`).
- Two independently switchable, persisted preferences shown directly on the plugin's page in Plugins, both **on** by default:
  - hide the whale maid on the left side of the conversation area (`[data-maid-character="left"]`);
  - hide the whale maid on the right side (`[data-maid-character="right"]`), including her glasses variant (`[data-maid-character="vision"]`).
- Ownership-based CSS selectors scoped to the skin's own character stage (`data-skin-owner="maid-atelier"`, `data-skin-chrome="character-stage"`): the figures are made invisible with `visibility`/`opacity` rather than removed, so the skin's layout-fit measurement is unaffected; backdrop, sidebar ornaments and all other UI stay untouched.
- English and Simplified Chinese metadata; original SVG icon.
