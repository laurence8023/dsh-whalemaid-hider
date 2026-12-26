# Changelog

## [0.1.0] — 2026-12-26

### Added

- New long-lived skin-companion plugin `dsh-whalemaid-hider` (MIT) for the Maid Atelier skin (`@smalltailqwq/dsh-client-ui-skin-maid-atelier`).
- Two independently switchable, persisted preferences shown directly on the plugin's page in Plugins, both **on** by default:
  - hide the whale maid on the left side of the conversation area (`[data-maid-character="left"]`);
  - hide the whale maid on the right side (`[data-maid-character="right"]`), including her glasses variant (`[data-maid-character="vision"]`).
- Ownership-based CSS selectors scoped to the skin's own character stage (`data-skin-owner="maid-atelier"`, `data-skin-chrome="character-stage"`): the figures are made invisible with `visibility`/`opacity` rather than removed, so the skin's layout-fit measurement is unaffected; backdrop, sidebar ornaments and all other UI stay untouched.
- English and Simplified Chinese metadata; original SVG icon.
