import React from 'react';
// Header v2 (2026-12-12). Written with React.createElement so this file and _ds_bundle.js stay identical.
// Reads window.ADJUSTLY (site-common.js): NAV, SECONDARY_NAV, CTA_BY_AUDIENCE, LICENSE, MARK_HEADER.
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
.adj-mega { position: absolute; top: calc(100% + 14px); left: 50%; width: max-content; max-width: min(760px, calc(100vw - 48px));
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
.adj-mega__list { display: grid; gap: 2px; padding: 4px; grid-template-columns: repeat(var(--cols,1), minmax(250px, 1fr)); align-content: start; }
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
export function SiteHeader({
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
