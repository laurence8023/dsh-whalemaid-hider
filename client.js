/* ============================================================
   dsh-whalemaid-hider — browser half.

   Hides the two whale-maid figures that the Maid Atelier skin
   (@smalltailqwq/dsh-client-ui-skin-maid-atelier) seats inside the
   conversation area, and lets the right-hand seat switch between its
   regular and glasses artwork:
     left  -> img[data-maid-character="left"]
     right -> img[data-maid-character="right"]  (regular)
              img[data-maid-character="vision"] (glasses variant)

   The skin already tags its own character stage and figures with
   stable data attributes. Ownership is read from those attributes;
   this plugin never edits the skin, its stylesheet or its storage.
   Hiding uses visibility/opacity rather than display so the figure's
   layout box stays intact for the skin's own fit calculation: the
   remaining figure stays where it is and nothing is pushed around.
   It also exposes the skin's workspace banner height (22–54 px, default
   54 px) through one numeric setting: the skin's own
   `--maid-workspace-row-height` variable is declared in this plugin's
   stylesheet under the skin's body scope, so it wins while the plugin is
   active and disappears without touching the skin when the plugin goes.
   Two more numeric settings tune the expanded sidebar's navigation rows
   and the vertical gaps around that navigation list (row height 24–48 px,
   default 32 px; extra gap tightening 0–8 px, default 0 px). Both default
   to DSH's own geometry: at their defaults no rules are emitted at all.
   ============================================================ */
