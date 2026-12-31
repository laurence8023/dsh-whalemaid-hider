/**
 * Host half of dsh-whalemaid-hider.
 *
 * The switches and the four numeric sidebar settings are volatile Config
 * fields: dsh-settings projects them into this plugin's configuration page,
 * and changes reach the browser half without remounting the Host plugin. The
 * Host half performs no UI work.
 */
import z from '@deepseek-ai/schemastery'

/**
 * Live-editable settings: both hiding switches default to on, glasses default
 * to off, and the workspace banner height uses the skin's own 22–54 px range
 * with the same 54 px default. The two sidebar spacing settings default to
 * the native values, so a fresh install changes nothing there.
 */
export const Config = z.object({
  hideLeftMaid: z.boolean().default(true).volatile()
    .description('Hide the whale-maid figure on the left side of the conversation area.'),
  hideRightMaid: z.boolean().default(true).volatile()
    .description('Hide the whale-maid figure on the right side of the conversation area, including her glasses variant.'),
  rightMaidGlasses: z.boolean().default(false).volatile()
    .description('Show the right whale maid wearing glasses instead of her regular artwork when she is visible. Takes precedence over the skin’s own Glasses for Flash option.'),
  workspaceRowHeight: z.number().min(22).max(54).step(1).default(54).volatile()
    .description('Minimum height in pixels of each workspace banner in the sidebar (22–54 px, default 54 px). Matches the Maid Atelier skin’s own workspace banner height setting.'),
  sidebarNavRowHeight: z.number().min(24).max(48).step(1).default(32).volatile()
    .description('Height in pixels of each expanded-sidebar navigation row (Plugins, Plugins market, More, and the other panel entries): 24–48 px, default 32 px (the DSH default). Lower values make the list more compact; the collapsed icon rail is unchanged.'),
  sidebarSessionRowHeight: z.number().min(24).max(48).step(1).default(32).volatile()
    .description('Height in pixels of each conversation row in the sidebar conversation list: 24–48 px, default 32 px (the skin’s/native row height). Lower values make the list more compact.'),
  sidebarSectionGap: z.number().min(-8).max(8).step(1).default(0).volatile()
    .description('Vertical spacing adjustment around the expanded-sidebar navigation list in pixels: −8 to 8 px, default 0 px (the DSH default). Negative values tighten (each native gap shrinks, never below zero); positive values loosen. Applies to new session → navigation list, between navigation rows, and navigation list → Workspaces.'),
  sidebarNavFontSize: z.number().min(12).max(18).step(1).default(14).volatile()
    .description('Font size in pixels of the navigation item labels in the expanded sidebar (Plugins, Plugins market, … More): 12–18 px, default 14 px (the DSH default).'),
  sidebarSectionFontSize: z.number().min(12).max(18).step(1).default(15).volatile()
    .description('Font size in pixels of the small “Workspaces” heading in the sidebar: 12–18 px, default 15 px (the skin’s default).'),
  sidebarWorkspaceFontSize: z.number().min(12).max(18).step(1).default(15).volatile()
    .description('Font size in pixels of each workspace name in the sidebar (nested workspaces included): 12–18 px, default 15 px (the skin’s default).'),
  sidebarSessionFontSize: z.number().min(12).max(18).step(1).default(13).volatile()
    .description('Font size in pixels of each conversation name in the sidebar: 12–18 px, default 13 px (the skin’s default).'),
})

/**
 * The browser half owns the configuration page; suppress any generic form so
 * this plugin's row shows exactly the settings described above.
 * @param ctx - Host plugin context.
 */
export function apply(ctx) {
  ctx.inject(['settings'], (sctx) => {
    sctx.effect(() => sctx.settings.configure({ auto: false }, ctx.fiber), 'whalemaid-hider: own configuration page')
  })
}
