/* @ds-bundle: {"format":3,"namespace":"AdjustlyDesignSystem_e51731","components":[{"name":"Button","sourcePath":"components/actions/Button.jsx"},{"name":"TextLink","sourcePath":"components/actions/TextLink.jsx"},{"name":"ArticleCard","sourcePath":"components/cards/ArticleCard.jsx"},{"name":"BenefitCard","sourcePath":"components/cards/BenefitCard.jsx"},{"name":"ServiceCard","sourcePath":"components/cards/ServiceCard.jsx"},{"name":"SpecialtyCard","sourcePath":"components/cards/SpecialtyCard.jsx"},{"name":"Badge","sourcePath":"components/feedback/Badge.jsx"},{"name":"DisclaimerCallout","sourcePath":"components/feedback/DisclaimerCallout.jsx"},{"name":"LicenseBadge","sourcePath":"components/feedback/LicenseBadge.jsx"},{"name":"Field","sourcePath":"components/forms/Field.jsx"},{"name":"LeadForm","sourcePath":"components/forms/LeadForm.jsx"},{"name":"FaqAccordion","sourcePath":"components/navigation/FaqAccordion.jsx"},{"name":"ProcessTracker","sourcePath":"components/navigation/ProcessTracker.jsx"},{"name":"SiteFooter","sourcePath":"components/navigation/SiteFooter.jsx"},{"name":"SiteHeader","sourcePath":"components/navigation/SiteHeader.jsx"},{"name":"TrustBar","sourcePath":"components/navigation/TrustBar.jsx"}],"sourceHashes":{"components/actions/Button.jsx":"1263f43c6f12","components/actions/TextLink.jsx":"147e1d585924","components/cards/ArticleCard.jsx":"9ff40d2cb498","components/cards/BenefitCard.jsx":"7916153a871f","components/cards/ServiceCard.jsx":"3c96c09aa41b","components/cards/SpecialtyCard.jsx":"b1a850d147a0","components/feedback/Badge.jsx":"8eab5c0d3270","components/feedback/DisclaimerCallout.jsx":"25708e597ccd","components/feedback/LicenseBadge.jsx":"5f157fe64313","components/forms/Field.jsx":"c4620a791b3a","components/forms/LeadForm.jsx":"a9a593fdd146","components/navigation/FaqAccordion.jsx":"19f598d1b7a2","components/navigation/ProcessTracker.jsx":"c915879c8c39","components/navigation/SiteFooter.jsx":"6e1ad1e68e94","components/navigation/SiteHeader.jsx":"e8a9b6b6ece5","components/navigation/TrustBar.jsx":"69437edc684f"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.AdjustlyDesignSystem_e51731 = window.AdjustlyDesignSystem_e51731 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/actions/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Inject component CSS once (hover/focus/press states need real CSS). */
const CSS = `
.adj-btn {
  --_bg: var(--blue-500); --_fg: #fff; --_bd: transparent;
  font-family: var(--font-sans); font-weight: 600; line-height: 1;
  display: inline-flex; align-items: center; justify-content: center; gap: 0.55em;
  border: 1.5px solid var(--_bd); background: var(--_bg); color: var(--_fg);
  border-radius: var(--radius-sm); cursor: pointer; text-decoration: none;
  letter-spacing: 0.01em; white-space: nowrap;
  transition: background var(--dur-fast) var(--ease-out),
              color var(--dur-fast) var(--ease-out),
              border-color var(--dur-fast) var(--ease-out),
              transform var(--dur-fast) var(--ease-out);
}
.adj-btn svg { width: 1.15em; height: 1.15em; }
.adj-btn--md { font-size: var(--fs-base); padding: 0.78em 1.4em; }
.adj-btn--sm { font-size: var(--fs-sm); padding: 0.6em 1em; }
.adj-btn--lg { font-size: 1.0625rem; padding: 0.95em 1.7em; }
.adj-btn--full { width: 100%; }

.adj-btn--primary { --_bg: var(--blue-500); --_fg:#fff; }
.adj-btn--primary:hover { --_bg: var(--blue-600); }
.adj-btn--primary:active { --_bg: var(--navy-700); transform: translateY(1px); }

.adj-btn--secondary { --_bg: transparent; --_fg: var(--navy-700); --_bd: var(--navy-700); }
.adj-btn--secondary:hover { --_bg: var(--navy-700); --_fg:#fff; }
.adj-btn--secondary:active { --_bg: var(--navy-900); transform: translateY(1px); }

.adj-btn--text { --_bg: transparent; --_fg: var(--blue-500); --_bd: transparent; padding-inline: 0.25em; border-radius: var(--radius-xs); }
.adj-btn--text:hover { --_fg: var(--blue-600); text-decoration: underline; text-underline-offset: 3px; }

.adj-btn--inverse { --_bg:#fff; --_fg: var(--navy-700); }
.adj-btn--inverse:hover { --_bg: var(--ice-100); }

.adj-btn:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }
.adj-btn[aria-disabled="true"], .adj-btn:disabled {
  opacity: 0.45; pointer-events: none; cursor: not-allowed;
}
`;
if (typeof document !== 'undefined' && !document.getElementById('adj-btn-css')) {
  const s = document.createElement('style');
  s.id = 'adj-btn-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/**
 * Adjustly button. Primary = Adjustly Blue fill (CTAs), secondary = navy outline,
 * text = quiet link-button. Renders an <a> when `href` is set, else a <button>.
 */
function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  href,
  disabled = false,
  fullWidth = false,
  type = 'button',
  onClick,
  ...rest
}) {
  React.useEffect(() => {
    if (icon && typeof window !== 'undefined' && window.lucide) window.lucide.createIcons();
  }, [icon]);
  const className = ['adj-btn', `adj-btn--${variant}`, `adj-btn--${size}`, fullWidth ? 'adj-btn--full' : '', rest.className || ''].join(' ').trim();
  const iconEl = icon ? /*#__PURE__*/React.createElement("i", {
    "data-lucide": icon,
    "aria-hidden": "true"
  }) : null;
  const content = /*#__PURE__*/React.createElement(React.Fragment, null, iconPosition === 'left' && iconEl, children && /*#__PURE__*/React.createElement("span", null, children), iconPosition === 'right' && iconEl);
  if (href && !disabled) {
    return /*#__PURE__*/React.createElement("a", _extends({
      href: href,
      className: className,
      onClick: onClick
    }, rest), content);
  }
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    className: className,
    disabled: disabled,
    "aria-disabled": disabled || undefined,
    onClick: onClick
  }, rest), content);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/Button.jsx", error: String((e && e.message) || e) }); }

// components/actions/TextLink.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.adj-link {
  font-family: var(--font-sans); font-weight: 600; color: var(--blue-500);
  text-decoration: none; display: inline-flex; align-items: center; gap: 0.4em;
  border-bottom: 1.5px solid transparent; padding-bottom: 1px;
  transition: color var(--dur-fast) var(--ease-out), border-color var(--dur-fast) var(--ease-out);
}
.adj-link svg { width: 1em; height: 1em; transition: transform var(--dur-fast) var(--ease-out); }
.adj-link:hover { color: var(--blue-600); border-bottom-color: currentColor; }
.adj-link:hover svg { transform: translateX(2px); }
.adj-link:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 3px; border-radius: var(--radius-xs); }
.adj-link--quiet { color: var(--navy-700); }
.adj-link--inverse { color: var(--sky-300); }
.adj-link--inverse:hover { color: #fff; }
`;
if (typeof document !== 'undefined' && !document.getElementById('adj-link-css')) {
  const s = document.createElement('style');
  s.id = 'adj-link-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/** Inline text link with an optional trailing Lucide arrow that nudges on hover. */
function TextLink({
  children,
  href = '#',
  icon = 'arrow-right',
  variant = 'default',
  ...rest
}) {
  React.useEffect(() => {
    if (icon && typeof window !== 'undefined' && window.lucide) window.lucide.createIcons();
  }, [icon]);
  const cls = ['adj-link', variant !== 'default' ? `adj-link--${variant}` : '', rest.className || ''].join(' ').trim();
  return /*#__PURE__*/React.createElement("a", _extends({
    href: href,
    className: cls
  }, rest), /*#__PURE__*/React.createElement("span", null, children), icon && /*#__PURE__*/React.createElement("i", {
    "data-lucide": icon,
    "aria-hidden": "true"
  }));
}
Object.assign(__ds_scope, { TextLink });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/TextLink.jsx", error: String((e && e.message) || e) }); }

// components/cards/ArticleCard.jsx
try { (() => {
const CSS = `
.adj-acard {
  display: flex; flex-direction: column; background: var(--surface-card);
  border: var(--border-1); border-radius: var(--radius-md); overflow: hidden;
  text-decoration: none; color: inherit;
  transition: border-color var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out);
}
.adj-acard:hover { border-color: var(--sky-300); box-shadow: var(--shadow-card-hover); }
.adj-acard:hover .adj-acard__title { color: var(--blue-600); }
.adj-acard:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }
.adj-acard__media {
  aspect-ratio: 16 / 10; background: var(--ice-100); position: relative; overflow: hidden;
  display: flex; align-items: center; justify-content: center;
}
.adj-acard__media img { width: 100%; height: 100%; object-fit: cover; display: block; filter: saturate(0.92); }
.adj-acard__media .adj-acard__ph { width: 46%; opacity: 0.16; }
.adj-acard__body { padding: var(--space-5); display: flex; flex-direction: column; gap: var(--space-3); flex: 1; }
.adj-acard__eyebrow {
  font-family: var(--font-mono); font-size: var(--fs-xs); letter-spacing: var(--ls-eyebrow);
  text-transform: uppercase; color: var(--accent-strong); font-weight: 500;
}
.adj-acard__title { font-family: var(--font-display); font-size: var(--fs-h4); font-weight: 600;
  color: var(--text-brand); line-height: 1.22; margin: 0; font-variation-settings:"opsz" 44;
  transition: color var(--dur-fast) var(--ease-out); text-wrap: balance; }
.adj-acard__excerpt { color: var(--slate-600); font-size: var(--fs-sm); line-height: 1.55; margin: 0; flex: 1; }
.adj-acard__meta { font-family: var(--font-mono); font-size: var(--fs-xs); color: var(--slate-500);
  letter-spacing: 0.04em; display: flex; align-items: center; gap: var(--space-2); }
`;
if (typeof document !== 'undefined' && !document.getElementById('adj-acard-css')) {
  const s = document.createElement('style');
  s.id = 'adj-acard-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/**
 * Editorial article/guide card. Pass `image` (cool-toned photography URL).
 * When omitted, a low-contrast shield watermark stands in for real imagery.
 */
function ArticleCard({
  category = 'Guide',
  title,
  excerpt,
  readTime,
  image,
  markSrc,
  href = '#'
}) {
  return /*#__PURE__*/React.createElement("a", {
    className: "adj-acard",
    href: href
  }, /*#__PURE__*/React.createElement("div", {
    className: "adj-acard__media"
  }, image ? /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: ""
  }) : markSrc ? /*#__PURE__*/React.createElement("img", {
    className: "adj-acard__ph",
    src: markSrc,
    alt: ""
  }) : null), /*#__PURE__*/React.createElement("div", {
    className: "adj-acard__body"
  }, /*#__PURE__*/React.createElement("span", {
    className: "adj-acard__eyebrow"
  }, category), /*#__PURE__*/React.createElement("h3", {
    className: "adj-acard__title"
  }, title), excerpt && /*#__PURE__*/React.createElement("p", {
    className: "adj-acard__excerpt"
  }, excerpt), readTime && /*#__PURE__*/React.createElement("span", {
    className: "adj-acard__meta"
  }, readTime)));
}
Object.assign(__ds_scope, { ArticleCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/ArticleCard.jsx", error: String((e && e.message) || e) }); }

// components/cards/BenefitCard.jsx
try { (() => {
const CSS = `
.adj-bcard {
  display: flex; flex-direction: column; gap: var(--space-3);
  padding: var(--space-5) 0; border-top: 2px solid var(--navy-700);
}
.adj-bcard__top { display: flex; align-items: center; gap: var(--space-3); }
.adj-bcard__icon { color: var(--blue-500); display: inline-flex; }
.adj-bcard__icon svg { width: 28px; height: 28px; }
.adj-bcard__num {
  font-family: var(--font-mono); font-size: var(--fs-sm); font-weight: 600;
  color: var(--slate-500); letter-spacing: 0.06em;
}
.adj-bcard__title { font-family: var(--font-display); font-size: var(--fs-h4); font-weight: 600;
  color: var(--text-brand); margin: 0; line-height: 1.2; font-variation-settings:"opsz" 40; }
