/**
 * Host half of dsh-whalemaid-hider.
 *
 * The switches and the workspace banner height are volatile Config fields:
 * dsh-settings projects them into this plugin's configuration page, and
 * changes reach the browser half without remounting the Host plugin. The
 * Host half performs no UI work.
 */
import z from '@deepseek-ai/schemastery'

/**
 * Live-editable settings: both hiding switches default to on, glasses default
 * to off, and the workspace banner height uses the skin's own 22–54 px range
 * with the same 54 px default.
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
