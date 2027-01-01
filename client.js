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
      summary: '隐藏深海女仆工坊皮肤在对话页面左右两侧显示的两个鲸鱼娘女仆立绘，切换右侧鲸鱼娘是否戴眼镜，把顶栏「应用 编辑」菜单右对齐并可调它与窗口右沿的距离（用来避开其它插件放在顶栏右侧的按钮），并调整侧栏工作区横幅高度、侧栏导航行高、会话清单行高、侧栏段落间距（−8…+8 px，负值收紧）以及导航文字 / 「工作区」标题 / 工作区名 / 会话名四组独立字号。安装后即为紧凑模式（默认）：横幅 30、导航行高 24、会话行高 24、段落间距 −5、四组字号 13 px、对话页也用新建会话上沿（65 px）；隐藏左右立绘、顶到顶、菜单右对齐（菜单距右沿 146 px）、浅色背景亮度 80%、置顶按钮兼容也都默认开启，右侧戴眼镜默认关闭。每个滑杆都有“恢复原生”按钮，回到皮肤 / DSH 的原生值（横幅 54、两种行高各 32、段落间距 0、字号 14/15/15/13 px、上沿高度 56 px、菜单距右沿 146 px、亮度 80%）。页面顶部还有“快速设置”：一键「非紧凑模式（原生）」（整套原生尺寸）或一键「紧凑模式（默认）」（本插件安装后的默认紧凑参数）；两项都不会改动「浅色背景亮度」和「置顶按钮未选中时保持可见」。页面倒数第二项是「浅色背景亮度」滑杆（60–100%），最后一项是「置顶按钮未选中时保持可见」开关（仅改善 dsh-always-on-top 置顶按钮未置顶时的可见度）。',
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
      heightDesc: '调节侧栏里每个工作区横幅的最小高度：22–54 px，默认 30 px（紧凑模式；皮肤原生 54 px），数值越小越紧凑。本设置直接调整皮肤自带的同名变量，立即生效；由本插件设置时优先于皮肤/皮肤管理器里的同名设置。',
      immersiveTitle: '顶到顶 · 沉浸式顶栏（实验性）',
      immersiveDesc: '实验性功能，默认开启。开启后（仅 Windows 桌面窗口、女仆工坊皮肤）侧栏与对话栏都从窗口最顶端开始，不再留出标题栏那条 40 px 空带：侧栏深蓝底与金边顶到上沿，对话栏顶部的大圆角深蓝标题区也向上延伸、更高更宽敞。开启时，新建会话页顶部的深蓝底 + 蝴蝶结 + 白色蕾丝花边也改用「新建会话上沿高度」滑块的高度（与对话页花边对齐）。顶部的「应用 编辑」菜单自动移到右上角窗口按钮左侧，侧栏的品牌行与折叠按钮保持原位、不再压到「应用 编辑」，右上角窗口按钮和拖动窗口都照常可用。关闭即完全恢复原样。',
      captionRightTitle: '顶栏菜单右对齐（实验性）',
      captionRightDesc: '实验性功能，默认开启。开启后（仅 Windows 桌面窗口、女仆工坊皮肤）把窗口左上角的「应用」「编辑」两个菜单按钮移到右上角，位于最小化 / 最大化 / 关闭三个窗口按钮的左侧；其余界面不动。菜单距窗口右沿的距离由下方「顶栏菜单距右沿距离」滑块调节：顶栏右侧若有其它插件的按钮与菜单重叠，把数值调大即可让菜单向左躲避。本项独立生效，不受「顶到顶」开关影响：关闭后即使「顶到顶」仍开着，菜单也会回到原生位置。',
      captionInsetTitle: '顶栏菜单距右沿距离',
      captionInsetDesc: '「顶栏菜单右对齐」生效时，菜单右边缘到窗口右边缘的距离：138–480 px，默认 146 px（原生最小化 / 最大化 / 关闭三键约占右侧 138 px，再留 8 px 间隙），步进 1 px。数值越大菜单越靠左：顶栏右侧有其它插件的按钮与菜单冲突时，把数值调大即可避开。若顶栏挂着 dsh-always-on-top 的置顶按钮，菜单会自动至少让出该按钮的宽度和间隙（不会小于 182 px）。关闭「顶栏菜单右对齐」时本项不起作用。',
      landingTrimTitle: '对话页也用「新建会话」上沿（实验性）',
      landingTrimDesc: '实验性功能，默认开启（安装即紧凑模式）。开启后（仅 Windows 桌面窗口、女仆工坊皮肤）对话页顶部改用新建会话页那条深蓝底 + 蝴蝶结 + 白色蕾丝花边的顶饰，不再随会话建立切换成金线织锦花纹那条；新建会话页本身不变。关闭即恢复皮肤在对话页的原生顶饰（金线织锦花纹），与「顶到顶」是否开启无关。「非紧凑模式（原生）」也会关闭本项。无论这一项还是「顶到顶」开启，这条花边上方贴图里那条很细的金色发丝线都会被固定为黯淡的暗金色，不再随开关右侧栏等时机时亮时暗、看上去像多出一条金线。',
      landingHeightTitle: '新建会话上沿高度',
      landingHeightDesc: '顶部那条深蓝底 + 蝴蝶结 + 白色蕾丝花边的总高度：56–120 px，默认 65 px（紧凑模式；皮肤原生 56 px），步进 1 px。它对新建会话页生效的时机：开启「顶到顶 · 沉浸式顶栏」时（花边下沿与窗口按钮对齐）；对对话页生效的时机：开启「对话页也用「新建会话」上沿」时（无论「顶到顶」开没开，对话页都用这个高度）。数值调大时，蝴蝶结、金线、白蕾丝保持原生大小与形状不变、整组向下移动，多出的高度全部是它上方的同色深蓝填充；调回 56 即恢复原生位置。对话页标题始终排在花边下方。关闭「对话页也用「新建会话」上沿」时，对话页不受本项影响。',
      navRowTitle: '侧栏导航行高',
      navRowDesc: '调节展开的侧栏里「插件」「插件市场」……「更多」等每个导航项的高度：24–48 px，默认 24 px（紧凑模式；DSH 原生 32 px）。数值越小越紧凑；只影响展开的侧栏，收成图标栏时不变。',
      sessionRowTitle: '会话清单行高',
      sessionRowDesc: '调节侧栏会话列表里每个对话所占一行的高度：24–48 px，默认 24 px（紧凑模式；皮肤原生 32 px）。数值越小列表越紧凑；只改会话行的行高，不动时间、图标和「展开其余 N 个会话」。',
      sectionGapTitle: '侧栏段落间距',
      sectionGapDesc: '在原生留白基础上调整「新会话」到导航列表、各导航项之间、以及导航列表到「工作区」的纵向间距：−8 到 8 px，默认 −5 px（紧凑模式；原生 0 px 即保持现状）。负值收紧（数值越小越紧，最多从每处留白里扣 8 px，扣到 0 为止），正值放松（数值越大间距越大）。',
      navFontTitle: '导航文字字号',
      navFontDesc: '展开的侧栏里「插件」「插件市场」……「更多」等导航项文字的字号：12–18 px，默认 13 px（紧凑模式；DSH 原生 14 px）。数值越大文字越大；只改导航项文字，不动其他位置。',
      sectionFontTitle: '「工作区」标题字号',
      sectionFontDesc: '侧栏里「工作区」那个小标题文字的字号：12–18 px，默认 13 px（紧凑模式；皮肤原生 15 px）。数值越大文字越大；只改这个标题，不动它右边的搜索/视图/添加按钮和工作区列表。',
      workspaceFontTitle: '工作区名字号',
      workspaceFontDesc: '侧栏工作区列表里每个工作区名字（含嵌套工作区）的字号：12–18 px，默认 13 px（紧凑模式；皮肤原生 15 px，嵌套工作区原生 14 px）。数值越大文字越大；只改工作区名字，不动会话名和旁边的图标。',
      sessionFontTitle: '会话名字号',
      sessionFontDesc: '侧栏会话列表里每个会话名字的字号：12–18 px，默认 13 px（紧凑模式；皮肤原生也是 13 px）。数值越大文字越大；只改会话名，不动时间、图标和「展开其余 N 个会话」。',
      brightnessTitle: '浅色背景亮度',
      brightnessDesc: '对应女仆工坊皮肤自己的「浅色背景亮度」设置：只影响浅色主题下的宫殿背景（含两侧立绘所在的舞台），数值是亮度百分比：60–100%，默认 80%，步进 1 px。数值越小背景越暗，100% 为原图亮度。本设置改写皮肤同名变量 `--maid-scene-brightness-light`，立即生效；由本插件设置时优先于皮肤/皮肤管理器的同名设置；关闭插件即回到皮肤自己的值。仅浅色主题生效，深色主题不受影响。「紧凑模式（默认）」与「非紧凑模式（原生）」都不会改动本项；点本项的「恢复原生」回到皮肤默认的 80%。',
      pinButtonTitle: '置顶按钮未选中时保持可见（实验性）',
      pinButtonDesc: '实验性兼容功能，默认开启。dsh-always-on-top 的置顶按钮在未选中时原本只有 55% 不透明度、且文字颜色从界面继承（浅色主题下是深色字），落在深蓝顶栏上几乎看不见。开启后，本插件只在该按钮「未置顶」状态（没有 .is-on / .is-busy / .is-error）时提高它的不透明度和图标对比度：未置顶时图标为顶栏上的浅色、不透明度 92%，鼠标悬停时完全不透明并带淡淡底色；已置顶（蓝色高亮）、忙碌、出错这三种状态保持 dsh-always-on-top 自己的样式不动。本项不修改该插件任何文件，只在它出现时通过本插件样式表覆盖颜色；它没装或不显示时无任何作用。',
      reset: '恢复原生',
      resetAria: '恢复原生 {value}',
      decrease: '减小 {value}',
      increase: '增大 {value}',
      valueAria: '{title}（{unit}）',
      quickTitle: '快速设置',
      quickDesc: '一键套用整组参数，立即生效并保存。',
      quickNative: '非紧凑模式（原生）',
      quickNativeTip: '非紧凑模式（原生）：把侧栏与上沿恢复为皮肤 / DSH 的原生尺寸——工作区横幅 54、导航行高 32、会话行高 32、段落间距 0、四组字号 14/15/15/13 px；关闭「对话页也用新建会话上沿」（对话页恢复原生金线织锦）、上沿高度回到原生 56 px。隐藏左右立绘、顶到顶、菜单右对齐保持开启，菜单距右沿 146 px，不戴眼镜。不改变「浅色背景亮度」和「置顶按钮未选中时保持可见」。',
      quickNativeAlready: '当前已是非紧凑模式（原生）',
      quickNativeDone: '已切换为非紧凑模式（原生）',
      quickCompact: '紧凑模式（默认）',
      quickCompactTip: '紧凑模式（默认）：本插件安装后的默认参数——横幅 30、导航行高 24、会话行高 24、段落间距 −5、四组字号 13 px；开启「对话页也用新建会话上沿」，上沿高度 65 px；顶到顶、菜单右对齐保持开启，菜单距右沿 146 px，不戴眼镜，隐藏左右立绘。不改变「浅色背景亮度」和「置顶按钮未选中时保持可见」。',
      quickCompactAlready: '当前已是紧凑模式（默认）',
      quickCompactDone: '已切换为紧凑模式（默认）',
    };
    const EN = {
      summary: 'Hides the two whale-maid figures that the Maid Atelier skin shows on the left and right of conversations, switches the right whale maid between her regular and glasses artwork, right-aligns the 应用 / 编辑 caption menu and moves it away from the window’s right edge by a slider (to dodge buttons other plugins put at the top right), and adjusts the sidebar: workspace banner height, navigation row height, conversation list row height, section spacing (−8…+8 px, negative tightens) and four independent font sizes (navigation labels / Workspaces heading / workspace names / conversation names). Installing the plugin gives you compact mode (the default): banner 30, navigation row 24, conversation row 24, section spacing −5, all four font groups 13 px, and the new-session trim (65 px) on the conversation page too; hiding both figures, Edge-to-edge top, the right-aligned menu (146 px from the right edge), light background brightness 80% and the pin-button polish are also on by default, glasses are off. Every slider has a “Restore native” button that returns it to the skin / DSH value (banner 54, rows 32/32, spacing 0, fonts 14/15/15/13 px, trim height 56 px, menu inset 146 px, brightness 80%). At the top, Quick setup offers one-click “Non-compact (native)” (the whole native set) and “Compact mode (default)” (this plugin’s default compact set); neither touches “Light background brightness” or “Keep the pin button visible while unpinned”. The second-to-last row is the “Light background brightness” slider (60–100%); the very last is the “Keep the pin button visible while unpinned” switch (a compatibility polish for the dsh-always-on-top pin button while unpinned).',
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
      heightDesc: 'Minimum height of each workspace banner in the sidebar: 22–54 px, default 30 px (compact mode; the skin’s native value is 54 px); smaller is more compact. Adjusts the skin’s own variable and applies immediately; while set here it takes precedence over the skin manager’s setting of the same name.',
      immersiveTitle: 'Edge-to-edge top · immersive title bar (experimental)',
      immersiveDesc: 'Experimental, off by default. When on (Windows desktop window, Maid Atelier skin only), the sidebar and conversation column both start at the very top of the window instead of below the 40 px caption band: the sidebar’s deep-blue ground and gold frame reach the top edge, and the conversation column’s rounded dark-blue title header extends upward, taller and roomier. The new-session page’s deep-blue band, bow and white lace also follow the “New-session top trim height” slider while this is on, so their lace edge lines up with the conversation page. The caption menus (应用 / 编辑) move to the top right, just left of the window buttons, so they no longer cover the sidebar’s brand row; the brand row and collapse button stay where they are, the window buttons and window dragging keep working. Turning it off restores the original layout completely.',
      captionRightTitle: 'Right-aligned caption menu (experimental)',
      captionRightDesc: 'Experimental, on by default. When on (Windows desktop window, Maid Atelier skin only), moves the 应用 / 编辑 menu buttons from the top-left corner to the top right, left of the minimise / maximise / close buttons. Nothing else changes. The distance from the window’s right edge is set by the “Caption menu distance from right edge” slider below: if buttons from another plugin sit at the top right and collide with the menu, raise the value to move the menu left, out of their way. Independent of Edge-to-edge top: turning it off puts the menu back natively even while Edge-to-edge top stays on.',
      captionInsetTitle: 'Caption menu distance from right edge',
      captionInsetDesc: 'While the caption menu is right-aligned: distance from the window’s right edge to the menu’s right edge, 138–480 px, default 146 px (the native minimise / maximise / close buttons take about 138 px, plus an 8 px gap), step 1 px. Larger moves the menu further left — raise it when buttons from other plugins at the top right collide with the menu. When the dsh-always-on-top pin button is present, the menu automatically leaves at least that button’s width and a gap (never less than 182 px). Has no effect while “Right-aligned caption menu” is off.',
      landingTrimTitle: 'Use the new-session top trim during conversations (experimental)',
      landingTrimDesc: 'Experimental, on by default (installing the plugin gives you compact mode). When on (Windows desktop window, Maid Atelier skin only), the conversation page keeps the new-session top ornament — deep-blue band with the ribbon bow and white lace — instead of switching to the gold-lined damask band once a session exists. The new-session page itself is unchanged. Turning it off restores the skin’s native ornament on the conversation page (the gold-lined damask band), regardless of whether “Edge-to-edge top” is on; “Non-compact (native)” also turns this off. Whenever this option or “Edge-to-edge top” is on, the faint upper gold hairline baked into that ornament artwork is held in a steady dim tone, so it no longer flickers brighter or dimmer (for example when opening the right sidebar) and reads as a second gold line.',
      landingHeightTitle: 'New-session top trim height',
      landingHeightDesc: 'Total height of the deep-blue band with the ribbon bow and white lace at the top: 56–120 px, default 65 px (compact mode; the skin’s native value is 56 px), step 1 px. It applies to the new-session page while “Edge-to-edge top · immersive title bar” is on (the lace edge then lines up with the window buttons); it applies to the conversation page while “Use the new-session top trim during conversations” is on (the conversation page uses this height whether or not Edge-to-edge top is on). Raising it never resizes or redraws the bow, gold line or white lace — they keep their native size and move down together as a whole, while the extra height is all same-colour deep-blue fill added above them. Back at 56 they return to their native place. The conversation title always sits below the lace. While “Use the new-session top trim during conversations” is off, the conversation page is not affected by this setting.',
      navRowTitle: 'Sidebar navigation row height',
      navRowDesc: 'Height of each navigation row in the expanded sidebar (Plugins, Plugins market, … More): 24–48 px, default 24 px (compact mode; DSH’s native value is 32 px). Smaller is more compact; only the expanded sidebar is affected, never the collapsed icon rail.',
      sessionRowTitle: 'Conversation list row height',
      sessionRowDesc: 'Height of each conversation row in the sidebar list: 24–48 px, default 24 px (compact mode; the skin’s native value is 32 px). Smaller is more compact; only the row height changes, not times, icons or “Show N more conversations”.',
      sectionGapTitle: 'Sidebar section spacing',
      sectionGapDesc: 'Adjusts the vertical gaps from New session to the navigation list, between navigation rows, and from the navigation list to Workspaces: −8 to 8 px, default −5 px (compact mode; native is 0 px, leave as-is). Negative values tighten (smaller is tighter; up to 8 px is taken from each native gap, never below zero); positive values loosen (larger means more space).',
      navFontTitle: 'Navigation text font size',
      navFontDesc: 'Font size of the navigation item labels in the expanded sidebar (Plugins, Plugins market, … More): 12–18 px, default 13 px (compact mode; DSH’s native value is 14 px). Larger means bigger text; only these labels change.',
      sectionFontTitle: '“Workspaces” heading font size',
      sectionFontDesc: 'Font size of the small “Workspaces” heading in the sidebar: 12–18 px, default 13 px (compact mode; the skin’s native value is 15 px). Larger means bigger text; only that heading changes — its search/view/add buttons and the workspace list are untouched.',
      workspaceFontTitle: 'Workspace name font size',
      workspaceFontDesc: 'Font size of each workspace name in the sidebar (nested workspaces included): 12–18 px, default 13 px (compact mode; the skin’s native value is 15 px, nested workspaces 14 px). Larger means bigger text; only the workspace names change, not conversation names or the icons beside them.',
      sessionFontTitle: 'Conversation name font size',
      sessionFontDesc: 'Font size of each conversation name in the sidebar: 12–18 px, default 13 px (compact mode; the skin’s native value is also 13 px). Larger means bigger text; only the conversation names change — times, icons and “Show N more conversations” are untouched.',
      brightnessTitle: 'Light background brightness',
      brightnessDesc: 'The Maid Atelier skin’s own “Light background brightness” setting: affects only the palace backdrop on the light theme (the stage that holds both figures). It is a brightness percentage: 60–100%, default 80%, step 1. Smaller darkens the scene; 100% is the original artwork brightness. This setting writes the skin’s own variable `--maid-scene-brightness-light` and applies immediately; while set here it takes precedence over the skin / skin manager’s setting of the same name; turning the plugin off returns the skin’s own value. Light theme only — the dark theme is untouched. Neither “Compact mode (default)” nor “Non-compact (native)” changes this setting; its own “Restore native” button returns it to the skin’s default 80%.',
      pinButtonTitle: 'Keep the pin button visible while unpinned (experimental)',
      pinButtonDesc: 'Experimental compatibility feature, on by default. When unpinned, the dsh-always-on-top pin button comes with only 55% opacity and a text colour inherited from the page (dark ink on the light theme), so on the deep-blue caption band it is nearly invisible. While on, this plugin raises the button’s opacity and icon contrast in its UNPINNED state only (no .is-on / .is-busy / .is-error): the icon becomes light on the caption band at 92% opacity, fully opaque with a faint background on hover; the pinned (blue highlighted), busy and error states keep dsh-always-on-top’s own styling. Nothing in that plugin is modified — while it is present, only this plugin’s stylesheet overrides the colours; when it is not installed or not shown, nothing happens. Also applies on the dark theme.',
      reset: 'Restore native',
      resetAria: 'Restore native {value}',
      decrease: 'Decrease {value}',
      increase: 'Increase {value}',
      valueAria: '{title} ({unit})',
      quickTitle: 'Quick setup',
      quickDesc: 'Apply a whole set of values in one click; takes effect and saves immediately.',
      quickNative: 'Non-compact (native)',
      quickNativeTip: 'Non-compact (native): returns the sidebar and top trim to the skin / DSH native sizes — workspace banner 54, navigation row 32, conversation row 32, section spacing 0, fonts 14/15/15/13 px; turns “Use the new-session top trim during conversations” off (the conversation page returns to the native gold damask) and puts the trim height back to the native 56 px. Hiding both figures, Edge-to-edge top and the right-aligned menu stay on, caption menu inset 146 px, glasses off. Does not change “Light background brightness” or “Keep the pin button visible while unpinned”.',
      quickNativeAlready: 'Already non-compact (native)',
      quickNativeDone: 'Switched to non-compact (native)',
      quickCompact: 'Compact mode (default)',
      quickCompactTip: 'Compact mode (default): this plugin’s default set after installing — banner 30, navigation row 24, conversation row 24, section spacing −5, all four font groups 13 px; “Use the new-session top trim during conversations” on with trim height 65 px; Edge-to-edge top and the right-aligned menu stay on, caption menu inset 146 px, glasses off, both figures hidden. Does not change “Light background brightness” or “Keep the pin button visible while unpinned”.',
      quickCompactAlready: 'Already in compact mode (default)',
      quickCompactDone: 'Switched to compact mode (default)',
    };

    const FIELDS = [
      { key: 'hideLeftMaid', title: 'leftTitle', desc: 'leftDesc', fallback: true },
      { key: 'hideRightMaid', title: 'rightTitle', desc: 'rightDesc', fallback: true },
      { key: 'rightMaidGlasses', title: 'glassesTitle', desc: 'glassesDesc', fallback: false },
      { key: 'immersiveTop', title: 'immersiveTitle', desc: 'immersiveDesc', fallback: true },
      { key: 'captionRight', title: 'captionRightTitle', desc: 'captionRightDesc', fallback: true },
      { key: 'landingTrim', title: 'landingTrimTitle', desc: 'landingTrimDesc', fallback: false },
      // Rendered after all numeric settings (see `tail`), at the very end of the page.
      { key: 'pinButtonVisible', title: 'pinButtonTitle', desc: 'pinButtonDesc', fallback: true, tail: true },
    ];

    /**
     * Workspace banner height: the same range the Maid Atelier skin exposes
     * (22–54 px). Native (the skin's own value) is 54 px; the plugin's default
     * — compact mode — is 30 px.
     */
    const ROW_HEIGHT_MIN = 22;
    const ROW_HEIGHT_MAX = 54;
    const ROW_HEIGHT_NATIVE = 54;
    const ROW_HEIGHT_DEFAULT = 30;
    /** Sidebar navigation row height: 24–48 px; native (DSH) 32 px, compact default 24 px. */
    const NAV_ROW_MIN = 24;
    const NAV_ROW_MAX = 48;
    const NAV_ROW_NATIVE = 32;
    const NAV_ROW_DEFAULT = 24;
    /** Conversation row height: 24–48 px; native (skin) 32 px, compact default 24 px. */
    const SESSION_ROW_MIN = 24;
    const SESSION_ROW_MAX = 48;
    const SESSION_ROW_NATIVE = 32;
    const SESSION_ROW_DEFAULT = 24;
    /** Px added to (positive) or removed from (negative) each sidebar separator around the navigation list: −8…8 px; native 0 px, compact default −5 px. */
    const SECTION_GAP_MIN = -8;
    const SECTION_GAP_MAX = 8;
    const SECTION_GAP_NATIVE = 0;
    const SECTION_GAP_DEFAULT = -5;
    /**
     * Font sizes for four independent sidebar text groups, each 12–18 px and
     * each with a native (skin / DSH) value that emits no rule:
     *   navigation labels 14, "Workspaces" heading 15, workspace names 15
     *   (nested workspaces 14), conversation names 13.
     * The plugin's default — compact mode — is 13 px for all four groups;
     * "Restore native" returns each group to its native value above.
     */
    const FONT_MIN = 12;
    const FONT_MAX = 18;
    const NAV_FONT_NATIVE = 14;
    const SECTION_FONT_NATIVE = 15;
    const WORKSPACE_FONT_NATIVE = 15;
    const SESSION_FONT_NATIVE = 13;
    const NAV_FONT_DEFAULT = 13;
    const SECTION_FONT_DEFAULT = 13;
    const WORKSPACE_FONT_DEFAULT = 13;
    const SESSION_FONT_DEFAULT = 13;

    /** Clamp any stored value into an integer range; an invalid or missing value falls back to the native default. */
    function clampInt(value, min, max, fallback) {
      if (typeof value !== 'number' || !Number.isFinite(value)) return fallback;
      return Math.min(max, Math.max(min, Math.round(value)));
    }
    /** Workspace banner height (missing/invalid → the plugin default, compact 30 px). */
    function rowHeight(value) {
      return clampInt(value, ROW_HEIGHT_MIN, ROW_HEIGHT_MAX, ROW_HEIGHT_DEFAULT);
    }
    /** Sidebar navigation row height (missing/invalid → the plugin default, compact 24 px). */
    function navRowHeight(value) {
      return clampInt(value, NAV_ROW_MIN, NAV_ROW_MAX, NAV_ROW_DEFAULT);
    }
    /** Conversation row height (missing/invalid → the plugin default, compact 24 px). */
    function sessionRowHeight(value) {
      return clampInt(value, SESSION_ROW_MIN, SESSION_ROW_MAX, SESSION_ROW_DEFAULT);
    }
    /** Sidebar section-gap adjustment (missing/invalid → the plugin default, compact −5 px; native 0; negative = tighter). */
    function sectionGap(value) {
      return clampInt(value, SECTION_GAP_MIN, SECTION_GAP_MAX, SECTION_GAP_DEFAULT);
    }
    /** Top-edge "landing" trim height (hero page and, per switch, the conversation page): 56–120 px. Native 56 px (no fill, no shift); plugin/compact default 65 px. */
    const LANDING_TRIM_MIN = 56;
    const LANDING_TRIM_MAX = 120;
    const LANDING_TRIM_DEFAULT = 65;
    const LANDING_TRIM_NATIVE = 56;
    /**
     * Right-aligned caption menu (应用 / 编辑): distance from the window's right
     * edge to the menu's right edge, 138–480 px, default 146 px. 138 px is the
     * native zone taken by the minimise / maximise / close buttons and 8 px
     * the gap the plugin always kept from them. Raising it moves the menu
     * left, so it can dodge buttons other plugins put at the top right.
     */
    const CAPTION_INSET_MIN = 138;
    const CAPTION_INSET_MAX = 480;
    const CAPTION_INSET_DEFAULT = 146;
    /** Width of the optional dsh-always-on-top pin button and the gap kept around it. */
    const CAPTION_PIN = 28;
    const CAPTION_GAP = 8;
    function captionInset(value) { return clampInt(value, CAPTION_INSET_MIN, CAPTION_INSET_MAX, CAPTION_INSET_DEFAULT); }
    /**
     * Light-theme background brightness, mirroring the Maid Atelier skin's own
     * "Light background brightness" setting: a percentage 60–100 (default 80,
     * step 1) written to the skin's own variable `--maid-scene-brightness-light`
     * as a 0.60–1.00 factor. The skin applies it as
     * `filter: brightness(var(--maid-scene-brightness-light, 0.8))` on the
     * character stage (palace backdrop + figures) in the light theme only.
     */
    const SCENE_BRIGHTNESS_MIN = 60;
    const SCENE_BRIGHTNESS_MAX = 100;
    const SCENE_BRIGHTNESS_DEFAULT = 80;
    function sceneBrightnessLight(value) { return clampInt(value, SCENE_BRIGHTNESS_MIN, SCENE_BRIGHTNESS_MAX, SCENE_BRIGHTNESS_DEFAULT); }
    /** Each font group clamps to 12–18 px; missing/invalid → the plugin default (compact 13 px). */
    function navFontSize(value) { return clampInt(value, FONT_MIN, FONT_MAX, NAV_FONT_DEFAULT); }
    function sectionFontSize(value) { return clampInt(value, FONT_MIN, FONT_MAX, SECTION_FONT_DEFAULT); }
    function workspaceFontSize(value) { return clampInt(value, FONT_MIN, FONT_MAX, WORKSPACE_FONT_DEFAULT); }
    function sessionFontSize(value) { return clampInt(value, FONT_MIN, FONT_MAX, SESSION_FONT_DEFAULT); }

    /**
     * Numeric settings rendered as sliders, in page order. `native` is the
     * skin / DSH value the per-slider “Restore native” button returns to.
     */
    const RANGES = [
      { key: 'landingTrimHeight', title: 'landingHeightTitle', desc: 'landingHeightDesc', min: LANDING_TRIM_MIN, max: LANDING_TRIM_MAX, normalize: landingTrimHeight, native: LANDING_TRIM_NATIVE, unit: 'px' },
      { key: 'captionRightInset', title: 'captionInsetTitle', desc: 'captionInsetDesc', min: CAPTION_INSET_MIN, max: CAPTION_INSET_MAX, normalize: captionInset, native: CAPTION_INSET_DEFAULT, unit: 'px' },
      { key: 'workspaceRowHeight', title: 'heightTitle', desc: 'heightDesc', min: ROW_HEIGHT_MIN, max: ROW_HEIGHT_MAX, normalize: rowHeight, native: ROW_HEIGHT_NATIVE, unit: 'px' },
      { key: 'sidebarNavRowHeight', title: 'navRowTitle', desc: 'navRowDesc', min: NAV_ROW_MIN, max: NAV_ROW_MAX, normalize: navRowHeight, native: NAV_ROW_NATIVE, unit: 'px' },
      { key: 'sidebarSessionRowHeight', title: 'sessionRowTitle', desc: 'sessionRowDesc', min: SESSION_ROW_MIN, max: SESSION_ROW_MAX, normalize: sessionRowHeight, native: SESSION_ROW_NATIVE, unit: 'px' },
      { key: 'sidebarSectionGap', title: 'sectionGapTitle', desc: 'sectionGapDesc', min: SECTION_GAP_MIN, max: SECTION_GAP_MAX, normalize: sectionGap, native: SECTION_GAP_NATIVE, unit: 'px' },
      { key: 'sidebarNavFontSize', title: 'navFontTitle', desc: 'navFontDesc', min: FONT_MIN, max: FONT_MAX, normalize: navFontSize, native: NAV_FONT_NATIVE, unit: 'px' },
      { key: 'sidebarSectionFontSize', title: 'sectionFontTitle', desc: 'sectionFontDesc', min: FONT_MIN, max: FONT_MAX, normalize: sectionFontSize, native: SECTION_FONT_NATIVE, unit: 'px' },
      { key: 'sidebarWorkspaceFontSize', title: 'workspaceFontTitle', desc: 'workspaceFontDesc', min: FONT_MIN, max: FONT_MAX, normalize: workspaceFontSize, native: WORKSPACE_FONT_NATIVE, unit: 'px' },
      { key: 'sidebarSessionFontSize', title: 'sessionFontTitle', desc: 'sessionFontDesc', min: FONT_MIN, max: FONT_MAX, normalize: sessionFontSize, native: SESSION_FONT_NATIVE, unit: 'px' },
      // Second-to-last setting on the page; the pin-button compatibility switch follows it.
      { key: 'sceneBrightnessLight', title: 'brightnessTitle', desc: 'brightnessDesc', min: SCENE_BRIGHTNESS_MIN, max: SCENE_BRIGHTNESS_MAX, normalize: sceneBrightnessLight, native: SCENE_BRIGHTNESS_DEFAULT, unit: '%' },
    ];

    /**
     * Quick setup presets — the two layout states offered at the top of the page.
     *   compact — the plugin's DEFAULT state since 0.1.7: what a fresh
     *             install resolves to (schema defaults + bundled cordis.patch.yml)
     *             and the tuned compact set — banner 30, navigation
     *             row 24, conversation row 24, gap −5, all four font groups
     *             13 px, landing trim on the conversation page on with the
     *             tuned 65 px height, inset 146.
     *   native  — “Non-compact (native)”: the skin's / DSH's own sizes — banner
     *             54, navigation row 32, conversation row 32, gap 0, fonts
     *             14/15/15/13 px, landing trim off (native gold damask on the
     *             conversation page) and the native 56 px landing height.
     * Both sets cover the same 16 layout fields and deliberately do NOT list
     * `sceneBrightnessLight` or `pinButtonVisible`: those two are independent
     * personal choices, never changed by either quick-setup button (the
     * brightness has its own “Restore native” button; the pin compatibility
     * switch is a plain toggle). Keys are compared against the resolved
     * configuration, so a preset's button disables itself while the
     * configuration already equals it.
     */
    const QUICK_PRESETS = {
      native: {
        hideLeftMaid: true,
        hideRightMaid: true,
        rightMaidGlasses: false,
        immersiveTop: true,
        captionRight: true,
        captionRightInset: 146,
        landingTrim: false,
        landingTrimHeight: LANDING_TRIM_NATIVE,
        workspaceRowHeight: ROW_HEIGHT_NATIVE,
        sidebarNavRowHeight: NAV_ROW_NATIVE,
        sidebarSessionRowHeight: SESSION_ROW_NATIVE,
        sidebarSectionGap: SECTION_GAP_NATIVE,
        sidebarNavFontSize: NAV_FONT_NATIVE,
        sidebarSectionFontSize: SECTION_FONT_NATIVE,
        sidebarWorkspaceFontSize: WORKSPACE_FONT_NATIVE,
        sidebarSessionFontSize: SESSION_FONT_NATIVE,
      },
      compact: {
        hideLeftMaid: true,
        hideRightMaid: true,
        rightMaidGlasses: false,
        immersiveTop: true,
        captionRight: true,
        captionRightInset: 146,
        landingTrim: true,
        landingTrimHeight: 65,
        workspaceRowHeight: ROW_HEIGHT_DEFAULT,
        sidebarNavRowHeight: NAV_ROW_DEFAULT,
        sidebarSessionRowHeight: SESSION_ROW_DEFAULT,
        sidebarSectionGap: SECTION_GAP_DEFAULT,
        sidebarNavFontSize: NAV_FONT_DEFAULT,
        sidebarSectionFontSize: SECTION_FONT_DEFAULT,
        sidebarWorkspaceFontSize: WORKSPACE_FONT_DEFAULT,
        sidebarSessionFontSize: SESSION_FONT_DEFAULT,
      },
    };
    /** Every setting key, in page order (switches first, then numeric sliders). */
    const PRESET_KEYS = FIELDS.map((field) => field.key).concat(RANGES.map((range) => range.key));
    /** Whether a resolved configuration already equals one quick-setup preset. */
    function matchesPreset(value, preset) {
      const v = value && typeof value === 'object' ? value : {};
      const has = (key) => Object.prototype.hasOwnProperty.call(preset, key);
      for (const field of FIELDS) {
        if (!has(field.key)) continue;
        if ((v[field.key] === true) !== (preset[field.key] === true)) return false;
      }
      for (const range of RANGES) {
        if (!has(range.key)) continue;
        // An unset value resolves to the setting's default; compare the
        // resolved value with the preset's (schema defaults are applied by the
        // Host before the form sees them, this guard only covers unit tests).
        if (range.normalize(v[range.key]) !== range.normalize(preset[range.key])) return false;
      }
      return true;
    }
    /**
     * The path operations one quick-setup click submits: `set` every one of
     * the 16 layout fields to the preset's value (compact = the install
     * default, native = the skin / DSH sizes). Brightness and the pin-button
     * switch are not touched by either preset. All ops go in ONE atomic
     * `configForms.mutate` call.
     */
    function presetOps(name) {
      const preset = QUICK_PRESETS[name];
      const keys = PRESET_KEYS.filter((key) => Object.prototype.hasOwnProperty.call(preset, key));
      return keys.map((key) => ({ op: 'set', path: [key], value: preset[key] }));
    }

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
    /**
     * Raw text of the number box currently being typed in, if any. Typing
     * never saves by itself; the text is parsed, clamped and applied when the
     * box is committed with Enter or by leaving it (blur). Esc discards it.
     */
    const textEdit = { key: null, text: '' };
    function setTextEdit(key, text) {
      if (textEdit.key === key && textEdit.text === text) return;
      textEdit.key = key;
      textEdit.text = text;
      bumpDrafts();
    }
    function clearTextEdit() {
      if (textEdit.key === null) return;
      textEdit.key = null;
      textEdit.text = '';
      bumpDrafts();
    }
    /** Accepted configuration with any in-flight drag preview applied. */
    function effectiveValue(value) {
      const v = value && typeof value === 'object' ? value : {};
      const merged = { ...v };
      // Drafts are keyed by setting name; sliders preview a number and a
      // quick-setup click previews every switch and slider at once.
      for (const key of Object.keys(liveDrafts.values)) {
        if (liveDrafts.values[key] !== undefined) merged[key] = liveDrafts.values[key];
      }
      return merged;
    }

    /** One stylesheet holds the configuration page look and, when enabled, the hiding rules. */
    const PAGE_CSS = `
.wmh-root{display:flex;flex-direction:column;gap:12px;min-width:0;color:var(--dsw-alias-label-primary);font:inherit;}
.wmh-intro{margin:0;color:var(--dsw-alias-label-secondary);font-size:13px;line-height:1.6;}
.wmh-list{display:flex;flex-direction:column;overflow:hidden;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-lg,12px);background:var(--dsw-alias-bg-layer-1);}
.wmh-quick{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;padding:14px 16px;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-lg,12px);background:var(--dsw-alias-bg-layer-1);}
.wmh-quick-buttons{display:inline-flex;align-items:center;gap:8px;flex:none;flex-wrap:wrap;}
.wmh-quick-btn{flex:none;margin:0;padding:6px 14px;border:1px solid var(--dsw-alias-border-l3,#8885);border-radius:var(--dsw-radius-sm,6px);background:var(--dsw-alias-bg-layer-2,transparent);color:var(--dsw-alias-label-primary);font:inherit;font-size:13px;font-weight:600;line-height:1.5;cursor:pointer;white-space:nowrap;}
.wmh-quick-btn:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover);}
.wmh-quick-btn:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px;}
.wmh-quick-btn:disabled{cursor:default;opacity:.45;}
.wmh-quick-btn[data-current="true"]{border-color:var(--dsw-alias-brand-primary);background:color-mix(in srgb,var(--dsw-alias-brand-primary) 10%,transparent);}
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
.wmh-stepper{display:inline-flex;align-items:center;gap:4px;flex:none;}
.wmh-step{flex:none;width:24px;height:24px;margin:0;padding:0;display:inline-flex;align-items:center;justify-content:center;border:1px solid var(--dsw-alias-border-l3,#8885);border-radius:var(--dsw-radius-sm,6px);background:var(--dsw-alias-bg-layer-2,transparent);color:var(--dsw-alias-label-primary);font:inherit;font-size:15px;font-weight:600;line-height:1;cursor:pointer;user-select:none;}
.wmh-step:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover);}
.wmh-step:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px;}
.wmh-step:disabled{cursor:default;opacity:.4;}
.wmh-number-wrap{display:inline-flex;align-items:center;gap:2px;flex:none;height:24px;padding:0 6px;border:1px solid var(--dsw-alias-border-l3,#8885);border-radius:var(--dsw-radius-sm,6px);background:var(--dsw-alias-bg-layer-1,transparent);}
.wmh-number-wrap:focus-within{border-color:var(--dsw-alias-brand-primary);}
.wmh-number{width:36px;height:22px;margin:0;padding:0;border:0;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;font-variant-numeric:tabular-nums;text-align:right;outline:none;}
.wmh-number:disabled{opacity:.5;cursor:default;}
.wmh-unit{font-size:12px;line-height:1;color:var(--dsw-alias-label-secondary);white-space:nowrap;pointer-events:none;}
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
     * 5 px block padding). At 32 px (native) nothing is emitted. Other values keep the
     * 22 px line and split the remaining space evenly above and below; only the
     * block padding is touched, never the inline paddings the native layout uses
     * for the pin button and scrollbar gutter.
     */
    function navRowCss(height) {
      const n = navRowHeight(height);
      if (n === NAV_ROW_NATIVE) return '';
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
     * 32px too); at 32 px (native) nothing is emitted. Other values set the height of
     * those rows only — their title size, time, icons and the “Show N more
     * conversations” button are separate and untouched. The rows use flex with
     * align-items: center, so the content stays vertically centred.
     */
    function sessionRowCss(height) {
      const n = sessionRowHeight(height);
      if (n === SESSION_ROW_NATIVE) return '';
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
     * 0 (native) emits nothing and leaves DSH's spacing exactly as it is.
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
     * group. Each group's native value is what the skin already uses for it, so
     * a native value emits no rule and leaves the skin's own typography alone.
     * (The plugin defaults are compact 13 px for all four; see the *_NATIVE
     * and *_DEFAULT constants above.)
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
      if (n === NAV_FONT_NATIVE) return '';
      return `${EXPANDED_SIDEBAR} [class*=_panelList] [class*=_panelRow]{font-size:${n}px;}`;
    }

    /** 2. The small "Workspaces" heading above the sidebar lists. Skin sets 15 px. */
    function sectionFontCss(size) {
      const n = sectionFontSize(size);
      if (n === SECTION_FONT_NATIVE) return '';
      return `${EXPANDED_SIDEBAR} [data-sidebar-workspace-header] [class*=_sectionLabel]{font-size:${n}px;}`;
    }

    /** 3. Workspace names in the sidebar rows, nested workspaces included. Skin sets 15 px (nested 14 px). */
    function workspaceFontCss(size) {
      const n = workspaceFontSize(size);
      if (n === WORKSPACE_FONT_NATIVE) return '';
      return `${EXPANDED_SIDEBAR} [data-maid-workspace-row] [class*=title]{font-size:${n}px;}`;
    }

    /** 4. Conversation names in the sidebar rows. Skin sets 13 px (times stay 12 px). */
    function sessionFontCss(size) {
      const n = sessionFontSize(size);
      if (n === SESSION_FONT_NATIVE) return '';
      return `${EXPANDED_SIDEBAR} [data-maid-session-row] [class*=title]{font-size:${n}px;}`;
    }

    /* ---------- caption menu alignment + immersive top (experimental) ---------- */

    /**
     * The Windows caption menu ("应用 / 编辑") is a shadow host the preload
     * appends to <body> at `left: var(--dsh-windows-menu-start, 48px)` (its
     * :host rule lives inside an open shadow root; author styles on the host
     * element still win). The native minimise / maximise / close buttons are
     * painted by Electron's titleBarOverlay on the right: three ~46 px
     * buttons, about 138 CSS px in total. Setting `left:auto` and a `right`
     * that clears them (plus a small gap) moves the menu next to the window
     * buttons. That distance is the `captionRightInset` setting (138–480 px,
     * default 146 px = 138 px button zone + 8 px gap): raising it moves the
     * menu further left, so it can dodge buttons other plugins add to the
     * top right. Scoped to the Maid Atelier body and Windows titlebar only.
     */
    function captionRightCss(value) {
      const v = value && typeof value === 'object' ? value : {};
      if (v.captionRight !== true) return '';
      const B = 'html[data-windows-titlebar] body[data-dsh-maid-atelier]';
      const inset = captionInset(v.captionRightInset);
      // The optional dsh-always-on-top plugin pins a 28 px button at
      // right: 146 px, top: 7 px (its own stylesheet). When that button is
      // in the page, keep the menu left of it instead of sitting underneath:
      // never closer than the pin button plus a gap on either side.
      const PIN_CLEARANCE = CAPTION_INSET_MIN + CAPTION_GAP + CAPTION_PIN + CAPTION_GAP; // 182
      const withPin = Math.max(inset, PIN_CLEARANCE);
      return `${B} > [data-windows-menu]{left:auto !important;right:${inset}px !important;}`
        + `${B}:has(> #dsh-always-on-top) > [data-windows-menu]{right:${withPin}px !important;}`;
    }

    /**
     * "Edge-to-edge top": on Windows the desktop shell paints a 40 px caption
     * band above the app frame. The native frame CSS
     * (`[data-windows-titlebar] .frame`) pads the grid down by
     * `--dsh-windows-titlebar-height`, and the preload's caption menu sits in
     * that band. Removing the padding lets the sidebar column and the
     * conversation column start at y = 0:
     *   - the sidebar (its deep-blue ground, gold filigree corners and logo
     *     row) moves up by the band, reclaiming it for the conversation list;
     *   - the conversation column's decorated header band (the skin's
     *     top-trim art, 76 px) is stretched to 76 + 40 px, so the title header
     *     is taller while its title/tabs keep their native offsets below the
     *     caption row.
     * Contents are kept usable: the caption menu moves right, next to the
     * window buttons (same rule as captionRightCss); the sidebar column is
     * marked no-drag so the brand button and toggle now under the drag strip
     * stay clickable (the centre column's top band stays draggable);
     * the native Windows rule pins the expanded sidebar's toggle into the
     * caption band with position:fixed — it is returned to the logo row's
     * flow so it sits beside the brand; the conversation and right-hand
     * columns keep the band as top padding, so their content never slides
     * under the window buttons.
     * The collapsed rail keeps its native fixed toggle (which already lives
     * in the caption band) and is otherwise untouched.
     *
     * Everything is scoped to `html[data-windows-titlebar]
     * body[data-dsh-maid-atelier]` and only emitted while the switch is on;
     * turning it off restores the native layout untouched.
     */
    function immersiveCss(value) {
      const v = value && typeof value === 'object' ? value : {};
      if (v.immersiveTop !== true) return '';
      const S = 'html[data-windows-titlebar] body[data-dsh-maid-atelier] ';
      const T = 'var(--dsh-windows-titlebar-height,40px)';
      let css = '';
      // 1. Frame: drop the native caption padding — both columns now start at
      //    the top edge (the sidebar's ground and gold frame reach y = 0).
      css += `${S}[class$=_frame]{padding-top:0 !important;}`;
      // 2. Caption menu: NOT touched here. Right alignment is the separate
      //    `captionRight` switch (emitted by captionRightCss(v) in
      //    hidingCss), so turning it off while immersiveTop stays on puts
      //    the menu back where it natively lives.
      // 3. Sidebar: its logo row now sits partly under the frame's drag strip
      //    (the strip spans the top 40 px of the window). Mark the logo row
      //    no-drag so the brand and the toggle stay clickable; the rest of
      //    the strip remains a window drag area.
      css += `${S}[class*=sidebarCol] [class*=logoRow]{-webkit-app-region:no-drag !important;}`;
      //    The native Windows rule pins the expanded sidebar's toggle into
      //    the caption band (position:fixed; left:12px). Put it back into the
      //    logo row's flow so it sits beside the brand and never overlaps it.
      css += `${S}[class*=sidebarCol] [class*=root]:not([class*=collapsed]) [class*=logoRow] > [data-sidebar-toggle]{position:static !important;top:auto !important;left:auto !important;}`;
      // 4. Conversation column: content stays below the caption band (its
      //    padding) while the skin's top-trim ornament band is stretched from
      //    76 to 76 + 40 px from the very top — a taller, roomier header. The
      //    art keeps the same visible crop (image rows 4..80 of 149) by
      //    scaling the tile by 116/76: 149 → 227.4 px, offset -4 → -6.1 px.
      css += `${S}[class*=centerCol]{padding-top:${T} !important;}`;
      css += `${S}[class*=centerCol] > [data-skin-chrome=top-trim]{height:calc(76px + ${T}) !important;}`;
      css += `${S}[class*=centerCol] > [data-skin-chrome=top-trim] > [data-skin-trim-layer=workspace]{height:calc(76px + ${T}) !important;background-size:auto 227.4px !important;background-position:left -6.1px top -6.1px !important;}`;
      // 5. Right sidebar (inspector) panel: it is absolutely positioned inside
      //    its column (top:0;right:0;bottom:0), so padding on the column cannot
      //    move it. Move the panel itself below the caption band, otherwise
      //    its top-right close button ends up underneath the window buttons.
      css += `${S}[class*=rightbarCol] [data-sidebar-right-panel]{top:${T} !important;}`;
      //    The right column's own background (light in the skin) would now paint
      //    the caption band behind the right-aligned menu, leaving the light
      //    menu labels on a light ground. Keep the native caption band colour
      //    (the frame\u2019s sidebar fill) across the top ${T} of that column.
      css += `${S}[class*=rightbarCol]{background-image:linear-gradient(var(--dsw-specific-sidebar-fill),var(--dsw-specific-sidebar-fill)) !important;background-size:100% ${T} !important;background-position:top !important;background-repeat:no-repeat !important;}`;
      return css;
    }

    /**
     * "Landing trim": the Maid Atelier skin draws two different top-edge
     * ornaments above the conversation column: the "landing" one (deep-blue
     * band with a ribbon bow and lace, shown on the new-session / hero page)
     * and the "workspace" one (gold-lined damask band, shown once a session
     * exists). Both live inside [data-skin-chrome=top-trim]; the skin swaps
     * them by translating the layers (translateY(-100%) / 0) whenever
     * body[data-maid-workspace] is set. This switch pins the landing layer
     * visible and hides the workspace layer, so the bow-and-lace top edge
     * stays in place during a conversation too.
     *
     * `landingTrimHeight` (56–120 px, default 65 px; 56 px is the skin's
     * native landing band height) sets how tall the top edge is, without ever touching the
     * art: the skin's ornament — its 26 px bloom strip, 51 px tile with gold
     * line and white lace, and the 80×42 bow at top 7 px — stays exactly as
     * the skin draws it (56 px tall, native size, no rescaling, no repaint).
     * Only the position changes: the whole landing layer is translated down
     * by f = h − 56, and a separate deep-blue fill strip (#091231, the art's
     * own top colour) is painted ABOVE it on the trim container from y = 0 to
     * y = f. So a taller value only widens the fill and pushes the intact
     * ornament down. 56 px is the minimum (the native height): f = 0 → no
     * fill, no translation, pixel-identical to the skin's own rendering. The
     * fill never sits under or over the bow/gold/lace. The conversation
     * header is padded just enough to keep the title below the band, so a
     * taller band never covers the title.
     *
     * Each page has its own switch, so turning one off always has a visible
     * effect:
     *   - new-session / hero page (no data-maid-workspace): the height is
     *     applied while `immersiveTop` is on — the hero keeps the skin's
     *     landing layer natively and gets only the fill + translate + taller
     *     container, so its lace and bow line up with the window buttons;
     *   - conversation page (body[data-maid-workspace]): the height, the
     *     fill, the translate, the hiding of the gold damask layer and the
     *     header padding are applied ONLY while `landingTrim` is on — even
     *     when `immersiveTop` is on too. With `landingTrim` off the
     *     conversation page keeps the skin's native gold-damask ornament at
     *     its native height (immersiveTop still owns the page's column
     *     padding, and nothing here touches the header or the layers).
     * So `immersiveTop` controls the hero page's trim height; `landingTrim`
     * controls whether the conversation page uses the landing ornament, and
     * when it does, the height applies there (with or without immersiveTop,
     * starting below the native 40 px caption padding when immersiveTop is
     * off).
     * Scoped to the Maid Atelier body on Windows; everything off → no rules.
     */
    function landingTrimHeight(value) {
      return clampInt(value, LANDING_TRIM_MIN, LANDING_TRIM_MAX, LANDING_TRIM_DEFAULT);
    }
    function landingTrimCss(value) {
      const v = value && typeof value === 'object' ? value : {};
      const immersive = v.immersiveTop === true;
      const trim = v.landingTrim === true;
      if (!trim && !immersive) return '';
      const h = landingTrimHeight(v.landingTrimHeight);
      const T = 40; // --dsh-windows-titlebar-height
      // Where the band (and the conversation header box) starts. Without
      // immersiveTop the frame's 40 px caption padding sits above both; with
      // it the band starts at y = 0 while the header box still starts below
      // the caption row (the centre column keeps a 40 px top padding).
      const bandTop = immersive ? 0 : T;
      // Extra height added ABOVE the native 56 px ornament. Positive → the
      // ornament is pushed down by f px and the fill strip is f px tall.
      const f = h - LANDING_TRIM_NATIVE;
      // Title glyphs start ~7 px below the header's padding edge; keep them
      // 3 px below the band's bottom (the lace ends 5 px above the band's
      // bottom edge, matching the skin's native tile placement).
      const pad = Math.max(10, bandTop + h - 5 + 3 - T - 7);
      // H: the new-session / hero page only (the skin sets
      // data-maid-workspace on the conversation page, not on the hero page).
      // W: the conversation page only.
      const BASE = 'html[data-windows-titlebar] body[data-dsh-maid-atelier]';
      const H = `${BASE}:not([data-maid-workspace]) `;
      const W = `${BASE}[data-maid-workspace] `;
      let css = '';
      // Fill + translate + container height for one scope. The native
      // landing layer is never resized, recoloured or repainted; the fill is
      // a pure #091231 strip strictly above the pushed-down ornament.
      const band = (scope) => {
        let out = '';
        if (f > 0) {
          out += `${scope}[data-skin-chrome=top-trim]{background:linear-gradient(#091231,#091231) left top / 100% ${f}px no-repeat !important;}`;
        }
        out += `${scope}[data-skin-chrome=top-trim] > [data-skin-trim-layer=landing]{transform:translateY(${f}px) !important;}`;
        // Steady the thin upper gold hairline. The skin's landing tile (386 px
        // wide, drawn at `auto 51px`) contains, above the bright gold band,
        // a second, much finer gold line (tile rows ~131–138) that shrinks to
        // about one screen pixel (layer-local row 27 at 51 px). Because the
        // tile is resampled, that single row flips between bright gold and a
        // dim warm tone depending on the sub-pixel phase the browser happens
        // to rasterise it at (opening/closing the right sidebar changes it),
        // which reads as an extra gold line appearing and disappearing above
        // the real one. We keep it in the dim state deterministically: erase
        // that one-pixel zone with the tile's own navy gap colour
        // (rgb(5,12,36)) and repaint a dim warm hairline (rgb(70,57,44), the
        // tone the line has in the faded state). Extra background layers sit
        // above the tile; the tile's own position/size/repeat (left 6px /
        // auto 51px / repeat-x) is kept byte-for-byte so the bright gold band
        // and the white lace below are untouched. Layer-local coordinates:
        // the whole landing layer is translated by f, so this stays glued to
        // the ornament for every trim height.
        out += `${scope}[data-skin-chrome=top-trim] > [data-skin-trim-layer=landing]{`
          + 'background-image:'
          + 'linear-gradient(to bottom,transparent 26.95px,#46392c 26.95px,#46392c 28.05px,transparent 28.05px),'
          + 'linear-gradient(to bottom,transparent 26.2px,#050c24 26.2px,#050c24 28.8px,transparent 28.8px),'
          + 'var(--maid-top-trim-art) !important;'
          + 'background-size:100% 100%,100% 100%,auto 51px !important;'
          + 'background-position:0 0,0 0,left 6px !important;'
          + 'background-repeat:no-repeat,no-repeat,repeat-x !important;}';
        // The trim container must be tall enough for the fill plus the whole
        // native ornament (76 natively, 76 + 40 with immersiveTop); grow it
        // when a tall band would otherwise be clipped. overflow:hidden clips
        // the layer's transparent tail below the ornament.
        out += `${scope}[data-skin-chrome=top-trim]{height:${Math.max(immersive ? 76 + T : 76, Math.ceil(h))}px !important;}`;
        return out;
      };
      // Hero / new-session page: controlled by immersiveTop only (the hero
      // page already shows the landing layer natively).
      if (immersive) css += band(H);
      // Conversation page: controlled by landingTrim only. Immersive-top on
      // or off makes no difference to whether this runs.
      if (trim) {
        css += band(W);
        // Pin the landing layer for the whole conversation and keep the
        // title below the band.
        css += `${W}[data-skin-chrome=top-trim] > [data-skin-trim-layer=workspace]{transform:translateY(-100%) !important;}`;
        css += `${W}[data-slot="conversation.header"] > header{padding-top:${pad}px !important;}`;
      }
      return css;
    }

    /* ---------- hiding rules ---------- */

    /**
     * Light-theme background brightness — the skin's own “Light background
     * brightness” feature, exposed as one plugin setting.
     *
     * The Maid Atelier skin writes `--maid-scene-brightness-light` (a factor
     * 0.60–1.00, default 0.80) inline on <html>, and its stylesheet applies
     *   body[data-dsh-maid-atelier]:not([data-ds-dark-theme])
     *     [data-skin-chrome=character-stage]
     *       { filter: brightness(var(--maid-scene-brightness-light, 0.8)) }
     * i.e. only the light theme dims the palace backdrop stage; the dark theme
     * has its own artwork and is untouched. Declaring the variable on the same
     * body scope in this plugin's own stylesheet overrides the inherited
     * inline value while active and disappears with the <style> element, which
     * restores the skin's own value without touching the skin.
     */
    function sceneBrightnessLightCss(value) {
      if (typeof value !== 'number') return '';
      const pct = sceneBrightnessLight(value);
      return `body[data-dsh-maid-atelier]{--maid-scene-brightness-light:${(pct / 100).toFixed(2)};}`;
    }

    /**
     * Compatibility polish for the optional dsh-always-on-top plugin's pin
     * button in the window caption band.
     *
     * That plugin paints `#dsh-always-on-top` as a 28 px fixed button at
     * top:7px right:146px with `color: inherit; opacity: .55`. Unpinned (its
     * normal state: class `dsh-always-on-top`, no `is-on`), it inherits the
     * page's ink colour — dark navy on the light theme — so on the deep-blue
     * caption band it is nearly invisible (measured ~rgb(23,33,70) on
     * rgb(12,20,53) in the light theme). While pinned it adds `.is-on` (blue
     * highlight), while busy `.is-busy`, on error `.is-error`; those three
     * states keep the plugin's own styling untouched.
     *
     * Only the UNPINNED state is restyled here: a light icon on the caption
     * band (the caption is deep blue in the Maid Atelier skin on both themes;
     * the button itself sits in that band), slightly dimmer than the pinned
     * state so “off” still reads as off, fully opaque with a faint hover tile.
     * Scoped to the Maid Atelier body on Windows titlebar windows and only
     * emitted while the switch is on and the button actually exists in the
     * page (`:not(.is-on)` etc. simply match nothing otherwise). It only adds
     * rules to this plugin's stylesheet — the other plugin's files and own
     * rules are not modified; switching this off restores its look instantly.
     */
    function pinButtonCss(value) {
      const v = value && typeof value === 'object' ? value : {};
      if (v.pinButtonVisible !== true) return '';
      const B = 'html[data-windows-titlebar] body[data-dsh-maid-atelier]';
      const OFF = `${B} > #dsh-always-on-top:not(.is-on):not(.is-busy):not(.is-error)`;
      // Caption-band ink: the 应用 / 编辑 menu labels render at ~rgb(215,222,240)
      // on the skin's deep-blue band, so the unpinned pin uses the same family.
      const INK = '#d7def0';
      return `${OFF}{color:${INK} !important;opacity:.92 !important;}`
        + `${OFF}:hover{opacity:1 !important;background:color-mix(in srgb,${INK} 14%,transparent) !important;}`
        + `${OFF}:focus-visible{opacity:1 !important;}`;
    }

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
      // Light-theme background brightness (skin's own variable, default 80%).
      css += sceneBrightnessLightCss(v.sceneBrightnessLight);
      // Sidebar navigation geometry. Both helpers return '' at the native defaults
      // (row height 32 px, spacing 0), so a fresh install adds no rules here.
      css += navRowCss(v.sidebarNavRowHeight);
      css += sessionRowCss(v.sidebarSessionRowHeight);
      css += sectionGapCss(v.sidebarSectionGap);
      css += navFontCss(v.sidebarNavFontSize);
      css += sectionFontCss(v.sidebarSectionFontSize);
      css += workspaceFontCss(v.sidebarWorkspaceFontSize);
      css += sessionFontCss(v.sidebarSessionFontSize);
      // Local Windows experiments (both default off → no rules emitted).
      css += immersiveCss(v);
      css += captionRightCss(v);
      css += landingTrimCss(v);
      // Compatibility polish for the optional dsh-always-on-top pin button.
      css += pinButtonCss(v);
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
        const queueRef = React.useRef([]);
        const busyRef = React.useRef(false);
        const runningRef = React.useRef(null);
        const aliveRef = React.useRef(true);
        const value = snapshot.value && typeof snapshot.value === 'object' ? snapshot.value : {};
        const accepted = {};
        for (const range of RANGES) accepted[range.key] = range.normalize(value[range.key]);
        const acceptedKey = RANGES.map((range) => accepted[range.key]).join(',');
        // Re-render while a slider previews a value that is not saved yet.
        React.useSyncExternalStore(subscribeDrafts, getDraftVersion, getDraftVersion);
        // Draft values belong to the in-flight drag; drop them whenever the
        // accepted configuration changes while nothing is queued any more.
        React.useEffect(() => {
          if (!busyRef.current && queueRef.current.length === 0) clearDrafts();
        }, [acceptedKey]);
        React.useEffect(() => () => { aliveRef.current = false; }, []);

        if (props.view === 'summary') return h('span', null, t('summary'));

        const status = snapshot.status;
        const writable = status === 'ready' && snapshot.writable === true;
        // Saves run one after another, in the order they were requested, so
        // rapid clicks on − / + (or a slider drag followed straight away by a
        // click) never lose a step and never race each other.
        // A queue entry is one atomic write: { kind: 'set', field, next } for a
        // single field, or { kind: 'quick', name } for a whole quick-setup set.
        const queuedForKey = (key) => queueRef.current.some((op) => op.kind === 'set' && op.field === key);
        const pump = () => {
          if (busyRef.current) return;
          const op = queueRef.current.shift();
          if (!op) return;
          busyRef.current = true;
          runningRef.current = op;
          setPending(op.kind === 'quick' ? op.name : op.field);
          setNotice(null);
          Promise.resolve()
            .then(() => (op.kind === 'quick' ? form.mutate(op.ops) : form.set(op.field, op.next)))
            .then((wasAccepted) => {
              busyRef.current = false;
              runningRef.current = null;
              if (!aliveRef.current) return;
              setPending(null);
              if (op.kind === 'quick') {
                // The whole set was already previewed with drafts; the
                // accepted configuration now takes over (or the previous
                // values do, if the write was refused).
                clearPresetDrafts(op.name);
                const okText = t(op.name === 'compact' ? 'quickCompactDone' : 'quickNativeDone');
                setNotice(wasAccepted ? { kind: 'ok', text: okText } : { kind: 'error', text: t('saveRefused') });
              } else {
                if (!queuedForKey(op.field)) publishDraft(op.field, undefined);
                setNotice(wasAccepted ? { kind: 'ok', text: t('saved') } : { kind: 'error', text: t('saveRefused') });
              }
              pump();
            })
            .catch(() => {
              busyRef.current = false;
              runningRef.current = null;
              if (!aliveRef.current) return;
              setPending(null);
              if (op.kind === 'quick') clearPresetDrafts(op.name);
              else if (!queuedForKey(op.field)) publishDraft(op.field, undefined);
              setNotice({ kind: 'error', text: t('saveFailed') });
              pump();
            });
        };
        const enqueue = (field, next) => {
          queueRef.current.push({ kind: 'set', field, next });
          pump();
        };
        /**
         * Drop the drafts a quick-setup click published, except any field
         * that already has a newer single-field save queued behind it (the
         * user moved a slider while the quick write was still in flight).
         * Fields without a draft simply show the accepted configuration.
         */
        const clearPresetDrafts = (name) => {
          const preset = QUICK_PRESETS[name];
          for (const field of FIELDS) {
            if (!queuedForKey(field.key) && liveDrafts.values[field.key] === (preset[field.key] === true)) publishDraft(field.key, undefined);
          }
          for (const range of RANGES) {
            if (!queuedForKey(range.key) && liveDrafts.values[range.key] === preset[range.key]) publishDraft(range.key, undefined);
          }
        };
        /**
         * Apply one quick-setup preset as ONE atomic multi-field mutation
         * (`configForms.mutate`: ordered path ops in a single revision-fenced
         * write) and preview it immediately with the same draft mechanism the
         * sliders use. Both presets write all 16 layout fields with `set`;
         * `sceneBrightnessLight` and `pinButtonVisible` are not part of a
         * preset, so they are neither previewed nor written here.
         */
        const quickPreset = (name) => {
          if (!writable) return;
          // Ignore a repeated click while this very preset is already being
          // written or queued; one atomic write per click is enough.
          const running = runningRef.current;
          if (running && running.kind === 'quick' && running.name === name) return;
          if (queueRef.current.some((op) => op.kind === 'quick' && op.name === name)) return;
          // Only claim “already there” from a settled configuration: while
          // other saves are still queued the accepted value is about to change.
          const settled = running === null && queueRef.current.length === 0;
          if (settled && matchesPreset(value, QUICK_PRESETS[name])) {
            const alreadyKey = name === 'compact' ? 'quickCompactAlready' : 'quickNativeAlready';
            setNotice({ kind: 'ok', text: t(alreadyKey) });
            return;
          }
          clearTextEdit();
          const preset = QUICK_PRESETS[name];
          const ops = presetOps(name);
          for (const field of FIELDS) {
            if (Object.prototype.hasOwnProperty.call(preset, field.key)) publishDraft(field.key, preset[field.key] === true);
          }
          for (const range of RANGES) {
            if (Object.prototype.hasOwnProperty.call(preset, range.key)) publishDraft(range.key, preset[range.key]);
          }
          queueRef.current.push({ kind: 'quick', name, ops });
          pump();
        };
        const onToggle = (field, next) => { if (writable) enqueue(field, next); };
        // Ask for a new value for one numeric setting: preview it at once,
        // then save it. `next` is already clamped/normalised.
        const applyValue = (setting, next) => {
          if (!writable) return;
          clearTextEdit();
          if (next === accepted[setting.key] && liveDrafts.values[setting.key] === undefined && !queuedForKey(setting.key)) return;
          publishDraft(setting.key, next);
          enqueue(setting.key, next);
        };
        const stepValue = (setting, delta) => {
          const base = liveDrafts.values[setting.key] === undefined ? accepted[setting.key] : liveDrafts.values[setting.key];
          const next = clampInt(base + delta, setting.min, setting.max, base);
          if (next === base) return;
          applyValue(setting, next);
        };
        // Text typed into a number box is parsed here: an empty or non-numeric
        // entry (or Esc) leaves the value unchanged; out-of-range numbers are
        // pulled back into the slider's range.
        const commitText = (setting) => {
          if (textEdit.key !== setting.key) return;
          const raw = textEdit.text.trim().replace(/\u2212/g, '-');
          if (!writable) { clearTextEdit(); return; }
          if (raw === '') { clearTextEdit(); return; }
          const num = Number(raw);
          if (!Number.isFinite(num)) { clearTextEdit(); return; }
          const next = setting.normalize(num);
          clearTextEdit();
          if (next === accepted[setting.key] && liveDrafts.values[setting.key] === undefined && !queuedForKey(setting.key)) return;
          publishDraft(setting.key, next);
          enqueue(setting.key, next);
        };
        const commitDraft = (range) => {
          if (!writable) return;
          const draft = liveDrafts.values[range.key];
          if (draft === undefined) return;
          if (draft === accepted[range.key] && !queuedForKey(range.key)) { publishDraft(range.key, undefined); return; }
          const lastQueued = [...queueRef.current].reverse().find((op) => op.kind === 'set' && op.field === range.key);
          if (lastQueued && lastQueued.next === draft) return; // already queued (pointerup + blur)
          enqueue(range.key, draft);
        };

        const children = [];
        if (status === 'loading') {
          children.push(h('p', { key: 'loading', className: 'wmh-note', role: 'status' }, t('loading')));
        } else if (status === 'unavailable') {
          children.push(h('p', { key: 'unavailable', className: 'wmh-error', role: 'status' }, t('unavailable')));
        } else {
          if (!snapshot.writable) children.push(h('p', { key: 'readonly', className: 'wmh-note', role: 'status' }, t('readOnly')));
          // Quick setup: two one-click presets in their own card, above the list.
          const running = runningRef.current;
          const quickName = running && running.kind === 'quick' ? running.name
            : (queueRef.current.find((op) => op.kind === 'quick') || {}).name || null;
          const quickBusy = quickName !== null || !writable;
          // Highlight follows what the page currently shows (accepted values
          // with any in-flight preview applied), so a click immediately moves
          // the highlight to the preset it is applying.
          const previewed = effectiveValue(value);
          const atNative = matchesPreset(previewed, QUICK_PRESETS.native);
          const atCompact = matchesPreset(previewed, QUICK_PRESETS.compact);
          // Both buttons stay clickable whenever the page is writable: clicking
          // one that already matches reports it instead of writing anything, so
          // neither button ever looks dead. Only an in-flight quick write or a
          // read-only page disables them.
          const quickButton = (name, labelKey, tipKey, alreadyKey, atPreset) => h('button', {
            type: 'button',
            className: 'wmh-quick-btn',
            'data-quick': name,
            'data-current': atPreset ? 'true' : undefined,
            disabled: quickBusy,
            title: atPreset ? t(alreadyKey) : t(tipKey),
            'aria-label': t(labelKey),
            'aria-describedby': 'wmh-quick-desc',
            onClick: () => quickPreset(name),
          }, t(labelKey));
          children.push(h('div', { key: 'quick', className: 'wmh-quick', role: 'group', 'aria-labelledby': 'wmh-quick-title' },
            h('span', { className: 'wmh-text' },
              h('span', { className: 'wmh-title', id: 'wmh-quick-title' }, t('quickTitle')),
              h('span', { className: 'wmh-desc', id: 'wmh-quick-desc' }, t('quickDesc'))),
            h('span', { className: 'wmh-quick-buttons' },
              quickButton('native', 'quickNative', 'quickNativeTip', 'quickNativeAlready', atNative),
              quickButton('compact', 'quickCompact', 'quickCompactTip', 'quickCompactAlready', atCompact))));
          const shownSwitch = (field) => (liveDrafts.values[field.key] === undefined ? value[field.key] === true : liveDrafts.values[field.key] === true);
          const switchRow = (field) => {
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
              checked: shownSwitch(field),
              disabled: !writable || pending !== null,
              'aria-label': t(field.title),
              onChange: (event) => onToggle(field.key, event.target.checked),
            });
            const control = h('span', { className: 'wmh-control' }, saving, toggle);
            return h('label', { key: field.key, className: 'wmh-row' }, text, control);
          };
          // Page order: the main switches, then every numeric slider (the
          // light-theme brightness slider is second-to-last there), then the
          // tail switch — the pin-button compatibility switch is the very last row.
          const rows = FIELDS.filter((field) => field.tail !== true).map(switchRow);
          for (const setting of RANGES) {
            const shown = liveDrafts.values[setting.key] === undefined ? accepted[setting.key] : liveDrafts.values[setting.key];
            const saving = pending === setting.key
              ? h('span', { className: 'wmh-saving', 'aria-hidden': true }, t('saving'))
              : null;
            // “Restore native”: the value the skin / DSH itself uses for this
            // slider (e.g. banner 54, nav row 32, spacing 0, nav font 14).
            // Not the plugin's compact default — that is what a fresh install
            // (and the “Compact mode” quick button) gives.
            const defaultShown = setting.native;
            const inputId = `wmh-${setting.key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}`;
            const busy = !writable;
            const atMin = shown <= setting.min;
            const atMax = shown >= setting.max;
            const editing = textEdit.key === setting.key;
            const valueText = editing ? textEdit.text : String(shown);
            const slider = h('input', {
              id: inputId,
              type: 'range',
              className: 'wmh-range',
              min: setting.min,
              max: setting.max,
              step: 1,
              value: shown,
              disabled: busy,
              'aria-label': t(setting.title),
              'aria-valuetext': `${shown} ${setting.unit}`,
              onChange: (event) => {
                if (!writable) return;
                const next = Number(event.target.value);
                publishDraft(setting.key, next);
              },
              onPointerUp: () => commitDraft(setting),
              onKeyUp: () => commitDraft(setting),
              onBlur: () => commitDraft(setting),
            });
            const minus = h('button', {
              type: 'button',
              className: 'wmh-step',
              'data-step': '-',
              disabled: busy || atMin,
              'aria-label': t('decrease').replace('{value}', `${shown} ${setting.unit}`),
              title: `−1 ${setting.unit} (${setting.min}–${setting.max})`,
              onClick: () => stepValue(setting, -1),
            }, '−');
            const number = h('input', {
              type: 'text',
              inputMode: 'numeric',
              autoComplete: 'off',
              spellCheck: false,
              className: 'wmh-number',
              value: valueText,
              disabled: busy,
              'data-value-for': setting.key,
              'aria-label': t('valueAria').replace('{title}', t(setting.title)).replace('{unit}', setting.unit),
              role: 'spinbutton',
              'aria-valuemin': setting.min,
              'aria-valuemax': setting.max,
              'aria-valuenow': shown,
              'aria-valuetext': `${shown} ${setting.unit}`,
              onFocus: (event) => { if (writable) { setTextEdit(setting.key, String(shown)); event.target.select(); } },
              onChange: (event) => {
                if (!writable) return;
                // keep only an optional minus and digits, at most the 4 digits the range needs
                const digits = String(event.target.value).replace(/[^\d-]/g, '').replace(/(?!^)-/g, '').slice(0, 4);
                setTextEdit(setting.key, digits);
              },
              onKeyDown: (event) => {
                if (event.key === 'Enter') { event.preventDefault(); commitText(setting); event.target.blur(); }
                else if (event.key === 'Escape') { event.preventDefault(); clearTextEdit(); event.target.blur(); }
              },
              onBlur: () => commitText(setting),
            });
            const plus = h('button', {
              type: 'button',
              className: 'wmh-step',
              'data-step': '+',
              disabled: busy || atMax,
              'aria-label': t('increase').replace('{value}', `${shown} ${setting.unit}`),
              title: `+1 ${setting.unit} (${setting.min}–${setting.max})`,
              onClick: () => stepValue(setting, 1),
            }, '+');
            const reset = h('button', {
              type: 'button',
              className: 'wmh-reset',
              disabled: busy || shown === defaultShown,
              'aria-label': t('resetAria').replace('{value}', `${defaultShown} ${setting.unit}`),
              title: `${t('reset')} (${defaultShown} ${setting.unit})`,
              onClick: () => {
                if (!writable) return;
                clearTextEdit();
                publishDraft(setting.key, undefined);
                if (defaultShown === accepted[setting.key] && !queuedForKey(setting.key)) return;
                enqueue(setting.key, defaultShown);
              },
            }, t('reset'));
            rows.push(h('div', { key: setting.key, className: 'wmh-row' },
              h('span', { className: 'wmh-text' },
                h('span', { className: 'wmh-title' }, t(setting.title)),
                h('span', { className: 'wmh-desc' }, t(setting.desc))),
              h('span', { className: 'wmh-control' }, saving,
                h('span', { className: 'wmh-range-control' },
                  slider,
                  h('span', { className: 'wmh-stepper' },
                    minus,
                    h('span', { className: 'wmh-number-wrap' },
                      number,
                      h('span', { className: 'wmh-unit', 'aria-hidden': true }, setting.unit)),
                    plus)),
                reset)));
          }
          for (const field of FIELDS.filter((field) => field.tail === true)) rows.push(switchRow(field));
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