.adj-bcard__body { color: var(--slate-600); margin: 0; font-size: var(--fs-base); line-height: 1.55; }
.adj-bcard--inverse { border-top-color: var(--sky-500); }
.adj-bcard--inverse .adj-bcard__title { color: #fff; }
.adj-bcard--inverse .adj-bcard__body { color: var(--text-on-inverse-muted); }
.adj-bcard--inverse .adj-bcard__icon { color: var(--sky-300); }
.adj-bcard--inverse .adj-bcard__num { color: var(--sky-300); }
`;
if (typeof document !== 'undefined' && !document.getElementById('adj-bcard-css')) {
  const s = document.createElement('style');
  s.id = 'adj-bcard-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/** Benefit/value card: a top hairline accent rule, an icon OR a step number, title, body. */
function BenefitCard({
  icon,
  number,
  title,
  children,
  inverse = false
}) {
  React.useEffect(() => {
    if (icon && typeof window !== 'undefined' && window.lucide) window.lucide.createIcons();
  }, [icon]);
  return /*#__PURE__*/React.createElement("div", {
    className: `adj-bcard${inverse ? ' adj-bcard--inverse' : ''}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "adj-bcard__top"
  }, icon && /*#__PURE__*/React.createElement("span", {
    className: "adj-bcard__icon"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": icon,
    "aria-hidden": "true"
  })), number && /*#__PURE__*/React.createElement("span", {
    className: "adj-bcard__num"
  }, number)), /*#__PURE__*/React.createElement("h3", {
    className: "adj-bcard__title"
  }, title), /*#__PURE__*/React.createElement("p", {
    className: "adj-bcard__body"
  }, children));
}
Object.assign(__ds_scope, { BenefitCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/BenefitCard.jsx", error: String((e && e.message) || e) }); }

// components/cards/ServiceCard.jsx
try { (() => {
const CSS = `
.adj-scard {
  display: flex; flex-direction: column; gap: var(--space-4);
  background: var(--surface-card); border: var(--border-1);
  border-radius: var(--radius-md); padding: var(--space-6);
  position: relative; isolation: isolate;
  transition: border-color var(--dur-base) var(--ease-out),
              box-shadow var(--dur-base) var(--ease-out),
              transform var(--dur-base) var(--ease-out);
}
.adj-scard::before {
  content: ""; position: absolute; inset: -1px -1px auto -1px; height: 2px;
  background: var(--sky-500); border-radius: var(--radius-md) var(--radius-md) 0 0;
  transform: scaleX(0); transform-origin: left; opacity: 0;
  transition: transform var(--dur-base) var(--ease-out), opacity var(--dur-base) var(--ease-out);
}
.adj-scard:hover { border-color: var(--sky-300); box-shadow: var(--shadow-card-hover); }
.adj-scard:hover::before { transform: scaleX(1); opacity: 1; }
.adj-scard:focus-within { border-color: var(--sky-300); }
.adj-scard__icon {
  width: 52px; height: 52px; display: inline-flex; align-items: center; justify-content: center;
  border: 1.5px solid var(--navy-700); border-radius: var(--radius-sm); color: var(--navy-700);
  background: var(--ice-100);
}
.adj-scard__icon svg { width: 26px; height: 26px; }
.adj-scard__title { font-family: var(--font-display); font-size: var(--fs-h4); color: var(--text-brand);
  font-weight: 600; line-height: 1.2; margin: 0; font-variation-settings: "opsz" 48; }
.adj-scard__body { color: var(--slate-600); font-size: var(--fs-base); line-height: 1.55; margin: 0; flex: 1; }
.adj-scard__foot { margin-top: var(--space-2); }
`;
if (typeof document !== 'undefined' && !document.getElementById('adj-scard-css')) {
  const s = document.createElement('style');
  s.id = 'adj-scard-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/** Service offering card: icon tile, serif title, description, optional link. */
function ServiceCard({
  icon = 'shield-check',
  title,
  children,
  href,
  linkLabel = 'Learn more'
}) {
  React.useEffect(() => {
    if (typeof window !== 'undefined' && window.lucide) window.lucide.createIcons();
  });
  return /*#__PURE__*/React.createElement("article", {
    className: "adj-scard"
  }, /*#__PURE__*/React.createElement("span", {
    className: "adj-scard__icon"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": icon,
    "aria-hidden": "true"
  })), /*#__PURE__*/React.createElement("h3", {
    className: "adj-scard__title"
  }, title), /*#__PURE__*/React.createElement("p", {
    className: "adj-scard__body"
  }, children), href && /*#__PURE__*/React.createElement("div", {
    className: "adj-scard__foot"
  }, /*#__PURE__*/React.createElement("a", {
    className: "adj-link",
    href: href
  }, /*#__PURE__*/React.createElement("span", null, linkLabel), /*#__PURE__*/React.createElement("i", {
    "data-lucide": "arrow-right",
    "aria-hidden": "true"
  }))));
}
Object.assign(__ds_scope, { ServiceCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/ServiceCard.jsx", error: String((e && e.message) || e) }); }

// components/cards/SpecialtyCard.jsx
try { (() => {
const CSS = `
.adj-spec {
  display: flex; gap: var(--space-4); align-items: flex-start;
  background: var(--surface-card); border: var(--border-1); border-left: 3px solid var(--sky-500);
  border-radius: var(--radius-sm); padding: var(--space-5);
  transition: border-color var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out);
}
.adj-spec:hover { box-shadow: var(--shadow-sm); border-left-color: var(--blue-500); }
.adj-spec__icon { color: var(--blue-500); flex: none; margin-top: 2px; }
.adj-spec__icon svg { width: 26px; height: 26px; }
.adj-spec__title { font-family: var(--font-sans); font-weight: 600; font-size: var(--fs-base);
  color: var(--text-brand); margin: 0 0 var(--space-1); letter-spacing: 0.005em; }
.adj-spec__body { color: var(--slate-600); font-size: var(--fs-sm); line-height: 1.5; margin: 0; }
.adj-spec__tag { display: inline-block; margin-top: var(--space-3);
  font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.06em; text-transform: uppercase;
  color: var(--slate-500); border: var(--border-1); border-radius: var(--radius-pill);
  padding: 3px 10px; }
`;
if (typeof document !== 'undefined' && !document.getElementById('adj-spec-css')) {
  const s = document.createElement('style');
  s.id = 'adj-spec-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/** Network-specialty card: a peril/specialty the restoration network covers. */
function SpecialtyCard({
  icon = 'shield-check',
  title,
  children,
  tag
}) {
  React.useEffect(() => {
    if (typeof window !== 'undefined' && window.lucide) window.lucide.createIcons();
  });
  return /*#__PURE__*/React.createElement("div", {
    className: "adj-spec"
  }, /*#__PURE__*/React.createElement("span", {
    className: "adj-spec__icon"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": icon,
    "aria-hidden": "true"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h4", {
    className: "adj-spec__title"
  }, title), /*#__PURE__*/React.createElement("p", {
    className: "adj-spec__body"
  }, children), tag && /*#__PURE__*/React.createElement("span", {
    className: "adj-spec__tag"
  }, tag)));
}
Object.assign(__ds_scope, { SpecialtyCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/SpecialtyCard.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.adj-badge {
  display: inline-flex; align-items: center; gap: 6px; font-family: var(--font-mono);
  font-size: var(--fs-xs); font-weight: 500; letter-spacing: 0.06em; text-transform: uppercase;
  padding: 4px 10px; border-radius: var(--radius-pill); border: 1px solid transparent; line-height: 1.3;
}
.adj-badge svg { width: 13px; height: 13px; }
.adj-badge--neutral { background: var(--ice-100); color: var(--navy-700); border-color: var(--ice-200); }
.adj-badge--brand   { background: var(--navy-700); color: #fff; }
.adj-badge--accent  { background: transparent; color: var(--blue-600); border-color: var(--sky-300); }
.adj-badge--success { background: var(--success-100); color: var(--success-600); }
.adj-badge--warning { background: var(--warning-100); color: var(--warning-600); }
.adj-badge--danger  { background: var(--danger-100); color: var(--danger-600); }
.adj-badge--outline { background: transparent; color: var(--slate-600); border-color: var(--line-200); }
`;
if (typeof document !== 'undefined' && !document.getElementById('adj-badge-css')) {
  const s = document.createElement('style');
  s.id = 'adj-badge-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/** Small status / category badge. Mono, uppercase, pill. */
function Badge({
  children,
  variant = 'neutral',
  icon,
  ...rest
}) {
  React.useEffect(() => {
    if (icon && typeof window !== 'undefined' && window.lucide) window.lucide.createIcons();
  }, [icon]);
  return /*#__PURE__*/React.createElement("span", _extends({
    className: `adj-badge adj-badge--${variant}`
  }, rest), icon && /*#__PURE__*/React.createElement("i", {
    "data-lucide": icon,
    "aria-hidden": "true"
  }), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Badge.jsx", error: String((e && e.message) || e) }); }

// components/feedback/DisclaimerCallout.jsx
try { (() => {
const CSS = `
.adj-disc {
  display: flex; gap: var(--space-3); align-items: flex-start;
  background: var(--surface-page); border: var(--border-1); border-left: 3px solid var(--slate-500);
  border-radius: var(--radius-sm); padding: var(--space-4) var(--space-5);
  font-size: var(--fs-sm); color: var(--slate-600); line-height: 1.55;
}
.adj-disc__icon { color: var(--slate-500); flex: none; margin-top: 1px; }
.adj-disc__icon svg { width: 18px; height: 18px; }
.adj-disc__title { font-family: var(--font-sans); font-weight: 600; color: var(--text-brand);
  font-size: var(--fs-sm); margin: 0 0 3px; }
.adj-disc p { margin: 0; }
.adj-disc a { color: var(--blue-500); text-decoration: underline; text-underline-offset: 2px; }
@media (max-width: 480px){ .adj-disc { padding: var(--space-4); gap: var(--space-2); } .adj-disc__icon { display: none; } }
.adj-disc--info { border-left-color: var(--blue-500); }
.adj-disc--info .adj-disc__icon { color: var(--blue-500); }
.adj-disc--warning { border-left-color: var(--warning-600); background: var(--warning-100); }
.adj-disc--warning .adj-disc__icon { color: var(--warning-600); }
.adj-disc--inverse { background: var(--navy-800); border-color: var(--border-on-inverse);
  border-left-color: var(--sky-500); color: var(--text-on-inverse-muted); }
.adj-disc--inverse .adj-disc__title { color: #fff; }
.adj-disc--inverse .adj-disc__icon { color: var(--sky-300); }
.adj-disc--inverse a { color: var(--sky-300); }
`;
if (typeof document !== 'undefined' && !document.getElementById('adj-disc-css')) {
  const s = document.createElement('style');
  s.id = 'adj-disc-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}
const ICONS = {
  default: 'info',
  info: 'info',
  warning: 'alert-triangle',
  inverse: 'shield'
};

/**
 * Compliance disclaimer / fine-print callout. Use wherever claims advice appears:
 * "represents owners not insurers", "educational, not legal advice", "free, no obligation".
 */
function DisclaimerCallout({
  title,
  children,
  variant = 'default',
  icon
}) {
  React.useEffect(() => {
    if (typeof window !== 'undefined' && window.lucide) window.lucide.createIcons();
  });
  const ic = icon || ICONS[variant] || 'info';
  return /*#__PURE__*/React.createElement("div", {
    className: `adj-disc adj-disc--${variant}`,
    role: "note"
  }, /*#__PURE__*/React.createElement("span", {
    className: "adj-disc__icon"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": ic,
    "aria-hidden": "true"
  })), /*#__PURE__*/React.createElement("div", null, title && /*#__PURE__*/React.createElement("p", {
    className: "adj-disc__title"
  }, title), /*#__PURE__*/React.createElement("p", null, children)));
}
Object.assign(__ds_scope, { DisclaimerCallout });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/DisclaimerCallout.jsx", error: String((e && e.message) || e) }); }

// components/feedback/LicenseBadge.jsx
try { (() => {
const CSS = `
.adj-licbadge {
  display: inline-flex; align-items: center; gap: var(--space-3);
  background: var(--success-100); border: 1px solid #BFE0CE; border-radius: var(--radius-sm);
  padding: 10px 14px; color: var(--success-600);
}
.adj-licbadge__mark { width: 30px; height: 30px; flex: none; display:flex; align-items:center; justify-content:center;
  background: var(--success-600); border-radius: 50%; color: #fff; }
.adj-licbadge__mark svg { width: 18px; height: 18px; }
.adj-licbadge__text { display:flex; flex-direction: column; line-height: 1.2; }
.adj-licbadge__lead { font-family: var(--font-sans); font-weight: 600; font-size: var(--fs-sm); color: var(--success-600); }
.adj-licbadge__num { font-family: var(--font-mono); font-size: var(--fs-xs); letter-spacing: 0.04em; color: var(--slate-600); }
.adj-licbadge--inverse { background: rgba(30,122,85,0.16); border-color: rgba(120,200,160,0.4); }
.adj-licbadge--inverse .adj-licbadge__lead { color: #9BE3C0; }
.adj-licbadge--inverse .adj-licbadge__num { color: var(--text-on-inverse-muted); }
.adj-licbadge--compact { padding: 6px 10px; }
.adj-licbadge--compact .adj-licbadge__mark { width: 22px; height: 22px; }
.adj-licbadge--compact .adj-licbadge__mark svg { width: 14px; height: 14px; }
`;
if (typeof document !== 'undefined' && !document.getElementById('adj-licbadge-css')) {
  const s = document.createElement('style');
  s.id = 'adj-licbadge-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/**
 * "License Verified" trust badge. Pass the real license number + jurisdiction.
 * Never display unless the license is genuinely verifiable.
 */
function LicenseBadge({
  number = (typeof window !== 'undefined' && window.ADJUSTLY && window.ADJUSTLY.LICENSE && window.ADJUSTLY.LICENSE.number) || '',
  state = 'Licensed Public Adjuster',
  inverse = false,
  compact = false
}) {
  React.useEffect(() => {
    if (typeof window !== 'undefined' && window.lucide) window.lucide.createIcons();
  });
  return /*#__PURE__*/React.createElement("span", {
    className: `adj-licbadge${inverse ? ' adj-licbadge--inverse' : ''}${compact ? ' adj-licbadge--compact' : ''}`
  }, /*#__PURE__*/React.createElement("span", {
    className: "adj-licbadge__mark"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "badge-check",
    "aria-hidden": "true"
  })), /*#__PURE__*/React.createElement("span", {
    className: "adj-licbadge__text"
  }, /*#__PURE__*/React.createElement("span", {
    className: "adj-licbadge__lead"
  }, "License verified"), /*#__PURE__*/React.createElement("span", {
    className: "adj-licbadge__num"
  }, state, " \xB7 Lic #", number)));
}
Object.assign(__ds_scope, { LicenseBadge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/LicenseBadge.jsx", error: String((e && e.message) || e) }); }

// components/forms/Field.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.adj-field { display: flex; flex-direction: column; gap: 6px; }
.adj-field__label { font-family: var(--font-sans); font-size: var(--fs-sm); font-weight: 600;
  color: var(--text-brand); letter-spacing: 0.005em; }
.adj-field__req { color: var(--blue-500); margin-left: 2px; }
.adj-field__opt { color: var(--slate-500); font-weight: 400; font-size: var(--fs-xs); margin-left: 4px; }
.adj-field__control {
  font-family: var(--font-sans); font-size: var(--fs-base); color: var(--text-primary);
  background: var(--white); border: 1px solid var(--slate-300); border-radius: var(--radius-sm);
  padding: 0.72em 0.85em; width: 100%; line-height: 1.4;
  transition: border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out);
}
textarea.adj-field__control { resize: vertical; min-height: 120px; }
select.adj-field__control { appearance: none; background-image:
  url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' stroke='%2364748B' stroke-width='2' stroke-linecap='round'><path d='M4 6l4 4 4-4'/></svg>");
  background-repeat: no-repeat; background-position: right 0.85em center; padding-right: 2.4em; }
.adj-field__control::placeholder { color: var(--slate-500); }
.adj-field__control:hover { border-color: var(--slate-500); }
.adj-field__control:focus { outline: none; border-color: var(--blue-500); box-shadow: var(--focus-shadow); }
.adj-field--error .adj-field__control { border-color: var(--danger-600); }
.adj-field--error .adj-field__control:focus { box-shadow: 0 0 0 3px rgba(180,35,24,0.18); }
.adj-field__hint { font-size: var(--fs-xs); color: var(--slate-500); line-height: 1.45; }
.adj-field__error { font-size: var(--fs-xs); color: var(--danger-600); font-weight: 500; display:flex; gap:5px; align-items:center; }
.adj-field__error svg { width: 14px; height: 14px; }
.adj-field--inverse .adj-field__label { color: #fff; }
.adj-field--inverse .adj-field__control { background: rgba(255,255,255,0.06); border-color: var(--border-on-inverse); color: #fff; }
.adj-field--inverse .adj-field__control::placeholder { color: #8AA3BF; }
.adj-field--inverse .adj-field__hint { color: var(--text-on-inverse-muted); }
`;
if (typeof document !== 'undefined' && !document.getElementById('adj-field-css')) {
  const s = document.createElement('style');
  s.id = 'adj-field-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}
let _id = 0;
/** Labelled form field wrapping input / textarea / select, with hint + error. */
function Field({
  label,
  type = 'text',
  as = 'input',
  name,
  placeholder,
  value,
  defaultValue,
  onChange,
  required = false,
  optional = false,
  hint,
  error,
  options = [],
  children,
  inverse = false,
  autoComplete,
  ...rest
}) {
  React.useEffect(() => {
    if (error && typeof window !== 'undefined' && window.lucide) window.lucide.createIcons();
  }, [error]);
  const id = React.useMemo(() => name || `adj-f-${++_id}`, [name]);
  const cls = `adj-field${error ? ' adj-field--error' : ''}${inverse ? ' adj-field--inverse' : ''}`;
  const shared = {
    id,
    name,
    value,
    defaultValue,
    onChange,
    placeholder,
    'aria-invalid': !!error,
    'aria-describedby': error ? `${id}-err` : hint ? `${id}-hint` : undefined,
    className: 'adj-field__control',
    autoComplete,
    ...rest
  };
  return /*#__PURE__*/React.createElement("div", {
    className: cls
  }, label && /*#__PURE__*/React.createElement("label", {
    className: "adj-field__label",
    htmlFor: id
  }, label, required && /*#__PURE__*/React.createElement("span", {
    className: "adj-field__req",
    "aria-hidden": "true"
  }, "*"), optional && /*#__PURE__*/React.createElement("span", {
    className: "adj-field__opt"
  }, "(optional)")), as === 'textarea' ? /*#__PURE__*/React.createElement("textarea", _extends({}, shared, {
    required: required
  })) : as === 'select' ? /*#__PURE__*/React.createElement("select", _extends({}, shared, {
    required: required
  }), children || options.map(o => /*#__PURE__*/React.createElement("option", {
    key: typeof o === 'string' ? o : o.value,
    value: typeof o === 'string' ? o : o.value
  }, typeof o === 'string' ? o : o.label))) : /*#__PURE__*/React.createElement("input", _extends({
    type: type
  }, shared, {
    required: required
  })), hint && !error && /*#__PURE__*/React.createElement("span", {
    className: "adj-field__hint",
    id: `${id}-hint`
  }, hint), error && /*#__PURE__*/React.createElement("span", {
    className: "adj-field__error",
    id: `${id}-err`
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "alert-circle",
    "aria-hidden": "true"
  }), error));
}
Object.assign(__ds_scope, { Field });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Field.jsx", error: String((e && e.message) || e) }); }

// components/forms/LeadForm.jsx
try { (() => {
const CSS = `
.adj-leadform {
  background: var(--surface-card); border: var(--border-1); border-radius: var(--radius-lg);
  padding: clamp(20px, 3vw, 36px); box-shadow: var(--shadow-md);
}
.adj-leadform--inverse { background: var(--navy-800); border-color: var(--border-on-inverse); box-shadow: none; }
.adj-leadform__eyebrow { font-family: var(--font-mono); font-size: var(--fs-xs); letter-spacing: var(--ls-eyebrow);
  text-transform: uppercase; color: var(--accent-strong); display:flex; align-items:center; gap:8px; margin-bottom: 10px; }
.adj-leadform--inverse .adj-leadform__eyebrow { color: var(--sky-300); }
.adj-leadform__title { font-family: var(--font-display); font-size: var(--fs-h3); font-weight: 600; color: var(--text-brand);
  margin: 0 0 6px; line-height: 1.15; }
.adj-leadform--inverse .adj-leadform__title { color: #fff; }
.adj-leadform__sub { color: var(--slate-600); margin: 0 0 var(--space-5); font-size: var(--fs-base); }
.adj-leadform--inverse .adj-leadform__sub { color: var(--text-on-inverse-muted); }
.adj-leadform__grid { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-4); }
.adj-leadform__grid > .adj-field--full { grid-column: 1 / -1; }
.adj-leadform__actions { margin-top: var(--space-5); display: flex; flex-direction: column; gap: var(--space-3); }
.adj-leadform__note { font-size: var(--fs-xs); color: var(--slate-500); line-height: 1.5; }
.adj-leadform--inverse .adj-leadform__note { color: var(--text-on-inverse-muted); }
.adj-leadform__note a { color: var(--blue-500); text-decoration: underline; text-underline-offset: 2px; }
.adj-leadform--inverse .adj-leadform__note a { color: #fff; text-decoration: underline; text-underline-offset: 2px; }
@media (max-width: 560px){ .adj-leadform__grid { grid-template-columns: 1fr; } }
`;
if (typeof document !== 'undefined' && !document.getElementById('adj-leadform-css')) {
  const s = document.createElement('style');
  s.id = 'adj-leadform-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/**
 * Lead-capture module. Free policy review by default. Composes Field + Button.
 * Keep "free" genuinely free; include the privacy/no-obligation note.
 */
function LeadForm({
  eyebrow = 'Free claim review',
  title = 'Get connected with a licensed firm',
  subtitle = 'Send a few details and we’ll connect you with a licensed public adjusting firm in our Advocate network to review your situation — free, with no obligation.',
  submitLabel = 'Request my free review',
  inverse = false,
  note,
  onSubmit
}) {
  React.useEffect(() => {
    if (typeof window !== 'undefined' && window.lucide) window.lucide.createIcons();
  });
  const handle = e => {
    e.preventDefault();
    onSubmit && onSubmit(e);
  };
  return /*#__PURE__*/React.createElement("form", {
    className: `adj-leadform${inverse ? ' adj-leadform--inverse' : ''}`,
    onSubmit: handle,
    noValidate: true
  }, /*#__PURE__*/React.createElement("div", {
    className: "adj-leadform__eyebrow"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "shield-check",
    "aria-hidden": "true"
  }), eyebrow), /*#__PURE__*/React.createElement("h3", {
    className: "adj-leadform__title"
  }, title), /*#__PURE__*/React.createElement("p", {
    className: "adj-leadform__sub"
  }, subtitle), /*#__PURE__*/React.createElement("div", {
    className: "adj-leadform__grid"
  }, /*#__PURE__*/React.createElement(__ds_scope.Field, {
    label: "Full name",
    name: "name",
    autoComplete: "name",
    required: true,
    inverse: inverse,
    placeholder: "Jordan Rivera"
  }), /*#__PURE__*/React.createElement(__ds_scope.Field, {
    label: "Phone",
    name: "phone",
    type: "tel",
    autoComplete: "tel",
    required: true,
    inverse: inverse,
    placeholder: "(555) 010-2837"
  }), /*#__PURE__*/React.createElement("div", {
    className: "adj-field--full",
    style: {
      display: 'contents'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Field, {
    label: "Email",
    name: "email",
    type: "email",
    autoComplete: "email",
    required: true,
    inverse: inverse,
    placeholder: "you@email.com"
  })), /*#__PURE__*/React.createElement(__ds_scope.Field, {
    label: "Type of damage",
    name: "peril",
    as: "select",
    required: true,
    inverse: inverse,
    options: ['Select one', 'Storm / hurricane', 'Water / flood', 'Fire / smoke', 'Roof / structural', 'Other']
  }), /*#__PURE__*/React.createElement(__ds_scope.Field, {
    label: "ZIP code",
    name: "zip",
    autoComplete: "postal-code",
    inverse: inverse,
    placeholder: "33101"
  }), /*#__PURE__*/React.createElement("div", {
    className: "adj-field--full",
    style: {
      gridColumn: '1 / -1'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Field, {
    label: "Tell us what happened",
    name: "details",
    as: "textarea",
    optional: true,
    inverse: inverse,
    placeholder: "A storm took part of the roof last night and water is coming into the upstairs bedrooms\u2026",
    hint: "The more detail you share, the better we can match you with the right firm."
  }))), /*#__PURE__*/React.createElement("div", {
    className: "adj-leadform__actions"
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    type: "submit",
    variant: inverse ? 'inverse' : 'primary',
    size: "lg",
    fullWidth: true,
    icon: "arrow-right",
    iconPosition: "right"
  }, submitLabel), /*#__PURE__*/React.createElement("p", {
    className: "adj-leadform__note"
  }, note || /*#__PURE__*/React.createElement(React.Fragment, null, "Free and no obligation. Adjustly connects you with licensed firms and does not file, handle, adjust or negotiate claims. By submitting you agree to our ", /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "privacy policy"), ". This is not legal advice."))));
}
Object.assign(__ds_scope, { LeadForm });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/LeadForm.jsx", error: String((e && e.message) || e) }); }

// components/navigation/FaqAccordion.jsx
try { (() => {
const CSS = `
.adj-faq { border-top: var(--border-1); }
.adj-faq__item { border-bottom: var(--border-1); }
.adj-faq__btn { width: 100%; background: none; border: 0; cursor: pointer; text-align: left;
  display: flex; align-items: flex-start; justify-content: space-between; gap: var(--space-4);
  padding: var(--space-5) 0; font-family: var(--font-display); font-weight: 600; font-size: var(--fs-h4);
  color: var(--text-brand); line-height: 1.28; font-variation-settings:"opsz" 36; }
.adj-faq__btn:hover { color: var(--blue-600); }
.adj-faq__btn:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 3px; border-radius: var(--radius-xs); }
.adj-faq__icon { flex: none; width: 30px; height: 30px; border: 1px solid var(--line-200); border-radius: var(--radius-sm);
  display: flex; align-items: center; justify-content: center; color: var(--blue-500); margin-top: 3px;
  transition: transform var(--dur-base) var(--ease-out), background var(--dur-fast), border-color var(--dur-fast); }
.adj-faq__icon svg { width: 18px; height: 18px; }
.adj-faq__item--open .adj-faq__icon { transform: rotate(45deg); background: var(--ice-100); border-color: var(--sky-300); }
.adj-faq__panel { overflow: hidden; height: 0; visibility: hidden; transition: height var(--dur-base) var(--ease-out), visibility 0s linear var(--dur-base); }
.adj-faq__item--open .adj-faq__panel { visibility: visible; transition-delay: 0s; }
.adj-faq__panel-inner { padding: 0 calc(30px + var(--space-4)) var(--space-5) 0; color: var(--slate-600);
  font-size: var(--fs-base); line-height: 1.62; max-width: 64ch; }
.adj-faq__panel-inner p { margin: 0 0 0.7em; }
.adj-faq__panel-inner p:last-child { margin-bottom: 0; }
`;
if (typeof document !== 'undefined' && !document.getElementById('adj-faq-css')) {
  const s = document.createElement('style');
  s.id = 'adj-faq-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}
function FaqItem({
  q,
  a,
  open,
  onToggle,
  id
}) {
  const panelRef = React.useRef(null);
  const [h, setH] = React.useState(0);
  React.useEffect(() => {
    setH(open && panelRef.current ? panelRef.current.scrollHeight : 0);
  }, [open, a]);
  return /*#__PURE__*/React.createElement("div", {
    className: `adj-faq__item${open ? ' adj-faq__item--open' : ''}`
  }, /*#__PURE__*/React.createElement("button", {
    className: "adj-faq__btn",
    "aria-expanded": open,
    "aria-controls": `${id}-panel`,
    id: `${id}-btn`,
    onClick: onToggle
  }, /*#__PURE__*/React.createElement("span", null, q), /*#__PURE__*/React.createElement("span", {
    className: "adj-faq__icon"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "plus",
    "aria-hidden": "true"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "adj-faq__panel",
    id: `${id}-panel`,
    role: "region",
    "aria-labelledby": `${id}-btn`,
    style: {
      height: h
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "adj-faq__panel-inner",
    ref: panelRef
  }, typeof a === 'string' ? /*#__PURE__*/React.createElement("p", null, a) : a)));
}

/** Accessible single-or-multi-open FAQ accordion. Keyboard + ARIA wired. */
function FaqAccordion({
  items = [],
  allowMultiple = false,
  defaultOpen = []
}) {
  const [openSet, setOpenSet] = React.useState(() => new Set(defaultOpen));
  React.useEffect(() => {
    if (window.lucide) window.lucide.createIcons();
  });
  const toggle = i => setOpenSet(prev => {
    const next = new Set(allowMultiple ? prev : []);
    if (prev.has(i)) next.delete(i);else next.add(i);
    return next;
  });
  return /*#__PURE__*/React.createElement("div", {
    className: "adj-faq"
  }, items.map((it, i) => /*#__PURE__*/React.createElement(FaqItem, {
    key: i,
    id: `adj-faq-${i}`,
    q: it.q,
    a: it.a,
    open: openSet.has(i),
    onToggle: () => toggle(i)
  })));
}
Object.assign(__ds_scope, { FaqAccordion });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/FaqAccordion.jsx", error: String((e && e.message) || e) }); }

// components/navigation/ProcessTracker.jsx
try { (() => {
const CSS = `
.adj-track { display: grid; gap: var(--space-5); }
.adj-track--horizontal { grid-auto-flow: column; grid-auto-columns: 1fr; }
.adj-track__step { position: relative; display: flex; gap: var(--space-4); }
.adj-track--horizontal .adj-track__step { flex-direction: column; }
.adj-track__rail { flex: none; display: flex; flex-direction: column; align-items: center; }
.adj-track--horizontal .adj-track__rail { flex-direction: row; width: 100%; }
.adj-track__dot { width: 44px; height: 44px; flex: none; border-radius: 50%; display: flex; align-items: center; justify-content: center;
  font-family: var(--font-mono); font-weight: 600; font-size: var(--fs-sm);
  border: 1.5px solid var(--navy-700); color: var(--navy-700); background: #fff; z-index: 1; }
.adj-track__dot svg { width: 20px; height: 20px; }
.adj-track__line { flex: 1; background: var(--line-200); }
.adj-track--vertical .adj-track__line { width: 2px; min-height: 18px; margin: 4px 0; }
.adj-track--horizontal .adj-track__line { height: 2px; margin: 0 8px; align-self: center; }
.adj-track__step--done .adj-track__dot { background: var(--navy-700); color: #fff; }
.adj-track__step--active .adj-track__dot { border-color: var(--blue-500); color: var(--blue-500);
  box-shadow: 0 0 0 4px rgba(46,108,166,0.14); }
.adj-track__step--done .adj-track__line, .adj-track__step--active .adj-track__line { background: var(--blue-500); }
.adj-track__body { padding-bottom: var(--space-3); }
.adj-track--horizontal .adj-track__body { padding-bottom: 0; padding-top: var(--space-3); }
.adj-track__eyebrow { font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase;
  color: var(--slate-500); margin-bottom: 4px; }
.adj-track__title { font-family: var(--font-display); font-weight: 600; font-size: var(--fs-h4); color: var(--text-brand);
  margin: 0 0 6px; line-height: 1.2; font-variation-settings:"opsz" 36; }
.adj-track__desc { color: var(--slate-600); font-size: var(--fs-sm); line-height: 1.55; margin: 0; max-width: 42ch; }
.adj-track--inverse .adj-track__dot { background: transparent; border-color: var(--sky-500); color: var(--sky-300); }
.adj-track--inverse .adj-track__step--done .adj-track__dot { background: var(--sky-500); color: var(--navy-900); }
.adj-track--inverse .adj-track__line { background: var(--border-on-inverse); }
.adj-track--inverse .adj-track__title { color: #fff; }
.adj-track--inverse .adj-track__desc { color: var(--text-on-inverse-muted); }
.adj-track--inverse .adj-track__eyebrow { color: var(--sky-300); }
@media (max-width: 760px){ .adj-track--horizontal { grid-auto-flow: row; grid-auto-columns: auto; }
  .adj-track--horizontal .adj-track__step { flex-direction: row; }
  .adj-track--horizontal .adj-track__rail { flex-direction: column; width: auto; }
  .adj-track--horizontal .adj-track__line { width: 2px; height: auto; min-height: 18px; margin: 4px 0; }
  .adj-track--horizontal .adj-track__body { padding-top: 0; padding-bottom: var(--space-3); } }
`;
if (typeof document !== 'undefined' && !document.getElementById('adj-track-css')) {
  const s = document.createElement('style');
  s.id = 'adj-track-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/** Process / step tracker. Steps: {eyebrow,title,desc,icon}. `current` index marks active. */
function ProcessTracker({
  steps = [],
  current = 0,
  orientation = 'vertical',
  inverse = false
}) {
  React.useEffect(() => {
    if (window.lucide) window.lucide.createIcons();
  });
  return /*#__PURE__*/React.createElement("div", {
    className: `adj-track adj-track--${orientation}${inverse ? ' adj-track--inverse' : ''}`
  }, steps.map((s, i) => {
    const state = i < current ? 'done' : i === current ? 'active' : 'todo';
    return /*#__PURE__*/React.createElement("div", {
      className: `adj-track__step adj-track__step--${state}`,
      key: i
    }, /*#__PURE__*/React.createElement("div", {
      className: "adj-track__rail"
    }, /*#__PURE__*/React.createElement("span", {
      className: "adj-track__dot"
    }, state === 'done' ? /*#__PURE__*/React.createElement("i", {
      "data-lucide": "check",
      "aria-hidden": "true"
    }) : s.icon ? /*#__PURE__*/React.createElement("i", {
      "data-lucide": s.icon,
      "aria-hidden": "true"
    }) : String(i + 1).padStart(2, '0')), i < steps.length - 1 && /*#__PURE__*/React.createElement("span", {
      className: "adj-track__line"
    })), /*#__PURE__*/React.createElement("div", {
      className: "adj-track__body"
    }, s.eyebrow && /*#__PURE__*/React.createElement("div", {
      className: "adj-track__eyebrow"
    }, s.eyebrow), /*#__PURE__*/React.createElement("h4", {
      className: "adj-track__title"
    }, s.title), s.desc && /*#__PURE__*/React.createElement("p", {
      className: "adj-track__desc"
    }, s.desc)));
  }));
}
Object.assign(__ds_scope, { ProcessTracker });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/ProcessTracker.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SiteFooter.jsx
try { (() => {
const CSS = `
.adj-footer { background: var(--navy-900); color: var(--text-on-inverse-muted); }
.adj-footer__inner { max-width: var(--container-wide); margin-inline: auto; padding: var(--space-9) var(--gutter) var(--space-6); }
.adj-footer__top { display: grid; grid-template-columns: 1.6fr repeat(3, 1fr); gap: var(--space-7); }
.adj-footer__brand img { height: 40px; width: auto; display: block; margin-bottom: var(--space-4); }
.adj-footer__tag { color: var(--text-on-inverse-muted); max-width: 34ch; font-size: var(--fs-sm); line-height: 1.6; margin: 0 0 var(--space-5); }
.adj-footer__col h4 { font-family: var(--font-mono); font-size: var(--fs-xs); letter-spacing: var(--ls-eyebrow);
  text-transform: uppercase; color: var(--sky-300); font-weight: 500; margin: 0 0 var(--space-4); }
.adj-footer__col ul { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: var(--space-3); }
.adj-footer__col a { color: #C7D6E6; text-decoration: none; font-size: var(--fs-sm);
  transition: color var(--dur-fast) var(--ease-out); }
.adj-footer__col a:hover { color: #fff; }
.adj-footer__rule { border: 0; border-top: 1px solid var(--border-on-inverse); margin: var(--space-7) 0 var(--space-5); }
.adj-footer__disc { font-size: var(--fs-xs); line-height: 1.7; color: #8AA3BF; max-width: 90ch; margin: 0 0 var(--space-5); }
.adj-footer__bottom { display: flex; flex-wrap: wrap; gap: var(--space-4); align-items: center; justify-content: space-between; }
.adj-footer__legal { display: flex; gap: var(--space-5); flex-wrap: wrap; }
.adj-footer__legal a { color: #8AA3BF; text-decoration: none; font-size: var(--fs-xs); }
.adj-footer__legal a:hover { color: #fff; }
.adj-footer__copy { font-size: var(--fs-xs); color: #8AA3BF; font-family: var(--font-mono); letter-spacing: 0.03em; }
@media (max-width: 820px){ .adj-footer__top { grid-template-columns: 1fr 1fr; } .adj-footer__brand { grid-column: 1 / -1; } }
@media (max-width: 520px){ .adj-footer__top { grid-template-columns: 1fr; } }
`;
if (typeof document !== 'undefined' && !document.getElementById('adj-footer-css')) {
  const s = document.createElement('style');
  s.id = 'adj-footer-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}
const DEFAULT_COLS = [{
  title: 'Company',
  links: [['About', 'about.html'], ['FAQ', 'faq.html'], ['Contact', 'contact.html']]
}];

/** Navy site footer using the white logo lockup, with the compliance disclaimer (no license badge: Adjustly is not a public adjuster). */
function SiteFooter({
  logoSrc = 'assets/logo/adjustly-logo-white.png',
  tagline = 'Adjustly connects property owners with licensed public adjusting firms and vetted contractors after property damage. Free for property owners.',
  columns = (typeof window !== 'undefined' && window.ADJUSTLY && window.ADJUSTLY.FOOTER) || DEFAULT_COLS,
  disclaimer
}) {
  React.useEffect(() => {
    if (window.lucide) window.lucide.createIcons();
  });
  const C = typeof window !== 'undefined' && window.ADJUSTLY && window.ADJUSTLY.COMPLIANCE || {};
  const year = new Date().getFullYear();
  return /*#__PURE__*/React.createElement("footer", {
    className: "adj-footer"
  }, /*#__PURE__*/React.createElement("div", {
    className: "adj-footer__inner"
  }, /*#__PURE__*/React.createElement("div", {
    className: "adj-footer__top"
  }, /*#__PURE__*/React.createElement("div", {
    className: "adj-footer__brand"
  }, /*#__PURE__*/React.createElement("img", {
    src: logoSrc,
    alt: "Adjustly \u2014 Property Damage Advocacy Group"
  }), /*#__PURE__*/React.createElement("p", {
    className: "adj-footer__tag"
  }, tagline)), columns.map(c => /*#__PURE__*/React.createElement("div", {
    className: "adj-footer__col",
    key: c.title
  }, /*#__PURE__*/React.createElement("h4", null, c.title), /*#__PURE__*/React.createElement("ul", null, c.links.map(([label, href]) => /*#__PURE__*/React.createElement("li", {
    key: label
  }, /*#__PURE__*/React.createElement("a", {
    href: href
  }, label))))))), /*#__PURE__*/React.createElement("hr", {
    className: "adj-footer__rule"
  }), /*#__PURE__*/React.createElement("p", {
    className: "adj-footer__disc"
  }, disclaimer || [C.ROLE, C.PAYMENT, C.NO_GUARANTEE].filter(Boolean).join(' ')), /*#__PURE__*/React.createElement("div", {
    className: "adj-footer__bottom"
  }, /*#__PURE__*/React.createElement("div", {
    className: "adj-footer__legal"
  }, /*#__PURE__*/React.createElement("a", {
    href: C.DISCLOSURES_HREF || 'disclosures.html'
  }, "Disclosures")), /*#__PURE__*/React.createElement("span", {
    className: "adj-footer__copy"
  }, "\xA9 ", year, " Adjustly PDAG"))));
}
Object.assign(__ds_scope, { SiteFooter });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SiteFooter.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SiteHeader.jsx
try { (() => {
const CSS = `
/* ===== Adjustly header v2 — utility bar + premium main bar + audience switch ===== */
.adj-util { position: relative; z-index: calc(var(--z-header) + 1);
  background: linear-gradient(90deg, #08203C 0%, var(--navy-900) 45%, var(--navy-700) 100%); color: #fff;
  border-bottom: 1px solid rgba(91,164,214,0.18); font-family: var(--font-sans); }
.adj-util::after { content:""; position:absolute; inset:auto 0 0 0; height:1px;
  background: linear-gradient(90deg, transparent, rgba(91,164,214,0.55), transparent); opacity:.6; pointer-events:none; }
.adj-util__bar { max-width: var(--container-wide); margin-inline: auto; padding: 0 var(--gutter); min-height: 44px;
  display: flex; align-items: center; gap: var(--space-4); }
.adj-util__ask { font-size: 12px; letter-spacing: var(--ls-label); color: var(--text-on-inverse-muted); white-space: nowrap; }
.adj-util__spacer { flex: 1; }
.adj-util__meta { display: flex; align-items: center; gap: var(--space-5); font-size: 12.5px; }
.adj-util__lic { display: inline-flex; align-items: center; gap: 7px; color: #D6E4F2; text-decoration: none; white-space: nowrap; }
.adj-util__lic b { font-family: var(--font-mono); font-weight: 500; color: #fff; letter-spacing: .02em; }
.adj-util__lic .adj-ico svg { width: 15px; height: 15px; color: var(--sky-500); }
.adj-util__lic:hover { color: #fff; }
.adj-util__lic:focus-visible, .adj-util__phone:focus-visible { outline: 2px solid var(--sky-300); outline-offset: 3px; border-radius: 4px; } .adj-util__lic:hover u { text-decoration-color: var(--sky-500); }
.adj-util__lic u { text-decoration: underline; text-underline-offset: 3px; text-decoration-color: rgba(156,203,234,.45); }
.adj-util__phone { display: inline-flex; align-items: center; gap: 7px; color: #fff; text-decoration: none; font-family: var(--font-mono);
  font-weight: 500; letter-spacing: .02em; white-space: nowrap; }
.adj-util__phone .adj-ico svg { width: 15px; height: 15px; color: var(--sky-500); }
.adj-util__phone:hover { color: var(--sky-300); }
.adj-util__phone--text, .adj-drawer__phone--text { font-family: var(--font-sans); font-weight: 600; letter-spacing: .01em; }
.adj-util__sep { width: 1px; height: 16px; background: rgba(175,195,218,.28); }

/* Audience switch: two toggle buttons with a sliding thumb */
.adj-aud { position: relative; display: inline-grid; grid-template-columns: 1fr 1fr; padding: 3px; border-radius: 999px;
  background: rgba(255,255,255,0.06); box-shadow: inset 0 1px 2px rgba(0,0,0,.35), inset 0 0 0 1px rgba(255,255,255,.10); }
.adj-aud__thumb { position: absolute; top: 3px; bottom: 3px; left: 3px; width: calc(50% - 3px); border-radius: 999px;
  background: linear-gradient(180deg, #FFFFFF 0%, #E6F0F9 100%);
  box-shadow: 0 1px 0 rgba(255,255,255,.9) inset, 0 2px 6px rgba(0,0,0,.30), 0 0 0 1px rgba(91,164,214,.35);
  transform: translateX(0); opacity: 0; transition: transform var(--dur-base) var(--ease-out), opacity var(--dur-fast); }
.adj-aud[data-value="residential"] .adj-aud__thumb { opacity: 1; transform: translateX(0); }
.adj-aud[data-value="commercial"] .adj-aud__thumb { opacity: 1; transform: translateX(100%); }
.adj-aud__opt { position: relative; z-index: 1; display: inline-flex; align-items: center; justify-content: center; gap: 7px;
  min-width: 128px; padding: 6px 16px; border: 0; background: none; border-radius: 999px; cursor: pointer;
  font-family: var(--font-sans); font-size: 13px; font-weight: 600; letter-spacing: .01em; color: #C9D8E8;
  transition: color var(--dur-fast); white-space: nowrap; }
.adj-aud__opt .adj-ico svg { width: 15px; height: 15px; }
.adj-aud__opt:hover { color: #fff; }
.adj-aud__opt[aria-pressed="true"] { color: var(--navy-900); cursor: default; }
.adj-aud__opt[aria-pressed="true"] .adj-ico svg { color: var(--blue-500); }
.adj-aud[data-value="none"] { gap: 4px; }
.adj-aud[data-value="none"] .adj-aud__opt { color: #fff; box-shadow: inset 0 0 0 1px rgba(255,255,255,.22); background: rgba(255,255,255,.04); }
.adj-aud[data-value="none"] .adj-aud__opt:hover { background: rgba(255,255,255,.12); }
.adj-audwrap { display: inline-flex; align-items: center; gap: 6px; min-width: 0; }
.adj-aud__clear { flex: none; width: 28px; height: 28px; border-radius: 999px; border: 0; cursor: pointer; display: grid; place-items: center;
  color: #C9D8E8; background: rgba(255,255,255,.08); transition: background var(--dur-fast), color var(--dur-fast); }
.adj-aud__clear[hidden] { display: none; }
.adj-aud__clear:hover { color: #fff; background: rgba(255,255,255,.18); }
.adj-aud__clear .adj-ico svg { width: 14px; height: 14px; }
.adj-aud__opt:focus-visible, .adj-aud__clear:focus-visible { outline: 2px solid var(--sky-300); outline-offset: 2px; }

.adj-skip { position: absolute; left: 12px; top: -80px; z-index: calc(var(--z-header) + 5); padding: 10px 16px; border-radius: 8px;
  background: #fff; color: var(--navy-900); font: 600 15px/1.2 var(--font-sans); text-decoration: none; box-shadow: 0 8px 24px rgba(11,37,69,.3); }
.adj-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.adj-skip:focus { top: 8px; outline: 2px solid var(--blue-600); outline-offset: 2px; }

/* ===== Main bar ===== */
.adj-header { position: sticky; top: 0; z-index: var(--z-header); background: rgba(255,255,255,0.97);
  box-shadow: 0 1px 0 var(--line-200); transition: box-shadow var(--dur-base) var(--ease-out), background var(--dur-base); }
@supports (backdrop-filter: blur(8px)) { .adj-header { background: rgba(255,255,255,0.92); backdrop-filter: saturate(1.4) blur(14px); } }
.adj-header--scrolled { background: rgba(255,255,255,0.97); box-shadow: 0 1px 0 rgba(11,37,69,.06), 0 10px 30px -14px rgba(11,37,69,.28); }
.adj-header__bar { max-width: var(--container-wide); margin-inline: auto; padding: 0 var(--gutter); height: 78px;
  display: flex; align-items: center; gap: var(--space-5); transition: height var(--dur-base) var(--ease-out); }
.adj-header--scrolled .adj-header__bar { height: 66px; }
.adj-header__logo { display: inline-flex; align-items: center; gap: 12px; flex: none; text-decoration: none; border-radius: var(--radius-sm); }
.adj-header__logo img { height: 44px; width: auto; display: block; transition: height var(--dur-base) var(--ease-out);
  filter: drop-shadow(0 2px 3px rgba(11,37,69,.18)); }
.adj-header--scrolled .adj-header__logo img { height: 38px; }
.adj-header__word { display: flex; flex-direction: column; line-height: 1; }
.adj-header__name { font-family: var(--font-display); font-weight: 700; font-size: 25px; letter-spacing: -0.01em; color: var(--navy-900); }
.adj-header__tag { margin-top: 5px; font-family: var(--font-sans); font-size: 10.5px; font-weight: 600; letter-spacing: .16em;
  text-transform: uppercase; color: var(--slate-500); white-space: nowrap; }
.adj-header__logo:focus-visible { outline: 2px solid var(--blue-600); outline-offset: 4px; }

.adj-header__nav { display: flex; align-items: center; gap: 4px; margin-left: auto; }
.adj-header__navitem { position: relative; }
.adj-header__trigger, .adj-header__link { position: relative; display: inline-flex; align-items: center; gap: 6px; height: 42px; padding: 0 14px;
  border: 0; background: transparent; border-radius: 10px; cursor: pointer; text-decoration: none;
  font-family: var(--font-sans); font-size: 15px; font-weight: 600; letter-spacing: .005em; color: var(--navy-700);
  transition: background var(--dur-fast) var(--ease-out), color var(--dur-fast), box-shadow var(--dur-fast); }
.adj-header__trigger .adj-ico svg { width: 15px; height: 15px; opacity: .6; transition: transform var(--dur-base) var(--ease-out), opacity var(--dur-fast); }
.adj-header__trigger:hover, .adj-header__link:hover, .adj-header__navitem--open > .adj-header__trigger {
  background: linear-gradient(180deg, #F3F8FD 0%, var(--ice-100) 100%); color: var(--navy-900);
  box-shadow: inset 0 0 0 1px rgba(46,108,166,.12), 0 1px 2px rgba(11,37,69,.06); }
.adj-header__navitem--open > .adj-header__trigger .adj-ico svg { transform: rotate(180deg); opacity: 1; color: var(--blue-500); }
.adj-header__trigger[data-current="true"]::after { content:""; position:absolute; left:14px; right:14px; bottom:4px; height:2px; border-radius:2px;
  background: linear-gradient(90deg, var(--blue-500), var(--sky-500)); }
.adj-header__trigger:focus-visible, .adj-header__link:focus-visible { outline: 2px solid var(--blue-600); outline-offset: 2px; }

/* Mega panel */
.adj-mega { position: absolute; top: calc(100% + 14px); left: 50%; width: max-content; max-width: min(840px, calc(100vw - 48px));
  transform: translate(-50%, 8px) scale(.985); transform-origin: top center; opacity: 0; visibility: hidden; pointer-events: none;
  background: #fff; border-radius: 14px; border: 1px solid rgba(11,37,69,.08);
  box-shadow: 0 2px 4px rgba(11,37,69,.04), 0 24px 56px -18px rgba(11,37,69,.38);
  transition: opacity 160ms var(--ease-out), transform 200ms var(--ease-out), visibility 0s linear 200ms; z-index: 30; }
.adj-mega::before { content:""; position:absolute; top:-14px; left:0; right:0; height:14px; } /* hover bridge */
.adj-mega::after { content:""; position:absolute; top:-7px; left:50%; width:14px; height:14px; background:#fff; transform:translateX(-50%) rotate(45deg);
  border-left:1px solid rgba(11,37,69,.08); border-top:1px solid rgba(11,37,69,.08); border-top-left-radius:3px; }
.adj-header__navitem--open > .adj-mega { opacity: 1; visibility: visible; pointer-events: auto; transform: translate(-50%, 0) scale(1);
  transition: opacity 160ms var(--ease-out), transform 200ms var(--ease-out), visibility 0s; }
.adj-mega__inner { position: relative; z-index: 1; display: flex; gap: 8px; padding: 10px; }
.adj-mega__list { flex: 1 1 auto; min-width: 0; display: grid; gap: 2px; padding: 4px; grid-template-columns: repeat(var(--cols,1), minmax(min(250px, 100%), 1fr)); align-content: start; }
.adj-mega__item { display: flex; gap: 14px; align-items: flex-start; padding: 12px 14px; border-radius: 10px; text-decoration: none; color: inherit;
  transition: background var(--dur-fast), box-shadow var(--dur-fast); }
.adj-mega__item:hover { background: var(--paper); box-shadow: inset 0 0 0 1px var(--line-200); }
.adj-mega__item:focus-visible { background: var(--paper); outline: 2px solid var(--blue-600); outline-offset: -2px; }
.adj-mega__foot a:focus-visible, .adj-acc__link:focus-visible, .adj-drawer__sec a:focus-visible, .adj-drawer__phone:focus-visible { outline: 2px solid var(--blue-600); outline-offset: 2px; border-radius: 6px; }
.adj-mega__icon { flex: none; width: 38px; height: 38px; border-radius: 10px; display: grid; place-items: center; color: var(--blue-500);
  background: linear-gradient(160deg, #F4F9FD 0%, var(--ice-200) 100%); box-shadow: inset 0 0 0 1px rgba(46,108,166,.14), 0 1px 2px rgba(11,37,69,.06);
  transition: transform var(--dur-fast) var(--ease-out), color var(--dur-fast), background var(--dur-fast); }
.adj-mega__icon svg { width: 19px; height: 19px; }
.adj-mega__item:hover .adj-mega__icon { color: #fff; background: linear-gradient(160deg, var(--blue-400), var(--blue-600)); transform: translateY(-1px); }
.adj-mega__text { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.adj-mega__title { display: flex; align-items: center; gap: 8px; font-family: var(--font-sans); font-size: 14.5px; font-weight: 600; color: var(--navy-900); }
.adj-mega__desc { font-size: 13px; line-height: 1.4; color: var(--slate-500); }
.adj-mega__tag { white-space: nowrap; font-size: 9px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--blue-600);
  background: var(--ice-100); border: 1px solid var(--ice-200); padding: 2px 6px; border-radius: 999px; }
.adj-mega__feature { flex: none; width: 236px; display: flex; flex-direction: column; justify-content: space-between; gap: 16px;
  padding: 20px; border-radius: 10px; color: #fff; text-decoration: none; position: relative; overflow: hidden;
  background: radial-gradient(120% 90% at 100% 0%, rgba(91,164,214,.35) 0%, transparent 55%), linear-gradient(160deg, var(--navy-600) 0%, var(--navy-900) 100%);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.12); }
.adj-mega__feature-eyebrow { font-family: var(--font-mono); font-size: 11px; letter-spacing: var(--ls-eyebrow); text-transform: uppercase; color: var(--sky-300); }
.adj-mega__feature-title { font-family: var(--font-display); font-size: 21px; font-weight: 600; line-height: 1.2; margin-top: 8px; }
.adj-mega__feature-copy { font-size: 13px; line-height: 1.5; color: var(--text-on-inverse-muted); margin-top: 8px; }
.adj-mega__feature-cta { display: inline-flex; align-items: center; gap: 6px; font-size: 13.5px; font-weight: 600; color: #fff; }
.adj-mega__feature-cta .adj-ico svg { width: 15px; height: 15px; transition: transform var(--dur-fast) var(--ease-out); }
.adj-mega__feature:hover .adj-mega__feature-cta .adj-ico svg { transform: translateX(3px); }
.adj-mega__feature:focus-visible { outline: 2px solid var(--blue-600); outline-offset: 2px; }
.adj-mega__foot { position: relative; z-index: 1; display: flex; align-items: center; justify-content: space-between; gap: 12px;
  margin: 0 10px 10px; padding: 11px 14px; border-radius: 10px; background: var(--paper); font-size: 13px; color: var(--slate-600); }
.adj-mega__foot a { color: var(--blue-500); font-weight: 600; text-decoration: none; display: inline-flex; align-items: center; gap: 4px; }
.adj-mega__foot a:hover { color: var(--blue-600); text-decoration: underline; text-underline-offset: 3px; }
.adj-mega__foot .adj-ico svg { width: 14px; height: 14px; }

.adj-mega--start { left: 0; transform: translate(0, 8px) scale(.985); transform-origin: top left; }
.adj-header__navitem--open > .adj-mega--start { transform: translate(0, 0) scale(1); }
.adj-mega--start::after { left: 56px; }
.adj-mega--end { left: auto; right: 0; transform: translate(0, 8px) scale(.985); transform-origin: top right; }
.adj-header__navitem--open > .adj-mega--end { transform: translate(0, 0) scale(1); }
.adj-mega--end::after { left: auto; right: 48px; transform: rotate(45deg); }

/* Primary CTA with depth */
.adj-hcta { position: relative; display: inline-flex; align-items: center; gap: 8px; height: 46px; padding: 0 20px; margin-left: 8px; flex: none;
  border-radius: 10px; text-decoration: none; font-family: var(--font-sans); font-weight: 600; font-size: 15px; letter-spacing: .01em; color: #fff;
  background: linear-gradient(180deg, #3B80BE 0%, var(--blue-500) 48%, #275E93 100%);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.28), inset 0 -1px 0 rgba(11,37,69,.25), 0 1px 2px rgba(11,37,69,.25), 0 8px 18px -8px rgba(36,90,140,.75);
  transition: transform var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out), filter var(--dur-fast); white-space: nowrap; }
@media (min-width: 1181px) { .adj-header__bar > .adj-hcta { min-width: 280px; justify-content: center; } } /* fits the longest audience label, so menus never shift */
.adj-hcta .adj-ico svg { width: 17px; height: 17px; transition: transform var(--dur-fast) var(--ease-out); }
.adj-hcta:hover { transform: translateY(-1px); filter: brightness(1.06);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.32), inset 0 -1px 0 rgba(11,37,69,.25), 0 2px 4px rgba(11,37,69,.22), 0 14px 26px -10px rgba(36,90,140,.8); }
.adj-hcta:hover .adj-ico svg { transform: translateX(3px); }
.adj-hcta:active { transform: translateY(1px); filter: brightness(.97);
  box-shadow: inset 0 2px 4px rgba(11,37,69,.35), 0 1px 1px rgba(11,37,69,.2); }
.adj-hcta:focus-visible { outline: 2px solid var(--blue-600); outline-offset: 3px; }

/* Burger + drawer */
.adj-header__burger { display: none; margin-left: auto; width: 46px; height: 46px; border-radius: 12px; border: 1px solid var(--line-200); cursor: pointer;
  background: linear-gradient(180deg, #fff, var(--paper)); box-shadow: 0 1px 2px rgba(11,37,69,.08); align-items: center; justify-content: center; }
.adj-header__burger span { position: relative; display: block; width: 20px; height: 2px; border-radius: 2px; background: var(--navy-700); }
.adj-header__burger span::before, .adj-header__burger span::after { content:""; position:absolute; left:0; width:20px; height:2px; border-radius:2px; background: var(--navy-700); }
.adj-header__burger span::before { top: -6px; } .adj-header__burger span::after { top: 6px; }
.adj-header__burger:focus-visible { outline: 2px solid var(--blue-600); outline-offset: 2px; }

.adj-drawer { position: fixed; inset: 0; z-index: var(--z-overlay); visibility: hidden; pointer-events: none; }
.adj-drawer--open { visibility: visible; pointer-events: auto; }
.adj-drawer__scrim { position: absolute; inset: 0; background: rgba(8,24,44,.55); opacity: 0; transition: opacity var(--dur-base) var(--ease-out); backdrop-filter: blur(2px); }
.adj-drawer--open .adj-drawer__scrim { opacity: 1; }
.adj-drawer__panel { position: absolute; top: 0; right: 0; bottom: 0; width: min(420px, 100%); background: #fff; display: flex; flex-direction: column;
  transform: translateX(100%); transition: transform 280ms var(--ease-out); box-shadow: -24px 0 48px -24px rgba(11,37,69,.45); }
.adj-drawer--open .adj-drawer__panel { transform: translateX(0); }
.adj-drawer__head { display: flex; align-items: center; justify-content: space-between; padding: 14px 20px; border-bottom: 1px solid var(--line-200); }
.adj-drawer__close { width: 44px; height: 44px; border-radius: 12px; border: 1px solid var(--line-200); background: #fff; color: var(--navy-700); cursor: pointer; display: grid; place-items: center; }
.adj-drawer__close .adj-ico svg { width: 20px; height: 20px; }
.adj-drawer__body { flex: 1; overflow-y: auto; padding: 18px 20px 24px; }
.adj-drawer__audwrap { padding: 16px; border-radius: 14px; background: linear-gradient(160deg, var(--navy-700), var(--navy-900)); margin-bottom: 14px; }
.adj-drawer__audlabel { font-size: 12px; letter-spacing: var(--ls-label); color: var(--text-on-inverse-muted); margin-bottom: 10px; }
.adj-drawer__audwrap .adj-audwrap { display: flex; }
.adj-drawer__audwrap .adj-aud { display: grid; width: 100%; flex: 1; }
.adj-drawer__audwrap .adj-aud__opt { min-width: 0; min-height: 44px; padding: 10px 8px; font-size: 14px; }
.adj-drawer__audwrap .adj-aud__clear { width: 36px; height: 36px; }
.adj-acc { border-bottom: 1px solid var(--line-200); }
.adj-acc__btn { width: 100%; display: flex; align-items: center; justify-content: space-between; padding: 16px 2px; border: 0; background: none; cursor: pointer;
  font-family: var(--font-sans); font-size: 17px; font-weight: 600; color: var(--navy-900); text-align: left; }
.adj-acc__btn .adj-ico svg { width: 18px; height: 18px; color: var(--slate-500); transition: transform var(--dur-base) var(--ease-out); }
.adj-acc__btn[aria-expanded="true"] .adj-ico svg { transform: rotate(180deg); color: var(--blue-500); }
.adj-acc__btn:focus-visible { outline: 2px solid var(--blue-600); outline-offset: 2px; }
.adj-acc__panel { display: grid; grid-template-rows: 0fr; transition: grid-template-rows var(--dur-base) var(--ease-out); }
.adj-acc__panel[data-open="true"] { grid-template-rows: 1fr; }
.adj-acc__panel > div { overflow: hidden; }
.adj-acc__link { display: flex; gap: 12px; align-items: center; padding: 10px 4px 10px 6px; border-radius: 10px; text-decoration: none; color: var(--navy-700); font-size: 15px; font-weight: 500; }
.adj-acc__link:last-child { margin-bottom: 12px; }
.adj-acc__link .adj-mega__icon { width: 34px; height: 34px; } .adj-acc__link .adj-mega__icon svg { width: 17px; height: 17px; }
.adj-acc__link:hover { background: var(--paper); }
.adj-drawer__sec { display: flex; flex-wrap: wrap; gap: 0 22px; padding: 10px 2px 4px; }
.adj-drawer__sec a { display: inline-flex; align-items: center; min-height: 44px; color: var(--slate-600); font-size: 15px; font-weight: 500; text-decoration: none; }
.adj-drawer__sec a:hover { color: var(--blue-600); text-decoration: underline; }
.adj-drawer__foot { padding: 16px 20px calc(16px + env(safe-area-inset-bottom)); border-top: 1px solid var(--line-200); display: grid; gap: 10px; background: var(--paper); }
.adj-drawer__foot .adj-hcta { margin: 0; justify-content: center; width: 100%; }
.adj-drawer__phone { display: flex; justify-content: center; align-items: center; gap: 8px; height: 44px; border-radius: 10px; border: 1px solid var(--line-200);
  background: #fff; color: var(--navy-700); font-family: var(--font-mono); font-weight: 500; text-decoration: none; }
.adj-drawer__phone .adj-ico svg { width: 16px; height: 16px; color: var(--blue-500); }
html.adj-noscroll, html.adj-noscroll body { overflow: hidden; }

.adj-ico { display: inline-flex; line-height: 0; }

/* ===== Commercial theme (Dan, 2026-12-12) =====
   Residential is the site's normal look. Choosing Commercial re-tones every page that uses the brand
   tokens: slate-teal instead of navy, deep teal buttons, brass accents. */
html[data-audience="commercial"] {
  --navy-900: #0D1B22; --navy-800: #11232B; --navy-700: #183039; --navy-600: #224350;
  --blue-600: #1C6A65; --blue-500: #23807A; --blue-400: #2E968F;
  --sky-500: #C99A3A; --sky-300: #E3C47E;
  --ice-200: #DDEBE8; --ice-100: #EDF5F3;
  --text-on-inverse-muted: #B6C7C8; --border-on-inverse: #2B4A52;
  --accent: var(--sky-500); --focus-ring: var(--blue-600);
}
html[data-audience="commercial"] .adj-util { background: linear-gradient(90deg, #08151B 0%, var(--navy-900) 45%, var(--navy-700) 100%);
  border-bottom-color: rgba(201,154,58,.28); }
html[data-audience="commercial"] .adj-util::after { background: linear-gradient(90deg, transparent, rgba(227,196,126,.6), transparent); }
html[data-audience="commercial"] .adj-hcta { background: linear-gradient(180deg, #2C958E 0%, var(--blue-500) 48%, #18625D 100%);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.28), inset 0 -1px 0 rgba(8,21,27,.3), 0 1px 2px rgba(8,21,27,.25), 0 8px 18px -8px rgba(24,98,93,.75); }
html[data-audience="commercial"] .adj-header { box-shadow: 0 1px 0 var(--line-200), inset 0 -2px 0 rgba(201,154,58,.55); }
html[data-audience="commercial"] .adj-mega__feature { background: radial-gradient(120% 90% at 100% 0%, rgba(201,154,58,.30) 0%, transparent 55%), linear-gradient(160deg, var(--navy-600) 0%, var(--navy-900) 100%); }
html[data-audience="commercial"] .adj-aud__opt[aria-pressed="true"] .adj-ico svg { color: #A87A22; }
html[data-audience="commercial"] .adj-header__trigger:hover, html[data-audience="commercial"] .adj-header__navitem--open > .adj-header__trigger {
  background: linear-gradient(180deg, #F3F9F8 0%, var(--ice-100) 100%); box-shadow: inset 0 0 0 1px rgba(35,128,122,.16), 0 1px 2px rgba(8,21,27,.06); }

/* Business view ribbon under the header */
.adj-combar { position: relative; z-index: 1; color: #fff; font-family: var(--font-sans);
  background: linear-gradient(90deg, var(--navy-700) 0%, var(--navy-600) 60%, #2A5A5E 100%); box-shadow: inset 0 1px 0 rgba(227,196,126,.25); }
.adj-combar__bar { max-width: var(--container-wide); margin-inline: auto; padding: 10px var(--gutter); display: flex; align-items: center; gap: 14px; flex-wrap: wrap; }
.adj-combar__badge { display: inline-flex; align-items: center; gap: 7px; padding: 4px 10px; border-radius: 999px; font-size: 11.5px; font-weight: 700;
  letter-spacing: .08em; text-transform: uppercase; color: #1B1405; background: linear-gradient(180deg, #EBCB86, #C99A3A); box-shadow: inset 0 1px 0 rgba(255,255,255,.5); }
.adj-combar__badge .adj-ico svg { width: 14px; height: 14px; }
.adj-combar__text { font-size: 14px; color: #D9E4E4; flex: 1; min-width: 220px; }
.adj-combar__links { display: inline-flex; align-items: center; gap: 16px; }
.adj-combar a, .adj-combar button { display: inline-flex; align-items: center; gap: 5px; font: 600 13.5px var(--font-sans); color: #fff; text-decoration: none;
  background: none; border: 0; padding: 6px 0; cursor: pointer; }
.adj-combar a:hover, .adj-combar button:hover { color: #E3C47E; text-decoration: underline; text-underline-offset: 3px; }
.adj-combar button { color: #B6C7C8; }
.adj-combar a:focus-visible, .adj-combar button:focus-visible { outline: 2px solid #E3C47E; outline-offset: 2px; border-radius: 4px; }
.adj-combar .adj-ico svg { width: 15px; height: 15px; }
@media (max-width: 560px) { .adj-combar__text, .adj-combar button { display: none; } .adj-combar__bar { padding: 8px 12px; gap: 10px; flex-wrap: nowrap; } .adj-combar__links { margin-left: auto; gap: 12px; white-space: nowrap; } }
@media print { .adj-combar { display: none !important; } }
html.adj-retheme body, html.adj-retheme body * { transition: background-color 350ms ease, color 350ms ease, border-color 350ms ease, fill 350ms ease !important; }
@media (prefers-reduced-motion: reduce) { html.adj-retheme body, html.adj-retheme body * { transition: none !important; } }

@media (max-width: 1200px) {
  /* narrower laptops: keep every menu panel on screen; columns share the space instead of overflowing */
  .adj-mega { max-width: min(720px, calc(100vw - 48px)); }
  .adj-mega__list { grid-template-columns: repeat(var(--cols,1), minmax(0, 1fr)); }
}
@media (max-width: 1180px) {
  .adj-header__tag { display: none; }
  .adj-header__trigger, .adj-header__link { padding: 0 11px; font-size: 14.5px; }
}
@media (max-width: 980px) {
  .adj-header__nav, .adj-header__bar > .adj-hcta { display: none; }
  .adj-header__burger { display: inline-flex; }
  .adj-header__tag { display: block; }
  .adj-util__lic { display: none; }
  .adj-util__sep { display: none; }
}
@media (max-width: 560px) {
  .adj-util__bar { padding: 6px 12px; gap: 10px; }
  .adj-util__spacer { display: none; }
  .adj-util__ask { font-size: 11px; }
  .adj-util .adj-audwrap { flex: 1; }
  .adj-util .adj-aud { flex: 1; display: grid; }
  .adj-util .adj-aud__opt { min-width: 0; min-height: 38px; padding: 6px 6px; font-size: 12.5px; }
  .adj-util .adj-aud__opt .adj-ico { display: none; }
  .adj-util__phone .adj-util__phonetext { display: none; }
  .adj-util__phone { flex: none; width: 38px; height: 38px; justify-content: center; border-radius: 999px; background: rgba(255,255,255,.08); }
  .adj-header__bar { height: 66px; gap: 10px; }
  .adj-header__logo img { height: 38px; }
  .adj-header__name { font-size: 22px; }
  .adj-header__tag { font-size: 9.5px; letter-spacing: .1em; }
}
@media (max-width: 400px) { .adj-header__tag { display: none; } }
@media (max-width: 380px) { .adj-util__ask { display: none; } }
@media print { .adj-util, .adj-drawer, .adj-skip { display: none !important; } }
@media (prefers-reduced-motion: reduce) {
  .adj-util *, .adj-header *, .adj-drawer * { transition: none !important; }
}
`;
if (typeof document !== 'undefined' && !document.getElementById('adj-header-css')) {
  const s = document.createElement('style');
  s.id = 'adj-header-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

const h = React.createElement;
const AUD_KEY = 'adj_audience_v1';
const AUD_PAGES = { residential: 'residential.html', commercial: 'commercial.html' };

function readAudience() {
  try {
    const page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    if (page === 'residential.html') return 'residential';
    if (page === 'commercial.html') return 'commercial';
    const v = localStorage.getItem(AUD_KEY);
    return v === 'residential' || v === 'commercial' ? v : '';
  } catch (e) { return ''; }
}
// Saves the visitor's property type. html[data-audience] is a CSS hook pages can use to tailor content.
function saveAudience(v) {
  try { if (v) localStorage.setItem(AUD_KEY, v); else localStorage.removeItem(AUD_KEY); } catch (e) {}
  try {
    const root = document.documentElement;
    root.classList.add('adj-retheme'); // brief cross-fade while the colors change
    if (v) root.setAttribute('data-audience', v); else root.removeAttribute('data-audience');
    setTimeout(() => root.classList.remove('adj-retheme'), 450);
  } catch (e) {}
}

// Lucide replaces <i> with <svg>; keep that outside React's reconciliation.
function Ico({ name }) {
  return h('span', { className: 'adj-ico', 'aria-hidden': 'true', dangerouslySetInnerHTML: { __html: '<i data-lucide="' + name + '"></i>' } });
}

// Two toggle buttons (aria-pressed). Choosing Commercial re-themes the whole site (see the commercial theme CSS).
function AudienceSwitch({ value, onChange, idBase, labelId }) {
  const opts = [
    { v: 'residential', label: 'Residential', icon: 'house' },
    { v: 'commercial', label: 'Commercial', icon: 'building-2' },
  ];
  const cur = value || 'residential'; // Residential is the site's normal look.
  return h('div', { className: 'adj-audwrap' },
    h('div', { className: 'adj-aud', role: 'group', 'aria-labelledby': labelId, 'data-value': cur },
      h('span', { className: 'adj-aud__thumb', 'aria-hidden': 'true' }),
      opts.map((o) => h('button', {
        key: o.v, id: idBase + '-' + o.v, type: 'button', className: 'adj-aud__opt',
        'aria-pressed': cur === o.v ? 'true' : 'false',
        onClick: () => { if (cur !== o.v) onChange(o.v); },
      }, h(Ico, { name: o.icon }), o.label))));
}

function currentPage() { return (location.pathname.split('/').pop() || 'index.html').toLowerCase(); }

function orderedChildren(item, audience) {
  const kids = item.children || [];
  if (!audience) return kids;
  const rank = (c) => (c.audience === audience ? 0 : !c.audience ? 1 : 2);
  return kids.map((c, i) => [c, i]).sort((a, b) => rank(a[0]) - rank(b[0]) || a[1] - b[1]).map((x) => x[0]);
}

/** Sticky marketing header: utility bar (audience switch, license, phone), logo lockup, mega-menu nav, CTA, mobile drawer. */
function SiteHeader({
  logoSrc = 'assets/logo/adjustly-mark.png',
  links = [],
  phone = '',
  ctaLabel = 'Get a Free Claim Review',
  ctaHref = 'contact.html#start',
  currentHref,
}) {
  const A = (typeof window !== 'undefined' && window.ADJUSTLY) || {};
  const markSrc = A.MARK_HEADER || logoSrc;
  const secondary = A.SECONDARY_NAV || [];
  const [scrolled, setScrolled] = React.useState(false);
  const [drawer, setDrawer] = React.useState(false);
  const [openIdx, setOpenIdx] = React.useState(-1);
  const [accIdx, setAccIdx] = React.useState(-1);
  const [audience, setAudience] = React.useState(readAudience);
  const closeTimer = React.useRef(null);
  const navRef = React.useRef(null);
  const burgerRef = React.useRef(null);
  const panelRef = React.useRef(null);
  const page = currentPage();

  React.useEffect(() => {
    // Landing on residential.html / commercial.html counts as choosing it (keeps the saved choice in step).
    if (audience) document.documentElement.setAttribute('data-audience', audience);
    const mq = window.matchMedia ? window.matchMedia('(min-width: 981px)') : null;
    const onMq = () => { if (mq && mq.matches) setDrawer((d) => { if (d) setTimeout(() => { const c = document.getElementById('adj-trig-0'); if (c) c.focus(); }, 0); return false; }); };
    if (mq && mq.addEventListener) mq.addEventListener('change', onMq);
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const onDoc = (e) => { if (navRef.current && !navRef.current.contains(e.target)) setOpenIdx(-1); };
    const onEsc = (e) => {
      if (e.key !== 'Escape') return;
      setOpenIdx((i) => {
        if (i >= 0) { const t = document.getElementById('adj-trig-' + i); if (t) t.focus(); }
        return -1;
      });
      setDrawer((d) => { if (d && burgerRef.current) burgerRef.current.focus(); return false; });
    };
    document.addEventListener('pointerdown', onDoc);
    document.addEventListener('keydown', onEsc);
    if (window.lucide) window.lucide.createIcons();
    return () => { window.removeEventListener('scroll', onScroll); document.removeEventListener('pointerdown', onDoc); document.removeEventListener('keydown', onEsc);
      if (mq && mq.removeEventListener) mq.removeEventListener('change', onMq); };
  }, []);

  React.useEffect(() => { if (window.lucide) window.lucide.createIcons(); }, [audience, drawer]);

  React.useEffect(() => {
    document.documentElement.classList.toggle('adj-noscroll', drawer);
    let pageEl = document.getElementById('adj-drawer'); while (pageEl && !pageEl.nextElementSibling) pageEl = pageEl.parentElement;
    pageEl = pageEl && pageEl.nextElementSibling;
    [pageEl, document.querySelector('.adj-util'), document.querySelector('.adj-header')].forEach((el) => { if (el) { if (drawer) el.setAttribute('inert', ''); else el.removeAttribute('inert'); } });
    if (drawer && panelRef.current) {
      const first = panelRef.current.querySelector('button, a');
      if (first) setTimeout(() => first.focus(), 60);
    }
  }, [drawer]);

  // Choosing a property type re-themes the site in place (colors, menus, button, business ribbon).
  // Only the Residential and Commercial pages swap to each other, since their content is audience-specific.
  const chooseAudience = (v) => {
    setAudience(v);
    saveAudience(v);
    const target = AUD_PAGES[v];
    if (target && (page === 'residential.html' || page === 'commercial.html') && page !== target) window.location.href = target;
  };

  // Hover intent: a short delay before opening (instant when switching between open menus).
  const openRef = React.useRef(-1);
  const openedBy = React.useRef(''); // 'hover' or 'click'
  React.useEffect(() => { openRef.current = openIdx; }, [openIdx]);
  const enter = (i) => { clearTimeout(closeTimer.current);
    if (openRef.current >= 0) { if (openRef.current !== i) openedBy.current = 'hover'; setOpenIdx(i); }
    else closeTimer.current = setTimeout(() => { openedBy.current = 'hover'; setOpenIdx(i); }, 90); };
  // Clicking a panel that hover already opened keeps it open (pins it); otherwise a click toggles.
  const clickTrigger = (i) => {
    clearTimeout(closeTimer.current);
    if (openIdx === i && openedBy.current === 'hover') { openedBy.current = 'click'; return; }
    setOpenIdx(openIdx === i ? -1 : i);
  };
  const leave = () => { clearTimeout(closeTimer.current); closeTimer.current = setTimeout(() => setOpenIdx(-1), 220); };

  const isCurrent = (l) => {
    const hrefs = [l.href].concat((l.children || []).map((c) => c.href)).map((x) => String(x).split('#')[0].toLowerCase());
    return hrefs.indexOf(page) >= 0 || (currentHref && hrefs.indexOf(String(currentHref).toLowerCase()) >= 0);
  };

  const cta = audience && A.CTA_BY_AUDIENCE && A.CTA_BY_AUDIENCE[audience] ? A.CTA_BY_AUDIENCE[audience] : { label: ctaLabel, href: ctaHref };
  const tel = phone ? 'tel:' + phone.replace(/[^\d+]/g, '') : '';
  const phoneIsReal = phone && /\d/.test(phone);

  const megaItem = (c, key) => h('a', { key, className: 'adj-mega__item', href: c.href, onClick: () => setOpenIdx(-1) },
    h('span', { className: 'adj-mega__icon' }, h(Ico, { name: c.icon || 'arrow-right' })),
    h('span', { className: 'adj-mega__text' },
      h('span', { className: 'adj-mega__title' }, c.label, audience && c.audience === audience ? h('span', { className: 'adj-mega__tag' }, 'For you') : null),
      c.desc ? h('span', { className: 'adj-mega__desc' }, c.desc) : null));

  const feature = (l) => {
    const f = (l.featureByAudience && audience && l.featureByAudience[audience]) || l.feature;
    if (!f) return null;
    return h('a', { className: 'adj-mega__feature', href: f.href, onClick: () => setOpenIdx(-1) },
      h('span', null,
        h('span', { className: 'adj-mega__feature-eyebrow' }, f.eyebrow),
        h('span', { className: 'adj-mega__feature-title', style: { display: 'block' } }, f.title),
        h('span', { className: 'adj-mega__feature-copy', style: { display: 'block' } }, f.copy)),
      h('span', { className: 'adj-mega__feature-cta' }, f.cta, h(Ico, { name: 'arrow-right' })));
  };

  // Skip link: jump past the header to the page's first content block.
  const skip = (e) => {
    e.preventDefault();
    let t = document.querySelector('main');
    if (!t) { let n = document.getElementById('adj-drawer'); while (n && !n.nextElementSibling) n = n.parentElement; t = n && n.nextElementSibling; }
    if (!t) return;
    if (!t.hasAttribute('tabindex')) t.setAttribute('tabindex', '-1');
    t.focus(); t.scrollIntoView();
  };

  return h(React.Fragment, null,
    h('a', { className: 'adj-skip', href: '#main', onClick: skip }, 'Skip to main content'),
    h('div', { className: 'adj-sr', role: 'status', 'aria-live': 'polite' }, audience ? 'Showing options for ' + (audience === 'commercial' ? 'businesses' : 'homeowners') : ''),
    // ---- Utility bar ----
    h('div', { className: 'adj-util', role: 'region', 'aria-label': 'Property type' },
      h('div', { className: 'adj-util__bar' },
        h('span', { className: 'adj-util__ask', id: 'adj-aud-ask' }, 'Property type'),
        h(AudienceSwitch, { value: audience, onChange: chooseAudience, idBase: 'adj-aud', labelId: 'adj-aud-ask' }),
        h('span', { className: 'adj-util__spacer' }),
        h('div', { className: 'adj-util__meta' },
          // Until a real number is set, the [PHONE] placeholder shows as "Contact us".
          phone ? h('a', { className: 'adj-util__phone' + (phoneIsReal ? '' : ' adj-util__phone--text'), href: phoneIsReal ? tel : 'contact.html', 'aria-label': phoneIsReal ? 'Call ' + phone : 'Contact us' },
            h(Ico, { name: phoneIsReal ? 'phone' : 'mail' }), h('span', { className: 'adj-util__phonetext' }, phoneIsReal ? phone : 'Contact us')) : null))),
    // ---- Main bar ----
    h('header', { className: 'adj-header' + (scrolled ? ' adj-header--scrolled' : '') },
      h('div', { className: 'adj-header__bar' },
        h('a', { className: 'adj-header__logo', href: 'index.html', 'aria-label': 'Adjustly — home' },
          h('img', { src: markSrc, alt: '', width: 40, height: 44 }),
          h('span', { className: 'adj-header__word', 'aria-hidden': 'true' },
            h('span', { className: 'adj-header__name' }, 'Adjustly'),
            h('span', { className: 'adj-header__tag' }, 'Property Damage Advocacy Group'))),
        h('nav', { className: 'adj-header__nav', 'aria-label': 'Primary', ref: navRef },
          links.map((l, i) => l.children
            ? h('div', { key: l.label, className: 'adj-header__navitem' + (openIdx === i ? ' adj-header__navitem--open' : ''),
                onMouseEnter: () => enter(i), onMouseLeave: leave,
                onBlur: (e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpenIdx((cur) => (cur === i ? -1 : cur)); } },
                h('button', { id: 'adj-trig-' + i, type: 'button', className: 'adj-header__trigger', 'aria-expanded': openIdx === i ? 'true' : 'false',
                  'aria-controls': 'adj-mega-' + i, 'data-current': isCurrent(l) ? 'true' : 'false',
                  onClick: () => clickTrigger(i),
                  onKeyDown: (e) => { if (e.key === 'ArrowDown') { e.preventDefault(); openedBy.current = 'click'; setOpenIdx(i);
                    setTimeout(() => { const a = document.querySelector('#adj-mega-' + i + ' a'); if (a) a.focus(); }, 30); } } },
                  l.label, h(Ico, { name: 'chevron-down' })),
                h('div', { id: 'adj-mega-' + i, className: 'adj-mega' + (i === 0 ? ' adj-mega--start' : i === links.length - 1 ? ' adj-mega--end' : ''), role: 'region', 'aria-label': l.label },
                  h('div', { className: 'adj-mega__inner' },
                    h('div', { className: 'adj-mega__list', style: { '--cols': l.cols || 1 } },
                      orderedChildren(l, audience).map((c) => megaItem(c, c.href))),
                    feature(l)),
                  l.overview ? h('div', { className: 'adj-mega__foot' },
                    h('span', null, l.overview.note),
                    h('a', { href: l.overview.href || l.href, onClick: () => setOpenIdx(-1) }, l.overview.label, h(Ico, { name: 'arrow-right' }))) : null))
            : h('a', { key: l.href, className: 'adj-header__link', href: l.href, 'aria-current': isCurrent(l) ? 'page' : undefined }, l.label))),
        h('a', { className: 'adj-hcta', href: cta.href }, cta.label, h(Ico, { name: 'arrow-right' })),
        h('button', { ref: burgerRef, type: 'button', className: 'adj-header__burger', 'aria-label': 'Open menu', 'aria-expanded': drawer ? 'true' : 'false',
          'aria-controls': 'adj-drawer', onClick: () => setDrawer(true) }, h('span', { 'aria-hidden': 'true' })))),
    // ---- Business view ribbon (Commercial only) ----
    audience === 'commercial' ? h('div', { className: 'adj-combar', role: 'region', 'aria-label': 'Business view' },
      h('div', { className: 'adj-combar__bar' },
        h('span', { className: 'adj-combar__badge' }, h(Ico, { name: 'building-2' }), 'Business view'),
        h('span', { className: 'adj-combar__text' }, 'Commercial property, inventory and business-interruption claims.'),
        h('span', { className: 'adj-combar__links' },
          page !== 'commercial.html' ? h('a', { href: 'commercial.html' }, 'Commercial help', h(Ico, { name: 'arrow-right' })) : null,
          h('button', { type: 'button', onClick: () => chooseAudience('residential') }, 'Switch to residential')))) : null,
    // ---- Mobile drawer ----
    h('div', { id: 'adj-drawer', className: 'adj-drawer' + (drawer ? ' adj-drawer--open' : ''), 'aria-hidden': drawer ? 'false' : 'true' },
      h('div', { className: 'adj-drawer__scrim', onClick: () => { setDrawer(false); if (burgerRef.current) burgerRef.current.focus(); } }),
      h('div', { className: 'adj-drawer__panel', ref: panelRef, role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Site menu',
        onKeyDown: (e) => { // keep Tab focus inside the open menu
          if (e.key !== 'Tab' || !panelRef.current) return;
          const f = [].filter.call(panelRef.current.querySelectorAll('a[href], button'), (el) => el.tabIndex >= 0 && el.offsetParent !== null);
          if (!f.length) return;
          const first = f[0], last = f[f.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        } },
        h('div', { className: 'adj-drawer__head' },
          h('a', { className: 'adj-header__logo', href: 'index.html', 'aria-label': 'Adjustly — home', tabIndex: drawer ? 0 : -1 },
            h('img', { src: markSrc, alt: '', width: 34, height: 38, style: { height: 38 } }),
            h('span', { className: 'adj-header__word', 'aria-hidden': 'true' }, h('span', { className: 'adj-header__name', style: { fontSize: 22 } }, 'Adjustly'))),
          h('button', { type: 'button', className: 'adj-drawer__close', 'aria-label': 'Close menu', tabIndex: drawer ? 0 : -1, onClick: () => { setDrawer(false); if (burgerRef.current) burgerRef.current.focus(); } }, h(Ico, { name: 'x' }))),
        h('div', { className: 'adj-drawer__body' },
          h('div', { className: 'adj-drawer__audwrap' },
            h('div', { className: 'adj-drawer__audlabel', id: 'adj-maud-ask' }, 'Property type'),
            h(AudienceSwitch, { value: audience, onChange: (v) => chooseAudience(v), idBase: 'adj-maud', labelId: 'adj-maud-ask' })),
          links.map((l, i) => l.children
            ? h('div', { key: l.label, className: 'adj-acc' },
                h('button', { type: 'button', className: 'adj-acc__btn', 'aria-expanded': accIdx === i ? 'true' : 'false', 'aria-controls': 'adj-acc-' + i,
                  tabIndex: drawer ? 0 : -1, onClick: () => setAccIdx(accIdx === i ? -1 : i) }, l.label, h(Ico, { name: 'chevron-down' })),
                h('div', { id: 'adj-acc-' + i, className: 'adj-acc__panel', 'data-open': accIdx === i ? 'true' : 'false' },
                  h('div', null, orderedChildren(l, audience).map((c) => h('a', { key: c.href, className: 'adj-acc__link', href: c.href,
                    tabIndex: drawer && accIdx === i ? 0 : -1, onClick: () => setDrawer(false) },
                    h('span', { className: 'adj-mega__icon' }, h(Ico, { name: c.icon || 'arrow-right' })), c.label)))))
            : h('div', { key: l.href, className: 'adj-acc' }, h('a', { className: 'adj-acc__btn', href: l.href, tabIndex: drawer ? 0 : -1, style: { textDecoration: 'none' } }, l.label))),
          secondary.length ? h('div', { className: 'adj-drawer__sec' }, secondary.map((s) => h('a', { key: s.href, href: s.href, tabIndex: drawer ? 0 : -1 }, s.label))) : null),
        h('div', { className: 'adj-drawer__foot' },
          h('a', { className: 'adj-hcta', href: cta.href, tabIndex: drawer ? 0 : -1 }, cta.label, h(Ico, { name: 'arrow-right' })),
          phone ? h('a', { className: 'adj-drawer__phone' + (phoneIsReal ? '' : ' adj-drawer__phone--text'), href: phoneIsReal ? tel : 'contact.html', tabIndex: drawer ? 0 : -1 },
            h(Ico, { name: phoneIsReal ? 'phone' : 'mail' }), phoneIsReal ? phone : 'Contact us') : null))));
}
Object.assign(__ds_scope, { SiteHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SiteHeader.jsx", error: String((e && e.message) || e) }); }
// components/navigation/TrustBar.jsx
try { (() => {
const CSS = `
.adj-trustbar { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-6);
  padding: var(--space-4) 0; }
.adj-trustbar--bordered { border-block: var(--border-1); }
.adj-trustbar--center { justify-content: center; }
.adj-trustbar__item { display: inline-flex; align-items: center; gap: var(--space-2);
  font-family: var(--font-sans); font-weight: 500; font-size: var(--fs-sm); color: var(--navy-700); }
.adj-trustbar__item svg { width: 19px; height: 19px; color: var(--blue-500); flex: none; }
.adj-trustbar__sep { width: 1px; height: 20px; background: var(--line-200); }
.adj-trustbar--inverse .adj-trustbar__item { color: #DDE8F3; }
.adj-trustbar--inverse .adj-trustbar__item svg { color: var(--sky-400, var(--sky-500)); }
.adj-trustbar--inverse .adj-trustbar__sep { background: var(--border-on-inverse); }
@media (max-width: 640px){ .adj-trustbar { gap: var(--space-4); } .adj-trustbar__sep { display: none; } }
`;
if (typeof document !== 'undefined' && !document.getElementById('adj-trustbar-css')) {
  const s = document.createElement('style');
  s.id = 'adj-trustbar-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}
const DEFAULT_ITEMS = [{
  icon: 'shield-check',
  label: 'Licensed firms in our network'
}, {
  icon: 'hard-hat',
  label: 'Vetted, insured contractors'
}, {
  icon: 'map-pin',
  label: 'Advocate network'
}, {
  icon: 'hand-coins',
  label: 'Free for property owners'
}];

/** Horizontal trust-signal strip. Factual claims only — no invented stats. */
function TrustBar({
  items = DEFAULT_ITEMS,
  inverse = false,
  bordered = true,
  center = false,
  separators = true
}) {
  React.useEffect(() => {
    if (window.lucide) window.lucide.createIcons();
  });
  return /*#__PURE__*/React.createElement("div", {
    className: `adj-trustbar${inverse ? ' adj-trustbar--inverse' : ''}${bordered ? ' adj-trustbar--bordered' : ''}${center ? ' adj-trustbar--center' : ''}`
  }, items.map((it, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, /*#__PURE__*/React.createElement("span", {
    className: "adj-trustbar__item"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": it.icon,
    "aria-hidden": "true"
  }), it.label), separators && i < items.length - 1 && /*#__PURE__*/React.createElement("span", {
    className: "adj-trustbar__sep",
    "aria-hidden": "true"
  }))));
}
Object.assign(__ds_scope, { TrustBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/TrustBar.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.TextLink = __ds_scope.TextLink;

__ds_ns.ArticleCard = __ds_scope.ArticleCard;

__ds_ns.BenefitCard = __ds_scope.BenefitCard;

__ds_ns.ServiceCard = __ds_scope.ServiceCard;

__ds_ns.SpecialtyCard = __ds_scope.SpecialtyCard;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.DisclaimerCallout = __ds_scope.DisclaimerCallout;

__ds_ns.LicenseBadge = __ds_scope.LicenseBadge;

__ds_ns.Field = __ds_scope.Field;

__ds_ns.LeadForm = __ds_scope.LeadForm;

__ds_ns.FaqAccordion = __ds_scope.FaqAccordion;

__ds_ns.ProcessTracker = __ds_scope.ProcessTracker;

__ds_ns.SiteFooter = __ds_scope.SiteFooter;

__ds_ns.SiteHeader = __ds_scope.SiteHeader;

__ds_ns.TrustBar = __ds_scope.TrustBar;

})();