window.__ModuleLoader__.load({
  id: 'dsh-whalemaid-hider',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    /** Host Loader entry id == settings namespace == row id in the bundle patch. */
    const ENTRY_ID = 'dsh-whalemaid-hider';
    const NS = 'whalemaidUiHider';
    const STYLE_ID = 'dsh-whalemaid-hider-style';

    const ZH = {
      summary: '隐藏深海女仆工坊皮肤在对话页面左右两侧显示的两个鲸鱼娘女仆立绘，切换右侧鲸鱼娘是否戴眼镜，并调整侧栏工作区横幅高度、侧栏导航行高、会话清单行高、侧栏段落间距（−8…+8 px，负值收紧）以及导航文字 / 「工作区」标题 / 工作区名 / 会话名四组独立字号。隐藏左侧、隐藏右侧默认开启，右侧戴眼镜默认关闭；其余各项默认均保持现状（横幅 54、两种行高各 32、段落间距 0、字号 14/15/15/13 px）；每个滑杆都有“恢复默认”按钮。',
      loading: '正在读取配置…',
      unavailable: '无法读取本插件的配置。',
      readOnly: '当前配置为只读，无法修改。',
      saving: '正在保存…',
      saved: '已保存',
      saveRefused: '保存被拒绝，请重试。',
      saveFailed: '保存失败，请检查 DSH 配置是否可写。',
      leftTitle: '隐藏左侧鲸鱼娘',
      leftDesc: '隐藏对话区左下角的左侧鲸鱼娘立绘；右侧鲸鱼娘、宫殿背景、侧栏装饰和其他界面照常显示。',
      rightTitle: '隐藏右侧鲸鱼娘',
      rightDesc: '隐藏对话区右下角的右侧鲸鱼娘立绘，包括她戴眼镜的替身形态；左侧鲸鱼娘、宫殿背景、侧栏装饰和其他界面照常显示。',
      glassesTitle: '右侧鲸鱼娘戴眼镜',
      glassesDesc: '开启后右侧鲸鱼娘改用戴眼镜的立绘，关闭则显示普通右侧立绘，立即生效：本开关优先于皮肤自己的“Flash 戴眼镜”选项。仅在右侧鲸鱼娘显示时起作用；隐藏右侧鲸鱼娘开启或皮肤自己隐藏立绘时，本项不会强制显示她。',
      heightTitle: '工作区横幅高度',
      heightDesc: '调节侧栏里每个工作区横幅的最小高度：22–54 px，默认 54 px，数值越小越紧凑。本设置直接调整皮肤自带的同名变量，立即生效；由本插件设置时优先于皮肤/皮肤管理器里的同名设置。',
      navRowTitle: '侧栏导航行高',
      navRowDesc: '调节展开的侧栏里「插件」「插件市场」……「更多」等每个导航项的高度：24–48 px，默认 32 px（DSH 原生高度）。数值越小越紧凑；只影响展开的侧栏，收成图标栏时不变。',
      sessionRowTitle: '会话清单行高',
      sessionRowDesc: '调节侧栏会话列表里每个会话（如 dsh-whalemaid-hider、newAPI兼容层-2……）所占一行的高度：24–48 px，默认 32 px（皮肤原生行高）。数值越小列表越紧凑；只改会话行的行高，不动时间、图标和「展开其余 N 个会话」。',
      sectionGapTitle: '侧栏段落间距',
      sectionGapDesc: '在原生留白基础上调整「新会话」到导航列表、各导航项之间、以及导航列表到「工作区」的纵向间距：−8 到 8 px，默认 0 px（保持现状）。负值收紧（数值越小越紧，最多从每处留白里扣 8 px，扣到 0 为止），正值放松（数值越大间距越大）。',
      navFontTitle: '导航文字字号',
      navFontDesc: '展开的侧栏里「插件」「插件市场」……「更多」等导航项文字的字号：12–18 px，默认 14 px（DSH 原生）。数值越大文字越大；只改导航项文字，不动其他位置。',
      sectionFontTitle: '「工作区」标题字号',
      sectionFontDesc: '侧栏里「工作区」那个小标题文字的字号：12–18 px，默认 15 px（皮肤原生）。数值越大文字越大；只改这个标题，不动它右边的搜索/视图/添加按钮和工作区列表。',
      workspaceFontTitle: '工作区名字号',
      workspaceFontDesc: '侧栏工作区列表里每个工作区名字（如 AI_test、默认工作区，含嵌套工作区）的字号：12–18 px，默认 15 px（皮肤原生；嵌套工作区原生 14 px）。数值越大文字越大；只改工作区名字，不动会话名和旁边的图标。',
      sessionFontTitle: '会话名字号',
      sessionFontDesc: '侧栏会话列表里每个会话名字的字号：12–18 px，默认 13 px（皮肤原生）。数值越大文字越大；只改会话名，不动时间、图标和「展开其余 N 个会话」。',
      reset: '恢复默认',
      resetAria: '恢复默认 {value}',
    };
    const EN = {
      summary: 'Hides the two whale-maid figures that the Maid Atelier skin shows on the left and right of conversations, switches the right whale maid between her regular and glasses artwork, and adjusts the sidebar: workspace banner height, navigation row height, conversation list row height, section spacing (−8…+8 px, negative tightens) and four independent font sizes (navigation labels / Workspaces heading / workspace names / conversation names). Hiding the left and right figures is on by default; glasses on the right are off by default; every other setting defaults to its native value (banner 54, both row heights 32, section spacing 0, font sizes 14/15/15/13 px); every slider has a Reset to default button.',
      loading: 'Loading configuration…',
      unavailable: 'This plugin’s configuration is unavailable.',
      readOnly: 'The configuration is read-only; nothing can be changed.',
      saving: 'Saving…',
      saved: 'Saved',
      saveRefused: 'The save was refused. Try again.',
      saveFailed: 'Save failed. Check that the DSH configuration accepts writes.',
      leftTitle: 'Hide the left whale maid',
      leftDesc: 'Hides the whale-maid figure at the lower left of the conversation area. The right figure, palace backdrop, sidebar ornaments, and all other UI stay visible.',
      rightTitle: 'Hide the right whale maid',
      rightDesc: 'Hides the whale-maid figure at the lower right of the conversation area, including her glasses variant. The left figure, palace backdrop, sidebar ornaments, and all other UI stay visible.',
      glassesTitle: 'Show glasses on the right whale maid',
      glassesDesc: 'When on, the right whale maid uses her glasses artwork; when off, she uses her regular artwork. Applies immediately and takes precedence over the skin’s own “Glasses for Flash” option for the right figure. Only works while the right whale maid is shown; it will not force her visible while Hide the right whale maid is on or while the skin itself hides the artwork.',
      heightTitle: 'Workspace banner height',
      heightDesc: 'Minimum height of each workspace banner in the sidebar: 22–54 px, default 54 px (smaller is more compact). Adjusts the skin’s own variable and applies immediately; while set here it takes precedence over the skin manager’s setting of the same name.',
      navRowTitle: 'Sidebar navigation row height',
      navRowDesc: 'Height of each navigation row in the expanded sidebar (Plugins, Plugins market, … More): 24–48 px, default 32 px (the DSH default). Smaller is more compact; only the expanded sidebar is affected, never the collapsed icon rail.',
      sessionRowTitle: 'Conversation list row height',
      sessionRowDesc: 'Height of each conversation row in the sidebar list (e.g. dsh-whalemaid-hider, newAPI兼容层-2 …): 24–48 px, default 32 px (the skin’s native row height). Smaller is more compact; only the row height changes, not times, icons or “Show N more conversations”.',
      sectionGapTitle: 'Sidebar section spacing',
      sectionGapDesc: 'Adjusts the vertical gaps from New session to the navigation list, between navigation rows, and from the navigation list to Workspaces: −8 to 8 px, default 0 px (leave as-is). Negative values tighten (smaller is tighter; up to 8 px is taken from each native gap, never below zero); positive values loosen (larger means more space).',
      navFontTitle: 'Navigation text font size',
      navFontDesc: 'Font size of the navigation item labels in the expanded sidebar (Plugins, Plugins market, … More): 12–18 px, default 14 px (the DSH default). Larger means bigger text; only these labels change.',
      sectionFontTitle: '“Workspaces” heading font size',
      sectionFontDesc: 'Font size of the small “Workspaces” heading in the sidebar: 12–18 px, default 15 px (the skin’s default). Larger means bigger text; only that heading changes — its search/view/add buttons and the workspace list are untouched.',
      workspaceFontTitle: 'Workspace name font size',
      workspaceFontDesc: 'Font size of each workspace name in the sidebar (e.g. AI_test, Default workspace, nested workspaces included): 12–18 px, default 15 px (the skin’s default; nested workspaces are 14 px natively). Larger means bigger text; only the workspace names change, not conversation names or the icons beside them.',
      sessionFontTitle: 'Conversation name font size',
      sessionFontDesc: 'Font size of each conversation name in the sidebar: 12–18 px, default 13 px (the skin’s default). Larger means bigger text; only the conversation names change — times, icons and “Show N more conversations” are untouched.',
      reset: 'Reset to default',
      resetAria: 'Reset to default {value}',
    };

    const FIELDS = [
      { key: 'hideLeftMaid', title: 'leftTitle', desc: 'leftDesc' },
      { key: 'hideRightMaid', title: 'rightTitle', desc: 'rightDesc' },
      { key: 'rightMaidGlasses', title: 'glassesTitle', desc: 'glassesDesc' },
    ];

    /** Workspace banner height: the same range and default the Maid Atelier skin exposes (22–54 px). */
    const ROW_HEIGHT_MIN = 22;
    const ROW_HEIGHT_MAX = 54;
    const ROW_HEIGHT_DEFAULT = 54;
    /** Sidebar navigation row height: 24–48 px; 32 px is DSH's native row height. */
    const NAV_ROW_MIN = 24;
    const NAV_ROW_MAX = 48;
    const NAV_ROW_DEFAULT = 32;
    /** Conversation row height: 24–48 px; 32 px is the skin's/native conversation row height. */
    const SESSION_ROW_MIN = 24;
    const SESSION_ROW_MAX = 48;
    const SESSION_ROW_DEFAULT = 32;
    /** Px added to (positive) or removed from (negative) each sidebar separator around the navigation list: −8…8 px; 0 = native spacing. */
    const SECTION_GAP_MIN = -8;
    const SECTION_GAP_MAX = 8;
    const SECTION_GAP_DEFAULT = 0;
    /**
     * Font sizes for four independent sidebar text groups, each 12–18 px and
     * each defaulting to what the skin already uses for that group (so a
     * default value emits no rule):
     *   navigation labels 14, "Workspaces" heading 15, workspace names 15
     *   (nested workspaces 14), conversation names 13.
     */
    const FONT_MIN = 12;
    const FONT_MAX = 18;
    const NAV_FONT_DEFAULT = 14;
    const SECTION_FONT_DEFAULT = 15;
    const WORKSPACE_FONT_DEFAULT = 15;
    const SESSION_FONT_DEFAULT = 13;

    /** Clamp any stored value into an integer range; an invalid or missing value falls back to the native default. */
    function clampInt(value, min, max, fallback) {
      if (typeof value !== 'number' || !Number.isFinite(value)) return fallback;
      return Math.min(max, Math.max(min, Math.round(value)));
    }
    /** Workspace banner height (missing/invalid → the skin's 54 px default). */
    function rowHeight(value) {
      return clampInt(value, ROW_HEIGHT_MIN, ROW_HEIGHT_MAX, ROW_HEIGHT_DEFAULT);
    }
    /** Sidebar navigation row height (missing/invalid → DSH's 32 px default). */
    function navRowHeight(value) {
      return clampInt(value, NAV_ROW_MIN, NAV_ROW_MAX, NAV_ROW_DEFAULT);
    }
    /** Conversation row height (missing/invalid → the skin's 32 px default). */
    function sessionRowHeight(value) {
      return clampInt(value, SESSION_ROW_MIN, SESSION_ROW_MAX, SESSION_ROW_DEFAULT);
    }
    /** Sidebar section-gap adjustment (missing/invalid → 0, i.e. leave DSH's spacing untouched; negative = tighter). */
    function sectionGap(value) {
      return clampInt(value, SECTION_GAP_MIN, SECTION_GAP_MAX, SECTION_GAP_DEFAULT);
    }
    /** Each font group clamps to 12–18 px; missing/invalid → that group's native default. */
    function navFontSize(value) { return clampInt(value, FONT_MIN, FONT_MAX, NAV_FONT_DEFAULT); }
    function sectionFontSize(value) { return clampInt(value, FONT_MIN, FONT_MAX, SECTION_FONT_DEFAULT); }
    function workspaceFontSize(value) { return clampInt(value, FONT_MIN, FONT_MAX, WORKSPACE_FONT_DEFAULT); }
    function sessionFontSize(value) { return clampInt(value, FONT_MIN, FONT_MAX, SESSION_FONT_DEFAULT); }

    /** Numeric settings rendered as sliders, in page order. */
    const RANGES = [
      { key: 'workspaceRowHeight', title: 'heightTitle', desc: 'heightDesc', min: ROW_HEIGHT_MIN, max: ROW_HEIGHT_MAX, normalize: rowHeight, unit: 'px' },
      { key: 'sidebarNavRowHeight', title: 'navRowTitle', desc: 'navRowDesc', min: NAV_ROW_MIN, max: NAV_ROW_MAX, normalize: navRowHeight, unit: 'px' },
      { key: 'sidebarSessionRowHeight', title: 'sessionRowTitle', desc: 'sessionRowDesc', min: SESSION_ROW_MIN, max: SESSION_ROW_MAX, normalize: sessionRowHeight, unit: 'px' },
      { key: 'sidebarSectionGap', title: 'sectionGapTitle', desc: 'sectionGapDesc', min: SECTION_GAP_MIN, max: SECTION_GAP_MAX, normalize: sectionGap, unit: 'px' },
      { key: 'sidebarNavFontSize', title: 'navFontTitle', desc: 'navFontDesc', min: FONT_MIN, max: FONT_MAX, normalize: navFontSize, unit: 'px' },
      { key: 'sidebarSectionFontSize', title: 'sectionFontTitle', desc: 'sectionFontDesc', min: FONT_MIN, max: FONT_MAX, normalize: sectionFontSize, unit: 'px' },
      { key: 'sidebarWorkspaceFontSize', title: 'workspaceFontTitle', desc: 'workspaceFontDesc', min: FONT_MIN, max: FONT_MAX, normalize: workspaceFontSize, unit: 'px' },
      { key: 'sidebarSessionFontSize', title: 'sessionFontTitle', desc: 'sessionFontDesc', min: FONT_MIN, max: FONT_MAX, normalize: sessionFontSize, unit: 'px' },
    ];

    /**
     * Values a slider is currently previewing while the pointer is down or a
     * key is held, before the save has completed. The page and the hider style
     * both read these so dragging shows the result immediately; saving clears
     * the entry and the accepted configuration takes over.
     */
    const liveDrafts = { values: {}, version: 0 };
    const draftListeners = new Set();
    function bumpDrafts() {
      liveDrafts.version += 1;
      for (const listener of [...draftListeners]) listener();
    }
    function publishDraft(key, value) {
      if (value === undefined) {
        if (liveDrafts.values[key] === undefined) return;
        delete liveDrafts.values[key];
      } else {
        if (liveDrafts.values[key] === value) return;
        liveDrafts.values[key] = value;
      }
      bumpDrafts();
    }
    function clearDrafts() {
      if (Object.keys(liveDrafts.values).length === 0) return;
      liveDrafts.values = {};
      bumpDrafts();
    }
    const subscribeDrafts = (listener) => { draftListeners.add(listener); return () => draftListeners.delete(listener); };
    const getDraftVersion = () => liveDrafts.version;
    /** Accepted configuration with any in-flight drag preview applied. */
    function effectiveValue(value) {
      const v = value && typeof value === 'object' ? value : {};
      const merged = { ...v };
      for (const range of RANGES) {
        if (liveDrafts.values[range.key] !== undefined) merged[range.key] = liveDrafts.values[range.key];
      }
      return merged;
    }

    /** One stylesheet holds the configuration page look and, when enabled, the hiding rules. */
    const PAGE_CSS = `
.wmh-root{display:flex;flex-direction:column;gap:12px;min-width:0;color:var(--dsw-alias-label-primary);font:inherit;}
.wmh-intro{margin:0;color:var(--dsw-alias-label-secondary);font-size:13px;line-height:1.6;}
.wmh-list{display:flex;flex-direction:column;overflow:hidden;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-lg,12px);background:var(--dsw-alias-bg-layer-1);}
.wmh-row{display:flex;align-items:center;justify-content:space-between;gap:16px;min-width:0;padding:14px 16px;cursor:pointer;}
.wmh-row+.wmh-row{border-top:1px solid var(--dsw-alias-border-l2);}
.wmh-text{display:flex;flex-direction:column;gap:4px;min-width:0;}
.wmh-title{font-size:13px;font-weight:600;line-height:1.5;color:var(--dsw-alias-label-primary);}
.wmh-desc{font-size:12px;line-height:1.6;color:var(--dsw-alias-label-secondary);}
.wmh-control{display:inline-flex;align-items:center;gap:8px;flex:none;}
.wmh-saving{font-size:12px;line-height:1.5;color:var(--dsw-alias-label-secondary);white-space:nowrap;}
.wmh-switch{width:18px;height:18px;margin:0;accent-color:var(--dsw-alias-brand-primary);cursor:pointer;}
.wmh-switch:disabled{cursor:default;opacity:.5;}
.wmh-switch:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px;}
.wmh-range-control{display:inline-flex;align-items:center;gap:10px;flex:none;}
.wmh-range{width:140px;height:22px;margin:0;accent-color:var(--dsw-alias-brand-primary);cursor:pointer;}
.wmh-range:disabled{cursor:default;opacity:.5;}
.wmh-range:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px;border-radius:4px;}
.wmh-range-value{min-width:46px;text-align:right;font-size:12px;font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-primary);white-space:nowrap;}
.wmh-reset{flex:none;margin:0;padding:4px 10px;border:1px solid var(--dsw-alias-border-l3,#8885);border-radius:var(--dsw-radius-sm,6px);background:var(--dsw-alias-bg-layer-2,transparent);color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;line-height:1.5;cursor:pointer;white-space:nowrap;}
.wmh-reset:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover);}
.wmh-reset:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px;}
.wmh-reset:disabled{cursor:default;opacity:.45;}
.wmh-note,.wmh-ok,.wmh-error{margin:0;font-size:12px;line-height:1.5;}
.wmh-note{color:var(--dsw-alias-label-secondary);}
.wmh-ok{color:var(--dsw-alias-state-success-primary);}
.wmh-error{color:var(--dsw-alias-state-error-primary);}
@media (max-width:520px){.wmh-row{padding:12px;}}
`;

    /* ---------- Maid Atelier figure ownership ---------- */

    /**
     * The skin's character stage carries data-skin-chrome="character-stage"
     * and data-skin-owner="maid-atelier"; its figure nodes carry
     * data-maid-character. Only those nodes are addressed, so native UI and
     * the skin's other ornaments (palace backdrop on the stage, sidebar
     * mascot, input lace, titlebar art, etc.) never match.
     */
    const STAGE = '[data-skin-chrome="character-stage"][data-skin-owner="maid-atelier"]';
    const LEFT_MAID = `${STAGE} [data-maid-character="left"]`;
    /**
     * The right-hand seat holds two alternatives: the regular right figure and
     * a glasses ("vision") variant the skin shows instead of it in some model
     * modes. Hiding the right whale maid covers both.
     */
    const RIGHT_MAID = `${STAGE} [data-maid-character="right"]`;
    const GLASSES_MAID = `${STAGE} [data-maid-character="vision"]`;
    /** Both right-hand alternatives, used while the right maid is hidden. */
    const RIGHT_MAIDS = `${RIGHT_MAID}, ${GLASSES_MAID}`;

    /**
     * Contexts in which the skin itself lets the right-hand seat show:
     * the skin's artwork is not switched off, and — when the skin's
     * "match the model" mode is enabled — the selected model is the one the
     * skin seats on the right (Flash). Outside these contexts the skin
     * hides the right seat (other model, model not yet known, artwork
     * hidden, crowded layout) and the glasses rules must not revive it.
     * The skin also hides the right seat in a crowded layout while a Pro
     * model is selected even when model-matching is off.
     */
    const RIGHT_SEAT_SCOPES = [
      `html:not([data-dsh-whale-maid-art="hidden"]):not([data-dsh-whale-maid-model-exit="enabled"]):not([data-dsh-whale-model="pro"][data-maid-figures-crowded]) ${STAGE}`,
      `html:not([data-dsh-whale-maid-art="hidden"])[data-dsh-whale-maid-model-exit="enabled"][data-dsh-whale-model="flash"] ${STAGE}`,
    ];

    /** Select one figure only in the contexts where the skin shows the right seat. */
    function rightSeat(node) {
      return RIGHT_SEAT_SCOPES.map((scope) => `${scope} ${node}`).join(', ');
    }

    /* ---------- sidebar geometry overrides ---------- */

    /**
     * The native sidebar is a CSS-Modules bundle: its class names carry a build
     * hash prefix (e.g. `wtg9ga_panelList`), so the stable part is the suffix.
     * These selectors only match the expanded sidebar inside the Maid Atelier
     * body scope; the collapsed icon rail keeps its own 36 px layout.
     */
    const EXPANDED_SIDEBAR = 'body[data-dsh-maid-atelier] [data-slot=sidebar] > [class*=_root]:not([class*=_collapsed])';

    /**
     * Navigation row height (24–48 px). 32 px is DSH's native row (22 px line +
     * 5 px block padding). At 32 px nothing is emitted. Other values keep the
     * 22 px line and split the remaining space evenly above and below; only the
     * block padding is touched, never the inline paddings the native layout uses
     * for the pin button and scrollbar gutter.
     */
    function navRowCss(height) {
      const n = navRowHeight(height);
      if (n === NAV_ROW_DEFAULT) return '';
      const pad = (n - 22) / 2;
      // The native "unpin" button is the panel row's sibling (not a child): it is
      // 28 px tall at top:2 px in a 32 px row. Keep it inside shorter rows.
      const unpin = Math.max(18, n - 4);
      return `${EXPANDED_SIDEBAR} [class*=_panelList] [class*=_panelRow]{min-height:${n}px;padding-block:${pad}px;}`
        + `${EXPANDED_SIDEBAR} [class*=_panelList] [class*=_panelRow] + [class*=_panelUnpin]{height:${unpin}px;top:2px;}`;
    }

    /**
     * Conversation list row height (24–48 px). The skin pins
     * [data-maid-session-row] to height: 32px (and the native .sessionRow is
     * 32px too); at 32 px nothing is emitted. Other values set the height of
     * those rows only — their title size, time, icons and the “Show N more
     * conversations” button are separate and untouched. The rows use flex with
     * align-items: center, so the content stays vertically centred.
     */
    function sessionRowCss(height) {
      const n = sessionRowHeight(height);
      if (n === SESSION_ROW_DEFAULT) return '';
      return `${EXPANDED_SIDEBAR} [data-maid-session-row]{height:${n}px;}`;
    }

    /**
     * Section spacing: −8…8 px added to (positive) or removed from (negative)
     * DSH's native separators around the navigation list. A negative value
     * tightens each separator, never below zero; a positive value loosens it.
     * The native sizes are:
     *   new session → list : new-session button margin-bottom 8, row bottom 6,
     *                        scroll region top 4, scroll grid row 1 = 8
     *   between list rows  : panel list gap 2
     *   list → Workspaces  : panel list margin-bottom 8, scroll grid row 3 = 2
     * 0 emits nothing and leaves DSH's spacing exactly as it is.
     */
    function sectionGapCss(gap) {
      const g = sectionGap(gap);
      if (g === 0) return '';
      const add = (base) => Math.max(0, base + g);
      let css = '';
      css += `${EXPANDED_SIDEBAR} [class*=_newSessionRow] button[class*=_newSession]{margin-bottom:${add(8)}px;}`;
      css += `${EXPANDED_SIDEBAR} [class*=_newSessionRow]{margin-bottom:${add(6)}px;}`;
      css += `${EXPANDED_SIDEBAR} [class*=_scrollRegion]{margin-top:${add(4)}px;}`;
      css += `${EXPANDED_SIDEBAR} [class*=_scrollRegion] > [class*=_scrollArea]{grid-template-rows:${add(8)}px max-content ${add(2)}px max-content;}`;
      css += `${EXPANDED_SIDEBAR} [class*=_panelList]{gap:${add(2)}px;margin-bottom:${add(8)}px;}`;
      return css;
    }

    /**
     * Four independent font-size sliders (12–18 px each), one per sidebar text
     * group. Each default equals what the skin already uses for that group, so
     * a default value emits no rule and leaves the skin's own typography alone.
     * Groups never overlap: navigation labels are the only ones inheriting the
     * root size; the heading, workspace names and conversation names each have
     * their own skin-declared size, so each slider overrides just its own
     * selector. Brand title (18 px), New session button (skin 16 px), row times
     * / meta (12 px) are not part of any slider and stay as they are. Row line
     * height stays native (22 px), so labels up to 18 px still fit the 32 px rows.
     */

    /** 1. Navigation item labels ("Plugins", "Plugins market", … "More"). Native 14 px. */
    function navFontCss(size) {
      const n = navFontSize(size);
      if (n === NAV_FONT_DEFAULT) return '';
      return `${EXPANDED_SIDEBAR} [class*=_panelList] [class*=_panelRow]{font-size:${n}px;}`;
    }

    /** 2. The small "Workspaces" heading above the sidebar lists. Skin sets 15 px. */
    function sectionFontCss(size) {
      const n = sectionFontSize(size);
      if (n === SECTION_FONT_DEFAULT) return '';
      return `${EXPANDED_SIDEBAR} [data-sidebar-workspace-header] [class*=_sectionLabel]{font-size:${n}px;}`;
    }

    /** 3. Workspace names in the sidebar rows, nested workspaces included. Skin sets 15 px (nested 14 px). */
    function workspaceFontCss(size) {
      const n = workspaceFontSize(size);
      if (n === WORKSPACE_FONT_DEFAULT) return '';
      return `${EXPANDED_SIDEBAR} [data-maid-workspace-row] [class*=title]{font-size:${n}px;}`;
    }

    /** 4. Conversation names in the sidebar rows. Skin sets 13 px (times stay 12 px). */
    function sessionFontCss(size) {
      const n = sessionFontSize(size);
      if (n === SESSION_FONT_DEFAULT) return '';
      return `${EXPANDED_SIDEBAR} [data-maid-session-row] [class*=title]{font-size:${n}px;}`;
    }

    /* ---------- hiding rules ---------- */

    function hidingCss(value) {
      // Keep each figure's box in layout (no display:none): the skin measures
      // both boxes to decide spacing and model-mode slides. Turning a figure
      // invisible must not make the skin think the other one is crowded.
      const HIDE = 'visibility:hidden !important;opacity:0 !important;pointer-events:none !important;';
      // Skin v0.4 shows its glasses artwork through these same two declarations.
      const SHOW = 'visibility:visible !important;opacity:1 !important;';
      const v = value && typeof value === 'object' ? value : {};
      let css = '';
      if (v.hideLeftMaid === true) css += `${LEFT_MAID}{${HIDE}}`;
      if (v.hideRightMaid === true) {
        // Hiding the right maid covers both of her artworks.
        css += `${RIGHT_MAIDS}{${HIDE}}`;
      } else if (v.rightMaidGlasses === true) {
        // Glasses requested: swap the right seat's regular artwork for the glasses artwork,
        // but only where the skin itself would show the right seat.
        css += `${rightSeat('[data-maid-character="right"]')}{${HIDE}}`;
        css += `${rightSeat('[data-maid-character="vision"]')}{${SHOW}}`;
      } else {
        // Default: the ordinary right artwork. Never show the glasses variant.
        css += `${GLASSES_MAID}{${HIDE}}`;
        // The skin's own "Glasses for Flash" option hides the ordinary right figure and
        // shows the glasses artwork. This switch takes precedence for the right seat while
        // the skin lets that seat show, so the ordinary artwork stays visible instead.
        css += `html:not([data-dsh-whale-maid-art="hidden"])[data-dsh-whale-maid-model-exit="enabled"][data-dsh-whale-model="flash"][data-dsh-whale-maid-flash-glasses="on"] ${STAGE} [data-maid-character="right"]{${SHOW}}`;
      }
      // Workspace banner height. The skin reads `--maid-workspace-row-height`
      // (its own 54 px fallback) for the min-height and paddings of every
      // [data-maid-workspace-row]. The skin / skin manager may write the
      // variable inline on <html>, where it is inherited; declaring it on
      // <body data-dsh-maid-atelier> in our own stylesheet overrides that
      // inherited value, and removing our <style> restores the skin's value.
      css += `body[data-dsh-maid-atelier]{--maid-workspace-row-height:${rowHeight(v.workspaceRowHeight)}px;}`;
      // Sidebar navigation geometry. Both helpers return '' at the native defaults
      // (row height 32 px, spacing 0), so a fresh install adds no rules here.
      css += navRowCss(v.sidebarNavRowHeight);
      css += sessionRowCss(v.sidebarSessionRowHeight);
      css += sectionGapCss(v.sidebarSectionGap);
      css += navFontCss(v.sidebarNavFontSize);
      css += sectionFontCss(v.sidebarSectionFontSize);
      css += workspaceFontCss(v.sidebarWorkspaceFontSize);
      css += sessionFontCss(v.sidebarSessionFontSize);
      return css;
    }

    /**
     * Own the style element and the config subscription.
     * @returns disposer restoring the untouched page.
     */
    function mountHider(form) {
      const style = document.createElement('style');
      style.id = STYLE_ID;
      style.dataset.plugin = ENTRY_ID;
      const paint = (snapshot) => {
        const ready = snapshot && snapshot.status === 'ready' && snapshot.value && typeof snapshot.value === 'object';
        style.textContent = PAGE_CSS + (ready ? hidingCss(effectiveValue(snapshot.value)) : '');
      };
      paint(form.getSnapshot());
      (document.head || document.documentElement).appendChild(style);
      const unsubscribe = form.subscribe(() => paint(form.getSnapshot()));
      const onDraft = () => paint(form.getSnapshot());
      draftListeners.add(onDraft);
      return () => {
        draftListeners.delete(onDraft);
        unsubscribe();
        style.remove();
      };
    }

    /* ---------- configuration page ---------- */

    function apply(ctx) {
      ctx.effect(
        () => ctx.locale.register(NS, { zh: ZH, en: EN, ja: EN, es: EN, fr: EN, de: EN, ru: EN, pt: EN }),
        'whalemaid-hider: dictionaries',
      );

      const form = ctx.configForms.get(ENTRY_ID);
      const subscribeForm = (listener) => form.subscribe(listener);
      const getFormSnapshot = () => form.getSnapshot();

      function ConfigPage(props) {
        const t = typeof props.t === 'function' ? props.t : (key) => (EN[key] || key);
        const snapshot = React.useSyncExternalStore(subscribeForm, getFormSnapshot, getFormSnapshot);
        const [pending, setPending] = React.useState(null);
        const [notice, setNotice] = React.useState(null);
        const submitting = React.useRef(false);
        const value = snapshot.value && typeof snapshot.value === 'object' ? snapshot.value : {};
        const accepted = {};
        for (const range of RANGES) accepted[range.key] = range.normalize(value[range.key]);
        const acceptedKey = RANGES.map((range) => accepted[range.key]).join(',');
        // Re-render while a slider previews a value that is not saved yet.
        React.useSyncExternalStore(subscribeDrafts, getDraftVersion, getDraftVersion);
        // Draft values belong to the in-flight drag; drop them whenever the
        // accepted configuration changes (save finished, or another source).
        React.useEffect(() => { clearDrafts(); }, [acceptedKey]);

        if (props.view === 'summary') return h('span', null, t('summary'));

        const status = snapshot.status;
        const writable = status === 'ready' && snapshot.writable === true;
        const save = (field, next) => {
          if (pending !== null || submitting.current) return;
          submitting.current = true;
          setPending(field);
          setNotice(null);
          Promise.resolve()
            .then(() => form.set(field, next))
            .then((wasAccepted) => {
              submitting.current = false;
              setPending(null);
              clearDrafts();
              setNotice(wasAccepted ? { kind: 'ok', text: t('saved') } : { kind: 'error', text: t('saveRefused') });
            })
            .catch(() => {
              submitting.current = false;
              setPending(null);
              clearDrafts();
              setNotice({ kind: 'error', text: t('saveFailed') });
            });
        };
        const onToggle = (field, next) => save(field, next);
        const commitDraft = (range) => {
          if (pending !== null || submitting.current) return;
          const draft = liveDrafts.values[range.key];
          if (draft === undefined) return;
          if (draft === accepted[range.key]) { publishDraft(range.key, undefined); return; }
          save(range.key, draft);
        };

        const children = [];
        if (status === 'loading') {
          children.push(h('p', { key: 'loading', className: 'wmh-note', role: 'status' }, t('loading')));
        } else if (status === 'unavailable') {
          children.push(h('p', { key: 'unavailable', className: 'wmh-error', role: 'status' }, t('unavailable')));
        } else {
          if (!snapshot.writable) children.push(h('p', { key: 'readonly', className: 'wmh-note', role: 'status' }, t('readOnly')));
          const rows = FIELDS.map((field) => {
            const text = h('span', { className: 'wmh-text' },
              h('span', { className: 'wmh-title' }, t(field.title)),
              h('span', { className: 'wmh-desc' }, t(field.desc)));
            const saving = pending === field.key
              ? h('span', { className: 'wmh-saving', 'aria-hidden': true }, t('saving'))
              : null;
            const toggle = h('input', {
              type: 'checkbox',
              role: 'switch',
              className: 'wmh-switch',
              checked: value[field.key] === true,
              disabled: !writable || pending !== null,
              'aria-label': t(field.title),
              onChange: (event) => onToggle(field.key, event.target.checked),
            });
            const control = h('span', { className: 'wmh-control' }, saving, toggle);
            return h('label', { key: field.key, className: 'wmh-row' }, text, control);
          });
          for (const setting of RANGES) {
            const shown = liveDrafts.values[setting.key] === undefined ? accepted[setting.key] : liveDrafts.values[setting.key];
            const saving = pending === setting.key
              ? h('span', { className: 'wmh-saving', 'aria-hidden': true }, t('saving'))
              : null;
            const defaultShown = setting.normalize(undefined);
            const inputId = `wmh-${setting.key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}`;
            const slider = h('input', {
              id: inputId,
              type: 'range',
              className: 'wmh-range',
              min: setting.min,
              max: setting.max,
              step: 1,
              value: shown,
              disabled: !writable || pending !== null,
              'aria-label': t(setting.title),
              'aria-valuetext': `${shown} px`,
              onChange: (event) => {
                if (pending !== null) return;
                const next = Number(event.target.value);
                publishDraft(setting.key, next);
              },
              onPointerUp: () => commitDraft(setting),
              onKeyUp: () => commitDraft(setting),
              onBlur: () => commitDraft(setting),
            });
            const reset = h('button', {
              type: 'button',
              className: 'wmh-reset',
              disabled: !writable || pending !== null || shown === defaultShown,
              'aria-label': t('resetAria').replace('{value}', `${defaultShown} ${setting.unit}`),
              title: `${t('reset')} (${defaultShown} ${setting.unit})`,
              onClick: () => {
                if (!writable || pending !== null) return;
                publishDraft(setting.key, undefined);
                if (defaultShown === accepted[setting.key]) return;
                save(setting.key, defaultShown);
              },
            }, t('reset'));
            rows.push(h('div', { key: setting.key, className: 'wmh-row' },
              h('span', { className: 'wmh-text' },
                h('span', { className: 'wmh-title' }, t(setting.title)),
                h('span', { className: 'wmh-desc' }, t(setting.desc))),
              h('span', { className: 'wmh-control' }, saving,
                h('span', { className: 'wmh-range-control' },
                  slider,
                  h('output', { className: 'wmh-range-value', htmlFor: inputId }, `${shown} ${setting.unit}`)),
                reset)));
          }
          children.push(h('div', { key: 'list', className: 'wmh-list' }, rows));
        }
        if (notice !== null) {
          children.push(h('p', { key: 'notice', className: notice.kind === 'error' ? 'wmh-error' : 'wmh-ok', role: 'status', 'aria-live': 'polite' }, notice.text));
        }
        return h('div', { className: 'wmh-root', 'data-whalemaid-hider-page': '' }, children);
      }

      ctx.effect(() => mountHider(form), 'whalemaid-hider: hiding rules');
      // Bundle-level configuration: visible as soon as this plugin's page is
      // opened in Plugins, between its description and its rows.
      ctx.effect(
        () => ctx.slots.inject('plugins.bundle.config', () => ctx.slots.register({
          name: 'plugins.bundle.config',
          key: ENTRY_ID,
          locale: NS,
        }, ConfigPage)),
        'whalemaid-hider: configuration page',
      );
    }

    return { inject: ['slots', 'configForms', 'locale'], apply };
  },
});
