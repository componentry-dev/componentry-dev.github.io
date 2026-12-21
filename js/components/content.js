/* ============================================================================
   Content blocks — cards, features, stats, timeline, pricing
   ========================================================================== */
(function () {
  'use strict';

  var CAT = 'Content';

  /* --------------------------------------------------------------------- */
  /* Card Grid                                                              */
  /* --------------------------------------------------------------------- */
  CB.register({
    id: 'card-grid',
    name: 'Card Grid',
    category: CAT,
    icon: '▦',
    blurb: 'Responsive card deck. Uses the "one link, whole card clickable" pattern so text stays selectable and screen readers hear a single link.',
    props: [
      { t: 'section', label: 'Heading' },
      { k: 'eyebrow', t: 'text', label: 'Eyebrow', value: '', help: 'A short line in small capitals above the section title. Each card has its own, under Cards.' },
      { k: 'title', t: 'text', label: 'Section title', value: 'From the journal' },
      { k: 'sub', t: 'textarea', label: 'Section intro', value: 'Notes on design systems, performance and the web platform.' },

      { t: 'section', label: 'Cards' },
      {
        k: 'items', t: 'list', label: 'Cards', itemLabel: 'title',
        fields: [
          { k: 'image', t: 'image', label: 'Image', value: CB.ph(800, 600, '', '#96694c', '#2b241f') },
          { k: 'alt', t: 'text', label: 'Alt text', value: '' },
          { k: 'tag', t: 'text', label: 'Tag / eyebrow', value: '' },
          { k: 'title', t: 'text', label: 'Title', value: 'Card title' },
          { k: 'text', t: 'textarea', label: 'Body copy', value: 'Short supporting sentence.' },
          { k: 'meta', t: 'text', label: 'Meta line', value: '' },
          { k: 'linkText', t: 'text', label: 'Link label', value: 'Read more' },
          { k: 'linkUrl', t: 'url', label: 'Link URL', value: '#' }
        ],
        value: [
          { image: CB.ph(800, 600, '', '#96694c', '#2b241f'), alt: '', tag: 'Performance', title: 'Why your hero image is the whole story', text: 'Largest Contentful Paint is usually one element. Here is how to find it and fix it.', meta: '6 min read', linkText: 'Read more', linkUrl: '#' },
          { image: CB.ph(800, 600, '', '#6f4c37', '#141210'), alt: '', tag: 'Accessibility', title: 'Accordions that survive a keyboard audit', text: 'Roles, focus order and the animation trick that does not break screen readers.', meta: '9 min read', linkText: 'Read more', linkUrl: '#' },
          { image: CB.ph(800, 600, '', '#2b241f', '#4a443e'), alt: '', tag: 'CSS', title: 'Scoping styles without a build step', text: 'Custom properties, generated classes, and staying out of the host theme’s way.', meta: '4 min read', linkText: 'Read more', linkUrl: '#' }
        ]
      },

      { t: 'section', label: 'Layout' },
      { k: 'cols', t: 'range', label: 'Columns (desktop)', min: 1, max: 4, step: 1, value: 3 },
      { k: 'gap', t: 'range', label: 'Gap', min: 8, max: 48, step: 4, unit: 'px', value: 24 },
      { k: 'ratio', t: 'select', label: 'Image ratio', value: '4/3', options: [['16/9', '16 : 9'], ['4/3', '4 : 3'], ['1/1', 'Square'], ['3/2', '3 : 2'], ['4/5', 'Portrait 4 : 5'], ['none', 'No image']] },

      { t: 'section', label: 'Style' },
      { k: 'variant', t: 'select', label: 'Card style', value: 'elevated', options: [['elevated', 'Elevated'], ['outline', 'Outlined'], ['flat', 'Flat / borderless'], ['overlay', 'Text over image']],
        help: 'Flat has no card background at all, for products on transparent PNGs. Pair it with Image backdrop: None.' },
      { k: 'hover', t: 'select', label: 'Hover effect', value: 'lift', options: [['lift', 'Lift'], ['zoom', 'Image zoom'], ['border', 'Border glow'], ['none', 'None']] },
      {
        k: 'ctaStyle', t: 'select', label: 'Link label style', value: 'text',
        options: [['text', 'Text link with arrow'], ['button', 'Button'], ['outline', 'Outlined button']],
        help: 'The whole card stays one link either way. A button is how the label looks, not a second thing to tab to.'
      },
      { k: 'ctaAlign', t: 'select', label: 'Link label position', value: 'right', options: [['right', 'Bottom right'], ['left', 'Bottom left']] },
      {
        k: 'tint', t: 'select', label: 'Image tint', value: 'dark', when: { variant: ['overlay'] },
        options: [['none', 'None'], ['dark', 'Dark'], ['brand', 'Copper']],
        help: 'A wash over the whole photo. The words do not depend on it: they carry their own dark backdrop, ' +
              'sized to the text, so they stay readable on a bright photo whatever the tint is.'
      },
      { k: 'tintStrength', t: 'range', label: 'Tint strength', min: 5, max: 80, step: 5, unit: '%', value: 20, when: { variant: ['overlay'], tint: ['dark', 'brand'] } },
      {
        k: 'mediaBg', t: 'select', label: 'Image backdrop', value: 'tint',
        options: [['tint', 'Tinted'], ['none', 'None — for transparent PNGs']],
        help: 'The colour behind the image, which shows through any transparency in it.'
      },
      {
        k: 'fit', t: 'select', label: 'Image fit', value: 'cover',
        options: [['cover', 'Fill the frame (crops)'], ['contain', 'Show the whole image']]
      },
      {
        k: 'bgMode', t: 'select', label: 'Background', value: 'band',
        options: CB.BG_MODES, legacy: { key: 'bg', value: 'custom' },
        help: 'Following the scheme is what lets one Light/Dark setting reach this block.'
      },
      { k: 'bg', t: 'color', label: 'Background colour', value: '#f7f4f1', when: { bgMode: ['custom'] } },
      { k: 'pad', t: 'range', label: 'Vertical padding', min: 0, max: 140, step: 8, unit: 'px', value: 80 }
    ],

    render: function (p, c) {
      var s = c.s;
      var items = (p.items || []).filter(Boolean);
      var overlay = p.variant === 'overlay';
      var showImg = p.ratio !== 'none';
      /* The label is drawn as a button but stays a span hidden from assistive
         technology: the title link already covers the whole card, and a second
         link to the same place is one more tab stop saying nothing new. */
      var asButton = p.ctaStyle === 'button' || p.ctaStyle === 'outline';
      var ctaClass = 'cb-cg__cta' + (asButton ? ' cb-btn ' + (p.ctaStyle === 'button' ? 'cb-btn--primary' : 'cb-btn--ghost') : '');

      /* Text over image. It used to be one gradient over the whole photo,
         darkest at the foot of the card — but the words sat at the top, over
         the lightest part of it, and on a bright photo the title measured
         1.5:1. Now the tint is only a look, and the words carry their own
         backdrop: solid behind them, fading out above, sized to however much
         text there is. Solid enough that white text clears 4.5:1 on a white
         photo; light enough that the photo still shows through it. */
      var tint = p.tint === 'none' || p.tint === 'brand' ? p.tint : 'dark';
      var tintPct = c.clamp(c.num(p.tintStrength, 20), 0, 80);
      var tintCss = tint === 'none' || !tintPct ? '' : `${s} .cb-cg__media::after {
            content: ""; position: absolute; inset: 0;
            background: ${tint === 'brand' ? 'rgba(150, 105, 76, ' : 'rgba(20, 18, 16, '}${tintPct / 100});
            background: color-mix(in srgb, var(${tint === 'brand' ? '--cb-brand' : '--cb-deep'}) ${tintPct}%, transparent);
          }`;
      var SCRIM = 78, FADE = 72;
      var overlayCss = !overlay ? '' : `
        ${s} .cb-cg__body {
          --cb-cg-scrim: color-mix(in srgb, var(--cb-deep, #141210) ${SCRIM}%, transparent);
          position: relative; z-index: 1; flex: 0 0 auto; padding-top: ${FADE + 22}px;
          color: var(--cb-on-dark, #fff);
          background: linear-gradient(to top, rgba(20, 18, 16, .${SCRIM}) 0, rgba(20, 18, 16, .${SCRIM}) calc(100% - ${FADE}px), rgba(20, 18, 16, 0) 100%);
          background: linear-gradient(to top, var(--cb-cg-scrim) 0, var(--cb-cg-scrim) calc(100% - ${FADE}px), transparent 100%);
        }
        ${s} .cb-cg__foot { margin-top: 0; }`;

      var cards = items.map(function (it) {
        var linked = !!(it.linkUrl && it.linkText);
        var titleHtml = it.title
          ? '<h3 class="cb-cg__t">' + (linked
              ? '<a class="cb-cg__link" href="' + c.url(it.linkUrl) + '">' + c.esc(it.title) + '</a>'
              : c.esc(it.title)) + '</h3>'
          : '';
        return c.dedent(`
          <li class="cb-cg__card">
            <article class="cb-cg__inner">
              ${showImg && it.image ? `<div class="cb-cg__media"><img src="${c.url(it.image)}" alt="${c.attr(it.alt)}" loading="lazy" decoding="async"></div>` : ''}
              <div class="cb-cg__body">
                ${it.tag ? '<span class="cb-cg__tag">' + c.esc(it.tag) + '</span>' : ''}
                ${titleHtml}
                ${it.text ? '<p class="cb-cg__x">' + c.rich(it.text) + '</p>' : ''}
                <div class="cb-cg__foot">
                  ${it.meta ? '<span class="cb-cg__meta">' + c.esc(it.meta) + '</span>' : ''}
                  ${linked ? '<span class="' + ctaClass + '" aria-hidden="true">' + c.esc(it.linkText) + (asButton ? '' : ' &rarr;') + '</span>' : ''}
                </div>
              </div>
            </article>
          </li>`);
      }).join('\n');

      var html = c.dedent(`
        <section class="${c.cls} cb-cg">
          <div class="cb-wrap">
            ${(p.eyebrow || p.title || p.sub) ? `<header class="cb-cg__head">
              ${p.eyebrow ? '<p class="cb-cg__eyebrow">' + c.esc(p.eyebrow) + '</p>\n              ' : ''}${p.title ? '<h2 class="cb-cg__title">' + c.rich(p.title) + '</h2>' : ''}
              ${p.sub ? '<p class="cb-cg__sub">' + c.rich(p.sub) + '</p>' : ''}
            </header>` : ''}
            <ul class="cb-cg__grid">
        ${c.indent(cards, 6)}
            </ul>
          </div>
        </section>`);

      var hoverCss = {
        lift: `${s} .cb-cg__card:hover .cb-cg__inner { transform: translateY(-6px); box-shadow: 0 28px 50px -28px rgba(20,18,16,.45); }`,
        zoom: `${s} .cb-cg__card:hover .cb-cg__media img { transform: scale(1.07); }`,
        border: `${s} .cb-cg__card:hover .cb-cg__inner { border-color: var(--cb-brand-ink, var(--cb-brand)); box-shadow: 0 0 0 1px var(--cb-brand), 0 20px 40px -30px var(--cb-brand); }`,
        none: ''
      }[p.hover] || '';

      var variantCss = {
        elevated: `${s} .cb-cg__inner { background: var(--cb-surface); box-shadow: 0 12px 30px -22px rgba(20,18,16,.5); border: 1px solid transparent; }`,
        outline: `${s} .cb-cg__inner { background: var(--cb-surface); border: 1px solid var(--cb-border); }`,
        flat: `${s} .cb-cg__inner { background: transparent; border: 1px solid transparent; }
               ${s} .cb-cg__body { padding-inline: 0; }`,
        overlay: `
          ${s} .cb-cg__inner { background: var(--cb-deep, #141210); border: 1px solid transparent; min-height: 400px; justify-content: flex-end; }
          ${s} .cb-cg__media { position: absolute; inset: 0; background: var(--cb-deep, #141210); }
          ${s} .cb-cg__media img { height: 100%; }${p.ratio === '4/5' ? `
          /* The photo is the whole card here, so portrait is the card's shape.
             It still grows if the words need more room than that. */
          ${s} .cb-cg__inner { aspect-ratio: 4 / 5; min-height: 0; }` : ''}
          ${tintCss}
          ${s} .cb-cg__x { color: var(--cb-on-dark-muted, rgba(255,255,255,.82)); }
          ${s} .cb-cg__meta { color: var(--cb-on-dark-muted, rgba(255,255,255,.7)); }
          ${c.pin([s + ' .cb-cg__t', s + ' .cb-cg__link', s + ' .cb-cg__tag', s + ' .cb-cg__cta'], 'var(--cb-on-dark, #fff)')}
          ${c.pin([s + ' .cb-cg__x'], 'var(--cb-on-dark-muted, rgba(255,255,255,.82))')}
          ${c.pin([s + ' .cb-cg__meta'], 'var(--cb-on-dark-muted, rgba(255,255,255,.7))')}`
      }[p.variant] || '';

      var css = `
        ${s}.cb-cg { background: ${c.bg(p)}; padding-block: ${c.num(p.pad, 80)}px; }
        ${s} .cb-cg__head { margin-bottom: 34px; max-width: 660px; }${p.eyebrow ? `
        ${s} .cb-cg__eyebrow {
          font-size: calc(var(--cb-t-label, .75em) * var(--cb-eyebrow-scale, 1)); font-weight: var(--cb-w-label, 700);
          letter-spacing: calc(.12em + var(--cb-eyebrow-track, 0em)); text-transform: uppercase;
          color: var(--cb-brand-ink, var(--cb-brand)); margin-bottom: 12px;
        }` : ''}
        ${s} .cb-cg__title { font-size: calc(var(--cb-t-title, clamp(26px, 3.6vw, 38px)) * var(--cb-h-scale, 1)); font-weight: var(--cb-w-title, 800); letter-spacing: calc(-.02em + var(--cb-h-track, 0em)); line-height: calc(1.15 + var(--cb-h-leading, 0)); }
        ${s} .cb-cg__sub { color: var(--cb-muted); margin-top: 10px; }
        ${s} .cb-cg__grid {
          display: grid; gap: ${c.num(p.gap, 24)}px;
          grid-template-columns: repeat(${c.clamp(c.num(p.cols, 3), 1, 4)}, minmax(0, 1fr));
        }
        ${s} .cb-cg__inner {
          position: relative; height: 100%; overflow: hidden;
          display: flex; flex-direction: column;
          border-radius: var(--cb-radius);
          transition: transform .3s cubic-bezier(.2,.7,.3,1), box-shadow .3s ease, border-color .3s ease;
        }
        ${variantCss}
        ${hoverCss}
        ${s} .cb-cg__media { overflow: hidden; ${p.mediaBg === 'none' ? '' : 'background: var(--cb-subtle);'} }
        ${s} .cb-cg__media img {
          width: 100%; ${p.ratio !== 'none' ? 'aspect-ratio: ' + p.ratio + ';' : ''} object-fit: ${p.fit === 'contain' && !overlay ? 'contain' : 'cover'};
          transition: transform .5s cubic-bezier(.2,.7,.3,1);
        }
        ${s} .cb-cg__body { display: flex; flex-direction: column; gap: 10px; padding: 22px; flex: 1 1 auto; }
        ${s} .cb-cg__tag {
          align-self: flex-start; font-size: calc(var(--cb-t-label, .75em) * var(--cb-eyebrow-scale, 1)); font-weight: var(--cb-w-label, 700); letter-spacing: calc(.1em + var(--cb-eyebrow-track, 0em));
          text-transform: uppercase; color: ${overlay ? '#fff' : 'var(--cb-brand-ink, var(--cb-brand))'};
          ${overlay ? 'background: rgba(255,255,255,.16); padding: 4px 9px; border-radius: 999px;' : ''}
        }
        ${s} .cb-cg__t { font-size: var(--cb-t-card, 1.12em); font-weight: var(--cb-w-card, 700); line-height: calc(1.3 + var(--cb-h-leading, 0)); letter-spacing: calc(-.01em + var(--cb-h-track, 0em)); }
        /* One link in the a11y tree; the pseudo-element makes the whole card a target. */
        ${s} .cb-cg__link { text-decoration: none; }
        ${s} .cb-cg__link::after { content: ""; position: absolute; inset: 0; z-index: 1; }
        ${s} .cb-cg__link:focus-visible { outline: none; }
        ${s} .cb-cg__card:has(.cb-cg__link:focus-visible) .cb-cg__inner { outline: 3px solid var(--cb-brand); outline-offset: 3px; }
        ${s} .cb-cg__x { color: ${overlay ? 'rgba(255,255,255,.82)' : 'var(--cb-muted)'}; font-size: var(--cb-t-text, .92em); }
        ${s} .cb-cg__foot {
          display: flex; align-items: center; justify-content: space-between; gap: 12px;
          margin-top: auto; padding-top: 12px; font-size: var(--cb-t-small, .85em);
        }
        ${s} .cb-cg__meta { color: var(--cb-muted); }
        ${s} .cb-cg__cta { color: ${overlay ? '#fff' : 'var(--cb-brand-ink, var(--cb-brand))'}; font-weight: var(--cb-w-strong, 650); margin-left: auto; }
        ${asButton ? `${s} .cb-cg__cta.cb-btn { font-weight: var(--cb-btn-weight); ${p.ctaStyle === 'button' ? '' : 'color: ' + (overlay ? '#fff' : 'var(--cb-ink)') + ';'} }
        /* The card's link sits over the button, so the button never sees the
           pointer itself; it answers to the card being hovered instead. */
        ${s} .cb-cg__card:hover .cb-cg__cta.cb-btn { transform: translateY(var(--cb-btn-lift)); filter: var(--cb-btn-filter); }` : ''}
        ${p.ctaAlign === 'left' ? `${s} .cb-cg__cta { order: -1; margin-left: 0; }
        ${s} .cb-cg__meta { margin-left: auto; }` : ''}
        ${overlayCss}
        @media (max-width: 900px) { ${s} .cb-cg__grid { grid-template-columns: repeat(${Math.min(2, c.clamp(c.num(p.cols, 3), 1, 4))}, minmax(0, 1fr)); } }
        @media (max-width: 560px) { ${s} .cb-cg__grid { grid-template-columns: 1fr; } }`;

      return { html: html, css: css, js: '' };
    }
  });

  /* --------------------------------------------------------------------- */
  /* Feature Grid                                                           */
  /* --------------------------------------------------------------------- */
  CB.register({
    id: 'feature-grid',
    name: 'Feature Grid',
    category: CAT,
    icon: '⁘',
    blurb: 'Icon, title and blurb repeated on a responsive grid. Icons are plain text/emoji so nothing external has to load.',
    props: [
      { t: 'section', label: 'Heading' },
      { k: 'title', t: 'text', label: 'Section title', value: 'Built for the way you actually ship' },
      { k: 'sub', t: 'textarea', label: 'Section intro', value: '' },
      { k: 'align', t: 'select', label: 'Heading alignment', value: 'center', options: [['left', 'Left'], ['center', 'Center']] },

      { t: 'section', label: 'Features' },
      {
        k: 'items', t: 'list', label: 'Features', itemLabel: 'title',
        fields: [
          { k: 'icon', t: 'text', label: 'Icon (emoji or 1–2 letters)', value: '★' },
          { k: 'title', t: 'text', label: 'Title', value: 'Feature' },
          { k: 'text', t: 'textarea', label: 'Description', value: 'Description of the feature.' }
        ].concat(CB.ctaFields({ help: 'Leave empty for no button on this feature.' })),
        value: [
          { icon: '⚡', title: 'No dependencies', text: 'Plain HTML, CSS and vanilla JS. Nothing to install, nothing to keep updated.' },
          { icon: '🔒', title: 'Scoped by default', text: 'Every rule is namespaced to a generated class, so your theme and the component leave each other alone.' },
          { icon: '♿', title: 'Accessible patterns', text: 'Roles, keyboard support and focus handling follow the WAI-ARIA Authoring Practices.' },
          { icon: '📱', title: 'Responsive out of the box', text: 'Fluid type, sensible breakpoints and touch-friendly targets on every block.' },
          { icon: '🎨', title: 'One set of tokens', text: 'Colours, type and radius live in custom properties shared across every component.' },
          { icon: '📋', title: 'Copy and paste', text: 'Export one snippet, or split HTML, CSS and JS for builders with separate fields.' }
        ]
      },

      { t: 'section', label: 'Button' },
      { k: 'btnText', t: 'text', label: 'Button label', value: '',
        help: 'Sits below the grid. Leave empty for no button.' },
      { k: 'btnUrl', t: 'text', label: 'Button link', value: '#' },

      { t: 'section', label: 'Style' },
      { k: 'cols', t: 'range', label: 'Columns (desktop)', min: 2, max: 4, step: 1, value: 3 },
      { k: 'iconStyle', t: 'select', label: 'Icon treatment', value: 'tint', options: [['tint', 'Tinted circle'], ['solid', 'Solid brand'], ['square', 'Rounded square'], ['bare', 'Bare']] },
      { k: 'cardStyle', t: 'select', label: 'Card treatment', value: 'none', options: [['none', 'No card'], ['outline', 'Outlined'], ['soft', 'Soft fill']] },
      { k: 'itemAlign', t: 'select', label: 'Item alignment', value: 'left', options: [['left', 'Left'], ['center', 'Center']] },
      {
        k: 'bgMode', t: 'select', label: 'Background', value: 'page',
        options: CB.BG_MODES, legacy: { key: 'bg', value: 'custom' },
        help: 'Following the scheme is what lets one Light/Dark setting reach this block.'
      },
      { k: 'bg', t: 'color', label: 'Background colour', value: '#ffffff', when: { bgMode: ['custom'] } },
      { k: 'pad', t: 'range', label: 'Vertical padding', min: 0, max: 140, step: 8, unit: 'px', value: 80 }
    ],

    render: function (p, c) {
      var s = c.s;
      var items = (p.items || []).filter(Boolean);

      var cells = items.map(function (it) {
        return c.dedent(`
          <li class="cb-fg__item">
            ${it.icon ? '<span class="cb-fg__icon" aria-hidden="true">' + c.esc(it.icon) + '</span>' : ''}
            <h3 class="cb-fg__t">${c.esc(it.title)}</h3>
            ${it.text ? '<p class="cb-fg__x">' + c.rich(it.text) + '</p>' : ''}
            ${c.actions([{ text: it.btnText, url: it.btnUrl }], { tight: true })}
          </li>`);
      }).join('\n');

      var html = c.dedent(`
        <section class="${c.cls} cb-fg">
          <div class="cb-wrap">
            ${(p.title || p.sub) ? `<header class="cb-fg__head">
              ${p.title ? '<h2 class="cb-fg__title">' + c.rich(p.title) + '</h2>' : ''}
              ${p.sub ? '<p class="cb-fg__sub">' + c.rich(p.sub) + '</p>' : ''}
            </header>` : ''}
            <ul class="cb-fg__grid">
        ${c.indent(cells, 6)}
            </ul>
            ${c.actions([{ text: p.btnText, url: p.btnUrl }], { align: p.align === 'center' ? 'center' : '' })}
          </div>
        </section>`);

      var iconCss = {
        tint: `background: color-mix(in srgb, var(--cb-brand) 14%, transparent); color: var(--cb-brand-ink, var(--cb-brand)); border-radius: 50%;`,
        solid: `background: var(--cb-brand); color: var(--cb-on-brand); border-radius: 50%;`,
        square: `background: color-mix(in srgb, var(--cb-brand) 14%, transparent); color: var(--cb-brand-ink, var(--cb-brand)); border-radius: calc(var(--cb-radius) * .8);`,
        bare: `background: none; padding: 0; width: auto; height: auto; font-size: 32px;`
      }[p.iconStyle] || '';

      var cardCss = {
        none: '',
        outline: `${s} .cb-fg__item { border: 1px solid var(--cb-border); border-radius: var(--cb-radius); padding: 26px; }`,
        soft: `${s} .cb-fg__item { background: var(--cb-subtle); border-radius: var(--cb-radius); padding: 26px; }`
      }[p.cardStyle] || '';

      var css = `
        ${s}.cb-fg { background: ${c.bg(p)}; padding-block: ${c.num(p.pad, 80)}px; }
        ${s} .cb-fg__head {
          margin-bottom: 42px; max-width: 680px;
          text-align: ${p.align}; ${p.align === 'center' ? 'margin-inline: auto;' : ''}
        }
        ${s} .cb-fg__title { font-size: calc(var(--cb-t-title, clamp(26px, 3.6vw, 38px)) * var(--cb-h-scale, 1)); font-weight: var(--cb-w-title, 800); letter-spacing: calc(-.02em + var(--cb-h-track, 0em)); line-height: calc(1.15 + var(--cb-h-leading, 0)); text-wrap: balance; }
        ${s} .cb-fg__sub { color: var(--cb-muted); margin-top: 10px; }
        ${s} .cb-fg__grid {
          display: grid; gap: clamp(20px, 3vw, 34px);
          grid-template-columns: repeat(${c.clamp(c.num(p.cols, 3), 2, 4)}, minmax(0, 1fr));
        }
        ${s} .cb-fg__item {
          display: flex; flex-direction: column; gap: 12px;
          text-align: ${p.itemAlign}; ${p.itemAlign === 'center' ? 'align-items: center;' : 'align-items: flex-start;'}
        }
        ${cardCss}
        ${s} .cb-fg__icon {
          display: grid; place-items: center; width: 52px; height: 52px;
          font-size: 24px; line-height: 1; flex-shrink: 0; ${iconCss}
        }
        ${s} .cb-fg__t { font-size: var(--cb-t-card, 1.12em); font-weight: var(--cb-w-card, 700); letter-spacing: calc(-.01em + var(--cb-h-track, 0em)); }
        ${s} .cb-fg__x { color: var(--cb-muted); font-size: var(--cb-t-text, .92em); max-width: 46ch; }
        @media (max-width: 860px) { ${s} .cb-fg__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
        @media (max-width: 540px) { ${s} .cb-fg__grid { grid-template-columns: 1fr; } }`;

      return { html: html, css: css, js: '' };
    }
  });

  /* --------------------------------------------------------------------- */
  /* Stats Counter                                                          */
  /* --------------------------------------------------------------------- */
  CB.register({
    id: 'stats-counter',
    name: 'Stats Counter',
    category: CAT,
    icon: '↑',
    blurb: 'Numbers that count up once they scroll into view. Honours reduced-motion by showing the final value immediately.',
    props: [
      { t: 'section', label: 'Heading' },
      { k: 'title', t: 'text', label: 'Section title', value: '' },

      { t: 'section', label: 'Stats' },
      {
        k: 'items', t: 'list', label: 'Stats', itemLabel: 'label',
        fields: [
          { k: 'prefix', t: 'text', label: 'Prefix', value: '' },
          { k: 'value', t: 'text', label: 'Value', value: '100' },
          { k: 'suffix', t: 'text', label: 'Suffix', value: '' },
          { k: 'label', t: 'text', label: 'Label', value: 'Label' },
          { k: 'sub', t: 'text', label: 'Sub-label', value: '' }
        ].concat(CB.ctaFields({ help: 'Leave empty for no button on this stat.' })),
        value: [
          { prefix: '', value: '46', suffix: '', label: 'Components', sub: 'and counting' },
          { prefix: '', value: '0', suffix: '', label: 'Dependencies', sub: 'nothing to install' },
          { prefix: '', value: '98', suffix: '%', label: 'Lighthouse median', sub: 'across every block' },
          { prefix: '~', value: '12', suffix: 'kB', label: 'Typical export', sub: 'HTML, CSS and JS' }
        ]
      },

      { t: 'section', label: 'Button' },
      { k: 'btnText', t: 'text', label: 'Button label', value: '',
        help: 'Sits below the numbers. Leave empty for no button.' },
      { k: 'btnUrl', t: 'text', label: 'Button link', value: '#' },

      { t: 'section', label: 'Style' },
      { k: 'cols', t: 'range', label: 'Columns', min: 2, max: 5, step: 1, value: 4 },
      { k: 'duration', t: 'range', label: 'Count duration', min: 400, max: 3000, step: 100, unit: 'ms', value: 1600 },
      { k: 'divider', t: 'toggle', label: 'Dividers between stats', value: true },
      { k: 'align', t: 'select', label: 'Alignment', value: 'center', options: [['center', 'Center'], ['left', 'Left']] },
      { k: 'numColor', t: 'select', label: 'Number colour', value: 'brand', options: [['brand', 'Brand'], ['ink', 'Text colour'], ['gradient', 'Brand gradient']] },
      {
        k: 'bgMode', t: 'select', label: 'Background', value: 'page',
        options: CB.BG_MODES, legacy: { key: 'bg', value: 'custom' },
        help: 'Following the scheme is what lets one Light/Dark setting reach this block.'
      },
      { k: 'bg', t: 'color', label: 'Background colour', value: '#ffffff', when: { bgMode: ['custom'] } },
      { k: 'pad', t: 'range', label: 'Vertical padding', min: 0, max: 140, step: 8, unit: 'px', value: 80 }
    ],

    render: function (p, c) {
      var s = c.s;
      var items = (p.items || []).filter(Boolean);

      var cells = items.map(function (it) {
        // Keep the real value in the DOM for no-JS and for assistive tech.
        return c.dedent(`
          <li class="cb-st__item">
            <p class="cb-st__num">
              ${it.prefix ? '<span class="cb-st__fix">' + c.esc(it.prefix) + '</span>' : ''}<span class="cb-st__val" data-to="${c.attr(it.value)}">${c.esc(it.value)}</span>${it.suffix ? '<span class="cb-st__fix">' + c.esc(it.suffix) + '</span>' : ''}
            </p>
            <p class="cb-st__label">${c.esc(it.label)}</p>
            ${it.sub ? '<p class="cb-st__sub">' + c.esc(it.sub) + '</p>' : ''}
            ${c.actions([{ text: it.btnText, url: it.btnUrl }], { tight: true })}
          </li>`);
      }).join('\n');

      var html = c.dedent(`
        <section class="${c.cls} cb-st">
          <div class="cb-wrap">
            ${p.title ? '<h2 class="cb-st__title">' + c.rich(p.title) + '</h2>' : ''}
            <ul class="cb-st__grid">
        ${c.indent(cells, 6)}
            </ul>
            ${c.actions([{ text: p.btnText, url: p.btnUrl }], { align: p.align === 'center' ? 'center' : '' })}
          </div>
        </section>`);

      var numColor = {
        brand: 'color: var(--cb-brand-ink, var(--cb-brand));',
        ink: 'color: var(--cb-ink);',
        /* A real colour first. If background-clip is stripped by a CSS filter or
           unsupported, the number stays readable instead of vanishing into a
           solid gradient box — `color: transparent` alone is only safe when the
           clip is guaranteed, so the transparency is gated behind @supports. */
        gradient: 'color: var(--cb-brand-ink, var(--cb-brand)); background: linear-gradient(120deg, var(--cb-brand), var(--cb-brand-2)); -webkit-background-clip: text; background-clip: text;'
      }[p.numColor] || '';

      var css = `
        ${s}.cb-st { background: ${c.bg(p)}; padding-block: ${c.num(p.pad, 72)}px; }
        ${s} .cb-st__title { font-size: calc(var(--cb-t-title, clamp(26px, 3.6vw, 38px)) * var(--cb-h-scale, 1)); font-weight: var(--cb-w-title, 800); line-height: calc(1.15 + var(--cb-h-leading, 0)); letter-spacing: calc(-.02em + var(--cb-h-track, 0em)); text-align: ${p.align}; margin-bottom: 34px; }
        ${s} .cb-st__grid {
          display: grid; gap: clamp(20px, 3vw, 32px);
          grid-template-columns: repeat(${c.clamp(c.num(p.cols, 4), 2, 5)}, minmax(0, 1fr));
        }
        ${s} .cb-st__item {
          display: flex; flex-direction: column; gap: 4px; text-align: ${p.align};
          ${p.divider ? 'padding-inline: clamp(12px, 2vw, 24px);' : ''}
        }
        ${p.divider ? `${s} .cb-st__item + .cb-st__item { border-left: 1px solid var(--cb-border); }` : ''}
        ${s} .cb-st__num {
          font-size: calc(var(--cb-t-num, clamp(30px, 5vw, 46px)) * var(--cb-h-scale, 1)); font-family: var(--cb-h-font, inherit); font-weight: var(--cb-w-num, 800); line-height: calc(1 + var(--cb-h-leading, 0));
          letter-spacing: calc(-.03em + var(--cb-h-track, 0em)); font-variant-numeric: tabular-nums; ${numColor}
        }
        ${p.numColor === 'gradient' ? `
        ${c.pin([s + ' .cb-st__num'], 'var(--cb-brand)')}
        @supports ((background-clip: text) or (-webkit-background-clip: text)) {
          ${s} .cb-st__num { -webkit-text-fill-color: transparent !important; }
        }` : ''}
        ${s} .cb-st__fix { font-size: .62em; font-weight: var(--cb-w-strong, 700); }
        ${s} .cb-st__label { font-weight: var(--cb-w-strong, 650); margin-top: 8px; }
        ${s} .cb-st__sub { color: var(--cb-muted); font-size: var(--cb-t-small, .85em); }
        @media (max-width: 760px) {
          ${s} .cb-st__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          ${s} .cb-st__item:nth-child(odd) { border-left: 0; }
        }
        @media (max-width: 420px) {
          ${s} .cb-st__grid { grid-template-columns: 1fr; }
          ${s} .cb-st__item { border-left: 0 !important; }
        }`;

      var js = c.wrap(c.cls, `
        var vals = Array.prototype.slice.call(root.querySelectorAll(".cb-st__val"));
        if (!vals.length) return;
        if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        if (!("IntersectionObserver" in window)) return;

        var DURATION = ${c.num(p.duration, 1600)};

        function run(el) {
          var raw = String(el.getAttribute("data-to"));
          var match = raw.match(/-?[\\d.,]+/);
          if (!match) return;                     /* non-numeric, e.g. "N/A" — leave it */
          var numText = match[0];
          var target = parseFloat(numText.replace(/,/g, ""));
          if (isNaN(target)) return;

          var decimals = (numText.split(".")[1] || "").length;
          var grouped = numText.indexOf(",") > -1;
          var before = raw.slice(0, match.index);
          var after = raw.slice(match.index + numText.length);
          var start = null;

          function format(n) {
            var t = n.toFixed(decimals);
            if (grouped) {
              var parts = t.split(".");
              parts[0] = parts[0].replace(/\\B(?=(\\d{3})+(?!\\d))/g, ",");
              t = parts.join(".");
            }
            return before + t + after;
          }

          function step(now) {
            if (start === null) start = now;
            var t = Math.min(1, (now - start) / DURATION);
            var eased = 1 - Math.pow(1 - t, 3);   /* easeOutCubic */
            el.textContent = format(target * eased);
            if (t < 1) requestAnimationFrame(step);
            else el.textContent = raw;
          }
          el.textContent = format(0);
          requestAnimationFrame(step);
        }

        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (e) {
            if (!e.isIntersecting) return;
            io.unobserve(e.target);
            run(e.target);
          });
        }, { threshold: 0.45 });
        vals.forEach(function (v) { io.observe(v); });`);

      return { html: html, css: css, js: js };
    }
  });

  /* --------------------------------------------------------------------- */
  /* Timeline                                                               */
  /* --------------------------------------------------------------------- */
  CB.register({
    id: 'timeline',
    name: 'Timeline',
    category: CAT,
    icon: '⋮',
    blurb: 'Ordered list of milestones with a connecting rail. Alternating or single-sided, with optional reveal on scroll.',
    props: [
      { t: 'section', label: 'Heading' },
      { k: 'title', t: 'text', label: 'Section title', value: 'How a project runs' },

      { t: 'section', label: 'Milestones' },
      {
        k: 'items', t: 'list', label: 'Milestones', itemLabel: 'title', paste: true,
        fields: [
          { k: 'date', t: 'text', label: 'Date / step', value: 'Step' },
          { k: 'title', t: 'text', label: 'Title', value: 'Milestone' },
          { k: 'text', t: 'textarea', label: 'Description', value: 'What happens at this stage.' }
        ].concat(CB.ctaFields({ help: 'Leave empty for no button on this milestone.' })),
        value: [
          { date: 'Week 1', title: 'Discovery', text: 'Audit what exists, agree the shape of the problem and write down what success looks like.' },
          { date: 'Week 2–3', title: 'Design system', text: 'Tokens, type scale and the first set of components, reviewed in the browser rather than a static mockup.' },
          { date: 'Week 4–6', title: 'Build', text: 'Components go into the page builder as self-contained blocks your team can edit without us.' },
          { date: 'Week 7', title: 'Hand-off', text: 'Documentation, an accessibility pass and a recorded walkthrough of every block.' }
        ]
      },

      { t: 'section', label: 'Button' },
      { k: 'btnText', t: 'text', label: 'Button label', value: '',
        help: 'Sits after the last milestone. Leave empty for no button.' },
      { k: 'btnUrl', t: 'text', label: 'Button link', value: '#' },
      { k: 'btnAlign', t: 'select', label: 'Button alignment', value: 'center',
        options: [['center', 'Centre'], ['start', 'Left']] },

      { t: 'section', label: 'Style' },
      { k: 'layout', t: 'select', label: 'Layout', value: 'alternating', options: [['alternating', 'Alternating'], ['left', 'Single column']] },
      { k: 'marker', t: 'select', label: 'Marker', value: 'dot', options: [['dot', 'Dot'], ['number', 'Number'], ['ring', 'Ring']] },
      { k: 'reveal', t: 'toggle', label: 'Reveal on scroll', value: true },
      {
        k: 'bgMode', t: 'select', label: 'Background', value: 'page',
        options: CB.BG_MODES, legacy: { key: 'bg', value: 'custom' },
        help: 'Following the scheme is what lets one Light/Dark setting reach this block.'
      },
      { k: 'bg', t: 'color', label: 'Background colour', value: '#ffffff', when: { bgMode: ['custom'] } },
      { k: 'pad', t: 'range', label: 'Vertical padding', min: 0, max: 140, step: 8, unit: 'px', value: 80 }
    ],

    render: function (p, c) {
      var s = c.s;
      var items = (p.items || []).filter(Boolean);
      var alt = p.layout === 'alternating';

      var rows = items.map(function (it, i) {
        return c.dedent(`
          <li class="cb-tl__item">
            <span class="cb-tl__marker" aria-hidden="true">${p.marker === 'number' ? (i + 1) : ''}</span>
            <div class="cb-tl__card">
              ${it.date ? '<p class="cb-tl__date">' + c.esc(it.date) + '</p>' : ''}
              <h3 class="cb-tl__t">${c.esc(it.title)}</h3>
              ${it.text ? '<p class="cb-tl__x">' + c.rich(it.text) + '</p>' : ''}
              ${c.actions([{ text: it.btnText, url: it.btnUrl }], { tight: true })}
            </div>
          </li>`);
      }).join('\n');

      var html = c.dedent(`
        <section class="${c.cls} cb-tl">
          <div class="cb-wrap">
            ${p.title ? '<h2 class="cb-tl__title">' + c.rich(p.title) + '</h2>' : ''}
            <ol class="cb-tl__list">
        ${c.indent(rows, 6)}
            </ol>
            ${c.actions([{ text: p.btnText, url: p.btnUrl }], { align: p.btnAlign === 'start' ? '' : 'center' })}
          </div>
        </section>`);

      var markerCss = {
        dot: `background: var(--cb-brand); box-shadow: 0 0 0 4px color-mix(in srgb, var(--cb-brand) 18%, transparent);`,
        ring: `background: var(--cb-surface); border: 3px solid var(--cb-brand);`,
        number: `background: var(--cb-brand); color: var(--cb-on-brand); font-size: var(--cb-t-small, .85em); font-weight: var(--cb-w-strong, 700);`
      }[p.marker] || '';

      var css = `
        ${s}.cb-tl { background: ${c.bg(p)}; padding-block: ${c.num(p.pad, 80)}px; }
        ${s} .cb-tl__title { font-size: calc(var(--cb-t-title, clamp(26px, 3.6vw, 38px)) * var(--cb-h-scale, 1)); font-weight: var(--cb-w-title, 800); line-height: calc(1.15 + var(--cb-h-leading, 0)); letter-spacing: calc(-.02em + var(--cb-h-track, 0em)); margin-bottom: 44px; ${alt ? 'text-align: center;' : ''} }
        ${s} .cb-tl__list { position: relative; display: flex; flex-direction: column; gap: 34px; }
        ${s} .cb-tl__list::before {
          content: ""; position: absolute; top: 6px; bottom: 6px; width: 2px;
          background: var(--cb-border);
          left: ${alt ? '50%' : '13px'}; translate: ${alt ? '-50% 0' : '0 0'};
        }
        ${s} .cb-tl__item { position: relative; ${alt ? 'width: calc(50% - 34px);' : 'padding-left: 46px;'} }
        ${s} .cb-tl__marker {
          position: absolute; z-index: 1; display: grid; place-items: center;
          width: 28px; height: 28px; border-radius: 50%; top: 2px;
          ${alt ? 'right: -48px;' : 'left: 0;'}
          ${markerCss}
        }
        ${alt ? `
        ${s} .cb-tl__item:nth-child(even) { align-self: flex-end; }
        ${s} .cb-tl__item:nth-child(even) .cb-tl__marker { right: auto; left: -48px; }
        ${s} .cb-tl__item:nth-child(odd) { text-align: right; }
        ${s} .cb-tl__item:nth-child(odd) .cb-tl__x { margin-left: auto; }` : ''}
        ${s} .cb-tl__date { font-size: calc(var(--cb-t-label, .75em) * var(--cb-eyebrow-scale, 1)); font-weight: var(--cb-w-label, 700); letter-spacing: calc(.1em + var(--cb-eyebrow-track, 0em)); text-transform: uppercase; color: var(--cb-brand-ink, var(--cb-brand)); }
        ${s} .cb-tl__t { font-size: var(--cb-t-card, 1.12em); font-weight: var(--cb-w-card, 700); margin-top: 6px; letter-spacing: calc(-.01em + var(--cb-h-track, 0em)); }
        ${s} .cb-tl__x { color: var(--cb-muted); margin-top: 6px; max-width: 46ch; font-size: var(--cb-t-text, .92em); }
        ${p.reveal ? `
        ${s} .cb-tl__item { opacity: 0; transform: translateY(16px); transition: opacity .5s ease, transform .5s ease; }
        ${s} .cb-tl__item[data-in] { opacity: 1; transform: none; }
        @media (prefers-reduced-motion: reduce) { ${s} .cb-tl__item { opacity: 1; transform: none; } }` : ''}
        @media (max-width: 720px) {
          ${s} .cb-tl__list::before { left: 13px; translate: 0 0; }
          ${s} .cb-tl__item, ${s} .cb-tl__item:nth-child(even) {
            width: 100%; align-self: auto; padding-left: 46px; text-align: left;
          }
          ${s} .cb-tl__item:nth-child(odd) { text-align: left; }
          ${s} .cb-tl__marker, ${s} .cb-tl__item:nth-child(even) .cb-tl__marker { left: 0; right: auto; }
          ${s} .cb-tl__item:nth-child(odd) .cb-tl__x { margin-left: 0; }
        }`;

      var js = !p.reveal ? '' : c.wrap(c.cls, `
        var items = Array.prototype.slice.call(root.querySelectorAll(".cb-tl__item"));
        if (!("IntersectionObserver" in window) ||
            (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
          items.forEach(function (i) { i.setAttribute("data-in", "1"); });
          return;
        }
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (e) {
            if (!e.isIntersecting) return;
            io.unobserve(e.target);
            var idx = items.indexOf(e.target);
            setTimeout(function () { e.target.setAttribute("data-in", "1"); }, (idx % 3) * 90);
          });
        }, { threshold: 0.25, rootMargin: "0px 0px -40px 0px" });
        items.forEach(function (i) { io.observe(i); });`);

      return { html: html, css: css, js: js };
    }
  });

  /* --------------------------------------------------------------------- */
  /* Pricing Table                                                          */
  /* --------------------------------------------------------------------- */
  CB.register({
    id: 'pricing',
    name: 'Pricing Table',
    category: CAT,
    icon: '$',
    blurb: 'Plan comparison with a highlighted tier and an optional monthly/annual switch.',
    props: [
      { t: 'section', label: 'Heading' },
      { k: 'title', t: 'text', label: 'Section title', value: 'Simple pricing' },
      { k: 'sub', t: 'textarea', label: 'Section intro', value: 'Every plan includes the full component library.' },

      { t: 'section', label: 'Plans' },
      {
        k: 'items', t: 'list', label: 'Plans', itemLabel: 'name',
        fields: [
          { k: 'name', t: 'text', label: 'Plan name', value: 'Plan' },
          { k: 'price', t: 'text', label: 'Price', value: '29' },
          { k: 'currency', t: 'text', label: 'Currency symbol', value: '$' },
          { k: 'priceYear', t: 'text', label: 'Annual price', value: '', help: 'Used by the billing switch. Leave blank to reuse the monthly price.' },
          { k: 'period', t: 'text', label: 'Period label', value: '/ month' },
          { k: 'blurb', t: 'text', label: 'One-liner', value: '' },
          { k: 'features', t: 'textarea', label: 'Features', value: 'Feature one\nFeature two', help: 'One per line. Prefix with "-" for a struck-through / unavailable item.' },
          { k: 'cta', t: 'text', label: 'Button label', value: 'Choose plan' },
          { k: 'ctaUrl', t: 'url', label: 'Button link', value: '#' },
          { k: 'featured', t: 'toggle', label: 'Highlight this plan', value: false },
          { k: 'badge', t: 'text', label: 'Badge text', value: '' }
        ],
        value: [
          { name: 'Starter', price: '0', currency: '$', priceYear: '0', period: '/ month', blurb: 'For a single site.', features: 'All 46 components\nUnlimited exports\nLight and dark tokens\n-Priority support', cta: 'Start free', ctaUrl: '#', featured: false, badge: '' },
          { name: 'Studio', price: '29', currency: '$', priceYear: '290', period: '/ month', blurb: 'For teams shipping client work.', features: 'Everything in Starter\nSaved brand presets\nShareable project files\nPriority support', cta: 'Choose Studio', ctaUrl: '#', featured: true, badge: 'Most popular' },
          { name: 'Agency', price: '79', currency: '$', priceYear: '790', period: '/ month', blurb: 'For larger design teams.', features: 'Everything in Studio\nCustom component requests\nWhite-label exports\nOnboarding session', cta: 'Talk to us', ctaUrl: '#', featured: false, badge: '' }
        ]
      },

      { t: 'section', label: 'Options' },
      { k: 'toggle', t: 'toggle', label: 'Monthly / annual switch', value: true },
      { k: 'monthLabel', t: 'text', label: 'Monthly label', value: 'Monthly', when: { toggle: [true] } },
      { k: 'yearLabel', t: 'text', label: 'Annual label', value: 'Annual · save 2 months', when: { toggle: [true] } },
      { k: 'yearPeriod', t: 'text', label: 'Annual period label', value: '/ year', when: { toggle: [true] } },

      { t: 'section', label: 'Style' },
      {
        k: 'bgMode', t: 'select', label: 'Background', value: 'band',
        options: CB.BG_MODES, legacy: { key: 'bg', value: 'custom' },
        help: 'Following the scheme is what lets one Light/Dark setting reach this block.'
      },
      { k: 'bg', t: 'color', label: 'Background colour', value: '#f7f4f1', when: { bgMode: ['custom'] } },
      { k: 'pad', t: 'range', label: 'Vertical padding', min: 24, max: 160, step: 8, unit: 'px', value: 80 }
    ],

    render: function (p, c) {
      var s = c.s;
      var items = (p.items || []).filter(Boolean);

      var plans = items.map(function (it) {
        var feats = String(it.features || '').split('\n').map(function (f) { return f.trim(); }).filter(Boolean)
          .map(function (f) {
            var off = f.charAt(0) === '-';
            var text = off ? f.slice(1).trim() : f;
            return '<li class="cb-pr__feat' + (off ? ' is-off' : '') + '"><span class="cb-pr__mark" aria-hidden="true"></span>' +
              '<span>' + c.esc(text) + '</span>' + (off ? '<span class="cb-sr"> (not included)</span>' : '') + '</li>';
          }).join('');

        var yearly = String(it.priceYear || '').trim() || String(it.price || '');
        return c.dedent(`
          <li class="cb-pr__plan${it.featured ? ' is-featured' : ''}">
            ${it.badge ? '<span class="cb-pr__badge">' + c.esc(it.badge) + '</span>' : ''}
            <h3 class="cb-pr__name">${c.esc(it.name)}</h3>
            ${it.blurb ? '<p class="cb-pr__blurb">' + c.esc(it.blurb) + '</p>' : ''}
            <p class="cb-pr__price">
              <span class="cb-pr__cur">${c.esc(it.currency)}</span><span class="cb-pr__amount" data-month="${c.attr(it.price)}" data-year="${c.attr(yearly)}">${c.esc(it.price)}</span><span class="cb-pr__period" data-month="${c.attr(it.period)}" data-year="${c.attr(p.yearPeriod)}">${c.esc(it.period)}</span>
            </p>
            <a class="cb-btn cb-pr__cta" href="${c.url(it.ctaUrl)}">${c.esc(it.cta)}</a>
            <ul class="cb-pr__feats">${feats}</ul>
          </li>`);
      }).join('\n');

      var html = c.dedent(`
        <section class="${c.cls} cb-pr">
          <div class="cb-wrap">
            <header class="cb-pr__head">
              ${p.title ? '<h2 class="cb-pr__title">' + c.rich(p.title) + '</h2>' : ''}
              ${p.sub ? '<p class="cb-pr__sub">' + c.rich(p.sub) + '</p>' : ''}
              ${p.toggle ? `<div class="cb-pr__switch" role="group" aria-label="Billing period">
                <button type="button" class="cb-pr__sw" data-period="month" aria-pressed="true">${c.esc(p.monthLabel)}</button>
                <button type="button" class="cb-pr__sw" data-period="year" aria-pressed="false">${c.esc(p.yearLabel)}</button>
              </div>` : ''}
            </header>
            <ul class="cb-pr__grid">
        ${c.indent(plans, 6)}
            </ul>
          </div>
        </section>`);

      var css = `
        ${s}.cb-pr { background: ${c.bg(p)}; padding-block: ${c.num(p.pad, 88)}px; }
        ${s} .cb-pr__head { text-align: center; max-width: 640px; margin: 0 auto 44px; }
        ${s} .cb-pr__title { font-size: calc(var(--cb-t-title, clamp(26px, 3.6vw, 38px)) * var(--cb-h-scale, 1)); font-weight: var(--cb-w-title, 800); letter-spacing: calc(-.02em + var(--cb-h-track, 0em)); line-height: calc(1.15 + var(--cb-h-leading, 0)); }
        ${s} .cb-pr__sub { color: var(--cb-muted); margin-top: 10px; }
        ${s} .cb-pr__switch {
          display: inline-flex; gap: 4px; margin-top: 24px; padding: 5px;
          background: var(--cb-surface); border: 1px solid var(--cb-border); border-radius: 999px;
        }
        ${s} .cb-pr__sw {
          padding: 9px 18px; border-radius: 999px; font-size: var(--cb-t-small, .85em); font-weight: var(--cb-w-strong, 650);
          color: var(--cb-muted); transition: all .2s ease;
        }
        ${s} .cb-pr__sw[aria-pressed="true"] { background: var(--cb-brand); color: var(--cb-on-brand); }
        ${s} .cb-pr__grid {
          display: grid; gap: 22px; align-items: start;
          grid-template-columns: repeat(${Math.min(items.length || 1, 4)}, minmax(0, 1fr));
        }
        ${s} .cb-pr__plan {
          position: relative; display: flex; flex-direction: column; gap: 12px;
          background: var(--cb-surface); border: 1px solid var(--cb-border);
          border-radius: calc(var(--cb-radius) * 1.2); padding: 30px 26px;
          transition: transform .25s ease, box-shadow .25s ease;
        }
        ${s} .cb-pr__plan:hover { transform: translateY(-4px); box-shadow: 0 24px 50px -34px rgba(20,18,16,.55); }
        ${s} .cb-pr__plan.is-featured {
          border-color: var(--cb-brand-ink, var(--cb-brand)); border-width: 2px;
          box-shadow: 0 24px 60px -32px var(--cb-brand);
        }
        ${s} .cb-pr__badge {
          position: absolute; top: 0; left: 50%; translate: -50% -50%;
          background: var(--cb-brand); color: var(--cb-on-brand);
          font-size: calc(var(--cb-t-label, .75em) * var(--cb-eyebrow-scale, 1)); font-weight: var(--cb-w-label, 700); letter-spacing: calc(.06em + var(--cb-eyebrow-track, 0em)); text-transform: uppercase;
          padding: 5px 13px; border-radius: 999px; white-space: nowrap;
        }
        ${s} .cb-pr__name { font-size: var(--cb-t-card, 1.12em); font-weight: var(--cb-w-card, 700); }
        ${s} .cb-pr__blurb { color: var(--cb-muted); font-size: var(--cb-t-text, .92em); }
        ${s} .cb-pr__price { display: flex; align-items: baseline; gap: 3px; margin-top: 6px; flex-wrap: wrap; }
        ${s} .cb-pr__cur { font-family: var(--cb-h-font, inherit); font-size: 1.3em; font-weight: var(--cb-w-strong, 700); align-self: flex-start; margin-top: .35em; }
        ${s} .cb-pr__amount { font-size: calc(var(--cb-t-num, 2.9em) * var(--cb-h-scale, 1)); font-family: var(--cb-h-font, inherit); font-weight: var(--cb-w-num, 800); letter-spacing: calc(-.03em + var(--cb-h-track, 0em)); line-height: calc(1 + var(--cb-h-leading, 0)); font-variant-numeric: tabular-nums; }
        ${s} .cb-pr__period { color: var(--cb-muted); font-size: var(--cb-t-text, .92em); margin-left: 4px; }
        ${s} .cb-pr__cta {
          margin-top: 10px; width: 100%;
          background: var(--cb-subtle); text-decoration: none;
          border: 1px solid var(--cb-border);
        }
        ${s} .cb-pr__plan.is-featured .cb-pr__cta {
          background: var(--cb-brand); border-color: var(--cb-brand-ink, var(--cb-brand));
          box-shadow: 0 8px 20px -10px var(--cb-brand);
        }
        ${c.pin([s + ' .cb-pr__cta'], 'var(--cb-ink)')}
        ${c.pin([s + ' .cb-pr__plan.is-featured .cb-pr__cta'], 'var(--cb-on-brand)')}
        ${s} .cb-pr__feats { display: flex; flex-direction: column; gap: 10px; margin-top: 14px; padding-top: 18px; border-top: 1px solid var(--cb-border); }
        ${s} .cb-pr__feat { display: flex; align-items: flex-start; gap: 10px; font-size: var(--cb-t-text, .92em); }
        ${s} .cb-pr__mark { position: relative; flex: 0 0 18px; width: 18px; height: 18px; margin-top: 3px; }
        ${s} .cb-pr__mark::after {
          content: ""; position: absolute; left: 6px; top: 2px;
          width: 5px; height: 10px; border: solid var(--cb-brand); border-width: 0 2px 2px 0; rotate: 45deg;
        }
        /* Muted, struck through and marked with a dash, which is three ways of
           saying "not included" already. Fading it as well took the muted grey
           to 2.9:1, below what any text needs to be read. */
        ${s} .cb-pr__feat.is-off { color: var(--cb-muted); }
        ${s} .cb-pr__feat.is-off span:last-of-type { text-decoration: line-through; }
        ${s} .cb-pr__feat.is-off .cb-pr__mark::after {
          border: 0; left: 4px; top: 8px; width: 11px; height: 2px; rotate: 0deg;
          background: currentColor; border-radius: 2px;
        }
        @media (max-width: 900px) { ${s} .cb-pr__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
        @media (max-width: 600px) { ${s} .cb-pr__grid { grid-template-columns: 1fr; } }`;

      var js = !p.toggle ? '' : c.wrap(c.cls, `
        var switches = Array.prototype.slice.call(root.querySelectorAll(".cb-pr__sw"));
        var amounts = Array.prototype.slice.call(root.querySelectorAll(".cb-pr__amount"));
        var periods = Array.prototype.slice.call(root.querySelectorAll(".cb-pr__period"));
        if (!switches.length) return;

        function apply(period) {
          switches.forEach(function (b) {
            b.setAttribute("aria-pressed", b.getAttribute("data-period") === period ? "true" : "false");
          });
          amounts.concat(periods).forEach(function (el) {
            var v = el.getAttribute("data-" + period);
            if (v !== null) el.textContent = v;
          });
        }
        switches.forEach(function (b) {
          b.addEventListener("click", function () { apply(b.getAttribute("data-period")); });
        });`);

      return { html: html, css: css, js: js };
    }
  });

  /* --------------------------------------------------------------------- */
  /* Webinar Library                                                        */
  /* --------------------------------------------------------------------- */

  /* Dates are read from the string parts, never through new Date() — see
     CB.isoDate for why. */
  var niceDate = CB.niceDate;
  function isoDate(v) { var d = CB.isoDate(v); return d ? d.iso : ''; }

  /* Ordered here, at build time, so the exported markup is already in sequence
     and needs no script to stay that way — the same reason nothing else in this
     library sorts in the browser. */
  function byDate(list, mode) {
    if (mode === 'manual') return list.slice();
    return list
      .map(function (it, i) { return { it: it, i: i, k: isoDate(it.date) }; })
      .sort(function (a, b) {
        if (a.k === b.k) return a.i - b.i;   // same day keeps the order you typed
        if (!a.k) return 1;                  // undated sink to the bottom either way
        if (!b.k) return -1;
        return mode === 'old' ? (a.k < b.k ? -1 : 1) : (a.k > b.k ? -1 : 1);
      })
      .map(function (x) { return x.it; });
  }

  CB.register({
    id: 'webinar-grid',
    name: 'Webinar Library',
    category: CAT,
    icon: '⊡',
    blurb: 'An archive of recorded and upcoming sessions, newest first. The order is worked out when the code is generated rather than in the browser, so it survives an editor that strips scripts.',
    props: [
      { t: 'section', label: 'Heading' },
      { k: 'title', t: 'text', label: 'Section title', value: 'Webinars' },
      { k: 'sub', t: 'textarea', label: 'Section intro', value: 'Watch a recorded session, or register for one that has not aired yet.' },
      { k: 'align', t: 'select', label: 'Heading alignment', value: 'left', options: [['left', 'Left'], ['center', 'Center']] },

      { t: 'section', label: 'Webinars' },
      {
        k: 'sort', t: 'select', label: 'Order', value: 'new',
        options: [['new', 'Newest first'], ['old', 'Oldest first'], ['manual', 'Exactly as listed below']],
        help: 'Ordered by the date on each webinar. Ones with no date go last.'
      },
      {
        k: 'feature', t: 'toggle', label: 'Feature the first one', value: true,
        help: 'Gives whichever webinar sorts to the top a wider image and a row of its own.'
      },
      {
        k: 'items', t: 'list', label: 'Webinars', itemLabel: 'title', paste: true,
        fields: [
          { k: 'image', t: 'image', label: 'Thumbnail', value: CB.ph(800, 450, '', '#96694c', '#2b241f') },
          { k: 'alt', t: 'text', label: 'Alt text', value: '' },
          { k: 'label', t: 'text', label: 'Label', value: '', help: 'Small line above the title — “On demand”, “Upcoming”, a product family.' },
          { k: 'title', t: 'text', label: 'Title', value: 'Webinar title' },
          { k: 'date', t: 'date', label: 'Date', value: '', help: 'What the list is ordered by. Free text works too, but only dated ones can sort.' },
          { k: 'text', t: 'textarea', label: 'Summary', value: 'One or two sentences on what the session covers.' },
          { k: 'btnText', t: 'text', label: 'Button label', value: 'Watch now' },
          { k: 'btnUrl', t: 'text', label: 'Button link', value: '#' }
        ],
        value: [
          {
            image: CB.ph(800, 450, '', '#96694c', '#2b241f'), alt: '',
            label: 'On demand', title: 'Sizing conductors for high-density data center builds',
            date: '2026-08-12',
            text: 'Ampacity, derating and conduit fill on projects where the rack layout is still moving.',
            btnText: 'Watch now', btnUrl: '#'
          },
          {
            image: CB.ph(800, 450, '', '#6f4c37', '#141210'), alt: '',
            label: 'On demand', title: 'What changed in the 2026 code cycle',
            date: '2026-06-24',
            text: 'The revisions most likely to affect how you specify and install, with the reasoning behind them.',
            btnText: 'Watch now', btnUrl: '#'
          },
          {
            image: CB.ph(800, 450, '', '#2b241f', '#4a443e'), alt: '',
            label: 'On demand', title: 'Reducing installed cost without cutting corners',
            date: '2026-05-06',
            text: 'Where labour actually goes on a commercial pull, and the decisions that move the number.',
            btnText: 'Watch now', btnUrl: '#'
          },
          {
            image: CB.ph(800, 450, '', '#4a443e', '#96694c'), alt: '',
            label: 'On demand', title: 'Specifying for harsh and wet locations',
            date: '2026-03-18',
            text: 'Jacket compounds, temperature ratings and the failure modes that show up years later.',
            btnText: 'Watch now', btnUrl: '#'
          }
        ]
      },

      { t: 'section', label: 'Layout' },
      { k: 'cols', t: 'range', label: 'Columns (desktop)', min: 2, max: 4, step: 1, value: 3 },
      { k: 'gap', t: 'range', label: 'Gap', min: 8, max: 48, step: 4, unit: 'px', value: 28 },
      { k: 'ratio', t: 'select', label: 'Thumbnail ratio', value: '16/9', options: [['16/9', '16 : 9'], ['4/3', '4 : 3'], ['3/2', '3 : 2'], ['1/1', 'Square'], ['none', 'No thumbnails']] },

      { t: 'section', label: 'Style' },
      { k: 'variant', t: 'select', label: 'Card style', value: 'outline', options: [['elevated', 'Elevated'], ['outline', 'Outlined'], ['flat', 'Flat / borderless']] },
      {
        k: 'bgMode', t: 'select', label: 'Background', value: 'page',
        options: CB.BG_MODES, legacy: { key: 'bg', value: 'custom' },
        help: 'Following the scheme is what lets one Light/Dark setting reach this block.'
      },
      { k: 'bg', t: 'color', label: 'Background colour', value: '#ffffff', when: { bgMode: ['custom'] } },
      { k: 'pad', t: 'range', label: 'Vertical padding', min: 0, max: 140, step: 8, unit: 'px', value: 80 }
    ],

    render: function (p, c) {
      var s = c.s;
      var showImg = p.ratio !== 'none';
      /* A square thumbnail is as tall as it is wide, so the featured one gets a
         narrower column — at the usual half width it would stand taller than
         the copy beside it by a long way — and stays beside its copy on a
         tablet instead of stacking into a full-width square. */
      var square = p.ratio === '1/1';
      var items = byDate((p.items || []).filter(Boolean), p.sort);
      var lead = p.feature && items.length ? items[0] : null;
      var rest = lead ? items.slice(1) : items;

      function dateHtml(it, cls) {
        if (!it.date) return '';
        var iso = isoDate(it.date);
        return '<p class="' + cls + '">' + (iso
          ? '<time datetime="' + c.attr(iso) + '">' + c.esc(niceDate(it.date)) + '</time>'
          : c.esc(String(it.date).trim())) + '</p>';
      }
      function media(it, cls) {
        if (!showImg || !it.image) return '';
        return '<div class="' + cls + '"><img src="' + c.url(it.image) + '" alt="' +
               c.attr(it.alt) + '" loading="lazy" decoding="async"></div>';
      }

      var featureHtml = lead ? c.dedent(`
        <article class="cb-wb__feature">
          ${media(lead, 'cb-wb__featureMedia')}
          <div class="cb-wb__featureBody">
            ${lead.label ? '<span class="cb-wb__label">' + c.esc(lead.label) + '</span>' : ''}
            ${lead.title ? '<h3 class="cb-wb__featureTitle">' + c.rich(lead.title) + '</h3>' : ''}
            ${dateHtml(lead, 'cb-wb__date')}
            ${lead.text ? '<p class="cb-wb__x">' + c.rich(lead.text) + '</p>' : ''}
            ${c.actions([{ text: lead.btnText, url: lead.btnUrl }], { tight: true })}
          </div>
        </article>`) : '';

      var cards = rest.map(function (it) {
        return c.dedent(`
          <li class="cb-wb__card">
            <article class="cb-wb__inner">
              ${media(it, 'cb-wb__media')}
              <div class="cb-wb__body">
                ${it.label ? '<span class="cb-wb__label">' + c.esc(it.label) + '</span>' : ''}
                ${it.title ? '<h3 class="cb-wb__t">' + c.rich(it.title) + '</h3>' : ''}
                ${dateHtml(it, 'cb-wb__date')}
                ${it.text ? '<p class="cb-wb__x">' + c.rich(it.text) + '</p>' : ''}
                ${c.actions([{ text: it.btnText, url: it.btnUrl }], { tight: true })}
              </div>
            </article>
          </li>`);
      }).join('\n');

      var html = c.dedent(`
        <section class="${c.cls} cb-wb">
          <div class="cb-wrap">
            ${(p.title || p.sub) ? `<header class="cb-wb__head">
              ${p.title ? '<h2 class="cb-wb__title">' + c.rich(p.title) + '</h2>' : ''}
              ${p.sub ? '<p class="cb-wb__sub">' + c.rich(p.sub) + '</p>' : ''}
            </header>` : ''}
        ${c.indent(featureHtml, 4)}
            ${rest.length ? `<ul class="cb-wb__grid">
        ${c.indent(cards, 6)}
            </ul>` : ''}
          </div>
        </section>`);

      var variantCss = {
        elevated: `${s} .cb-wb__inner { background: var(--cb-surface); box-shadow: 0 12px 30px -22px rgba(20,18,16,.5); border: 1px solid transparent; }
                   ${s} .cb-wb__feature { background: var(--cb-surface); box-shadow: 0 16px 40px -28px rgba(20,18,16,.5); border: 1px solid transparent; }`,
        outline: `${s} .cb-wb__inner { background: var(--cb-surface); border: 1px solid var(--cb-border); }
                  ${s} .cb-wb__feature { background: var(--cb-surface); border: 1px solid var(--cb-border); }`,
        flat: `${s} .cb-wb__inner { background: transparent; border: 1px solid transparent; }
               ${s} .cb-wb__feature { background: transparent; border: 1px solid transparent; }
               ${s} .cb-wb__body, ${s} .cb-wb__featureBody { padding-inline: 0; }`
      }[p.variant] || '';

      var css = `
        ${s}.cb-wb { background: ${c.bg(p)}; padding-block: ${c.num(p.pad, 80)}px; }
        ${s} .cb-wb__head { margin-bottom: 34px; max-width: 660px; ${p.align === 'center' ? 'margin-inline: auto; text-align: center;' : ''} }
        ${s} .cb-wb__title { font-size: calc(var(--cb-t-title, clamp(26px, 3.6vw, 38px)) * var(--cb-h-scale, 1)); font-weight: var(--cb-w-title, 800); letter-spacing: calc(-.02em + var(--cb-h-track, 0em)); line-height: calc(1.15 + var(--cb-h-leading, 0)); }
        ${s} .cb-wb__sub { color: var(--cb-muted); margin-top: 10px; }

        /* The featured row is two columns rather than a full-bleed banner, so
           the newest session leads without swallowing the fold. */
        ${s} .cb-wb__feature {
          display: grid; grid-template-columns: ${square ? 'minmax(0, .7fr) minmax(0, 1.3fr)' : 'minmax(0, 1.05fr) minmax(0, 1fr)'};
          gap: ${c.num(p.gap, 28)}px; align-items: center; overflow: hidden;
          border-radius: var(--cb-radius); margin-bottom: ${c.num(p.gap, 28)}px;
        }
        ${s} .cb-wb__featureMedia { background: var(--cb-subtle); }
        ${s} .cb-wb__featureMedia img { width: 100%; ${showImg ? 'aspect-ratio: ' + p.ratio + ';' : ''} object-fit: cover; display: block; }
        ${s} .cb-wb__featureBody { display: flex; flex-direction: column; gap: 10px; padding: 26px 26px 26px 4px; }
        ${s} .cb-wb__featureTitle {
          font-size: calc(var(--cb-t-sub, clamp(20px, 2.6vw, 28px)) * var(--cb-h-scale, 1)); font-weight: var(--cb-w-sub, 700);
          line-height: calc(1.25 + var(--cb-h-leading, 0)); letter-spacing: calc(-.015em + var(--cb-h-track, 0em));
        }

        ${s} .cb-wb__grid {
          display: grid; gap: ${c.num(p.gap, 28)}px;
          grid-template-columns: repeat(${c.clamp(c.num(p.cols, 3), 2, 4)}, minmax(0, 1fr));
        }
        ${s} .cb-wb__inner {
          height: 100%; overflow: hidden; display: flex; flex-direction: column;
          border-radius: var(--cb-radius);
          transition: transform .3s cubic-bezier(.2,.7,.3,1), box-shadow .3s ease, border-color .3s ease;
        }
        ${variantCss}
        ${s} .cb-wb__card:hover .cb-wb__inner { transform: translateY(-4px); box-shadow: 0 26px 46px -30px rgba(20,18,16,.45); }
        ${s} .cb-wb__media { overflow: hidden; background: var(--cb-subtle); }
        ${s} .cb-wb__media img {
          width: 100%; ${showImg ? 'aspect-ratio: ' + p.ratio + ';' : ''} object-fit: cover; display: block;
          transition: transform .5s cubic-bezier(.2,.7,.3,1);
        }
        ${s} .cb-wb__card:hover .cb-wb__media img { transform: scale(1.05); }
        ${s} .cb-wb__body { display: flex; flex-direction: column; gap: 9px; padding: 22px; flex: 1 1 auto; }
        ${s} .cb-wb__label {
          align-self: flex-start; font-size: calc(var(--cb-t-label, .75em) * var(--cb-eyebrow-scale, 1)); font-weight: var(--cb-w-label, 700);
          letter-spacing: calc(.1em + var(--cb-eyebrow-track, 0em)); text-transform: uppercase; color: var(--cb-brand-ink, var(--cb-brand));
        }
        ${s} .cb-wb__t {
          font-size: var(--cb-t-card, 1.12em); font-weight: var(--cb-w-card, 700);
          line-height: calc(1.3 + var(--cb-h-leading, 0)); letter-spacing: calc(-.01em + var(--cb-h-track, 0em));
        }
        ${s} .cb-wb__date { color: var(--cb-muted); font-size: var(--cb-t-small, .85em); font-variant-numeric: tabular-nums; }
        ${s} .cb-wb__x { color: var(--cb-muted); font-size: var(--cb-t-text, .92em); }
        /* Buttons pinned to the bottom edge so a row of cards lines up however
           long the summaries run. */
        ${s} .cb-wb__body .cb-actions { margin-top: auto; padding-top: 6px; }

        @media (max-width: 900px) {
          ${square ? '' : `${s} .cb-wb__feature { grid-template-columns: 1fr; }
          ${s} .cb-wb__featureBody { padding: 0 22px 24px; }`}
          ${s} .cb-wb__grid { grid-template-columns: repeat(${Math.min(2, c.clamp(c.num(p.cols, 3), 2, 4))}, minmax(0, 1fr)); }
        }
        @media (max-width: 560px) {
          ${s} .cb-wb__grid { grid-template-columns: 1fr; }
          ${square ? `${s} .cb-wb__feature { grid-template-columns: 1fr; }
          ${s} .cb-wb__featureBody { padding: 0 22px 24px; }` : ''}
        }`;

      return { html: html, css: css, js: '' };
    }
  });

  /* --------------------------------------------------------------------- */
  /* Featured News                                                          */
  /*                                                                        */
  /* The newsroom teaser for a home page, in two layouts from one list.     */
  /* Spotlight shows one story at a time with every headline in a strip     */
  /* beneath it: dots only say how many stories there are, the strip says  */
  /* what they are and goes straight to one. Lead and headlines shows the   */
  /* newest story large with the next few listed beside it, and nothing     */
  /* moves.                                                                 */
  /*                                                                        */
  /* The strip is a radio group and :has() picks the story, so choosing one */
  /* needs no script. Script adds the arrows, swipe, optional rotation and  */
  /* Copy link, and none of them is visible until it runs.                  */
  /* --------------------------------------------------------------------- */

  var NW_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
                   'August', 'September', 'October', 'November', 'December'];
  function nwDate(v, style) {
    var d = CB.isoDate(v);
    if (!d) return String(v || '').trim();
    return (style === 'short' ? CB.MONTHS : NW_MONTHS)[d.m - 1] + ' ' + d.d + ', ' + d.y;
  }

  /* One pattern per network, used twice: here to write the links, and by the
     script, which reads it back from data-pattern to complete a relative
     link. Two copies of a URL format are two chances for them to drift. */
  var NW_NETS = [
    ['linkedin', 'LinkedIn', 'https://www.linkedin.com/sharing/share-offsite/?url={u}'],
    ['facebook', 'Facebook', 'https://www.facebook.com/sharer/sharer.php?u={u}'],
    ['x', 'X', 'https://x.com/intent/post?url={u}&text={t}'],
    ['email', 'email', 'mailto:?subject={t}&body={u}']
  ];
  function nwFill(pattern, u, t) {
    return pattern.replace('{u}', encodeURIComponent(u)).replace('{t}', encodeURIComponent(t));
  }

  function nwSvg(body, stroke) {
    return '<svg class="cb-nw__ico" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"' +
      (stroke ? ' fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"'
              : ' fill="currentColor"') + '>' + body + '</svg>';
  }
  var NW_ICON = {
    linkedin: nwSvg('<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.6h.06c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.67 4.8 6.13V21h-4v-5c0-1.2-.02-2.73-1.66-2.73-1.67 0-1.92 1.3-1.92 2.64V21h-4z"/>'),
    facebook: nwSvg('<path d="M14 21v-7.5h2.6l.4-3h-3V8.7c0-.86.25-1.5 1.5-1.5h1.6V4.52A21 21 0 0 0 14.77 4.4C12.6 4.4 11 5.77 11 8.3v2.2H8.4v3H11V21z"/>'),
    x: nwSvg('<path transform="translate(2.4 2.4) scale(.8)" d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.59-6.64 7.59H.47l8.6-9.83L0 1.15h7.6l5.24 6.93zM17.6 20.64h2.04L6.49 3.24H4.3z"/>'),
    email: nwSvg('<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/>', true),
    copy: nwSvg('<path d="M10 14a4.2 4.2 0 0 0 6 0l3-3a4.2 4.2 0 0 0-6-6l-1 1"/><path d="M14 10a4.2 4.2 0 0 0-6 0l-3 3a4.2 4.2 0 0 0 6 6l1-1"/>', true),
    next: nwSvg('<path d="M5 12h14M13 6l6 6-6 6"/>', true),
    prev: nwSvg('<path d="M19 12H5M11 6l-6 6 6 6"/>', true),
    out: nwSvg('<path d="M7 17 17 7M9 7h8v8"/>', true),
    pause: nwSvg('<rect x="6.5" y="5" width="3.5" height="14" rx="1"/><rect x="14" y="5" width="3.5" height="14" rx="1"/>'),
    play: nwSvg('<path d="M8 5.5v13l11-6.5z"/>')
  };

  CB.register({
    id: 'news',
    name: 'Featured News',
    category: CAT,
    icon: '❏',
    blurb: 'Newsroom stories for a home page: one at a time with every headline in a strip beneath it, or the newest large with the next few beside it. Newest first, with share links. Choosing a story needs no JavaScript.',
    props: [
      { t: 'section', label: 'Heading' },
      { k: 'eyebrow', t: 'text', label: 'Eyebrow', value: 'Newsroom' },
      { k: 'title', t: 'text', label: 'Section title', value: 'Featured news' },
      { k: 'sub', t: 'textarea', label: 'Section intro', value: '' },
      { k: 'allText', t: 'text', label: 'Link to all news', value: 'All news', help: 'Sits at the top right. Leave empty for no link.' },
      { k: 'allUrl', t: 'text', label: 'All news address', value: '#' },
      {
        k: 'readText', t: 'text', label: 'Read label', value: 'Read the story',
        help: 'Under each story. The whole story is one link, so this only says so; it is not a second stop for the Tab key.'
      },
      { k: 'moreText', t: 'text', label: 'Label over the list', value: 'More news', when: { layout: ['lead'] } },

      { t: 'section', label: 'Stories' },
      {
        k: 'items', t: 'list', label: 'Stories', itemLabel: 'title', paste: true,
        fields: [
          { k: 'title', t: 'text', label: 'Headline', value: 'Headline' },
          { k: 'url', t: 'text', label: 'Link to the story', value: '#' },
          { k: 'date', t: 'date', label: 'Date', value: '', help: 'What the stories are ordered by. Free text works too, but only dated stories can sort.' },
          { k: 'category', t: 'text', label: 'Category', value: '', help: 'A word or two over the headline: Leadership, Community, Products.' },
          { k: 'text', t: 'textarea', label: 'Summary', value: '' },
          { k: 'image', t: 'image', label: 'Image', value: CB.ph(1200, 800, '', '#96694c', '#2b241f') },
          { k: 'alt', t: 'text', label: 'Image alt text', value: '', help: 'Leave empty when the image only illustrates the headline.' },
          {
            k: 'focal', t: 'select', label: 'Image focus', value: 'center',
            options: [['center', 'Center'], ['top', 'Top'], ['bottom', 'Bottom'], ['left', 'Left'], ['right', 'Right']],
            help: 'The part of the photo kept in frame when it is cropped. Top keeps the faces in a portrait.'
          },
          {
            k: 'external', t: 'toggle', label: 'Opens on another site', value: false,
            help: 'For coverage in another publication. Opens in a new tab, and says so to a screen reader.'
          }
        ],
        value: [
          {
            title: 'Training center adds hands-on courses for contractors', url: '#', date: '2026-11-17', category: 'Company news',
            text: 'Weekly sessions on pulling, terminating and the code changes most likely to come up at an inspection.',
            image: CB.ph(1200, 800, '', '#96694c', '#2b241f'), alt: '', focal: 'center', external: false
          },
          {
            title: 'Reel returns made simpler: one pickup for every empty', url: '#', date: '2026-10-30', category: 'Sustainability',
            text: 'One request now collects returnable reels from any jobsite, whichever branch they shipped from.',
            image: CB.ph(1200, 800, '', '#6f4c37', '#141210'), alt: '', focal: 'center', external: false
          },
          {
            title: 'A lighter armored cable for long commercial runs', url: '#', date: '2026-10-08', category: 'Products',
            text: 'Less weight on the reel and in the tray, with the same protection and the same fittings.',
            image: CB.ph(1200, 800, '', '#4a443e', '#96694c'), alt: '', focal: 'center', external: false
          },
          {
            title: 'Volunteers rebuild a community center in a weekend', url: '#', date: '2026-09-22', category: 'Community',
            text: 'More than a hundred volunteers rewired, painted and reopened a neighborhood center in two days.',
            image: CB.ph(1200, 800, '', '#2b241f', '#6f4c37'), alt: '', focal: 'center', external: false
          }
        ]
      },
      {
        k: 'sort', t: 'select', label: 'Order', value: 'new', options: [['new', 'Newest first'], ['manual', 'Exactly as listed']],
        help: 'Sorted when the code is generated, so the order holds where scripts are stripped. Undated stories go last.'
      },
      {
        k: 'count', t: 'range', label: 'Stories shown', min: 1, max: 8, step: 1, value: 4,
        help: 'The first ones in order are shown and the rest wait in the list, so older stories need not be deleted.'
      },

      { t: 'section', label: 'Layout' },
      {
        k: 'layout', t: 'select', label: 'Layout', value: 'spotlight',
        options: [['spotlight', 'Spotlight: one story at a time'], ['lead', 'Lead story and headlines']]
      },
      { k: 'side', t: 'select', label: 'Image side', value: 'left', options: [['left', 'Left'], ['right', 'Right']], when: { layout: ['spotlight'] } },
      { k: 'ratio', t: 'select', label: 'Image ratio', value: '3/2', options: [['3/2', '3 : 2'], ['4/3', '4 : 3'], ['16/9', '16 : 9'], ['1/1', 'Square']] },
      { k: 'variant', t: 'select', label: 'Style', value: 'open', options: [['open', 'Open, on the background'], ['card', 'Card, on a panel']] },
      { k: 'thumbs', t: 'toggle', label: 'Thumbnails in the list', value: true, when: { layout: ['lead'] } },

      { t: 'section', label: 'Details' },
      { k: 'showCat', t: 'toggle', label: 'Category', value: true },
      { k: 'showDate', t: 'toggle', label: 'Date', value: true },
      {
        k: 'dateStyle', t: 'select', label: 'Date style', value: 'long', when: { showDate: [true] },
        options: [['long', 'November 17, 2026'], ['short', 'Nov 17, 2026']]
      },
      { k: 'showText', t: 'toggle', label: 'Summary', value: true },
      {
        k: 'readStyle', t: 'select', label: 'Read label', value: 'link',
        options: [['link', 'Text with an arrow'], ['button', 'Button'], ['none', 'None']]
      },

      { t: 'section', label: 'Rotation' },
      {
        k: 'autoplay', t: 'toggle', label: 'Move on by itself', value: false, when: { layout: ['spotlight'] },
        help: 'Off to begin with: a story that moves on while someone reads it is gone. When on, it holds while hovered or focused, ships with a pause button, and stays still for anyone whose device asks for reduced motion.'
      },
      { k: 'interval', t: 'range', label: 'Seconds per story', min: 4, max: 20, step: 1, unit: 's', value: 8, when: { layout: ['spotlight'], autoplay: [true] } },
      { k: 'swipe', t: 'toggle', label: 'Swipe on touch screens', value: true, when: { layout: ['spotlight'] } },

      { t: 'section', label: 'Sharing' },
      { k: 'shareLinkedin', t: 'toggle', label: 'LinkedIn', value: true },
      { k: 'shareFacebook', t: 'toggle', label: 'Facebook', value: true },
      { k: 'shareX', t: 'toggle', label: 'X', value: false },
      { k: 'shareEmail', t: 'toggle', label: 'Email', value: true },
      {
        k: 'shareCopy', t: 'toggle', label: 'Copy link', value: true,
        help: 'Needs JavaScript and an https page, and stays out of sight wherever it would not work.'
      },

      { t: 'section', label: 'Style' },
      {
        k: 'bgMode', t: 'select', label: 'Background', value: 'page',
        options: CB.BG_MODES, legacy: { key: 'bg', value: 'custom' },
        help: 'Following the scheme is what lets one Light/Dark setting reach this block.'
      },
      { k: 'bg', t: 'color', label: 'Background colour', value: '#ffffff', when: { bgMode: ['custom'] } },
      { k: 'pad', t: 'range', label: 'Vertical padding', min: 0, max: 140, step: 8, unit: 'px', value: 80 },

      { t: 'section', label: 'Background graphic', folded: true },
      {
        k: 'decor', t: 'image', label: 'Graphic', value: '',
        help: 'Optional. A logo mark or pattern set faintly behind the right-hand side. Decorative only, so it is hidden from screen readers.'
      },
      { k: 'decorSize', t: 'range', label: 'Size', min: 200, max: 1000, step: 20, unit: 'px', value: 640 },
      { k: 'decorOpacity', t: 'range', label: 'Strength', min: 2, max: 40, step: 1, unit: '%', value: 10 }
    ],

    render: function (p, c) {
      var s = c.s;
      var lead = p.layout === 'lead';
      var card = p.variant === 'card';
      var right = !lead && p.side === 'right';
      var ratio = /^(3\/2|4\/3|16\/9|1\/1)$/.test(p.ratio) ? p.ratio : '3/2';
      var group = 'cb-nw-' + c.cls;

      var list = (p.items || []).filter(function (it) { return it && String(it.title || '').trim(); });
      if (p.sort !== 'manual') {
        list = list.map(function (it, i) { return { it: it, i: i, k: (CB.isoDate(it.date) || {}).iso || '' }; })
          .sort(function (a, b) {
            if (a.k === b.k) return a.i - b.i;   // same day keeps the order typed
            if (!a.k) return 1;                  // undated sink to the bottom
            if (!b.k) return -1;
            return a.k > b.k ? -1 : 1;
          })
          .map(function (x) { return x.it; });
      }
      var items = list.slice(0, c.clamp(Math.round(c.num(p.count, 4)), 1, 8));
      var n = items.length;

      var nets = NW_NETS.filter(function (x) { return p['share' + x[0].charAt(0).toUpperCase() + x[0].slice(1)]; });
      var focus = { top: 'center top', bottom: 'center bottom', left: 'left center', right: 'right center' };

      function plain(v) { return CB.plainMarks(v); }
      function external(it) { return it.external ? ' target="_blank" rel="noopener"' : ''; }

      function meta(it) {
        var cat = p.showCat && it.category ? '<span class="cb-nw__cat">' + c.esc(it.category) + '</span>' : '';
        var d = CB.isoDate(it.date);
        var when = !p.showDate || !String(it.date || '').trim() ? ''
          : d ? '<time class="cb-nw__date" datetime="' + c.attr(d.iso) + '">' + c.esc(nwDate(it.date, p.dateStyle)) + '</time>'
          : '<span class="cb-nw__date">' + c.esc(String(it.date).trim()) + '</span>';
        return cat || when ? '<p class="cb-nw__meta"><span class="cb-nw__metaIn">' + cat + when + '</span></p>' : '';
      }

      function picture(it, cls, alt, eager) {
        if (!it.image) return '';
        return '<div class="' + cls + '"' + (focus[it.focal] ? ' data-focus="' + c.attr(it.focal) + '"' : '') + '>' +
          '<img src="' + c.url(it.image) + '" alt="' + c.attr(alt) + '" loading="' + (eager ? 'eager' : 'lazy') + '" decoding="async"></div>';
      }

      function read(it) {
        if (p.readStyle === 'none' || !p.readText) return '';
        return p.readStyle === 'button'
          ? '<span class="cb-btn cb-btn--primary cb-nw__read" aria-hidden="true">' + c.esc(p.readText) + '</span>'
          : '<span class="cb-nw__read" aria-hidden="true">' + c.esc(p.readText) + (it.external ? NW_ICON.out : NW_ICON.next) + '</span>';
      }

      /* A share link has to carry the story's full address. A link typed in
         full is written straight into the markup and works anywhere. One that
         starts with / is completed by the script from the page it lands on,
         so its row ships hidden: where scripts are stripped there is no
         address to share, and a button that shares a broken one is worse
         than no button. */
      function share(it) {
        if (!nets.length && !p.shareCopy) return '';
        var u = String(it.url || '').trim();
        var full = /^https?:\/\//i.test(u);
        var t = plain(it.title);
        var links = nets.map(function (x) {
          var mail = x[0] === 'email';
          var say = mail ? 'Share by email' : 'Share on ' + x[1];
          return '<a class="cb-nw__sh" href="' + c.attr(nwFill(x[2], u, t)) + '" data-pattern="' + c.attr(x[2]) + '"' +
            (mail ? '' : ' target="_blank" rel="noopener"') + ' title="' + say + '">' + NW_ICON[x[0]] +
            '<span class="cb-sr">' + say + (mail ? '' : ' (opens in a new tab)') + '</span></a>';
        }).join('');
        var copy = p.shareCopy
          ? '<button class="cb-nw__sh cb-nw__copy" type="button" title="Copy link" hidden>' + NW_ICON.copy + '<span class="cb-sr">Copy link</span></button>'
          : '';
        return '<div class="cb-nw__share" role="group" aria-label="Share this story" data-url="' + c.attr(u) +
          '" data-title="' + c.attr(t) + '"' + (full && nets.length ? '' : ' hidden') + '>' +
          '<span class="cb-nw__shareLabel" aria-hidden="true">Share</span>' + links + copy + '</div>';
      }

      function story(it, i, cls) {
        var foot = read(it) + share(it);
        return c.dedent(`
          <article class="${cls}" data-i="${i}">
            ${picture(it, 'cb-nw__media', it.alt, i === 0)}
            <div class="cb-nw__body">
              ${meta(it)}
              <h3 class="cb-nw__t"><a class="cb-nw__link" href="${c.url(it.url)}"${external(it)}>${c.rich(it.title)}${it.external ? '<span class="cb-sr"> (opens in a new tab)</span>' : ''}</a></h3>
              ${p.showText && it.text ? '<p class="cb-nw__x">' + c.rich(it.text) + '</p>' : ''}
              ${foot ? '<div class="cb-nw__foot">' + foot + '</div>' : ''}
            </div>
          </article>`);
      }

      var main;
      if (lead && n) {
        var rest = items.slice(1).map(function (it) {
          return c.dedent(`
            <li class="cb-nw__item">
              ${p.thumbs ? picture(it, 'cb-nw__thumb', '', false) : ''}
              <div class="cb-nw__itemBody">
                ${meta(it)}
                <h3 class="cb-nw__itemT"><a class="cb-nw__link" href="${c.url(it.url)}"${external(it)}>${c.rich(it.title)}${it.external ? '<span class="cb-sr"> (opens in a new tab)</span>' : ''}</a></h3>
              </div>
            </li>`);
        }).join('\n');
        main = c.dedent(`
          <div class="cb-nw__leadGrid${n > 1 ? '' : ' cb-nw__leadGrid--solo'}">
        ${c.indent(story(items[0], 0, 'cb-nw__story cb-nw__lead'), 2)}
            ${n > 1 ? `<div class="cb-nw__more">
              ${p.moreText ? '<p class="cb-nw__moreLabel">' + c.esc(p.moreText) + '</p>' : ''}
              <ul class="cb-nw__list">
        ${c.indent(rest, 8)}
              </ul>
            </div>` : ''}
          </div>`);
      } else {
        var stories = items.map(function (it, i) { return story(it, i, 'cb-nw__story'); }).join('\n');
        var tabs = n > 1 ? items.map(function (it, i) {
          return c.dedent(`
            <label class="cb-nw__tab">
              <input class="cb-nw__radio" type="radio" name="${c.attr(group)}" data-i="${i}" data-title="${c.attr(plain(it.title))}"${i === 0 ? ' checked' : ''}>
              <span class="cb-nw__bar" aria-hidden="true"></span>
              ${p.showDate && CB.isoDate(it.date) ? '<span class="cb-nw__tabDate">' + c.esc(nwDate(it.date, 'short')) + '</span>' : ''}
              <span class="cb-nw__tabT">${c.esc(plain(it.title))}</span>
            </label>`);
        }).join('\n') : '';
        main = c.dedent(`
          <div class="cb-nw__stage">
        ${c.indent(stories, 2)}
          </div>
          ${tabs ? `<fieldset class="cb-nw__tabs">
            <legend class="cb-sr">Choose a story</legend>
        ${c.indent(tabs, 4)}
          </fieldset>` : ''}`);
      }

      var all = p.allText ? '<a class="cb-nw__all" href="' + c.url(p.allUrl) + '">' + c.esc(p.allText) + NW_ICON.next + '</a>' : '';
      var nav = !lead && n > 1 ? c.dedent(`
        <div class="cb-nw__nav" hidden>
          ${p.autoplay ? '<button class="cb-nw__btn cb-nw__pause" type="button" aria-pressed="false" title="Pause rotation" hidden>' + NW_ICON.pause + NW_ICON.play + '<span class="cb-sr">Pause rotation</span></button>' : ''}
          <button class="cb-nw__btn cb-nw__prev" type="button" title="Previous story">${NW_ICON.prev}<span class="cb-sr">Previous story</span></button>
          <span class="cb-nw__count" aria-hidden="true"><span class="cb-nw__now">1</span> / ${n}</span>
          <button class="cb-nw__btn cb-nw__next" type="button" title="Next story">${NW_ICON.next}<span class="cb-sr">Next story</span></button>
        </div>`) : '';
      var heading = p.eyebrow || p.title || p.sub;

      var html = c.dedent(`
        <section class="${c.cls} cb-nw${lead ? ' cb-nw--lead' : ''}${card ? ' cb-nw--card' : ''}">
          ${p.decor ? '<span class="cb-nw__decor" aria-hidden="true"></span>' : ''}
          <div class="cb-wrap">
            ${(heading || all || nav) ? `<header class="cb-nw__head">
              ${heading ? `<div class="cb-nw__heading">
                ${p.eyebrow ? '<p class="cb-nw__eyebrow">' + c.esc(p.eyebrow) + '</p>' : ''}
                ${p.title ? '<h2 class="cb-nw__title">' + c.rich(p.title) + '</h2>' : ''}
                ${p.sub ? '<p class="cb-nw__sub">' + c.rich(p.sub) + '</p>' : ''}
              </div>` : ''}
              ${(all || nav) ? `<div class="cb-nw__tools">
        ${c.indent(nav, 8)}
                ${all}
              </div>` : ''}
            </header>` : ''}
        ${c.indent(main || '', 4)}
            <p class="cb-sr cb-nw__live" aria-live="polite"></p>
          </div>
        </section>`);

      /* The checked radio picks the story. Every story sits in the same grid
         cell, so the stage is as tall as the tallest one and the page below
         does not jump as they change; visibility, not display, so the fade
         can run and the hidden ones still leave the tab order. */
      var picks = lead ? '' : items.map(function (it, i) {
        return `${s}:has(.cb-nw__radio[data-i="${i}"]:checked) .cb-nw__stage > .cb-nw__story[data-i="${i}"]`;
      }).join(',\n        ');
      var pickImgs = lead ? '' : items.map(function (it, i) {
        return `${s}:has(.cb-nw__radio[data-i="${i}"]:checked) .cb-nw__stage > .cb-nw__story[data-i="${i}"] .cb-nw__media img`;
      }).join(',\n        ');
      var interval = c.clamp(c.num(p.interval, 8), 4, 20);

      var css = `
        ${s}.cb-nw {
          position: relative; isolation: isolate; overflow: clip;
          background: ${c.bg(p)}; padding-block: ${c.num(p.pad, 80)}px;
          --cb-nw-t: ${interval}s;
        }
        ${p.decor ? `${s} .cb-nw__decor {
          position: absolute; z-index: -1; top: 50%; right: 0; pointer-events: none;
          width: ${c.clamp(c.num(p.decorSize, 640), 200, 1000)}px; max-width: 90%; aspect-ratio: 1;
          translate: 24% -50%; opacity: ${c.clamp(c.num(p.decorOpacity, 10), 2, 40) / 100};
          background: url("${c.url(p.decor)}") center / contain no-repeat;
        }` : ''}

        ${s} .cb-nw__head {
          display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between;
          gap: 18px 40px; margin-bottom: clamp(26px, 3.6vw, 42px);
        }
        ${s} .cb-nw__heading { max-width: 660px; }
        ${s} .cb-nw__eyebrow {
          font-size: calc(var(--cb-t-label, .75em) * var(--cb-eyebrow-scale, 1)); font-weight: var(--cb-w-label, 700);
          letter-spacing: calc(.12em + var(--cb-eyebrow-track, 0em)); text-transform: uppercase;
          color: var(--cb-brand-ink, var(--cb-brand)); margin-bottom: 12px;
        }
        ${s} .cb-nw__title {
          font-size: calc(var(--cb-t-title, clamp(26px, 3.6vw, 38px)) * var(--cb-h-scale, 1)); font-weight: var(--cb-w-title, 800);
          line-height: calc(1.15 + var(--cb-h-leading, 0)); letter-spacing: calc(-.02em + var(--cb-h-track, 0em));
          text-wrap: balance;
        }
        ${s} .cb-nw__sub { margin-top: 10px; color: var(--cb-muted); }
        ${s} .cb-nw__tools { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 28px; }
        ${s} .cb-nw__all {
          display: inline-flex; align-items: center; gap: 8px; padding-block: 10px;
          font-weight: var(--cb-w-strong, 600); color: var(--cb-brand-ink, var(--cb-brand)); text-decoration: none;
        }
        ${s} .cb-nw__all:hover { text-decoration: underline; text-underline-offset: .2em; }
        ${s} .cb-nw__ico { flex: none; display: block; }
        ${s} .cb-nw__all .cb-nw__ico, ${s} .cb-nw__read .cb-nw__ico { transition: translate .25s ease; }
        ${s} .cb-nw__all:hover .cb-nw__ico { translate: 3px 0; }

        ${s} .cb-nw__nav { display: flex; align-items: center; gap: 8px; }
        /* Each of these sets a display that outranks the hidden attribute, so
           the hiding is restated or the script's controls show before it runs. */
        ${s} .cb-nw__nav[hidden], ${s} .cb-nw__btn[hidden], ${s} .cb-nw__share[hidden], ${s} .cb-nw__sh[hidden] { display: none; }
        ${s} .cb-nw__btn {
          display: inline-grid; place-items: center; width: 44px; height: 44px; padding: 0; margin: 0;
          border-radius: 50%; border: 1px solid var(--cb-border); background: var(--cb-surface); color: var(--cb-ink);
          cursor: pointer; transition: border-color .2s ease, color .2s ease;
        }
        ${s} .cb-nw__btn .cb-nw__ico { width: 18px; height: 18px; }
        ${s} .cb-nw__btn:hover { border-color: var(--cb-brand); color: var(--cb-brand-ink, var(--cb-brand)); }
        ${s} .cb-nw__pause .cb-nw__ico + .cb-nw__ico,
        ${s} .cb-nw__pause[aria-pressed="true"] .cb-nw__ico { display: none; }
        ${s} .cb-nw__pause[aria-pressed="true"] .cb-nw__ico + .cb-nw__ico { display: block; }
        ${s} .cb-nw__count {
          min-width: 3.6em; text-align: center; font-size: var(--cb-t-small, .85em); font-weight: var(--cb-w-strong, 600);
          color: var(--cb-muted); font-variant-numeric: tabular-nums;
        }
        ${s} .cb-nw__btn:focus-visible, ${s} .cb-nw__sh:focus-visible, ${s} .cb-nw__all:focus-visible {
          outline: 2px solid var(--cb-brand-ink, var(--cb-brand)); outline-offset: 3px;
        }

        ${s} .cb-nw__story {
          position: relative; display: grid; align-items: center; gap: clamp(24px, 4.5vw, 64px);
          grid-template-columns: ${right ? 'minmax(0, 1fr) minmax(0, 1.15fr)' : 'minmax(0, 1.15fr) minmax(0, 1fr)'};
        }
        ${right ? `${s} .cb-nw__story > .cb-nw__media { order: 2; }` : ''}
        ${s} .cb-nw__media, ${s} .cb-nw__thumb { position: relative; overflow: hidden; background: var(--cb-subtle); }
        ${s} .cb-nw__media { aspect-ratio: ${ratio}; border-radius: calc(var(--cb-radius) * 1.2); }
        ${s} .cb-nw__media img, ${s} .cb-nw__thumb img {
          position: absolute; inset: 0; width: 100%; height: 100%; max-width: none; object-fit: cover;
          transition: scale .8s cubic-bezier(.2,.7,.3,1);
        }
        ${s} [data-focus="top"] img { object-position: center top; }
        ${s} [data-focus="bottom"] img { object-position: center bottom; }
        ${s} [data-focus="left"] img { object-position: left center; }
        ${s} [data-focus="right"] img { object-position: right center; }

        ${s} .cb-nw__body { display: flex; flex-direction: column; align-items: flex-start; gap: 14px; min-width: 0; }
        /* The dot between category and date sits in the gap before the date.
           When the date wraps to a line of its own, that gap is pulled outside
           the line by the negative margin and clipped, so no line starts with
           a stray dot. */
        ${s} .cb-nw__meta { overflow: hidden; line-height: 1.4; }
        ${s} .cb-nw__metaIn { display: flex; flex-wrap: wrap; align-items: center; margin-left: -25px; }
        ${s} .cb-nw__metaIn > * { position: relative; margin-left: 25px; }
        ${s} .cb-nw__cat {
          font-size: calc(var(--cb-t-label, .75em) * var(--cb-eyebrow-scale, 1)); font-weight: var(--cb-w-label, 700);
          letter-spacing: calc(.12em + var(--cb-eyebrow-track, 0em)); text-transform: uppercase;
          color: var(--cb-brand-ink, var(--cb-brand));
        }
        ${s} .cb-nw__date { font-size: var(--cb-t-small, .85em); color: var(--cb-muted); font-variant-numeric: tabular-nums; }
        ${s} .cb-nw__cat + .cb-nw__date::before {
          content: ""; position: absolute; left: -14.5px; top: 50%; width: 4px; height: 4px; margin-top: -2px;
          border-radius: 50%; background: currentColor;
        }
        ${s} .cb-nw__t {
          font-size: calc(var(--cb-t-sub, clamp(20px, 2.6vw, 28px)) * var(--cb-h-scale, 1)); font-weight: var(--cb-w-sub, 700);
          line-height: calc(1.2 + var(--cb-h-leading, 0)); letter-spacing: calc(-.015em + var(--cb-h-track, 0em));
          text-wrap: balance;
        }
        /* One link per story, stretched over all of it by its ::after, so the
           photo and the read label are targets without being second links. */
        ${s} .cb-nw__link { color: inherit; text-decoration: none; }
        ${s} .cb-nw__link::after { content: ""; position: absolute; inset: 0; z-index: 1; }
        ${s} .cb-nw__story:hover .cb-nw__link, ${s} .cb-nw__item:hover .cb-nw__link {
          text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: .14em;
        }
        ${s} .cb-nw__link:focus-visible { outline: 2px solid var(--cb-brand-ink, var(--cb-brand)); outline-offset: 3px; }
        @supports selector(:has(*)) {
          ${s} .cb-nw__link:focus-visible { outline: none; }
          ${s} .cb-nw__story:has(.cb-nw__link:focus-visible), ${s} .cb-nw__item:has(.cb-nw__link:focus-visible) {
            outline: 3px solid var(--cb-brand-ink, var(--cb-brand)); outline-offset: 6px;
            border-radius: calc(var(--cb-radius) * 1.2);
          }
        }
        ${s} .cb-nw__x { color: var(--cb-muted); max-width: 62ch; }
        ${s} .cb-nw__foot {
          display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px 24px;
          align-self: stretch; margin-top: 6px; padding-top: 18px; border-top: 1px solid var(--cb-border);
        }
        ${s} .cb-nw__read { display: inline-flex; align-items: center; gap: 8px; font-weight: var(--cb-w-strong, 600); color: var(--cb-brand-ink, var(--cb-brand)); }
        ${s} .cb-nw__read.cb-btn { margin: 0; }
        ${s} .cb-nw__story:hover .cb-nw__read .cb-nw__ico { translate: 4px 0; }
        ${s} .cb-nw__share { position: relative; z-index: 2; display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
        ${s} .cb-nw__shareLabel {
          margin-right: 4px; font-size: var(--cb-t-label, .75em); font-weight: var(--cb-w-label, 700); letter-spacing: .12em; text-transform: uppercase; color: var(--cb-muted);
        }
        ${s} .cb-nw__sh {
          display: inline-grid; place-items: center; width: 38px; height: 38px; padding: 0; margin: 0;
          border-radius: 50%; border: 1px solid var(--cb-border); background: transparent; color: var(--cb-ink);
          cursor: pointer; text-decoration: none; transition: background-color .2s ease, border-color .2s ease, color .2s ease;
        }
        ${s} .cb-nw__sh:hover, ${s} .cb-nw__sh.is-done { background: var(--cb-brand); border-color: var(--cb-brand); color: var(--cb-on-brand, #fff); }

        ${lead ? `
        ${s} .cb-nw__leadGrid {
          display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
          gap: clamp(28px, 4.5vw, 64px); align-items: start;
        }
        ${s} .cb-nw__leadGrid--solo { grid-template-columns: minmax(0, 1fr); max-width: 860px; }
        ${s} .cb-nw__lead { display: flex; flex-direction: column; align-items: stretch; gap: 22px; }
        ${s} .cb-nw__lead:hover .cb-nw__media img, ${s} .cb-nw__item:hover .cb-nw__thumb img { scale: 1.04; }
        ${s} .cb-nw__moreLabel {
          padding-bottom: 14px; border-bottom: 2px solid var(--cb-brand);
          font-size: calc(var(--cb-t-label, .75em) * var(--cb-eyebrow-scale, 1)); font-weight: var(--cb-w-label, 700);
          letter-spacing: calc(.12em + var(--cb-eyebrow-track, 0em)); text-transform: uppercase;
        }
        ${s} .cb-nw__list { display: grid; margin: 0; padding: 0; list-style: none; }
        ${s} .cb-nw__item {
          position: relative; display: grid; gap: 18px; align-items: center; padding-block: 18px;
          grid-template-columns: ${p.thumbs ? '112px minmax(0, 1fr)' : 'minmax(0, 1fr)'};
          border-bottom: 1px solid var(--cb-border);
        }
        ${s} .cb-nw__thumb { aspect-ratio: 4 / 3; border-radius: calc(var(--cb-radius) * .7); }
        ${s} .cb-nw__itemBody { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
        ${s} .cb-nw__itemT {
          font-size: var(--cb-t-card, 1.12em); font-weight: var(--cb-w-card, 700);
          line-height: calc(1.3 + var(--cb-h-leading, 0)); letter-spacing: calc(-.01em + var(--cb-h-track, 0em));
        }
        ${card ? `${s} .cb-nw__lead {
          gap: 0; overflow: hidden; background: var(--cb-surface); border: 1px solid var(--cb-border);
          border-radius: calc(var(--cb-radius) * 1.4); box-shadow: 0 30px 60px -44px rgba(20,18,16,.5);
        }
        ${s} .cb-nw__lead > .cb-nw__media { border-radius: 0; }
        ${s} .cb-nw__lead > .cb-nw__body { padding: 24px 28px 28px; }` : ''}
        ` : `
        ${s} .cb-nw__stage { display: grid;${p.swipe ? ' touch-action: pan-y;' : ''} }
        ${s} .cb-nw__stage > .cb-nw__story {
          grid-area: 1 / 1; visibility: hidden; opacity: 0;
          transition: opacity .5s ease, visibility 0s linear .5s;
        }
        ${s} .cb-nw__stage > .cb-nw__story .cb-nw__media img { scale: 1.06; transition-duration: 1.4s; }
        ${picks ? picks + ',' : ''}
        ${s}:not(:has(.cb-nw__radio:checked)) .cb-nw__stage > .cb-nw__story[data-i="0"] {
          visibility: visible; opacity: 1; transition-delay: 0s;
        }
        ${pickImgs ? pickImgs + ',' : ''}
        ${s}:not(:has(.cb-nw__radio:checked)) .cb-nw__stage > .cb-nw__story[data-i="0"] .cb-nw__media img { scale: 1; }
        ${card ? `${s} .cb-nw__stage > .cb-nw__story {
          gap: 0; align-items: stretch; overflow: hidden; background: var(--cb-surface); border: 1px solid var(--cb-border);
          border-radius: calc(var(--cb-radius) * 1.4); box-shadow: 0 30px 60px -44px rgba(20,18,16,.5);
        }
        ${s} .cb-nw__stage > .cb-nw__story > .cb-nw__media { border-radius: 0; align-self: stretch; }
        ${s} .cb-nw__stage > .cb-nw__story > .cb-nw__body { justify-content: center; padding: clamp(24px, 4vw, 52px); }` : ''}

        ${s} .cb-nw__tabs {
          display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: 24px;
          margin: clamp(28px, 4vw, 44px) 0 0; padding: 0; border: 0; min-inline-size: 0;
        }
        /* Labels left behind by an editor that strips inputs would do nothing. */
        ${s}:not(:has(.cb-nw__radio)) .cb-nw__tabs { display: none; }
        ${s} .cb-nw__tab {
          position: relative; display: flex; flex-direction: column; gap: 6px; min-width: 0; padding-top: 18px;
          color: var(--cb-muted); cursor: pointer; transition: color .2s ease;
        }
        ${s} .cb-nw__tab:hover, ${s} .cb-nw__tab:has(.cb-nw__radio:checked) { color: var(--cb-ink); }
        ${s} .cb-nw__radio { position: absolute; opacity: 0; width: 1px; height: 1px; margin: 0; pointer-events: none; }
        ${s} .cb-nw__tab:has(.cb-nw__radio:focus-visible) {
          outline: 2px solid var(--cb-brand-ink, var(--cb-brand)); outline-offset: 6px; border-radius: calc(var(--cb-radius) * .3);
        }
        ${s} .cb-nw__bar {
          position: absolute; top: 0; left: 0; right: 0; height: 3px; overflow: hidden;
          border-radius: 999px; background: var(--cb-border);
        }
        ${s} .cb-nw__bar::after {
          content: ""; position: absolute; inset: 0; background: var(--cb-brand);
          transform: scaleX(0); transform-origin: left center; transition: transform .45s cubic-bezier(.2,.7,.3,1);
        }
        ${s} .cb-nw__tab:has(.cb-nw__radio:checked) .cb-nw__bar::after,
        ${s}:not(:has(.cb-nw__radio:checked)) .cb-nw__tab:first-of-type .cb-nw__bar::after { transform: scaleX(1); }
        ${s} .cb-nw__tabDate { font-size: var(--cb-t-label, .75em); font-weight: var(--cb-w-label, 700); letter-spacing: .06em; text-transform: uppercase; font-variant-numeric: tabular-nums; }
        ${s} .cb-nw__tabT {
          font-size: var(--cb-t-text, .92em); font-weight: var(--cb-w-strong, 600); line-height: 1.4;
          display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden;
        }
        ${p.autoplay ? `/* The bar under the current headline fills over the story's time and
           the script moves on when it ends, so holding the animation holds the
           rotation, with the time left kept rather than started over. The
           hold travels as a variable: the animation shorthand resets the play
           state, and the rule that sets it is the more specific one. */
        ${s}.is-auto .cb-nw__tab:has(.cb-nw__radio:checked) .cb-nw__bar::after {
          transition: none; animation: cb-nw-fill var(--cb-nw-t, 8s) linear both var(--cb-nw-play, running);
        }
        ${s}.is-auto:hover, ${s}.is-auto:focus-within, ${s}.is-paused { --cb-nw-play: paused; }
        @keyframes cb-nw-fill { from { transform: scaleX(0); } to { transform: scaleX(1); } }` : ''}

        /* Without :has() nothing can pick a story, so every story is listed. */
        @supports not selector(:has(*)) {
          ${s} .cb-nw__stage { gap: 56px; }
          ${s} .cb-nw__stage > .cb-nw__story { grid-area: auto; visibility: visible; opacity: 1; }
          ${s} .cb-nw__stage > .cb-nw__story .cb-nw__media img { scale: 1; }
          ${s} .cb-nw__tabs { display: none; }
        }`}

        @media (max-width: 860px) {
          ${lead ? '' : s + ' .cb-nw__tools { flex: 1 1 100%; justify-content: space-between; }'}
          ${s} .cb-nw__story, ${s} .cb-nw__leadGrid { grid-template-columns: minmax(0, 1fr); }
          ${card ? '' : s + ' .cb-nw__story { gap: 22px; }'}
          ${s} .cb-nw__story > .cb-nw__media { order: 0; }
          ${card && !lead ? `${s} .cb-nw__stage > .cb-nw__story > .cb-nw__body { padding: 24px; }` : ''}
          ${lead ? '' : `/* Headlines would be a word or two wide here, so the strip keeps only
             its bars; each label keeps its words for a screen reader. */
          ${s} .cb-nw__tabs { gap: 8px; }
          ${s} .cb-nw__tab { justify-content: center; height: 32px; padding-top: 0; }
          ${s} .cb-nw__bar { top: calc(50% - 2px); height: 4px; }
          ${s} .cb-nw__tabDate, ${s} .cb-nw__tabT {
            position: absolute; width: 1px; height: 1px; overflow: hidden;
            clip: rect(0 0 0 0); clip-path: inset(50%); white-space: nowrap;
          }`}
        }
        @media (max-width: 520px) {
          ${s} .cb-nw__item { grid-template-columns: ${p.thumbs ? '88px minmax(0, 1fr)' : 'minmax(0, 1fr)'}; gap: 14px; }
        }`;

      var js = c.wrap(c.cls, `
        var radios = Array.prototype.slice.call(root.querySelectorAll(".cb-nw__radio"));
        var live = root.querySelector(".cb-nw__live");
        /* Radio groups are document-wide, so a second copy of this block gets
           a group of its own or the two would share one selection. By the time
           this runs the copies have already shared one, and the later copy's
           first story took the selection from the earlier one, so each copy
           also takes its own back. */
        if (copy > 0) radios.forEach(function (r) { r.name = r.name + "-" + copy; });
        if (radios.length && !radios.some(function (r) { return r.checked; })) radios[0].checked = true;

        /* Share links: a story link that is not a full address is completed
           against the page's own and the row shown, and Copy link appears only
           where the clipboard can be written. */
        Array.prototype.forEach.call(root.querySelectorAll(".cb-nw__share"), function (row) {
          var abs = "";
          try { abs = new URL(row.getAttribute("data-url") || "", document.baseURI).href; } catch (e) { abs = ""; }
          if (!/^https?:/.test(abs)) return;
          var title = row.getAttribute("data-title") || "";
          var nets = row.querySelectorAll("[data-pattern]");
          Array.prototype.forEach.call(nets, function (a) {
            a.href = a.getAttribute("data-pattern").replace("{u}", encodeURIComponent(abs)).replace("{t}", encodeURIComponent(title));
          });
          if (nets.length) row.hidden = false;
          var btn = row.querySelector(".cb-nw__copy");
          if (!btn || !navigator.clipboard || !window.isSecureContext) return;
          var label = btn.querySelector(".cb-sr");
          btn.hidden = false;
          row.hidden = false;
          btn.addEventListener("click", function () {
            navigator.clipboard.writeText(abs).then(function () {
              btn.classList.add("is-done");
              btn.title = "Link copied";
              if (label) label.textContent = "Link copied";
              if (live) live.textContent = "Link copied";
              setTimeout(function () {
                btn.classList.remove("is-done");
                btn.title = "Copy link";
                if (label) label.textContent = "Copy link";
              }, 2000);
            }, function () {});
          });
        });

        var stage = root.querySelector(".cb-nw__stage");
        var n = radios.length;
        if (!stage || n < 2 || !(window.CSS && CSS.supports && CSS.supports("selector(:has(*))"))) return;
        var nav = root.querySelector(".cb-nw__nav");
        var now = root.querySelector(".cb-nw__now");
        function cur() {
          for (var i = 0; i < n; i++) if (radios[i].checked) return i;
          return 0;
        }
        function sync() { if (now) now.textContent = String(cur() + 1); }
        function show(i, say) {
          i = ((i % n) + n) % n;
          radios[i].checked = true;
          sync();
          if (say && live) live.textContent = "Story " + (i + 1) + " of " + n + ": " + (radios[i].getAttribute("data-title") || "");
        }
        radios.forEach(function (r) { r.addEventListener("change", sync); });
        if (nav) {
          nav.hidden = false;
          nav.querySelector(".cb-nw__prev").addEventListener("click", function () { show(cur() - 1, true); });
          nav.querySelector(".cb-nw__next").addEventListener("click", function () { show(cur() + 1, true); });
        }
        ${p.swipe ? `/* A sideways drag of a finger or pen changes story; an upright one
           scrolls the page as usual, and a mouse is left alone to select text. */
        var x0 = null, y0 = 0;
        stage.addEventListener("pointerdown", function (e) {
          if (e.pointerType === "mouse") return;
          x0 = e.clientX; y0 = e.clientY;
        });
        stage.addEventListener("pointerup", function (e) {
          if (x0 === null) return;
          var dx = e.clientX - x0, dy = e.clientY - y0;
          x0 = null;
          if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) show(cur() + (dx < 0 ? 1 : -1), true);
        });
        stage.addEventListener("pointercancel", function () { x0 = null; });` : ''}
        ${p.autoplay ? `var pause = root.querySelector(".cb-nw__pause");
        var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (pause && !still) {
          root.classList.add("is-auto");
          pause.hidden = false;
          root.addEventListener("animationend", function (e) {
            if (e.animationName === "cb-nw-fill") show(cur() + 1, false);
          });
          pause.addEventListener("click", function () {
            pause.setAttribute("aria-pressed", root.classList.toggle("is-paused") ? "true" : "false");
          });
        }` : ''}`);

      return { html: html, css: css, js: js };
    }
  });

  /* --------------------------------------------------------------------- */
  /* Kinetic Text Reveal                                                    */
  /*                                                                        */
  /* A statement that assembles itself as it scrolls in. The splitting is    */
  /* done here, when the code is generated, rather than by a script in the   */
  /* browser — which is the whole reason this can be a CSS-only effect where */
  /* every library version of it needs JavaScript.                          */
  /*                                                                        */
  /* Splitting text into spans is also how these effects wreck a screen     */
  /* reader, which will happily read a headline out one letter at a time.    */
  /* So the heading carries the whole sentence as its label and the split    */
  /* pieces are hidden from the accessibility tree entirely.                */
  /* --------------------------------------------------------------------- */
  CB.register({
    id: 'kinetic-text',
    name: 'Kinetic Text Reveal',
    category: CAT,
    icon: '✶',
    blurb: 'A statement that assembles as it scrolls in, by line, word or letter. Zero JS — the split happens when the code is written.',
    props: [
      { t: 'section', label: 'Words' },
      { k: 'eyebrow', t: 'text', label: 'Eyebrow', value: '' },
      {
        k: 'text', t: 'textarea', label: 'Statement',
        value: 'Built to be pulled,\nrated to be trusted.',
        help: 'Each new line is its own line on the page — that is what “by line” staggers.'
      },
      { k: 'sub', t: 'text', label: 'Supporting line', value: '' },

      { t: 'section', label: 'Motion' },
      {
        k: 'unit', t: 'select', label: 'Reveal by', value: 'word',
        options: [['line', 'Line'], ['word', 'Word'], ['char', 'Letter']],
        help: 'Letter suits a short statement. On a long one it is a lot of movement at once.'
      },
      {
        k: 'from', t: 'select', label: 'Coming from', value: 'up',
        options: [['up', 'Below'], ['down', 'Above'], ['left', 'The left'], ['right', 'The right'], ['none', 'Nowhere — fade only']]
      },
      { k: 'distance', t: 'range', label: 'Travel', min: 0, max: 80, step: 2, unit: 'px', value: 26 },
      { k: 'blur', t: 'range', label: 'Blur it starts with', min: 0, max: 20, step: 1, unit: 'px', value: 6 },
      {
        k: 'stagger', t: 'range', label: 'Stagger', min: 0, max: 10, step: 1, unit: '', value: 6,
        help: 'How spread out the arrival is, from all together to one piece at a time. It is a ' +
              'share of the whole reveal rather than a gap between neighbours, so it means the ' +
              'same thing whether the statement is two lines or thirty letters — and the last ' +
              'piece always finishes while the block is still on screen.'
      },

      { t: 'section', label: 'Style' },
      {
        k: '_heading', t: 'select', label: 'Heading level', value: '2',
        options: [['2', 'H2 — top-level section'], ['3', 'H3 — nested'], ['p', 'Not a heading']]
      },
      { k: 'size', t: 'range', label: 'Size', min: 20, max: 96, step: 2, unit: 'px', value: 46 },
      { k: 'align', t: 'select', label: 'Alignment', value: 'left', options: [['left', 'Left'], ['center', 'Centre']] },
      { k: 'measure', t: 'range', label: 'Line length', min: 12, max: 40, step: 1, unit: 'ch', value: 22 },
      { k: 'btnText', t: 'text', label: 'Button label', value: '',
        help: 'Sits under the statement. Leave empty for no button.' },
      { k: 'btnUrl', t: 'text', label: 'Button link', value: '#' },
      {
        k: 'bgMode', t: 'select', label: 'Background', value: 'page',
        options: CB.BG_MODES, legacy: { key: 'bg', value: 'custom' },
        help: 'Following the scheme is what lets one Light/Dark setting reach this block.'
      },
      { k: 'bg', t: 'color', label: 'Background colour', value: '#ffffff', when: { bgMode: ['custom'] } },
      { k: 'pad', t: 'range', label: 'Vertical padding', min: 16, max: 200, step: 4, unit: 'px', value: 80 }
    ],

    render: function (p, c) {
      var s = c.s;
      var raw = String(p.text == null ? '' : p.text);
      var lines = raw.split('\n').filter(function (l) { return l.trim(); });
      if (!lines.length) lines = [''];

      /* Always an h2 here: the export moves every heading in a block down by
         the level chosen, this one included. Picking h3 here as well moved it
         twice, so "H3" came out as an h4 and skipped a level in the outline. */
      var tag = p._heading === 'p' ? 'p' : 'h2';
      var n = 0;

      /* One span per piece, numbered, so the CSS can shift each one's slice of
         the scroll without a rule per index. */
      function piece(txt, joinAfter) {
        return '<span class="cb-kt__u" style="--i:' + (n++) + '">' + c.esc(txt) + '</span>' + (joinAfter || '');
      }

      var body = lines.map(function (line) {
        var inner;
        if (p.unit === 'line') {
          inner = piece(line);
        } else if (p.unit === 'char') {
          /* Words stay whole so a letter reveal cannot break one across a line
             break, which is what makes these effects look broken on a phone. */
          inner = line.split(/\s+/).filter(Boolean).map(function (w) {
            return '<span class="cb-kt__w">' +
                   w.split('').map(function (ch) { return piece(ch); }).join('') +
                   '</span>';
          }).join(' ');
        } else {
          inner = line.split(/\s+/).filter(Boolean).map(function (w) { return piece(w); }).join(' ');
        }
        return '<span class="cb-kt__line">' + inner + '</span>';
      }).join('');

      /* The setting is how much of the available spread to use, not how many
         points to put between neighbours — and that distinction is the whole
         control.

         Stated as an absolute step it had to be clipped, min(stagger, 24/(n-1)),
         and the clip ate most of the slider: on the shipped statement of eight
         words every value from 4 to 10 produced the same 3.43, and by letter it
         was 0.75 from 1 all the way to 10. Two thirds of a control that does
         nothing is worse than no control, because you conclude the effect is
         broken rather than that the number is.

         Divided by the piece count instead, the whole range is live at any
         length, and the ceiling is structural rather than a clip: the last
         piece cannot start later than SPREAD, because SPREAD is the thing
         being divided up. It ends at 52 + 40 = 92% of entry at the very most,
         which stays inside the phase that always completes — entry finishes
         when the block's bottom edge meets the viewport's, so it is reachable
         even for the last block on a page, where a range reaching into cover
         can stall for good. */
      var SPREAD = 40;
      var step = n > 1 ? (c.clamp(c.num(p.stagger, 6), 0, 10) / 10) * SPREAD / (n - 1) : 0;
      step = Math.round(step * 1000) / 1000;

      var off = {
        up: '0, ' + c.num(p.distance, 26) + 'px',
        down: '0, -' + c.num(p.distance, 26) + 'px',
        left: '-' + c.num(p.distance, 26) + 'px, 0',
        right: c.num(p.distance, 26) + 'px, 0',
        none: '0, 0'
      }[p.from || 'up'] || ('0, ' + c.num(p.distance, 26) + 'px');

      var html = c.dedent(`
        <section class="${c.cls} cb-kt">
          <div class="cb-wrap">
            ${p.eyebrow ? '<p class="cb-kt__eyebrow">' + c.esc(p.eyebrow) + '</p>' : ''}
            <${tag} class="cb-kt__text" aria-label="${c.attr(lines.join(' '))}">
              <span aria-hidden="true">${body}</span>
            </${tag}>
            ${p.sub ? '<p class="cb-kt__sub">' + c.rich(p.sub) + '</p>' : ''}
            ${c.actions([{ text: p.btnText, url: p.btnUrl }], { align: p.align === 'center' ? 'center' : '' })}
          </div>
        </section>`);

      var css = `
        ${s}.cb-kt { background: ${c.bg(p)}; padding-block: ${c.num(p.pad, 96)}px; }
        ${s} .cb-kt .cb-wrap { text-align: ${p.align === 'center' ? 'center' : 'left'}; }
        ${s} .cb-kt__eyebrow {
          font-size: calc(var(--cb-t-label, .75em) * var(--cb-eyebrow-scale, 1)); font-weight: var(--cb-w-label, 700);
          letter-spacing: calc(.12em + var(--cb-eyebrow-track, 0em)); text-transform: uppercase;
          color: var(--cb-brand-ink, var(--cb-brand)); margin-bottom: 16px;
        }
        ${s} .cb-kt__text {
          font-size: calc(${c.num(p.size, 46)}px * var(--cb-h-scale, 1));
          font-weight: var(--cb-w-hero, 800);
          line-height: calc(1.1 + var(--cb-h-leading, 0));
          letter-spacing: calc(-.025em + var(--cb-h-track, 0em));
          max-width: ${c.num(p.measure, 22)}ch;
          ${p.align === 'center' ? 'margin-inline: auto;' : ''}
          text-wrap: balance;
        }
        ${s} .cb-kt__line { display: block; }
        ${s} .cb-kt__w { display: inline-block; white-space: nowrap; }
        /* Inline-block so a transform applies at all, and a hair of vertical
           padding so descenders are not clipped while the piece is moving.
           No will-change: it was on every word or letter, which is a permanent
           GPU layer per piece — dozens per statement — and a running scroll
           animation is composited without being asked. */
        ${s} .cb-kt__u { display: inline-block; padding-block: .06em; }
        ${s} .cb-kt__sub {
          color: var(--cb-muted); margin-top: 18px; max-width: 56ch;
          ${p.align === 'center' ? 'margin-inline: auto;' : ''}
        }

        /* Read at rest. The animation only exists where a scroll timeline does,
           and its finished state is the readable one — so a browser without
           them, or a harness that strips animation-timeline and leaves this
           running on a zero-length time timeline, lands on legible text rather
           than on nothing. */
        @keyframes cb-kt-${c.id} {
          from { opacity: 0; transform: translate(${off}); filter: blur(${c.num(p.blur, 6)}px); }
          to { opacity: 1; transform: none; filter: blur(0); }
        }
        @supports (animation-timeline: view()) {
          ${s} .cb-kt__u {
            animation: cb-kt-${c.id} linear both;
            animation-timeline: view();
            animation-range: entry calc(8% + var(--i) * ${step}%) entry calc(52% + var(--i) * ${step}%);
          }
        }`;

      return { html: html, css: css, js: '' };
    }
  });

  /* --------------------------------------------------------------------- */
  /* Table                                                                  */
  /*                                                                        */
  /* One table, not one per purpose. A product comparison, a spec sheet and */
  /* a plain grid of figures differ in what is in the cells, not in what a  */
  /* table is — so the comparison is a use of this rather than a component  */
  /* of its own. That also drops the four-column cap the comparison had,    */
  /* which only existed because its cells were fixed v1..v4 fields.         */
  /*                                                                        */
  /* A real <table>. The tie between a row label and the cell under a       */
  /* column heading is the whole content, and only a table hands that to a  */
  /* screen reader intact.                                                  */
  /* --------------------------------------------------------------------- */
  CB.register({
    id: 'table',
    name: 'Table',
    category: CAT,
    icon: '▤',
    blurb: 'Paste cells straight from a spreadsheet. Sticky row labels, optional product headers, and a zero-JS “only show differences” filter.',
    props: [
      { t: 'section', label: 'Heading' },
      { k: 'eyebrow', t: 'text', label: 'Eyebrow', value: '' },
      { k: 'title', t: 'text', label: 'Section title', value: '' },
      { k: 'sub', t: 'text', label: 'Standfirst', value: '' },

      { t: 'section', label: 'Table' },
      {
        /* Ships empty. Sample rows in a table are not the same as sample copy
           in a hero: the whole content is somebody's own data, so anything here
           is only ever something to delete first — and a table nobody cleared
           properly ships a cable spec into an unrelated page. Import is the
           first thing offered instead. */
        k: 'rows', t: 'grid', label: 'Cells', columnsKey: 'columns',
        help: 'Import a block of cells from Excel or Sheets, or type straight into the grid. ' +
              'Pasting into a cell fills down and across from there, adding rows and columns as it needs them.',
        value: [
          { group: '', cells: ['', '', ''] },
          { group: '', cells: ['', '', ''] },
          { group: '', cells: ['', '', ''] }
        ]
      },
      {
        /* Edited inside the grid, which owns the column count — this exists so
           the extras have somewhere to live and so a saved project carries
           them. Hidden from the panel because two places to add a column is
           one place too many. */
        k: 'columns', t: 'columns', label: 'Columns',
        fields: [
          { k: 'label', t: 'text', label: 'Heading', value: '' },
          { k: 'tagline', t: 'text', label: 'Sub-heading', value: '' },
          { k: 'badge', t: 'text', label: 'Flag', value: '', help: 'A short marker above the heading — "Most specified", "New".' },
          { k: 'featured', t: 'toggle', label: 'Highlight this column', value: false },
          { k: 'image', t: 'image', label: 'Image', value: '' },
          { k: 'alt', t: 'text', label: 'Alt text', value: '' },
          { k: 'btnText', t: 'text', label: 'Button label', value: '', help: 'Sits under this column. Leave empty for no button.' },
          { k: 'btnUrl', t: 'text', label: 'Button link', value: '#' }
        ],
        value: [
          { label: '', tagline: '', badge: '', featured: false, image: '', alt: '', btnText: '', btnUrl: '#' },
          { label: '', tagline: '', badge: '', featured: false, image: '', alt: '', btnText: '', btnUrl: '#' },
          { label: '', tagline: '', badge: '', featured: false, image: '', alt: '', btnText: '', btnUrl: '#' }
        ]
      },

      { t: 'section', label: 'Reading' },
      {
        k: 'rowHeader', t: 'toggle', label: 'First column labels the row', value: true,
        help: 'Makes it a row header rather than a cell, so a screen reader reads it with every ' +
              'value across that row — and it stays put while the table scrolls sideways.'
      },
      {
        k: 'marks', t: 'toggle', label: 'Yes and No become a tick and a dash', value: true,
        help: 'A column is understood by shape long before it is read. The word still goes to a screen reader.'
      },
      {
        k: 'differences', t: 'toggle', label: 'Offer "only show differences"', value: true,
        help: 'A checkbox that hides every row where all the columns say the same thing. ' +
              'It appears only when there is at least one such row, and needs no JavaScript.'
      },
      {
        k: 'align', t: 'select', label: 'Number alignment', value: 'auto',
        options: [['auto', 'Right-align columns that are mostly numbers'], ['left', 'Everything left']]
      },

      { t: 'section', label: 'Style' },
      { k: 'zebra', t: 'toggle', label: 'Banded rows', value: true },
      { k: 'showImages', t: 'toggle', label: 'Show column images', value: false },
      {
        k: 'bgMode', t: 'select', label: 'Background', value: 'page',
        options: CB.BG_MODES, legacy: { key: 'bg', value: 'custom' },
        help: 'Following the scheme is what lets one Light/Dark setting reach this block.'
      },
      { k: 'bg', t: 'color', label: 'Background colour', value: '#ffffff', when: { bgMode: ['custom'] } },
      { k: 'pad', t: 'range', label: 'Vertical padding', min: 16, max: 140, step: 4, unit: 'px', value: 80 }
    ],

    render: function (p, c) {
      var s = c.s;
      var cols = (p.columns || []).filter(Boolean);
      var rows = (p.rows || []).filter(function (r) {
        return r && ((r.cells || []).some(function (x) { return String(x || '').trim(); }) || r.group);
      });
      var n = cols.length;

      if (!n || !rows.length) {
        return {
          html: '<section class="' + c.cls + ' cb-tbl"><div class="cb-wrap">' +
                '<p class="cb-tbl__empty">This table is empty. Import a block of cells from a ' +
                'spreadsheet, or type into the grid.</p></div></section>',
          css: s + ' .cb-tbl__empty { color: var(--cb-muted); padding-block: 40px; }',
          js: ''
        };
      }

      var rowHead = !!p.rowHeader;
      var chk = c.uid('tbl');
      function at(r, i) { return String((r.cells || [])[i] == null ? '' : (r.cells || [])[i]).trim(); }

      /* Yes and no earn a mark rather than the word, because a column is read
         by shape first. The word still goes to a screen reader, which gets
         nothing from a glyph. Detected from the value, so a pasted spreadsheet
         needs no extra column saying what kind of row this is. */
      function cell(v) {
        var t = String(v == null ? '' : v).trim();
        if (p.marks) {
          if (/^(yes|y|true|included|standard)$/i.test(t)) {
            return '<span class="cb-tbl__yes" aria-hidden="true">&#10003;</span><span class="cb-sr">Yes</span>';
          }
          if (/^(no|n|false|none|not available)$/i.test(t)) {
            return '<span class="cb-tbl__no" aria-hidden="true">&#8211;</span><span class="cb-sr">No</span>';
          }
        }
        if (!t) return '<span class="cb-tbl__no" aria-hidden="true">&#8211;</span><span class="cb-sr">Not stated</span>';
        return c.esc(t);
      }

      /* Decided here, where every value is known, rather than in a script an
         editor might strip — which is the whole reason the filter can be a
         checkbox. The label column is not part of the comparison: it differs
         on every row by definition. */
      var firstData = rowHead ? 1 : 0;
      function same(r) {
        if (n - firstData < 2) return false;
        var first = at(r, firstData).toLowerCase();
        for (var i = firstData + 1; i < n; i++) {
          if (at(r, i).toLowerCase() !== first) return false;
        }
        return true;
      }
      var offerFilter = p.differences && rows.some(function (r) {
        return (r.cells || []).length && same(r) && !r.group0;
      });

      /* A column of figures reads far better right-aligned, and asking somebody
         to set that per column is asking them to do arithmetic the values
         already answer. Mostly-numeric wins it; a stray "n/a" does not lose it. */
      var numeric = [];
      for (var ci = 0; ci < n; ci++) {
        if (p.align === 'left' || (rowHead && ci === 0)) { numeric.push(false); continue; }
        var seen = 0, num = 0;
        rows.forEach(function (r) {
          var v = at(r, ci);
          if (!v) return;
          seen++;
          if (/^[-+]?[$£€]?\s?[\d,]+(\.\d+)?\s?[%a-zA-Z°µ/]{0,6}$/.test(v)) num++;
        });
        numeric.push(seen >= 2 && num / seen >= 0.7);
      }

      var head = cols.map(function (col, i) {
        var corner = rowHead && i === 0;
        if (corner && !col.label) return '<td class="cb-tbl__corner"></td>';
        var img = p.showImages && col.image
          ? '<img class="cb-tbl__img" src="' + c.url(col.image) + '" alt="' + c.attr(col.alt) + '" loading="lazy" decoding="async">'
          : '';
        return c.dedent(`
          <th scope="col" class="cb-tbl__col${col.featured ? ' is-featured' : ''}${corner ? ' cb-tbl__corner' : ''}${numeric[i] ? ' is-num' : ''}">
            ${img}
            ${col.badge ? '<span class="cb-tbl__badge">' + c.esc(col.badge) + '</span>' : ''}
            <span class="cb-tbl__name">${c.esc(col.label)}</span>
            ${col.tagline ? '<span class="cb-tbl__tag">' + c.esc(col.tagline) + '</span>' : ''}
            ${c.actions([{ text: col.btnText, url: col.btnUrl }], { tight: true })}
          </th>`);
      }).join('\n');

      var body = rows.map(function (r) {
        var out = '';
        if (r.group) {
          out += '<tr class="cb-tbl__grouprow"><th scope="colgroup" colspan="' + n + '">' +
                 c.esc(r.group) + '</th></tr>\n';
        }
        if (!(r.cells || []).some(function (x) { return String(x || '').trim(); })) return out;

        var cells = '';
        for (var i = 0; i < n; i++) {
          var klass = 'cb-tbl__cell' + (cols[i] && cols[i].featured ? ' is-featured' : '') +
                      (numeric[i] ? ' is-num' : '');
          if (rowHead && i === 0) {
            cells += '<th scope="row" class="cb-tbl__rowlab">' + c.esc(at(r, 0)) + '</th>';
          } else {
            cells += '<td class="' + klass + '">' + cell(at(r, i)) + '</td>';
          }
        }
        out += '<tr' + (same(r) ? ' data-same="1"' : '') + '>' + cells + '</tr>';
        return out;
      }).join('\n');

      var html = c.dedent(`
        <section class="${c.cls} cb-tbl">
          <div class="cb-wrap">
            ${(p.eyebrow || p.title || p.sub) ? c.dedent(`
            <header class="cb-tbl__head">
              ${p.eyebrow ? '<p class="cb-tbl__eyebrow">' + c.esc(p.eyebrow) + '</p>' : ''}
              ${p.title ? '<h2 class="cb-tbl__title">' + c.rich(p.title) + '</h2>' : ''}
              ${p.sub ? '<p class="cb-tbl__sub">' + c.rich(p.sub) + '</p>' : ''}
            </header>`) : ''}
            ${offerFilter ? c.dedent(`
            <div class="cb-tbl__filter">
              <input type="checkbox" id="${chk}" class="cb-tbl__chk">
              <label for="${chk}">Only show differences</label>
            </div>`) : ''}
            <div class="cb-tbl__scroll" tabindex="0" role="region" aria-label="${c.attr(p.title || 'Table')}">
              <table class="cb-tbl__table">
                <thead>
                  <tr>
        ${c.indent(head, 20)}
                  </tr>
                </thead>
                <tbody>
        ${c.indent(body, 18)}
                </tbody>
              </table>
            </div>
          </div>
        </section>`);

      var colw = n >= 5 ? 140 : n === 4 ? 160 : 190;
      var labw = rowHead ? 140 : 0;

      var css = `
        ${s}.cb-tbl { background: ${c.bg(p)}; padding-block: ${c.num(p.pad, 72)}px; }
        ${s} .cb-tbl__head { max-width: 660px; margin-bottom: 26px; }
        ${s} .cb-tbl__eyebrow {
          font-size: calc(var(--cb-t-label, .75em) * var(--cb-eyebrow-scale, 1)); font-weight: var(--cb-w-label, 700);
          letter-spacing: calc(.12em + var(--cb-eyebrow-track, 0em)); text-transform: uppercase;
          color: var(--cb-brand-ink, var(--cb-brand)); margin-bottom: 10px;
        }
        ${s} .cb-tbl__title {
          font-size: calc(var(--cb-t-title, clamp(26px, 3.6vw, 38px)) * var(--cb-h-scale, 1)); font-weight: var(--cb-w-title, 800);
          line-height: calc(1.15 + var(--cb-h-leading, 0)); letter-spacing: calc(-.02em + var(--cb-h-track, 0em));
        }
        ${s} .cb-tbl__sub { color: var(--cb-muted); margin-top: 10px; }

        ${s} .cb-tbl__filter { display: flex; align-items: center; gap: 9px; margin-bottom: 14px; font-size: var(--cb-t-text, .92em); }
        ${s} .cb-tbl__chk { width: 16px; height: 16px; accent-color: var(--cb-brand-ink, var(--cb-brand)); flex: none; }
        ${s} .cb-tbl__filter label { color: var(--cb-muted); cursor: pointer; }

        /* Horizontal, and inside its own box — never sticky to the viewport,
           which is what puts a block in the same paint layer as a host site's
           fixed header. Positioned, or the screen-reader text in its cells
           escapes it and pushes a phone's page sideways. */
        ${s} .cb-tbl__scroll { overflow-x: auto; position: relative; }
        ${s} .cb-tbl__scroll:focus-visible { outline: 3px solid var(--cb-brand); outline-offset: 3px; }
        ${s} .cb-tbl__table {
          width: 100%; border-collapse: separate; border-spacing: 0;
          min-width: ${labw + (n - (rowHead ? 1 : 0)) * colw}px; text-align: left;
        }
        ${rowHead ? `
        ${s} .cb-tbl__corner, ${s} .cb-tbl__rowlab {
          position: sticky; left: 0; z-index: 1;
          background: ${c.bg(p)};
          width: ${labw}px; min-width: ${labw}px;
        }` : ''}
        ${s} .cb-tbl__col {
          vertical-align: bottom; padding: 0 16px 16px; min-width: ${colw}px;
          border-bottom: 2px solid var(--cb-border);
        }
        ${s} .cb-tbl__img { width: 100%; max-width: 130px; aspect-ratio: 4/3; object-fit: contain; margin-bottom: 10px; }
        ${s} .cb-tbl__badge {
          display: inline-block; font-size: calc(var(--cb-t-label, .75em) * var(--cb-eyebrow-scale, 1));
          font-weight: var(--cb-w-label, 700); letter-spacing: .09em; text-transform: uppercase;
          color: var(--cb-on-brand); background: var(--cb-brand);
          padding: 3px 7px; border-radius: calc(var(--cb-radius) * .28); margin-bottom: 7px;
        }
        ${s} .cb-tbl__name {
          font-family: var(--cb-h-font, inherit);
          display: block; font-size: var(--cb-t-card, 1.12em); font-weight: var(--cb-w-card, 700);
          line-height: calc(1.25 + var(--cb-h-leading, 0)); letter-spacing: calc(-.01em + var(--cb-h-track, 0em));
        }
        ${s} .cb-tbl__tag { display: block; font-size: var(--cb-t-small, .85em); color: var(--cb-muted); margin-top: 4px; font-weight: 400; }

        ${s} .cb-tbl__grouprow th {
          padding: 26px 16px 8px; text-align: left;
          font-size: calc(var(--cb-t-label, .75em) * var(--cb-eyebrow-scale, 1)); font-weight: var(--cb-w-label, 700);
          letter-spacing: calc(.11em + var(--cb-eyebrow-track, 0em)); text-transform: uppercase;
          color: var(--cb-muted);
        }
        ${s} .cb-tbl__rowlab {
          padding: 13px 16px 13px 0; font-weight: var(--cb-w-strong, 600); font-size: var(--cb-t-text, .92em);
          border-bottom: 1px solid var(--cb-border); vertical-align: top;
        }
        ${s} .cb-tbl__cell {
          padding: 13px 16px; font-size: var(--cb-t-text, .92em); vertical-align: top;
          border-bottom: 1px solid var(--cb-border);
          font-variant-numeric: tabular-nums;
        }
        ${s} .cb-tbl__cell.is-num, ${s} .cb-tbl__col.is-num { text-align: right; }
        ${p.zebra ? `
        ${s} .cb-tbl__table tbody tr:nth-of-type(even):not(.cb-tbl__grouprow) .cb-tbl__cell,
        ${s} .cb-tbl__table tbody tr:nth-of-type(even):not(.cb-tbl__grouprow) .cb-tbl__rowlab {
          background: var(--cb-subtle);
        }` : ''}
        ${s} .cb-tbl__cell.is-featured, ${s} .cb-tbl__col.is-featured {
          background: color-mix(in srgb, var(--cb-brand) 7%, transparent);
        }
        ${s} .cb-tbl__col.is-featured { border-bottom-color: var(--cb-brand-ink, var(--cb-brand)); }
        ${s} .cb-tbl__yes { color: var(--cb-brand-ink, var(--cb-brand)); font-weight: var(--cb-w-strong, 700); }
        ${s} .cb-tbl__no { color: var(--cb-muted); }

        /* The whole reason the filter can be a checkbox: which rows are
           identical is settled when the code is written, not in the browser. */
        ${s} .cb-tbl__chk:checked ~ .cb-tbl__scroll tr[data-same="1"] { display: none; }

        @media (max-width: 700px) {
          ${rowHead ? `${s} .cb-tbl__corner, ${s} .cb-tbl__rowlab { width: 116px; min-width: 116px; }` : ''}
          ${s} .cb-tbl__rowlab { font-size: var(--cb-t-small, .85em); padding-right: 12px; }
          ${s} .cb-tbl__cell { font-size: var(--cb-t-small, .85em); padding: 11px 12px; }
        }`;

      return { html: html, css: css, js: '' };
    }
  });

  /* --------------------------------------------------------------------- */
  /* Article                                                                */
  /*                                                                        */
  /* Long-form copy typed as plain text with a handful of marks, rather     */
  /* than one field per paragraph. It is parsed here, when the code is      */
  /* generated, so what ships is plain semantic HTML with no script and     */
  /* nothing for an editor to strip. Every run of text is escaped before    */
  /* any mark becomes a tag, and links go through the same URL guard as     */
  /* every other href in the library.                                       */
  /*                                                                        */
  /* Each non-blank line is its own paragraph. Markdown would join adjacent */
  /* lines into one, but text pasted out of a document arrives one          */
  /* paragraph per line with no blank lines between, and joining those      */
  /* would turn a whole case study into a single paragraph.                 */
  /* --------------------------------------------------------------------- */

  var ARTICLE_SAMPLE = [
    'This block turns plain text into a formatted article. Every line is its own paragraph, and the first is set a little larger as the introduction.',
    '',
    '## Two hashes start a heading',
    'Three hashes start a smaller one. Inside a paragraph, **two asterisks** make text bold and *one* makes it italic.',
    '',
    '- A dash at the start of a line makes a bullet',
    '- Keep going and the bullets form one list',
    '',
    '1. Numbers work the same way',
    '2. For things that happen in order',
    '',
    '> An angle bracket turns a line into a pull quote, for the sentence you most want remembered.',
    '',
    '![Describe what the image shows](placeholder)',
    'A line directly under an image becomes its caption.',
    '',
    '### Links',
    'Square brackets, then an address in round brackets, make a link: [southwire.com](https://www.southwire.com).'
  ].join('\n');

  /* The text is read into blocks first, and the blocks are what gets drawn.
     The editor's formatting toolbar reads the same blocks and writes them
     back as text, so what it shows and what the page gets cannot drift.

     A paragraph or heading can open with settings in braces, in any order:
     a size (small, large, xl), an alignment (left, center, right, justify)
     and a colour from the palette (ink, muted, brand). {large center} is a
     centred standfirst; {brand} ## Title is a copper heading. Anything else
     in braces is left as words. */
  var ATTRS = { size: ['small', 'large', 'xl'], align: ['left', 'center', 'right', 'justify'], color: ['ink', 'muted', 'brand'] };
  function readAttrs(s) {
    var out = { size: '', align: '', color: '' }, ok = true;
    s.toLowerCase().split(/\s+/).forEach(function (w) {
      var kind = Object.keys(ATTRS).filter(function (k) { return ATTRS[k].indexOf(w) >= 0; })[0];
      if (!kind || out[kind]) ok = false;
      else out[kind] = w;
    });
    return ok ? out : null;
  }

  function articleBlocks(src) {
    var lines = String(src == null ? '' : src).replace(/\r\n?/g, '\n').split('\n');
    var blocks = [];
    var list = null;          // { type: 'ul' | 'ol', items }
    var quote = null;         // { type: 'quote', lines }
    var figure = null;        // waiting to see whether a caption follows

    function flushList() { if (list) { blocks.push(list); list = null; } }
    function flushQuote() { if (quote) { blocks.push(quote); quote = null; } }
    function flushFigure(caption) {
      if (!figure) return;
      figure.caption = caption || '';
      blocks.push(figure);
      figure = null;
    }
    function flushAll() { flushList(); flushQuote(); flushFigure(''); }

    lines.forEach(function (line) {
      var t = line.trim(), m, a = null;
      if (!t) { flushAll(); return; }

      /* Settings first; the rest of the line is then read as usual. */
      if ((m = /^\{([a-z]+(?:\s+[a-z]+)*)\}\s*(.*)$/i.exec(t)) && (a = readAttrs(m[1]))) {
        t = m[2];
        if (!t) return;
      }
      a = a || { size: '', align: '', color: '' };

      /* A backslash in front of what would otherwise be read as a mark keeps
         the line as words: \- is a paragraph starting with a dash. */
      var literal = t.charAt(0) === '\\' && LINE_MARK.test(t.slice(1));
      if (literal) t = t.slice(1);

      if (!literal && /^(-{3,}|\*{3,})$/.test(t)) { flushAll(); blocks.push({ type: 'hr' }); return; }

      if (!literal && (m = /^(#{2,3})\s+(.+)$/.exec(t))) {
        flushAll();
        blocks.push({ type: 'h', level: m[1].length, align: a.align, color: a.color, text: m[2] });
        return;
      }
      if (!literal && (m = /^!\[([^\]]*)\]\(([^)\s]+)\)$/.exec(t))) {
        flushAll();
        figure = { type: 'figure', alt: m[1], src: m[2], caption: '' };
        return;
      }
      if (figure) { flushFigure(t); return; }

      if (!literal && ((m = /^[-*]\s+(.+)$/.exec(t)) || (m = /^\d+[.)]\s+(.+)$/.exec(t)))) {
        flushQuote();
        var want = /^\d/.test(t) ? 'ol' : 'ul';
        if (list && list.type !== want) flushList();
        if (!list) list = { type: want, items: [] };
        list.items.push(m[1]);
        return;
      }
      if (!literal && (m = /^>\s?(.*)$/.exec(t))) {
        flushList();
        if (!quote) quote = { type: 'quote', lines: [] };
        quote.lines.push(m[1]);
        return;
      }

      flushList(); flushQuote();
      blocks.push({ type: 'p', size: a.size, align: a.align, color: a.color, text: t });
    });
    flushAll();
    return blocks;
  }

  /* What a line can open with to be read as something other than words.
     Asterisks are not here: a literal one is written \*, which no line mark
     starts with. */
  var LINE_MARK = /^(#{2,3}\s|-\s|\d+[.)]\s|>|!\[|-{3,}$|\{[a-z]+(\s+[a-z]+)*\})/i;

  /* And back to text, in the form articleBlocks reads. A blank line between
     blocks keeps two lists, or a figure and the paragraph after it, apart. A
     paragraph or caption whose words happen to open like a mark is written
     with a backslash in front, so it comes back as the words it was. */
  function articleText(blocks) {
    function words(t) { return LINE_MARK.test(t) ? '\\' + t : t; }
    function settings(b) {
      var a = [b.size, b.align, b.color].filter(Boolean);
      return a.length ? '{' + a.join(' ') + '} ' : '';
    }
    return (blocks || []).map(function (b) {
      switch (b.type) {
        case 'hr': return '---';
        case 'h': return settings(b) + (b.level === 3 ? '### ' : '## ') + b.text;
        case 'figure': return '![' + (b.alt || '') + '](' + b.src + ')' + (b.caption ? '\n' + words(b.caption) : '');
        case 'ul': return b.items.map(function (t) { return '- ' + t; }).join('\n');
        case 'ol': return b.items.map(function (t, i) { return (i + 1) + '. ' + t; }).join('\n');
        case 'quote': return b.lines.map(function (t) { return '> ' + t; }).join('\n');
        default: return settings(b) + words(b.text);
      }
    }).filter(Boolean).join('\n\n');
  }

  /* Marks inside a line, read the way Markdown reads them. A run of
     asterisks can open only before a word and close only after one, so the
     star in "5 * 3" stays a star. Each closer pairs with the nearest open run,
     two at a time where both have two (bold) and one otherwise (italic), so
     ***both***, **a *b* c** and *a **b** c* all nest, and the tags that come
     out are always well formed. \* is an asterisk that is only an asterisk.

     Links are lifted out of the raw text first and each address goes through
     the URL guard on its own, rather than escaping first and parsing after,
     which would hand CB.url an address that had already been entity-encoded
     once. Marks are then read across the whole line, so a bold link is
     **[like this](address)** and stays bold.

     [These words]{brand} colours words from the palette (ink, muted, brand),
     lifted out the same way, innermost first, so a colour can sit inside
     another or around a link. */
  function articleMarks(s) {
    s = String(s);
    var parts = [], re = /\\\*|\*+/g, last = 0, m;
    while ((m = re.exec(s))) {
      if (m.index > last) parts.push(CB.esc(s.slice(last, m.index)));
      if (m[0] === '\\*') parts.push('*');
      else {
        var before = s.charAt(m.index - 1), after = s.charAt(re.lastIndex);
        parts.push({
          n: m[0].length, pre: '', post: '',
          open: after !== '' && !/\s/.test(after),
          close: before !== '' && !/\s/.test(before)
        });
      }
      last = re.lastIndex;
    }
    if (last < s.length) parts.push(CB.esc(s.slice(last)));

    var open = [];
    parts.forEach(function (d) {
      if (typeof d === 'string') return;
      while (d.close && d.n && open.length) {
        var o = open[open.length - 1], use = o.n >= 2 && d.n >= 2 ? 2 : 1;
        o.n -= use; d.n -= use;
        /* The first pair matched is the innermost, so later tags wrap it. */
        o.post = (use === 2 ? '<strong>' : '<em>') + o.post;
        d.pre += use === 2 ? '</strong>' : '</em>';
        if (!o.n) open.pop();
      }
      if (d.open && d.n) open.push(d);
    });
    return parts.map(function (d) {
      return typeof d === 'string' ? d : d.pre + new Array(d.n + 1).join('*') + d.post;
    }).join('');
  }
  function articleInline(raw) {
    var held = [];
    function hold(html) { held.push(html); return '\u0000' + (held.length - 1) + '\u0000'; }
    var text = String(raw == null ? '' : raw).replace(/\u0000/g, '')
      .replace(/\[([^\[\]]+)\]\(([^)\s]+)\)/g, function (all, label, href) {
        return hold('<a href="' + CB.url(href) + '">' + articleMarks(label) + '</a>');
      });
    var colour = /\[([^\[\]]+)\]\{(ink|muted|brand)\}/g, before;
    do {
      before = text;
      text = text.replace(colour, function (all, label, c) {
        return hold('<span class="cb-ar__c--' + c + '">' + articleMarks(label) + '</span>');
      });
    } while (text !== before);
    var out = articleMarks(text);
    while (/\u0000\d+\u0000/.test(out)) out = out.replace(/\u0000(\d+)\u0000/g, function (all, i) { return held[+i]; });
    return out;
  }

  CB.article = { blocks: articleBlocks, text: articleText, inline: articleInline };

  var ARTICLE_HELP =
    'Format with the toolbar, or switch to Text and type the marks: every line is a paragraph · ' +
    '## heading · ### smaller heading · settings in braces at the start of a paragraph or heading, ' +
    'like {large center} or {xl brand} (sizes small, large, xl; left, center, right, justify; ink, muted, brand) · ' +
    '[some words]{brand} to colour words · - bullet · 1. numbered · > pull quote · ' +
    '![alt text](image address) with an optional caption on the next line · [link text](address) · ' +
    '**bold** · *italic* · --- for a divider.';

  /* The sample uses the word "placeholder" where an address would go, so a
     layout can be roughed out before the photography exists. */
  function articleBody(src, c, lead) {
    var paras = 0;
    function settings(b) {
      return (b.align ? ' cb-ar__al-' + b.align : '') + (b.color ? ' cb-ar__c--' + b.color : '');
    }
    return articleBlocks(src).map(function (b) {
      switch (b.type) {
        case 'hr': return '<hr>';
        case 'h':
          /* The block's own title is the h2, so the article's headings sit
             under it: ## is an h3 and ### an h4. Heading level under Advanced
             renumbers all of them together, which is why they are styled by
             class: a rule written for h3 would land on the wrong heading after
             the shift. */
          var two = b.level === 2, tag = two ? 'h3' : 'h4';
          return '<' + tag + ' class="' + (two ? 'cb-ar__h' : 'cb-ar__h cb-ar__h--minor') + settings(b) + '">' + articleInline(b.text) + '</' + tag + '>';
        case 'figure':
          var src = b.src === 'placeholder' ? CB.ph(1200, 675, '', '#96694c', '#2b241f') : b.src;
          return '<figure class="cb-ar__fig"><img src="' + c.url(src) + '" alt="' + c.attr(b.alt) +
                 '" loading="lazy" decoding="async">' +
                 (b.caption ? '<figcaption>' + articleInline(b.caption) + '</figcaption>' : '') + '</figure>';
        case 'ul': case 'ol':
          return '<' + b.type + '>' + b.items.map(function (t) { return '<li>' + articleInline(t) + '</li>'; }).join('') + '</' + b.type + '>';
        case 'quote':
          return '<blockquote>' + b.lines.map(function (t) { return '<p>' + articleInline(t) + '</p>'; }).join('') + '</blockquote>';
        default:
          /* A size set on the paragraph wins over the introduction. */
          var cls = ((b.size ? 'cb-ar__' + b.size : (lead && paras === 0 ? 'cb-ar__lead' : '')) + settings(b)).trim();
          paras++;
          return '<p' + (cls ? ' class="' + cls + '"' : '') + '>' + articleInline(b.text) + '</p>';
      }
    }).join('\n');
  }

  CB.register({
    id: 'article',
    name: 'Article',
    category: CAT,
    icon: '¶',
    blurb: 'Long-form copy or any section of text — case studies, news, guides, a plain block of copy. Formatted by sight: sizes, alignment, palette colours, links, lists, quotes and images.',
    props: [
      { t: 'section', label: 'Heading (optional)' },
      {
        k: 'eyebrow', t: 'text', label: 'Eyebrow', value: 'Case study',
        help: 'Leave the eyebrow, title and byline all empty and this is a plain text section, with nothing above the text.'
      },
      { k: 'title', t: 'text', label: 'Title', value: 'How to write in this block' },
      {
        k: 'meta', t: 'text', label: 'Byline or details', value: 'By the web team · 3 min read',
        help: 'Author, date, reading time — whatever sits under a title. Leave empty for none.'
      },

      { t: 'section', label: 'Text' },
      /* Up here rather than under Layout, because it decides what the rest of
         this section is: one text, or a text for each column. */
      {
        k: 'columns', t: 'select', label: 'Column layout', value: '1',
        options: [['1', 'One column'], ['2', 'Two columns, the text running on'], ['set', 'Separate columns, each with its own text']],
        help: 'Two columns: one text runs down the first column and on into the second. Separate columns: ' +
              'up to five, each written on its own with its own width, side by side. ' +
              'Narrow screens always stack them into one.'
      },
      {
        k: 'body', t: 'textarea', label: 'Text', value: ARTICLE_SAMPLE, rows: 18, editor: 'article', when: { columns: ['1', '2'] },
        help: ARTICLE_HELP
      },
      { k: 'lead', t: 'toggle', label: 'Set the first paragraph as an introduction', value: true, when: { columns: ['1', '2'] } },
      {
        k: 'cols', t: 'list', label: 'Columns', itemLabel: 'body', itemName: 'Column', max: 5, when: { columns: ['set'] },
        fields: [
          { k: 'body', t: 'textarea', label: 'Text', value: '### New column\nText for this column.', editor: 'article', help: ARTICLE_HELP },
          {
            k: 'width', t: 'range', label: 'Width', min: 0, max: 80, step: 5, unit: '%', value: 0, auto: 0,
            help: 'Auto shares the row equally with the other auto columns. A percentage is this column\u2019s share ' +
                  'of the row, so 50 with two auto columns beside it is half and two quarters.'
          }
        ],
        value: [
          { body: '### Plan the run\nMeasure the route, count the bends and mark every pull point before a reel leaves the truck.\n\n- Check the conduit fill\n- Note where the pull changes direction', width: 0 },
          { body: '### Pull it\nKeep the tension steady and the cable feeding straight off the reel, so the jacket never drags across an edge.\n\n[Read the pulling guide](#)', width: 0 },
          { body: '### Check it\nTest the insulation before the devices go on, and write the readings where the next crew will find them.\n\n> Every reading written down is one less callback.', width: 0 }
        ]
      },

      { t: 'section', label: 'Layout' },
      {
        k: 'textAlign', t: 'select', label: 'Text alignment', value: 'left',
        options: [['left', 'Left'], ['center', 'Centred'], ['right', 'Right'], ['justify', 'Justified']],
        help: 'For the whole block; the toolbar can set one paragraph differently. Justified text is hyphenated so ' +
              'it does not open gaps between words, keeps the last line of each paragraph on the left, and is ' +
              'left-aligned on phones, where a narrow justified column reads worst.'
      },
      {
        k: 'spacing', t: 'select', label: 'Paragraph spacing', value: 'comfortable',
        options: [['compact', 'Compact'], ['comfortable', 'Comfortable'], ['airy', 'Airy']]
      },
      { k: 'width', t: 'select', label: 'Width', value: 'measure', options: [['measure', 'Comfortable reading width'], ['full', 'Full width']], when: { columns: ['1', '2'] } },
      { k: 'measure', t: 'range', label: 'Line length', min: 50, max: 90, step: 2, unit: 'ch', value: 68, when: { width: ['measure'], columns: ['1', '2'] },
        help: 'Around 65 characters is the comfortable reading measure. With two columns this is each column.' },
      { k: 'align', t: 'select', label: 'Position on the page', value: 'center', options: [['center', 'Centered on the page'], ['left', 'Aligned left']], when: { width: ['measure'], columns: ['1', '2'] } },
      { k: 'colGap', t: 'range', label: 'Space between columns', min: 0, max: 120, step: 4, unit: 'px', value: 48, when: { columns: ['set'] } },
      {
        k: 'colAlign', t: 'select', label: 'Line columns up', value: 'start', when: { columns: ['set'] },
        options: [['start', 'Along the top'], ['center', 'Through the middle'], ['end', 'Along the bottom']],
        help: 'Where a shorter column sits beside a longer one.'
      },
      { k: 'colLines', t: 'toggle', label: 'Lines between columns', value: false, when: { columns: ['set'] } },
      { k: 'ratio', t: 'select', label: 'Image shape', value: '16/9', options: [['16/9', '16 : 9'], ['3/2', '3 : 2'], ['4/3', '4 : 3'], ['1/1', 'Square']] },

      { t: 'section', label: 'Style' },
      {
        k: 'bgMode', t: 'select', label: 'Background', value: 'page',
        options: CB.BG_MODES, legacy: { key: 'bg', value: 'custom' },
        help: 'Following the scheme is what lets one Light/Dark setting reach this block.'
      },
      { k: 'bg', t: 'color', label: 'Background colour', value: '#ffffff', when: { bgMode: ['custom'] } },
      { k: 'pad', t: 'range', label: 'Vertical padding', min: 0, max: 140, step: 8, unit: 'px', value: 80 }
    ],

    render: function (p, c) {
      var s = c.s;
      var body = articleBody(p.body, c, !!p.lead);
      var hasHead = p.eyebrow || p.title || p.meta;
      var ta = ['center', 'right', 'justify'].indexOf(p.textAlign) >= 0 ? p.textAlign : 'left';
      /* A justified heading only stretches out a line, so headings and the
         header sit left in a justified block and follow it otherwise. */
      var headAlign = ta === 'justify' ? 'left' : ta;
      var gap = { compact: '.7em', airy: '1.6em' }[p.spacing] || '1.1em';
      /* Separate columns: each its own text, side by side. They span the
         page's content width, so the reading-width settings step aside. */
      var cols = p.columns === 'set' && Array.isArray(p.cols) ? p.cols.slice(0, 5) : [];
      var set = cols.length > 0;
      var two = !set && String(p.columns) === '2';
      var measure = c.clamp(c.num(p.measure, 68), 40, 100);
      var colGap = 'clamp(28px, 4vw, 56px)';
      var full = set || p.width === 'full';
      var maxW = full ? 'none' : two ? 'calc(' + (measure * 2) + 'ch + ' + colGap + ')' : measure + 'ch';

      /* A width is a share of the row, not a length, so five columns at 30%
         cannot overflow it: the shares are weighed against each other as fr
         tracks, after the gaps are taken out. Auto columns split whatever the
         set ones leave, and never fall below a tenth. */
      var tracks = '';
      if (set) {
        var widths = cols.map(function (col) {
          var w = c.num(col && col.width, 0);
          return w > 0 ? c.clamp(w, 10, 80) : 0;
        });
        var fixed = 0, autos = 0;
        widths.forEach(function (w) { if (w) fixed += w; else autos++; });
        var share = autos ? Math.max(10, (100 - fixed) / autos) : 0;
        tracks = widths.map(function (w) { return 'minmax(0, ' + (+(w || share).toFixed(2)) + 'fr)'; }).join(' ');
        var cGap = c.clamp(c.num(p.colGap, 48), 0, 160);
        var cAlign = ['center', 'end'].indexOf(p.colAlign) >= 0 ? p.colAlign : 'start';
        var lines = !!p.colLines;
        body = cols.map(function (col) {
          return '<div class="cb-ar__c">\n  <div class="cb-ar__body">\n' +
                 c.indent(articleBody(col && col.body, c, false), 4) + '\n  </div>\n</div>';
        }).join('\n');
      }
      /* A justified block justifies its running text. A pull quote or an extra
         large paragraph has too few words a line to spread evenly, so those
         stay left unless a paragraph is justified on its own — and one with
         its own alignment is left out entirely, since this selector would
         otherwise outrank it. */
      var justified = s + ' .cb-ar__body .cb-ar__al-justify' + (ta === 'justify'
        ? ', ' + s + ' .cb-ar__body > p:not(.cb-ar__xl, .cb-ar__al-left, .cb-ar__al-center, .cb-ar__al-right)' : '');

      var html = c.dedent(`
        <section class="${c.cls} cb-ar">
          <div class="cb-wrap">
            <article class="cb-ar__col">
              ${hasHead ? `<header class="cb-ar__head">
                ${p.eyebrow ? '<p class="cb-ar__eyebrow">' + c.esc(p.eyebrow) + '</p>' : ''}
                ${p.title ? '<h2 class="cb-ar__title">' + c.rich(p.title) + '</h2>' : ''}
                ${p.meta ? '<p class="cb-ar__meta">' + c.esc(p.meta) + '</p>' : ''}
              </header>` : ''}
              ${set ? `<div class="cb-ar__cols">
        ${c.indent(body, 10)}
              </div>` : `<div class="cb-ar__body">
        ${c.indent(body, 8)}
              </div>`}
            </article>
          </div>
        </section>`);

      var css = `
        ${s}.cb-ar { background: ${c.bg(p)}; padding-block: ${c.num(p.pad, 80)}px; }
        ${s} .cb-ar__col { max-width: ${maxW}; ${!full && p.align === 'left' ? '' : 'margin-inline: auto;'} }
        ${s} .cb-ar__head { margin-bottom: 32px; padding-bottom: 24px; border-bottom: 1px solid var(--cb-border); text-align: ${headAlign}; }
        ${s} .cb-ar__eyebrow {
          font-size: calc(var(--cb-t-label, .75em) * var(--cb-eyebrow-scale, 1)); font-weight: var(--cb-w-label, 700);
          letter-spacing: calc(.12em + var(--cb-eyebrow-track, 0em)); text-transform: uppercase;
          color: var(--cb-brand-ink, var(--cb-brand)); margin-bottom: 12px;
        }
        ${s} .cb-ar__title {
          font-size: calc(var(--cb-t-title, clamp(26px, 3.6vw, 38px)) * var(--cb-h-scale, 1)); font-weight: var(--cb-w-title, 800);
          line-height: calc(1.15 + var(--cb-h-leading, 0)); letter-spacing: calc(-.02em + var(--cb-h-track, 0em)); text-wrap: balance;
        }
        ${s} .cb-ar__meta { margin-top: 12px; font-size: var(--cb-t-small, .85em); color: var(--cb-muted); }

        /* One rhythm for everything in the body, so a heading, a list and a
           figure all sit the same distance from what comes before them. The
           spacing setting moves the gap; headings, quotes, figures and rules
           keep the same extra room above it. */
        ${s} .cb-ar__body { --cb-ar-gap: ${gap}; text-align: ${headAlign}; }
        ${s} .cb-ar__body > * + * { margin-top: var(--cb-ar-gap); }
        ${s} .cb-ar__body p { color: var(--cb-ink); }
        ${s} .cb-ar__lead, ${s} .cb-ar__body .cb-ar__large { font-size: var(--cb-t-lead, calc(clamp(16px, 2.2vw, 19px) * var(--cb-body-scale, 1))); font-weight: var(--cb-w-lead, inherit); line-height: calc(1.5 + var(--cb-body-leading, 0)); }
        ${s} .cb-ar__body .cb-ar__xl {
          font-size: var(--cb-t-quote, calc(clamp(20px, 2.6vw, 28px) * var(--cb-body-scale, 1)));
          line-height: calc(1.35 + var(--cb-body-leading, 0)); letter-spacing: -.01em;
        }
        ${s} .cb-ar__body .cb-ar__small { font-size: var(--cb-t-small, .85em); }
        ${s} .cb-ar__h {
          margin-top: calc(var(--cb-ar-gap) + .8em); text-align: ${headAlign};
          font-size: calc(var(--cb-t-sub, clamp(20px, 2.6vw, 28px)) * var(--cb-h-scale, 1)); font-weight: var(--cb-w-sub, 700);
          line-height: calc(1.2 + var(--cb-h-leading, 0)); letter-spacing: calc(-.015em + var(--cb-h-track, 0em)); text-wrap: balance;
        }
        ${s} .cb-ar__h--minor {
          margin-top: calc(var(--cb-ar-gap) + .5em);
          font-size: var(--cb-t-card, 1.12em); font-weight: var(--cb-w-card, 700);
          line-height: calc(1.3 + var(--cb-h-leading, 0)); letter-spacing: calc(-.01em + var(--cb-h-track, 0em));
        }
        ${s} .cb-ar__h + * { margin-top: .6em; }
        /* The reset takes bullets away from every list in the block, so an
           article has to ask for them back. */
        /* Bullets hang at the left edge whatever the text does, so a list
           reads left to right in any alignment. */
        ${s} .cb-ar__body ul { list-style: disc; padding-left: 1.3em; text-align: left; }
        ${s} .cb-ar__body ol { list-style: decimal; padding-left: 1.4em; text-align: left; }
        ${s} .cb-ar__body li + li { margin-top: .45em; }
        ${s} .cb-ar__body li::marker { color: var(--cb-brand-ink, var(--cb-brand)); }
        ${s} .cb-ar__body blockquote {
          margin-block: calc(var(--cb-ar-gap) + .5em); padding-left: 20px; border-left: 3px solid var(--cb-brand);
        }
        ${ta === 'center' ? `/* A rule down one side of a centred quote looks misplaced; it moves above. */
        ${s} .cb-ar__body blockquote { padding-left: 0; border-left: 0; }
        ${s} .cb-ar__body blockquote::before {
          content: ""; display: block; width: 48px; height: 3px; margin: 0 auto .7em; background: var(--cb-brand);
        }` : ''}
        ${ta === 'right' ? `${s} .cb-ar__body blockquote { padding-left: 0; border-left: 0; padding-right: 20px; border-right: 3px solid var(--cb-brand); }` : ''}
        ${s} .cb-ar__body blockquote p {
          font-size: var(--cb-t-quote, calc(clamp(20px, 2.6vw, 28px) * var(--cb-body-scale, 1))); font-weight: var(--cb-w-quote, 500);
          line-height: calc(1.4 + var(--cb-body-leading, 0)); letter-spacing: -.01em; color: var(--cb-ink); text-wrap: balance;
        }
        ${s} .cb-ar__body a { color: var(--cb-brand-ink, var(--cb-brand)); text-decoration: underline; text-underline-offset: .18em; }
        ${s} .cb-ar__body strong { font-weight: 700; }
        ${s} .cb-ar__body em { font-style: italic; }
        ${s} .cb-ar__body hr { border: 0; border-top: 1px solid var(--cb-border); margin-block: calc(var(--cb-ar-gap) + .9em); }
        ${s} .cb-ar__fig { margin-block: calc(var(--cb-ar-gap) + .7em); }
        ${s} .cb-ar__fig img {
          display: block; width: 100%; aspect-ratio: ${p.ratio || '16/9'}; object-fit: cover;
          border-radius: var(--cb-radius); background: var(--cb-subtle);
        }
        ${s} .cb-ar__fig figcaption { margin-top: 10px; font-size: var(--cb-t-small, .85em); color: var(--cb-muted); }

        /* A paragraph or heading set apart from the block's alignment. */
        ${s} .cb-ar__body .cb-ar__al-left { text-align: left; -webkit-hyphens: manual; hyphens: manual; }
        ${s} .cb-ar__body .cb-ar__al-center { text-align: center; -webkit-hyphens: manual; hyphens: manual; }
        ${s} .cb-ar__body .cb-ar__al-right { text-align: right; -webkit-hyphens: manual; hyphens: manual; }
        /* Justified, done the way print does it: words are hyphenated so the
           spacing stays even rather than opening gaps that run down the
           column, short words are left whole, and the last line sits left.
           Hyphenation follows the page's language — the lang on its html. */
        ${justified} {
          text-align: justify; text-align-last: left;
          -webkit-hyphens: auto; hyphens: auto; hyphenate-limit-chars: 6 3 3;
        }
        @media (max-width: 560px) {
          ${justified} { text-align: left; -webkit-hyphens: manual; hyphens: manual; }
        }

        /* Colours from the palette only, so the scheme and the contrast
           checks keep reaching them. */
        ${s} .cb-ar__body .cb-ar__c--ink { color: var(--cb-ink); }
        ${s} .cb-ar__body .cb-ar__c--muted { color: var(--cb-muted); }
        ${s} .cb-ar__body .cb-ar__c--brand { color: var(--cb-brand-ink, var(--cb-brand)); }
        ${two ? `
        /* Copy runs down one column and on into the next. Headings stay with
           what follows them; figures, quotes and list items are not split. */
        ${s} .cb-ar__body { columns: 2; column-gap: ${colGap}; }
        ${s} .cb-ar__h { break-after: avoid; }
        ${s} .cb-ar__fig, ${s} .cb-ar__body blockquote, ${s} .cb-ar__body li { break-inside: avoid; }
        @media (max-width: 760px) { ${s} .cb-ar__body { columns: auto; } }` : ''}
        ${set ? `
        /* Separate columns. Each column stretches to the row's height so a
           dividing line runs the full height, and lines its own text up
           inside itself, which keeps the body's spacing out of a flex box
           where margins would stop collapsing. */
        ${s} .cb-ar__cols {
          --cb-ar-row: 40px;
          display: grid; grid-template-columns: ${tracks};
          column-gap: ${cGap}px; row-gap: var(--cb-ar-row);
        }
        ${s} .cb-ar__c {
          position: relative; min-width: 0; container-type: inline-size;
          display: flex; flex-direction: column; justify-content: ${cAlign === 'start' ? 'flex-start' : cAlign === 'end' ? 'flex-end' : 'center'};
        }
        /* A column opens with its first line, whatever it is, so the columns
           start level with each other and with the line between them. */
        ${s} .cb-ar__c .cb-ar__body > :first-child { margin-top: 0; }
        /* Large text is sized to the window on a full-width article. A column
           can be a fifth of that, so in one it follows the column instead. */
        @supports (font-size: 1cqi) {
          ${s} .cb-ar__c .cb-ar__h:not(.cb-ar__h--minor) {
            font-size: calc(min(var(--cb-t-sub, clamp(20px, 2.6vw, 28px)), max(18px, 7cqi * var(--cb-k-sub, 1))) * var(--cb-h-scale, 1));
          }
          ${s} .cb-ar__c .cb-ar__body .cb-ar__xl,
          ${s} .cb-ar__c .cb-ar__body blockquote p {
            font-size: min(var(--cb-t-quote, calc(clamp(20px, 2.6vw, 28px) * var(--cb-body-scale, 1))), max(17px, 6.5cqi * var(--cb-k-quote, 1)) * var(--cb-body-scale, 1));
          }
        }
        ${lines ? `${s} .cb-ar__c + .cb-ar__c::before {
          content: ""; position: absolute; top: 0; bottom: 0; left: ${-cGap / 2}px;
          border-left: 1px solid var(--cb-border);
        }` : ''}
        ${cols.length >= 4 ? `/* Four or five side by side get too narrow on a tablet; they pair up. */
        @media (max-width: 960px) {
          ${s} .cb-ar__cols { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          ${lines ? `${s} .cb-ar__c:nth-child(2n+1)::before { content: none; }` : ''}
        }` : ''}
        @media (max-width: 760px) {
          ${s} .cb-ar__cols { grid-template-columns: minmax(0, 1fr); }
          ${lines ? `/* Stacked, the line moves between them. */
          ${s} .cb-ar__c + .cb-ar__c::before {
            content: ""; top: calc(var(--cb-ar-row) / -2); bottom: auto; left: 0; right: 0;
            border-left: 0; border-top: 1px solid var(--cb-border);
          }` : ''}
        }` : ''}`;

      return { html: html, css: css, js: '' };
    }
  });

  /* --------------------------------------------------------------------- */
  /* Step-by-Step                                                           */
  /*                                                                        */
  /* Installation and how-to guides. A real ordered list, so a screen       */
  /* reader announces "step 3 of 5" from the markup; the big numerals are    */
  /* drawn for sighted readers and hidden from the accessibility tree so    */
  /* the position is not read out twice.                                    */
  /* --------------------------------------------------------------------- */

  CB.register({
    id: 'steps',
    name: 'Step-by-Step',
    category: CAT,
    icon: '⒈',
    blurb: 'Numbered installation or how-to steps with images and tip or caution callouts. Can describe the steps to search engines.',
    props: [
      { t: 'section', label: 'Heading' },
      { k: 'eyebrow', t: 'text', label: 'Eyebrow', value: 'Installation' },
      { k: 'title', t: 'text', label: 'Section title', value: 'Pulling cable through conduit' },
      { k: 'sub', t: 'textarea', label: 'Section intro', value: 'The order that keeps a pull smooth and the jacket undamaged.' },
      {
        k: 'minutes', t: 'number', label: 'Time it takes (minutes)', value: '',
        help: 'Optional. Shown under the intro, and passed to search engines with the steps.'
      },

      { t: 'section', label: 'Steps' },
      {
        k: 'items', t: 'list', label: 'Steps', itemLabel: 'title',
        fields: [
          { k: 'image', t: 'image', label: 'Image', value: '' },
          { k: 'alt', t: 'text', label: 'Alt text', value: '' },
          { k: 'title', t: 'text', label: 'Step', value: 'Step title' },
          { k: 'text', t: 'textarea', label: 'What to do', value: 'Describe this step.' },
          { k: 'note', t: 'textarea', label: 'Callout', value: '', help: 'Optional. A tip — or a warning, if you choose Caution below.' },
          { k: 'noteKind', t: 'select', label: 'Callout type', value: 'tip', options: [['tip', 'Tip'], ['caution', 'Caution']] }
        ],
        value: [
          { image: CB.ph(800, 600, '1', '#96694c', '#2b241f'), alt: '', title: 'Plan the pull',
            text: 'Measure the run, count the bends, and confirm conduit fill before any cable comes off the reel.',
            note: '', noteKind: 'tip' },
          { image: CB.ph(800, 600, '2', '#6f4c37', '#141210'), alt: '', title: 'Set up the reel',
            text: 'Position the reel so the cable pays off the top in a smooth arc into the conduit, with no sharp turn at the entry.',
            note: 'A second person feeding at the entry takes most of the strain off the pull.', noteKind: 'tip' },
          { image: CB.ph(800, 600, '3', '#2b241f', '#4a443e'), alt: '', title: 'Lubricate as you go',
            text: 'Apply pulling lubricant at the entry and at each pull point, in the quantity its maker recommends.',
            note: 'Stay within the cable’s maximum pulling tension and sidewall pressure. Check the product data before you start.',
            noteKind: 'caution' },
          { image: CB.ph(800, 600, '4', '#4a443e', '#96694c'), alt: '', title: 'Leave enough at each end',
            text: 'Leave enough cable at every box to make up terminations without strain.',
            note: '', noteKind: 'tip' }
        ]
      },

      { t: 'section', label: 'Layout' },
      { k: 'layout', t: 'select', label: 'Layout', value: 'list', options: [['list', 'One after another'], ['grid', 'Side by side']] },
      { k: 'cols', t: 'range', label: 'Columns', min: 2, max: 4, step: 1, value: 3, when: { layout: ['grid'] } },
      { k: 'ratio', t: 'select', label: 'Image shape', value: '4/3', options: [['4/3', '4 : 3'], ['16/9', '16 : 9'], ['1/1', 'Square'], ['none', 'No images']] },
      {
        k: 'schema', t: 'toggle', label: 'Describe the steps to search engines', value: true,
        help: 'Adds HowTo structured data, so search results can show the steps. Invisible on the page.'
      },

      { t: 'section', label: 'Style' },
      {
        k: 'bgMode', t: 'select', label: 'Background', value: 'page',
        options: CB.BG_MODES, legacy: { key: 'bg', value: 'custom' },
        help: 'Following the scheme is what lets one Light/Dark setting reach this block.'
      },
      { k: 'bg', t: 'color', label: 'Background colour', value: '#ffffff', when: { bgMode: ['custom'] } },
      { k: 'pad', t: 'range', label: 'Vertical padding', min: 0, max: 140, step: 8, unit: 'px', value: 80 }
    ],

    render: function (p, c) {
      var s = c.s;
      var items = (p.items || []).filter(Boolean);
      var grid = p.layout === 'grid';
      var showImg = p.ratio !== 'none';
      var mins = Math.round(c.num(p.minutes, 0));

      var steps = items.map(function (it, i) {
        var img = showImg && it.image
          ? '<div class="cb-stp__media"><img src="' + c.url(it.image) + '" alt="' + c.attr(it.alt) + '" loading="lazy" decoding="async"></div>'
          : '';
        var note = it.note
          ? '<aside class="cb-stp__note cb-stp__note--' + (it.noteKind === 'caution' ? 'caution' : 'tip') + '">' +
            '<strong class="cb-stp__noteLabel">' + (it.noteKind === 'caution' ? 'Caution' : 'Tip') + '</strong> ' +
            c.rich(it.note) + '</aside>'
          : '';
        return c.dedent(`
          <li class="cb-stp__item${img ? ' cb-stp__item--img' : ''}">
            <span class="cb-stp__num" aria-hidden="true">${i + 1}</span>
            ${img}
            <div class="cb-stp__body">
              ${it.title ? '<h3 class="cb-stp__t">' + c.rich(it.title) + '</h3>' : ''}
              ${it.text ? '<p class="cb-stp__x">' + c.rich(it.text) + '</p>' : ''}
              ${note}
            </div>
          </li>`);
      }).join('\n');

      var schema = '';
      if (p.schema && items.length) {
        var data = {
          '@context': 'https://schema.org',
          '@type': 'HowTo',
          name: CB.plainMarks(p.title) || 'Steps',
          step: items.map(function (it, i) {
            var st = { '@type': 'HowToStep', position: i + 1, name: CB.plainMarks(it.title), text: CB.plainMarks(it.text) };
            /* Only a real address is worth giving a search engine — a
               placeholder or an inline upload is not something it can fetch. */
            if (it.image && !/^data:/i.test(it.image)) st.image = String(it.image);
            return st;
          })
        };
        if (p.sub) data.description = CB.plainMarks(p.sub);
        if (mins > 0) data.totalTime = 'PT' + mins + 'M';
        schema = '\n  <script type="application/ld+json">' +
          JSON.stringify(data, null, 2).replace(/</g, '\\u003c') + '<\/script>';
      }

      var html = c.dedent(`
        <section class="${c.cls} cb-stp cb-stp--${grid ? 'grid' : 'list'}">
          <div class="cb-wrap">
            ${(p.eyebrow || p.title || p.sub || mins) ? `<header class="cb-stp__head">
              ${p.eyebrow ? '<p class="cb-stp__eyebrow">' + c.esc(p.eyebrow) + '</p>' : ''}
              ${p.title ? '<h2 class="cb-stp__title">' + c.rich(p.title) + '</h2>' : ''}
              ${p.sub ? '<p class="cb-stp__sub">' + c.rich(p.sub) + '</p>' : ''}
              ${mins > 0 ? '<p class="cb-stp__time">About ' + mins + ' minute' + (mins === 1 ? '' : 's') + '</p>' : ''}
            </header>` : ''}
            <ol class="cb-stp__list">
        ${c.indent(steps, 6)}
            </ol>
          </div>${schema}
        </section>`);

      var cols = c.clamp(c.num(p.cols, 3), 2, 4);
      var css = `
        ${s}.cb-stp { background: ${c.bg(p)}; padding-block: ${c.num(p.pad, 80)}px; }
        ${s} .cb-stp__head { max-width: 660px; margin-bottom: 40px; }
        ${s} .cb-stp__eyebrow {
          font-size: calc(var(--cb-t-label, .75em) * var(--cb-eyebrow-scale, 1)); font-weight: var(--cb-w-label, 700);
          letter-spacing: calc(.12em + var(--cb-eyebrow-track, 0em)); text-transform: uppercase;
          color: var(--cb-brand-ink, var(--cb-brand)); margin-bottom: 12px;
        }
        ${s} .cb-stp__title {
          font-size: calc(var(--cb-t-title, clamp(26px, 3.6vw, 38px)) * var(--cb-h-scale, 1)); font-weight: var(--cb-w-title, 800);
          line-height: calc(1.15 + var(--cb-h-leading, 0)); letter-spacing: calc(-.02em + var(--cb-h-track, 0em)); text-wrap: balance;
        }
        ${s} .cb-stp__sub { margin-top: 10px; color: var(--cb-muted); }
        ${s} .cb-stp__time { margin-top: 10px; font-size: var(--cb-t-small, .85em); color: var(--cb-muted); }

        ${s} .cb-stp__list { display: grid; gap: ${grid ? '28px' : '36px'}; ${grid ? 'grid-template-columns: repeat(' + cols + ', minmax(0, 1fr));' : ''} }
        ${s} .cb-stp__item { position: relative; display: grid; gap: 22px; align-items: start; }
        ${grid
          ? `${s} .cb-stp__item { grid-template-columns: 1fr; gap: 16px; }`
          : `${s} .cb-stp__item { grid-template-columns: 44px minmax(0, 1fr); }
             ${s} .cb-stp__item--img { grid-template-columns: 44px minmax(0, .75fr) minmax(0, 1.25fr); }
             ${s} .cb-stp__item + .cb-stp__item { padding-top: 36px; border-top: 1px solid var(--cb-border); }`}

        /* A drawn numeral in a circle. It is a shape, not a corner, so it stays
           round whatever the corner radius is set to. */
        ${s} .cb-stp__num {
          display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%;
          background: var(--cb-brand); font-weight: var(--cb-w-strong, 800); font-variant-numeric: tabular-nums;
        }
        ${c.pin([s + ' .cb-stp__num'], 'var(--cb-on-brand, #fff)')}
        ${s} .cb-stp__media { overflow: hidden; border-radius: var(--cb-radius); background: var(--cb-subtle); }
        ${s} .cb-stp__media img { display: block; width: 100%; aspect-ratio: ${showImg ? p.ratio : '4/3'}; object-fit: cover; }
        ${s} .cb-stp__body { display: flex; flex-direction: column; gap: 10px; }
        ${s} .cb-stp__t {
          font-size: calc(var(--cb-t-sub, clamp(20px, 2.6vw, 28px)) * var(--cb-h-scale, 1)); font-weight: var(--cb-w-sub, 700);
          line-height: calc(1.2 + var(--cb-h-leading, 0)); letter-spacing: calc(-.015em + var(--cb-h-track, 0em));
        }
        ${s} .cb-stp__x { color: var(--cb-muted); }
        ${s} .cb-stp__note {
          margin-top: 4px; padding: 12px 14px; font-size: var(--cb-t-text, .92em); color: var(--cb-ink);
          background: var(--cb-subtle); border-left: 3px solid var(--cb-brand); border-radius: calc(var(--cb-radius) * .4);
        }
        /* Caution is told apart by its label and its edge, never by colour alone. */
        ${s} .cb-stp__note--caution { border-left-color: #c2410c; }
        ${s} .cb-stp__noteLabel { font-weight: var(--cb-w-strong, 700); }

        @media (max-width: 760px) {
          ${s} .cb-stp__list { grid-template-columns: 1fr; }
          ${s} .cb-stp__item--img { grid-template-columns: 44px minmax(0, 1fr); }
          ${s} .cb-stp__item--img .cb-stp__media { grid-column: 2; }
          ${s} .cb-stp__item--img .cb-stp__body { grid-column: 2; }
        }`;

      return { html: html, css: css, js: '' };
    }
  });

  /* --------------------------------------------------------------------- */
  /* Data Bars                                                              */
  /*                                                                        */
  /* Figures drawn as bars or rings. It ships empty, for the same reason    */
  /* Table does: every number here is a claim somebody has to stand behind, */
  /* and a sample figure that survives into a live page is a false one.     */
  /*                                                                        */
  /* Nothing grows in from zero on scroll. A reveal that never finishes is  */
  /* a harmless half-faded heading anywhere else in the library; here it    */
  /* would be a bar stuck at nothing — a wrong reading, not a missing one.  */
  /* --------------------------------------------------------------------- */

  CB.register({
    id: 'data-bars',
    name: 'Data Bars',
    category: CAT,
    icon: '▭',
    blurb: 'Figures as bars or rings — sustainability goals, test results, progress. Ships empty, because every number in it is a claim.',
    props: [
      { t: 'section', label: 'Heading' },
      { k: 'eyebrow', t: 'text', label: 'Eyebrow', value: '' },
      { k: 'title', t: 'text', label: 'Section title', value: 'By the numbers' },
      { k: 'sub', t: 'textarea', label: 'Section intro', value: '' },

      { t: 'section', label: 'Figures' },
      {
        k: 'items', t: 'list', label: 'Figures', itemLabel: 'label', paste: true,
        fields: [
          { k: 'label', t: 'text', label: 'Label', value: '' },
          { k: 'value', t: 'number', label: 'Value', value: '' },
          { k: 'max', t: 'number', label: 'Out of', value: 100, help: 'What a full bar means — 100 for a percentage.' },
          { k: 'display', t: 'text', label: 'Shown as', value: '', help: 'Optional. How the figure is written, like “78%” or “1.2M lbs”. Blank uses the value.' },
          { k: 'note', t: 'text', label: 'Note', value: '' }
        ],
        value: []
      },
      {
        k: 'source', t: 'text', label: 'Source', value: '',
        help: 'Where the figures come from — “2025 Sustainability Report”. Shown under the chart.'
      },

      { t: 'section', label: 'Chart' },
      { k: 'style', t: 'select', label: 'Draw as', value: 'bars', options: [['bars', 'Bars'], ['rings', 'Rings']] },
      { k: 'cols', t: 'range', label: 'Rings per row', min: 2, max: 5, step: 1, value: 3, when: { style: ['rings'] } },
      { k: 'fill', t: 'select', label: 'Fill', value: 'brand', options: [['brand', 'Brand color'], ['ink', 'Text color']] },

      { t: 'section', label: 'Style' },
      {
        k: 'bgMode', t: 'select', label: 'Background', value: 'page',
        options: CB.BG_MODES, legacy: { key: 'bg', value: 'custom' },
        help: 'Following the scheme is what lets one Light/Dark setting reach this block.'
      },
      { k: 'bg', t: 'color', label: 'Background colour', value: '#ffffff', when: { bgMode: ['custom'] } },
      { k: 'pad', t: 'range', label: 'Vertical padding', min: 0, max: 140, step: 8, unit: 'px', value: 80 }
    ],

    render: function (p, c) {
      var s = c.s;
      var rows = (p.items || []).filter(function (it) { return it && !isNaN(figure(it.value)); });
      var rings = p.style === 'rings';

      /* Figures arrive the way a spreadsheet writes them — "1,200", "78%",
         "$1.2M" — because a pasted cell is kept as text. parseFloat stops at
         the first comma and gives up at a currency sign, which drew "1,200" as
         a bar of 1 and dropped "$1.2M" altogether. */
      function figure(v) {
        var t = String(v == null ? '' : v).trim().replace(/[\s,$€£¥%]/g, '');
        var m = /^([-+]?\d*\.?\d+)([kmb])?$/i.exec(t);
        if (!m) return NaN;
        return parseFloat(m[1]) * ({ k: 1e3, m: 1e6, b: 1e9 }[(m[2] || '').toLowerCase()] || 1);
      }
      function outOf(it) {
        var max = figure(it.max);
        return max > 0 ? max : 100;
      }
      function pct(it) {
        return Math.round(c.clamp(figure(it.value) / outOf(it) * 100, 0, 100) * 10) / 10;
      }
      /* A bare number out of 100 is a percentage and gets its sign. A figure
         somebody formatted themselves is shown exactly as they wrote it. */
      function shown(it) {
        if (String(it.display || '').trim()) return c.esc(it.display);
        var raw = String(it.value).trim();
        return c.esc(raw) + (/^[-+]?\d*\.?\d+$/.test(raw) && outOf(it) === 100 ? '%' : '');
      }

      var body;
      if (!rows.length) {
        body = '<p class="cb-db__empty">No figures yet. Add them under Figures, or paste them in from a spreadsheet.</p>';
      } else if (rings) {
        body = '<ul class="cb-db__rings">' + rows.map(function (it) {
          return '<li class="cb-db__cell">' +
            '<div class="cb-db__ring" style="--v: ' + pct(it) + '"><span class="cb-db__ringVal">' + shown(it) + '</span></div>' +
            (it.label ? '<p class="cb-db__label">' + c.esc(it.label) + '</p>' : '') +
            (it.note ? '<p class="cb-db__note">' + c.esc(it.note) + '</p>' : '') +
            '</li>';
        }).join('') + '</ul>';
      } else {
        body = '<ul class="cb-db__bars">' + rows.map(function (it) {
          return '<li class="cb-db__row">' +
            '<div class="cb-db__top"><span class="cb-db__label">' + c.esc(it.label || '') + '</span>' +
            '<span class="cb-db__val">' + shown(it) + '</span></div>' +
            '<div class="cb-db__track" aria-hidden="true"><span class="cb-db__fill" style="width: ' + pct(it) + '%"></span></div>' +
            (it.note ? '<p class="cb-db__note">' + c.esc(it.note) + '</p>' : '') +
            '</li>';
        }).join('') + '</ul>';
      }

      var html = c.dedent(`
        <section class="${c.cls} cb-db">
          <div class="cb-wrap">
            ${(p.eyebrow || p.title || p.sub) ? `<header class="cb-db__head">
              ${p.eyebrow ? '<p class="cb-db__eyebrow">' + c.esc(p.eyebrow) + '</p>' : ''}
              ${p.title ? '<h2 class="cb-db__title">' + c.rich(p.title) + '</h2>' : ''}
              ${p.sub ? '<p class="cb-db__sub">' + c.rich(p.sub) + '</p>' : ''}
            </header>` : ''}
            ${body}
            ${p.source && rows.length ? '<p class="cb-db__source">Source: ' + c.esc(p.source) + '</p>' : ''}
          </div>
        </section>`);

      var fill = p.fill === 'ink' ? 'var(--cb-ink)' : 'var(--cb-brand)';
      var css = `
        ${s}.cb-db { background: ${c.bg(p)}; padding-block: ${c.num(p.pad, 80)}px; }
        ${s} .cb-db__head { max-width: 660px; margin-bottom: 34px; }
        ${s} .cb-db__eyebrow {
          font-size: calc(var(--cb-t-label, .75em) * var(--cb-eyebrow-scale, 1)); font-weight: var(--cb-w-label, 700);
          letter-spacing: calc(.12em + var(--cb-eyebrow-track, 0em)); text-transform: uppercase;
          color: var(--cb-brand-ink, var(--cb-brand)); margin-bottom: 12px;
        }
        ${s} .cb-db__title {
          font-size: calc(var(--cb-t-title, clamp(26px, 3.6vw, 38px)) * var(--cb-h-scale, 1)); font-weight: var(--cb-w-title, 800);
          line-height: calc(1.15 + var(--cb-h-leading, 0)); letter-spacing: calc(-.02em + var(--cb-h-track, 0em));
        }
        ${s} .cb-db__sub { margin-top: 10px; color: var(--cb-muted); }
        ${s} .cb-db__empty { color: var(--cb-muted); padding-block: 24px; }

        ${s} .cb-db__bars { display: grid; gap: 22px; max-width: 820px; }
        ${s} .cb-db__top { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; margin-bottom: 8px; }
        ${s} .cb-db__label { font-weight: var(--cb-w-strong, 600); color: var(--cb-ink); }
        ${s} .cb-db__val { font-weight: var(--cb-w-strong, 700); color: var(--cb-ink); font-variant-numeric: tabular-nums; white-space: nowrap; }
        ${s} .cb-db__track { height: 12px; background: var(--cb-border); border-radius: 999px; overflow: hidden; }
        ${s} .cb-db__fill { display: block; height: 100%; background: ${fill}; border-radius: 999px; }
        ${s} .cb-db__note { margin-top: 6px; font-size: var(--cb-t-small, .85em); color: var(--cb-muted); }

        ${s} .cb-db__rings {
          display: grid; gap: 32px 24px; text-align: center;
          grid-template-columns: repeat(${c.clamp(c.num(p.cols, 3), 2, 5)}, minmax(0, 1fr));
        }
        /* The ring is a pseudo-element under a mask, so the figure in the
           middle sits on the block's own ground and is judged against that —
           and if a filter drops gradients or masks, the ring goes and the
           figure stays. */
        ${s} .cb-db__ring { position: relative; width: min(150px, 100%); aspect-ratio: 1; margin: 0 auto 14px; display: grid; place-items: center; }
        ${s} .cb-db__ring::before {
          content: ""; position: absolute; inset: 0; border-radius: 50%;
          background-color: var(--cb-border);
          background-image: conic-gradient(${fill} calc(var(--v) * 1%), var(--cb-border) 0);
          -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 13px), #000 calc(100% - 12px));
          mask: radial-gradient(farthest-side, transparent calc(100% - 13px), #000 calc(100% - 12px));
        }
        ${s} .cb-db__ringVal {
          position: relative; color: var(--cb-ink); font-variant-numeric: tabular-nums;
          font-size: calc(var(--cb-t-sub, clamp(20px, 2.6vw, 28px)) * var(--cb-h-scale, 1)); font-family: var(--cb-h-font, inherit); font-weight: var(--cb-w-num, 800);
          letter-spacing: -.02em;
        }
        ${s} .cb-db__cell .cb-db__note { margin-top: 4px; }
        ${s} .cb-db__source { margin-top: 26px; font-size: var(--cb-t-small, .85em); color: var(--cb-muted); }

        @media (max-width: 640px) {
          ${s} .cb-db__rings { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }`;

      return { html: html, css: css, js: '' };
    }
  });

  /* --------------------------------------------------------------------- */
  /* People                                                                 */
  /*                                                                        */
  /* Sales reps, specialists, leadership. The contact details are real      */
  /* mailto: and tel: links showing the address and number themselves,      */
  /* because the thing a visitor usually wants is to copy them.            */
  /* --------------------------------------------------------------------- */

  CB.register({
    id: 'people',
    name: 'People',
    category: CAT,
    icon: '☺',
    blurb: 'Sales reps, specialists or leadership — photo, role, territory, and email and phone links people can actually use.',
    props: [
      { t: 'section', label: 'Heading' },
      { k: 'eyebrow', t: 'text', label: 'Eyebrow', value: 'Talk to us' },
      { k: 'title', t: 'text', label: 'Section title', value: 'Your local team' },
      { k: 'sub', t: 'textarea', label: 'Section intro', value: 'Specialists who know the products and the codes in your region.' },
      { k: 'align', t: 'select', label: 'Heading alignment', value: 'left', options: [['left', 'Left'], ['center', 'Center']] },

      { t: 'section', label: 'People' },
      {
        k: 'items', t: 'list', label: 'People', itemLabel: 'name', paste: true,
        fields: [
          { k: 'photo', t: 'image', label: 'Photo', value: '' },
          { k: 'alt', t: 'text', label: 'Alt text', value: '', help: 'Usually just their name. Leave empty if the name is already beside the photo.' },
          { k: 'name', t: 'text', label: 'Name', value: 'Name' },
          { k: 'role', t: 'text', label: 'Role', value: '' },
          { k: 'area', t: 'text', label: 'Territory or specialty', value: '' },
          { k: 'email', t: 'text', label: 'Email', value: '' },
          { k: 'phone', t: 'text', label: 'Phone', value: '' },
          { k: 'link', t: 'text', label: 'Profile link', value: '' },
          { k: 'linkLabel', t: 'text', label: 'Profile link text', value: 'View profile' }
        ],
        value: [
          { photo: CB.ph(400, 400, 'JE', '#96694c', '#2b241f'), alt: '', name: 'Jordan Ellis', role: 'Regional sales manager',
            area: 'Southeast', email: 'jordan.ellis@example.com', phone: '+1 (770) 555-0142', link: '', linkLabel: 'View profile' },
          { photo: CB.ph(400, 400, 'PN', '#6f4c37', '#141210'), alt: '', name: 'Priya Natarajan', role: 'Applications engineer',
            area: 'Data center and industrial', email: 'priya.natarajan@example.com', phone: '+1 (770) 555-0167', link: '', linkLabel: 'View profile' },
          { photo: CB.ph(400, 400, 'MB', '#2b241f', '#4a443e'), alt: '', name: 'Marcus Bell', role: 'Distributor accounts',
            area: 'Midwest', email: 'marcus.bell@example.com', phone: '+1 (770) 555-0118', link: '', linkLabel: 'View profile' },
          { photo: CB.ph(400, 400, 'ER', '#4a443e', '#96694c'), alt: '', name: 'Elena Ruiz', role: 'Training specialist',
            area: 'Contractor programs', email: 'elena.ruiz@example.com', phone: '+1 (770) 555-0193', link: '', linkLabel: 'View profile' }
        ]
      },

      { t: 'section', label: 'Layout' },
      { k: 'cols', t: 'range', label: 'Columns (desktop)', min: 2, max: 4, step: 1, value: 4 },
      { k: 'photo', t: 'select', label: 'Photos', value: 'circle', options: [['circle', 'Round'], ['square', 'Square, follows the corner setting'], ['none', 'No photos']] },

      { t: 'section', label: 'Style' },
      { k: 'variant', t: 'select', label: 'Card style', value: 'outline', options: [['outline', 'Outlined'], ['elevated', 'Elevated'], ['flat', 'Flat / borderless']] },
      {
        k: 'bgMode', t: 'select', label: 'Background', value: 'page',
        options: CB.BG_MODES, legacy: { key: 'bg', value: 'custom' },
        help: 'Following the scheme is what lets one Light/Dark setting reach this block.'
      },
      { k: 'bg', t: 'color', label: 'Background colour', value: '#ffffff', when: { bgMode: ['custom'] } },
      { k: 'pad', t: 'range', label: 'Vertical padding', min: 0, max: 140, step: 8, unit: 'px', value: 80 }
    ],

    render: function (p, c) {
      var s = c.s;
      var items = (p.items || []).filter(Boolean);
      var photos = p.photo !== 'none';

      var cards = items.map(function (it) {
        /* The dialed number is the line itself. An extension written after it
           ("ext. 12", "x12") stays in the visible text but is not dialed —
           stripping every non-digit used to run it into the number. */
        var tel = String(it.phone || '').replace(/\s*(?:ext\.?|extension|x|#)\s*\d+\s*$/i, '').replace(/[^\d+]/g, '');
        var contact = [];
        /* A long address in a narrow card breaks after the @ first, rather than
           wherever it runs out of room — "example.co" with "m" on a line alone. */
        if (it.email) contact.push('<li><a class="cb-pp__link" href="mailto:' + c.attr(String(it.email).trim()) + '">' +
          c.esc(it.email).replace('@', '@<wbr>') + '</a></li>');
        if (it.phone && tel) contact.push('<li><a class="cb-pp__link" href="tel:' + c.attr(tel) + '">' + c.esc(it.phone) + '</a></li>');
        if (it.link) contact.push('<li><a class="cb-pp__link" href="' + c.url(it.link) + '">' + c.esc(it.linkLabel || 'View profile') + '</a></li>');
        return c.dedent(`
          <li class="cb-pp__card">
            ${photos && it.photo ? '<img class="cb-pp__photo" src="' + c.url(it.photo) + '" alt="' + c.attr(it.alt) + '" loading="lazy" decoding="async">' : ''}
            <div class="cb-pp__body">
              ${it.name ? '<h3 class="cb-pp__name">' + c.esc(it.name) + '</h3>' : ''}
              ${it.role ? '<p class="cb-pp__role">' + c.esc(it.role) + '</p>' : ''}
              ${it.area ? '<p class="cb-pp__area">' + c.esc(it.area) + '</p>' : ''}
              ${contact.length ? '<ul class="cb-pp__contact">' + contact.join('') + '</ul>' : ''}
            </div>
          </li>`);
      }).join('\n');

      var html = c.dedent(`
        <section class="${c.cls} cb-pp">
          <div class="cb-wrap">
            ${(p.eyebrow || p.title || p.sub) ? `<header class="cb-pp__head">
              ${p.eyebrow ? '<p class="cb-pp__eyebrow">' + c.esc(p.eyebrow) + '</p>' : ''}
              ${p.title ? '<h2 class="cb-pp__title">' + c.rich(p.title) + '</h2>' : ''}
              ${p.sub ? '<p class="cb-pp__sub">' + c.rich(p.sub) + '</p>' : ''}
            </header>` : ''}
            <ul class="cb-pp__grid">
        ${c.indent(cards, 6)}
            </ul>
          </div>
        </section>`);

      var card = {
        outline: 'background: var(--cb-surface); border: 1px solid var(--cb-border);',
        elevated: 'background: var(--cb-surface); border: 1px solid transparent; box-shadow: 0 12px 30px -22px rgba(20,18,16,.5);',
        flat: 'background: transparent; border: 1px solid transparent; padding-inline: 0;'
      }[p.variant] || '';
      var cols = c.clamp(c.num(p.cols, 4), 2, 4);

      var css = `
        ${s}.cb-pp { background: ${c.bg(p)}; padding-block: ${c.num(p.pad, 80)}px; }
        ${s} .cb-pp__head { max-width: 660px; margin-bottom: 34px; ${p.align === 'center' ? 'margin-inline: auto; text-align: center;' : ''} }
        ${s} .cb-pp__eyebrow {
          font-size: calc(var(--cb-t-label, .75em) * var(--cb-eyebrow-scale, 1)); font-weight: var(--cb-w-label, 700);
          letter-spacing: calc(.12em + var(--cb-eyebrow-track, 0em)); text-transform: uppercase;
          color: var(--cb-brand-ink, var(--cb-brand)); margin-bottom: 12px;
        }
        ${s} .cb-pp__title {
          font-size: calc(var(--cb-t-title, clamp(26px, 3.6vw, 38px)) * var(--cb-h-scale, 1)); font-weight: var(--cb-w-title, 800);
          line-height: calc(1.15 + var(--cb-h-leading, 0)); letter-spacing: calc(-.02em + var(--cb-h-track, 0em));
        }
        ${s} .cb-pp__sub { margin-top: 10px; color: var(--cb-muted); }
        ${s} .cb-pp__grid { display: grid; gap: 24px; grid-template-columns: repeat(${cols}, minmax(0, 1fr)); }
        ${s} .cb-pp__card {
          display: flex; flex-direction: column; gap: 16px; padding: 22px;
          border-radius: var(--cb-radius); ${card}
        }
        ${s} .cb-pp__photo {
          display: block; width: 96px; aspect-ratio: 1; object-fit: cover; background: var(--cb-subtle);
          border-radius: ${p.photo === 'square' ? 'calc(var(--cb-radius) * .8)' : '50%'};
        }
        ${s} .cb-pp__body { display: flex; flex-direction: column; gap: 4px; }
        ${s} .cb-pp__name {
          font-size: var(--cb-t-card, 1.12em); font-weight: var(--cb-w-card, 700);
          line-height: calc(1.3 + var(--cb-h-leading, 0)); letter-spacing: calc(-.01em + var(--cb-h-track, 0em));
        }
        ${s} .cb-pp__role { font-size: var(--cb-t-text, .92em); color: var(--cb-ink); }
        ${s} .cb-pp__area { font-size: var(--cb-t-small, .85em); color: var(--cb-muted); }
        ${s} .cb-pp__contact { margin-top: 10px; display: flex; flex-direction: column; gap: 4px; font-size: var(--cb-t-text, .92em); }
        ${s} .cb-pp__link {
          color: var(--cb-brand-ink, var(--cb-brand)); text-decoration: underline; text-underline-offset: .18em;
          overflow-wrap: anywhere;
        }
        @media (max-width: 900px) { ${s} .cb-pp__grid { grid-template-columns: repeat(${Math.min(2, cols)}, minmax(0, 1fr)); } }
        @media (max-width: 520px) { ${s} .cb-pp__grid { grid-template-columns: 1fr; } }`;

      return { html: html, css: css, js: '' };
    }
  });
})();
