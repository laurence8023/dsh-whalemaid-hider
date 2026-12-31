# Changelog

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
