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
      summary: '隐藏深海女仆工坊皮肤在对话页面左右两侧显示的两个鲸鱼娘女仆立绘，并可切换右侧鲸鱼娘是否戴眼镜。隐藏左侧、隐藏右侧默认开启，右侧戴眼镜默认关闭。',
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
    };
    const EN = {
      summary: 'Hides the two whale-maid figures that the Maid Atelier skin shows on the left and right of conversations, and switches the right whale maid between her regular and glasses artwork. Hiding the left and right figures is on by default; glasses on the right are off by default.',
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
    };

    const FIELDS = [
      { key: 'hideLeftMaid', title: 'leftTitle', desc: 'leftDesc' },
      { key: 'hideRightMaid', title: 'rightTitle', desc: 'rightDesc' },
      { key: 'rightMaidGlasses', title: 'glassesTitle', desc: 'glassesDesc' },
    ];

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
        style.textContent = PAGE_CSS + (ready ? hidingCss(snapshot.value) : '');
      };
      paint(form.getSnapshot());
      (document.head || document.documentElement).appendChild(style);
      const unsubscribe = form.subscribe(() => paint(form.getSnapshot()));
      return () => {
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

        if (props.view === 'summary') return h('span', null, t('summary'));

        const status = snapshot.status;
        const value = snapshot.value && typeof snapshot.value === 'object' ? snapshot.value : {};
        const writable = status === 'ready' && snapshot.writable === true;
        const onToggle = (field, next) => {
          if (pending !== null) return;
          setPending(field);
          setNotice(null);
          Promise.resolve()
            .then(() => form.set(field, next))
            .then((accepted) => {
              setPending(null);
              setNotice(accepted ? { kind: 'ok', text: t('saved') } : { kind: 'error', text: t('saveRefused') });
            })
            .catch(() => {
              setPending(null);
              setNotice({ kind: 'error', text: t('saveFailed') });
            });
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
