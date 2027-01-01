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
 * Live-editable settings. Since 0.1.7 a fresh install is “compact
 * mode (default)”: the sidebar geometry and font sizes below default to the
 * tuned compact values (banner 30, navigation row 24, conversation row 24,
 * section gap −5, all four font groups 13 px, landing trim on the
 * conversation page with a 65 px band). Every slider’s native (skin / DSH)
 * value is still reachable through its own “Restore native” button and
 * through the “Non-compact (native)” quick button: banner 54, rows 32/32,
 * gap 0, fonts 14/15/15/13, landing trim off, band height 56.
 */
export const Config = z.object({
  hideLeftMaid: z.boolean().default(true).volatile()
    .description('Hide the whale-maid figure on the left side of the conversation area.'),
  hideRightMaid: z.boolean().default(true).volatile()
    .description('Hide the whale-maid figure on the right side of the conversation area, including her glasses variant.'),
  rightMaidGlasses: z.boolean().default(false).volatile()
    .description('Show the right whale maid wearing glasses instead of her regular artwork when she is visible. Takes precedence over the skin’s own Glasses for Flash option.'),
  immersiveTop: z.boolean().default(true).volatile()
    .description('Experimental (default on): on Windows only, let the Maid Atelier sidebar and conversation column start at the very top of the window instead of below the 40 px caption row, reclaiming that band for the sidebar and the conversation header. Caption menus, window controls and clicking stay usable. While on, the top-edge trim height (landingTrimHeight) applies to the new-session page. It does not enable the landing ornament on the conversation page — that is landingTrim alone.'),
  captionRight: z.boolean().default(true).volatile()
    .description('Experimental (default on): on Windows only, move the caption menu buttons (应用 / 编辑) from the top-left to the right, just left of the native minimise / maximise / close buttons. The distance from the window’s right edge is set by captionRightInset. Independent of immersiveTop: turning it off restores the native menu position even while immersiveTop stays on.'),
  landingTrim: z.boolean().default(true).volatile()
    .description('Experimental (default on since 0.1.7 — installing the plugin gives compact mode): keep the new-session (landing) top ornament of the Maid Atelier skin — deep-blue band with the ribbon bow and lace — above the conversation column even after a session exists, instead of the gold-lined damask band the skin switches to. Off → the conversation page keeps the skin’s native gold damask ornament at its native height, even while immersiveTop is on. Whenever this or immersiveTop is on, the faint upper gold hairline in the ornament artwork is held in a steady dim tone by this plugin’s stylesheet so it no longer flickers brighter/dimmer (for example when opening the right sidebar). “Non-compact (native)” turns this off.'),
  landingTrimHeight: z.number().min(56).max(120).step(1).default(65).volatile()
    .description('Total height in pixels (56–120, compact default 65, native 56) of the deep-blue + bow + lace top band. Applies to the new-session page while immersiveTop is on (lace edge aligned with the window buttons). Applies to the conversation page only while landingTrim is on (whether or not immersiveTop is on; with landingTrim off the conversation page is not affected). The bow, gold line and lace are never scaled or repainted: the whole native ornament shifts down by (height − 56) and a deep-blue fill strip of that height is added above it. The conversation header is pushed below the band. “Restore native” returns 56 px.'),
  captionRightInset: z.number().min(138).max(480).step(1).default(146).volatile()
    .description('Distance in pixels from the window’s right edge to the right edge of the 应用 / 编辑 caption menu while right-aligned (138–480 px, default 146 px). Larger values move the menu further left, so it can dodge buttons other plugins place at the top right. The native minimise / maximise / close buttons occupy the rightmost 138 px; the default 146 px is that button area plus an 8 px gap. When the dsh-always-on-top pin button is present, the menu automatically leaves its width and a gap as well (+36 px). Only applies while captionRight is on.'),
  workspaceRowHeight: z.number().min(22).max(54).step(1).default(30).volatile()
    .description('Minimum height in pixels of each workspace banner in the sidebar (22–54 px, compact default 30 px, skin native 54 px). Matches the Maid Atelier skin’s own workspace banner height setting. “Restore native” returns 54 px.'),
  sidebarNavRowHeight: z.number().min(24).max(48).step(1).default(24).volatile()
    .description('Height in pixels of each expanded-sidebar navigation row (Plugins, Plugins market, More, and the other panel entries): 24–48 px, compact default 24 px, DSH native 32 px. Lower values make the list more compact; the collapsed icon rail is unchanged. “Restore native” returns 32 px.'),
  sidebarSessionRowHeight: z.number().min(24).max(48).step(1).default(24).volatile()
    .description('Height in pixels of each conversation row in the sidebar conversation list: 24–48 px, compact default 24 px, skin native 32 px. Lower values make the list more compact. “Restore native” returns 32 px.'),
  sidebarSectionGap: z.number().min(-8).max(8).step(1).default(-5).volatile()
    .description('Vertical spacing adjustment around the expanded-sidebar navigation list in pixels: −8 to 8 px, compact default −5 px, native 0 px. Negative values tighten (each native gap shrinks, never below zero); positive values loosen. Applies to new session → navigation list, between navigation rows, and navigation list → Workspaces. “Restore native” returns 0 px.'),
  sidebarNavFontSize: z.number().min(12).max(18).step(1).default(13).volatile()
    .description('Font size in pixels of the navigation item labels in the expanded sidebar (Plugins, Plugins market, … More): 12–18 px, compact default 13 px, DSH native 14 px. “Restore native” returns 14 px.'),
  sidebarSectionFontSize: z.number().min(12).max(18).step(1).default(13).volatile()
    .description('Font size in pixels of the small “Workspaces” heading in the sidebar: 12–18 px, compact default 13 px, skin native 15 px. “Restore native” returns 15 px.'),
  sidebarWorkspaceFontSize: z.number().min(12).max(18).step(1).default(13).volatile()
    .description('Font size in pixels of each workspace name in the sidebar (nested workspaces included): 12–18 px, compact default 13 px, skin native 15 px (nested 14 px). “Restore native” returns 15 px.'),
  sidebarSessionFontSize: z.number().min(12).max(18).step(1).default(13).volatile()
    .description('Font size in pixels of each conversation name in the sidebar: 12–18 px, default 13 px (the skin’s default).'),
  sceneBrightnessLight: z.number().min(60).max(100).step(1).default(80).volatile()
    .description('Light-theme background brightness, mirroring the Maid Atelier skin’s own “Light background brightness” setting: percentage 60–100, default 80, step 1. Applies only in the light theme to the palace backdrop stage (the skin’s own variable --maid-scene-brightness-light, written as the 0.60–1.00 brightness factor); 100 = original artwork brightness, smaller darkens. Takes precedence over the skin’s own value while set. Second-to-last setting on the page. Its own “Restore native” returns the skin’s default 80; neither quick-setup preset (“Non-compact (native)” / “Compact mode (default)”) touches it.'),
  pinButtonVisible: z.boolean().default(true).volatile()
    .description('Experimental compatibility feature (default on): the optional dsh-always-on-top pin button is nearly invisible while unpinned on the deep-blue caption band (it inherits the dark page ink at 55% opacity). While on, this plugin’s stylesheet raises that button’s icon contrast and opacity in its unpinned state only (pinned, busy and error states keep dsh-always-on-top’s own look). Last setting on the page. Never changed by either quick-setup preset (“Non-compact (native)” / “Compact mode (default)”).'),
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
