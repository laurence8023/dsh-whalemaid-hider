# Whale maid figure hider & small-screen compact mode

A small, focused companion for the **Maid Atelier** skin: hide the whale-maid figures beside conversations, switch the right one to glasses, and tighten the sidebar so it fits small screens.

It only adjusts the few sizes and colours it declares and never modifies the skin itself.

## After installing

You get **compact mode** right away: the figures hidden, banner and row spacing tightened, every font group at 13 px, and the conversation page keeping the new-session bow-and-lace top trim. Every setting lives on this plugin’s page and applies immediately.

The presets “Compact mode (default)” and “Non-compact (native)” act only on the compact-mode card. The figure switches, Light background brightness and the compatibility switches belong to no preset and always keep your own choices.

The page has these cards, top to bottom:

| Card | Contents | State |
| --- | --- | --- |
| Whale-maid figures | Switches that hide the figures and pick glasses | Always visible |
| Small-screen compact mode | Preset buttons + expandable per-setting details | Presets always visible; details collapsed at first |
| Light background brightness | The brightness slider, in its own card | Always visible |
| Compatibility with other plugins | Compatibility switches for other plugins | Always visible |

The Show details button at the bottom of the compact-mode card opens the per-setting controls — Caption bar and top trim, Sidebar heights and spacing, and Font sizes. “Hide details” folds them back. Expanding or collapsing only changes what is shown, never a setting, and your last choice is remembered.

To get the skin / DSH look back, you can:

- **One click**: the presets at the top of the compact-mode card — “Compact mode (default)” for the compact set, “Non-compact (native)” for the native sizes. The presets **change only this card** (the groups below); the other cards stay as they are.
- **One setting**: the “Restore native” button beside each slider puts just that value back to its native size.
- **Turn it off**: the compatibility switches are independent and never touch these sizes.

## The figures

The switches in the Whale-maid figures card:

| Switch | What it does |
| --- | --- |
| Hide the left whale maid | Hides the figure at the lower left of the conversation page |
| Hide the right whale maid | Hides the lower-right figure, including her glasses form |
| Show glasses on the right whale maid | Uses her glasses artwork while she is visible; takes precedence over the skin’s own glasses option |

Hiding keeps the layout boxes in place, so spacing and the skin’s own fit calculations stay intact.

## Inside the compact-mode card

Expanded, the details come in these groups.

### Caption bar and top trim

- **Edge-to-edge top**: the sidebar and conversation column start at the very top of the window, with no caption strip above them.
- **Right-aligned caption menu**: moves the 应用 / 编辑 menus to the top right, left of the window buttons. If another plugin’s buttons sit there, raise “Caption menu distance from right edge” to move the menu further left.
- **Use the new-session top trim during conversations**: keeps the bow-and-lace ornament on conversation pages instead of switching back to the gold damask; its height is set by “New-session top trim height”.

These switches apply on the Windows desktop window with the Maid Atelier skin. The faint gold hairline above the lace is also held steady and dim so it never looks like a second gold line.

### Sidebar heights and spacing

Workspace banner height, sidebar navigation row height, conversation list row height, section spacing. Only the banner affects workspaces; the others act on the expanded sidebar and leave the collapsed icon rail alone.

### Font sizes

Navigation labels, the “Workspaces” heading, workspace names and conversation names — independent groups.

Every rule in the details only touches its own elements: brand title, buttons, icons and timestamps are left as they are.

## Light background brightness

A card of its own, between the compact-mode card and “Compatibility with other plugins”: light theme only, 60–100 % of the original palace backdrop. It is a personal preference, part of no preset, and switching compact mode never changes it.

## Compatibility with other plugins

The switches in this card name the full package of the plugin they affect. They are independent of the compact-mode presets:

- **`dsh-always-on-top`: keep the pin button visible while unpinned** — brightens the unpinned state of its pin button; pinned, busy and error states are untouched.
- **`@kenz1117/dsh-ui-usage-billing`: blend its sidebar usage card into the skin** — restyles its “Today’s tokens” card in the deep-blue, warm-gold sidebar look:
  - transparent at rest, showing only its number and icons;
  - on hover or focus, a deep-blue backdrop, warm-gold frame and faint gold glow fade in over about 0.14 s;
  - the plugin’s hover glint sweep is switched off.

Each only overrides colours in this plugin’s own stylesheet, never the other plugin’s files, and does nothing when that plugin is absent or its UI is hidden.

## More

- Settings live in this plugin’s own configuration; disabling it restores everything. No network access, no data collection, no Cordis business events.
- The full list of switches, defaults and native values lives on the plugin’s settings page and in the bundled README.
