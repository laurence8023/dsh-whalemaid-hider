# Changelog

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
