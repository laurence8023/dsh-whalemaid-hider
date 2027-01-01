/**
 * Host half of dsh-whalemaid-hider.
 *
 * The switches and the numeric sidebar settings are volatile Config fields:
 * dsh-settings projects them into this plugin's configuration page,
 * and changes reach the browser half without remounting the Host plugin. The
 * Host half performs no UI work.
 */
import z from '@deepseek-ai/schemastery'

/**
 * Live-editable settings. Since 0.1.7 a fresh install is “compact
 * mode (default)”: the sidebar geometry and font sizes below default to the
 * tuned compact values (banner 30, navigation row 24, conversation row 24,
 * section gap −5, every font group 13 px, landing trim on the
 * conversation page with a 65 px band). Every slider’s native (skin / DSH)
 * value is still reachable through its own “Restore native” button and
 * through the “Non-compact (native)” quick button: banner 54, rows 32/32,
 * gap 0, fonts 14/15/15/13, landing trim off, band height 65.
 */
export const Config = z.object({
  hideLeftMaid: z.boolean().default(true).volatile()
    .description('Hide the whale-maid figure on the left side of the conversation area.'),
  hideRightMaid: z.boolean().default(true).volatile()
    .description('Hide the whale-maid figure on the right side, including her glasses form.'),
  rightMaidGlasses: z.boolean().default(false).volatile()
    .description('Show the right whale maid with glasses while she is visible. Takes precedence over the skin’s own glasses option.'),
  immersiveTop: z.boolean().default(true).volatile()
    .description('Experimental (default on): on Windows with the Maid Atelier skin only, start the sidebar and conversation column at the very top of the window instead of below the 40 px caption strip. Caption menus, window buttons and dragging keep working. While on, the trim height slider also applies to the new-session page.'),
  captionRight: z.boolean().default(true).volatile()
    .description('Experimental (default on): on Windows with the Maid Atelier skin only, move the 应用 / 编辑 caption menu to the top right, left of the window buttons. Independent of Edge-to-edge top.'),
  landingTrim: z.boolean().default(true).volatile()
    .description('Experimental (default on since 0.1.7): keep the deep-blue bow-and-lace ornament of the new-session page on the conversation page too, instead of the native gold damask. Off restores the native ornament; “Non-compact (native)” turns it off too. Whenever this or Edge-to-edge top is on, the faint gold hairline above the lace is held in a steady dim tone.'),
  landingTrimHeight: z.number().min(65).max(120).step(1).default(65).volatile()
    .description('Height of the deep-blue + bow + lace top trim, 65–120 px (default 65, which is also the native value). Applies to the new-session page while Edge-to-edge top is on, and to the conversation page while Use the new-session top trim during conversations is on. Raising it shifts the ornament down unchanged and fills the extra space with deep blue.'),
  captionRightInset: z.number().min(138).max(480).step(1).default(146).volatile()
    .description('Distance in pixels from the window’s right edge to the right-aligned 应用 / 编辑 caption menu, 138–480 px (default 146: 138 px of window buttons plus an 8 px gap). Raise it to clear buttons other plugins place at the top right; it makes room for the pin button automatically. Only applies while captionRight is on.'),
  workspaceRowHeight: z.number().min(22).max(54).step(1).default(30).volatile()
    .description('Minimum height of each workspace banner in the sidebar, 22–54 px (default 30, skin native 54).'),
  sidebarNavRowHeight: z.number().min(24).max(48).step(1).default(24).volatile()
    .description('Height of each navigation row in the expanded sidebar, 24–48 px (default 24, DSH native 32). The collapsed icon rail is unchanged.'),
  sidebarSessionRowHeight: z.number().min(24).max(48).step(1).default(24).volatile()
    .description('Height of each conversation row in the sidebar list, 24–48 px (default 24, skin native 32).'),
  sidebarSectionGap: z.number().min(-8).max(8).step(1).default(-5).volatile()
    .description('Vertical spacing around the expanded-sidebar navigation list, −8 to 8 px (default −5, native 0). Negative tightens, positive loosens.'),
  sidebarNavFontSize: z.number().min(12).max(18).step(1).default(13).volatile()
    .description('Font size of navigation labels in the expanded sidebar, 12–18 px (default 13, DSH native 14).'),
  sidebarSectionFontSize: z.number().min(12).max(18).step(1).default(13).volatile()
    .description('Font size of the “Workspaces” heading in the sidebar, 12–18 px (default 13, skin native 15).'),
  sidebarWorkspaceFontSize: z.number().min(12).max(18).step(1).default(13).volatile()
    .description('Font size of workspace names in the sidebar, nested ones included, 12–18 px (default 13, skin native 15, nested 14).'),
  sidebarSessionFontSize: z.number().min(12).max(18).step(1).default(13).volatile()
    .description('Font size of conversation names in the sidebar list, 12–18 px (default 13, the skin’s own value).'),
  sceneBrightnessLight: z.number().min(60).max(100).step(1).default(80).volatile()
    .description('Brightness of the palace backdrop in the light theme, 60–100 % (default 80, 100 = original artwork). Light theme only; no preset changes it.'),
  billingCardBlend: z.boolean().default(true).volatile()
    .description('Experimental compatibility feature (default on): restyle the optional dsh-ui-usage-billing sidebar usage card to match the skin. At rest the card is fully transparent, leaving only its ivory and warm-gold text and icons. On hover or keyboard focus a deep-blue backdrop with a warm-gold frame and faint gold glow fades in (~0.14 s), tracking the pointer itself and fading out the moment it leaves. The billing plugin’s hover glint on the card is switched off. Colours and transitions only: size, numbers, the dashboard and the popover keep working as before, and the billing plugin’s files are never modified. No effect when that plugin is absent or hides the card. Shown in the Compatibility with other plugins card as @kenz1117/dsh-ui-usage-billing, the last row of the page.'),
  pinButtonVisible: z.boolean().default(true).volatile()
    .description('Experimental compatibility feature (default on): the optional dsh-always-on-top pin button is nearly invisible while unpinned on the deep-blue caption band. While on, only the unpinned state gets a clearer light icon (brighter on hover); pinned, busy and error states keep their own styling. Shown in the Compatibility with other plugins card as dsh-always-on-top.'),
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
