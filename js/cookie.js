(function (global) {
  'use strict';

  var DEFAULTS = {
    lang: 'fr',
    privacyUrl: 'https://switchcompagnie.eu/legal/privacy',
    storageKey: 'cookieNoticeDismissed',
    theme: 'auto',
  };

  var I18N = {
    fr: {
      title: 'Cookies',
      body: 'Nous utilisons un cookie de session nécessaire au fonctionnement du site. La fermeture de cet avis est mémorisée dans le stockage local de votre navigateur.',
      short: 'Ce site utilise uniquement un cookie de session nécessaire.',
      close: 'Fermer',
      more: 'En savoir plus',
    },
    en: {
      title: 'Cookies',
      body: "We use a session cookie necessary for the site to function. Dismissing this notice is remembered in your browser's local storage.",
      short: 'This site only uses a necessary session cookie.',
      close: 'Close',
      more: 'Learn More',
    },
  };

  var STYLE_ID = 'sc-cookie-style';
  var ROOT_ID = 'sc-cookie-consent';

  function readScriptDataset() {
    var scripts = document.getElementsByTagName('script');
    for (var i = scripts.length - 1; i >= 0; i--) {
      var src = scripts[i].getAttribute('src') || '';
      if (/(^|\/)cookie(-[\w-]+)?\.js(\?|#|$)/.test(src)) {
        return scripts[i].dataset || {};
      }
    }
    return {};
  }

  function resolveConfig() {
    var cfg = Object.assign({}, DEFAULTS, global.SC_COOKIE || {});
    var ds = readScriptDataset();
    if (ds.lang) cfg.lang = ds.lang;
    if (ds.privacyUrl) cfg.privacyUrl = ds.privacyUrl;
    if (ds.storageKey) cfg.storageKey = ds.storageKey;
    if (ds.theme) cfg.theme = ds.theme;

    if (!cfg.lang || cfg.lang === 'auto') {
      var htmlLang = (document.documentElement.getAttribute('lang') || 'fr').toLowerCase();
      cfg.lang = htmlLang.indexOf('en') === 0 ? 'en' : 'fr';
    }
    cfg.lang = cfg.lang === 'en' ? 'en' : 'fr';

    if (cfg.theme === 'auto') {
      var root = document.documentElement;
      cfg.theme =
        root.classList.contains('light') || root.getAttribute('data-theme') === 'light'
          ? 'light'
          : 'dark';
    }
    return cfg;
  }

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var css =
      '#' +
      ROOT_ID +
      '{position:fixed;left:0;bottom:1.5rem;z-index:2147483000;transform:translateX(-110%);transition:transform .3s ease;font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,sans-serif}' +
      '#' +
      ROOT_ID +
      '.sc-cookie-open{transform:translateX(0)}' +
      '#' +
      ROOT_ID +
      ' .sc-cookie-card{max-width:20rem;border-radius:0 1rem 1rem 0;border:1px solid rgba(255,255,255,.08);border-left:0;background:rgba(0,0,0,.9);backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);box-shadow:0 25px 50px -12px rgba(0,0,0,.45);color:#fff}' +
      '#' +
      ROOT_ID +
      '[data-theme=light] .sc-cookie-card{border-color:rgba(0,0,0,.08);background:rgba(255,255,255,.92);color:#0a0a0a}' +
      '#' +
      ROOT_ID +
      ' .sc-cookie-inner{padding:1.25rem}' +
      '#' +
      ROOT_ID +
      ' .sc-cookie-row{display:flex;align-items:flex-start;gap:.75rem;margin-bottom:1rem}' +
      '#' +
      ROOT_ID +
      ' .sc-cookie-icon{flex-shrink:0;width:1.25rem;height:1.25rem;margin-top:.15rem;opacity:.4}' +
      '#' +
      ROOT_ID +
      ' .sc-cookie-title{margin:0 0 .25rem;font-size:.75rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase}' +
      '#' +
      ROOT_ID +
      ' .sc-cookie-body{margin:0;font-size:.75rem;line-height:1.5;opacity:.55}' +
      '#' +
      ROOT_ID +
      ' .sc-cookie-actions{display:flex;flex-direction:column;gap:.5rem}' +
      '#' +
      ROOT_ID +
      ' .sc-cookie-close{width:100%;border:0;border-radius:.75rem;padding:.65rem 1rem;font-size:.7rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;cursor:pointer;background:#fff;color:#000}' +
      '#' +
      ROOT_ID +
      '[data-theme=light] .sc-cookie-close{background:#000;color:#fff}' +
      '#' +
      ROOT_ID +
      ' .sc-cookie-close:hover{opacity:.9}' +
      '#' +
      ROOT_ID +
      ' .sc-cookie-more{text-align:center;font-size:.7rem;opacity:.3;text-decoration:underline;color:inherit}' +
      '#' +
      ROOT_ID +
      ' .sc-cookie-more:hover{opacity:.55}' +
      '#' +
      ROOT_ID +
      ' .sc-cookie-short{display:none}' +
      '@media (max-width:639px){' +
      '#' +
      ROOT_ID +
      '{left:.75rem;right:.75rem;bottom:calc(.75rem + env(safe-area-inset-bottom,0px));transform:translateY(calc(100% + 2rem))}' +
      '#' +
      ROOT_ID +
      '.sc-cookie-open{transform:translateY(0)}' +
      '#' +
      ROOT_ID +
      ' .sc-cookie-card{max-width:none;border-radius:.9rem;border-left:1px solid rgba(255,255,255,.08)}' +
      '#' +
      ROOT_ID +
      '[data-theme=light] .sc-cookie-card{border-left-color:rgba(0,0,0,.08)}' +
      '#' +
      ROOT_ID +
      ' .sc-cookie-inner{display:flex;align-items:center;gap:.75rem;padding:.55rem .55rem .55rem 1rem}' +
      '#' +
      ROOT_ID +
      ' .sc-cookie-row{flex:1;min-width:0;margin:0}' +
      '#' +
      ROOT_ID +
      ' .sc-cookie-icon,#' +
      ROOT_ID +
      ' .sc-cookie-title,#' +
      ROOT_ID +
      ' .sc-cookie-body,#' +
      ROOT_ID +
      ' .sc-cookie-actions .sc-cookie-more{display:none}' +
      '#' +
      ROOT_ID +
      ' .sc-cookie-short{display:block;margin:0;font-size:.8rem;line-height:1.4;opacity:.8}' +
      '#' +
      ROOT_ID +
      ' .sc-cookie-short a{color:inherit;text-decoration:underline;white-space:nowrap}' +
      '#' +
      ROOT_ID +
      ' .sc-cookie-actions{flex-shrink:0}' +
      '#' +
      ROOT_ID +
      ' .sc-cookie-close{width:auto;min-height:2.5rem;padding:0 1.1rem;border-radius:9999px}' +
      '}';
    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = css;
    document.head.appendChild(style);
  }

  function cookieIcon() {
    return (
      '<svg class="sc-cookie-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5z"/>' +
      '<circle cx="8.5" cy="9.5" r=".8" fill="currentColor"/>' +
      '<circle cx="10.5" cy="14.5" r=".8" fill="currentColor"/>' +
      '<circle cx="15" cy="11" r=".8" fill="currentColor"/>' +
      '</svg>'
    );
  }

  function isDismissed(key) {
    try {
      return localStorage.getItem(key) === '1';
    } catch (e) {
      return false;
    }
  }

  function setDismissed(key) {
    try {
      localStorage.setItem(key, '1');
    } catch (e) {}
  }

  function clearDismissed(key) {
    try {
      localStorage.removeItem(key);
    } catch (e) {}
  }

  function mount(cfg) {
    if (document.getElementById(ROOT_ID)) return document.getElementById(ROOT_ID);
    var t = I18N[cfg.lang] || I18N.fr;
    var root = document.createElement('div');
    root.id = ROOT_ID;
    root.setAttribute('data-theme', cfg.theme === 'light' ? 'light' : 'dark');
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-label', t.title);
    root.innerHTML =
      '<div class="sc-cookie-card"><div class="sc-cookie-inner">' +
      '<div class="sc-cookie-row">' +
      cookieIcon() +
      '<div><h3 class="sc-cookie-title">' +
      t.title +
      '</h3><p class="sc-cookie-body">' +
      t.body +
      '</p><p class="sc-cookie-short">' +
      t.short +
      ' <a href="' +
      cfg.privacyUrl.replace(/"/g, '&quot;') +
      '" rel="noopener">' +
      t.more +
      '</a></p></div></div>' +
      '<div class="sc-cookie-actions">' +
      '<button type="button" class="sc-cookie-close" data-sc-cookie-dismiss>' +
      t.close +
      '</button>' +
      '<a class="sc-cookie-more" href="' +
      cfg.privacyUrl.replace(/"/g, '&quot;') +
      '" rel="noopener">' +
      t.more +
      '</a>' +
      '</div></div></div>';
    document.body.appendChild(root);
    root.querySelector('[data-sc-cookie-dismiss]').addEventListener('click', function () {
      api.dismiss();
    });
    return root;
  }

  function show(root) {
    requestAnimationFrame(function () {
      root.classList.add('sc-cookie-open');
    });
  }

  function hide(root, done) {
    root.classList.remove('sc-cookie-open');
    setTimeout(function () {
      if (root.parentNode) root.parentNode.removeChild(root);
      if (done) done();
    }, 300);
  }

  var api = {
    config: null,
    init: function (overrides) {
      if (overrides) global.SC_COOKIE = Object.assign({}, global.SC_COOKIE || {}, overrides);
      var cfg = resolveConfig();
      api.config = cfg;
      injectStyles();
      if (isDismissed(cfg.storageKey)) return api;
      var root = mount(cfg);
      show(root);
      return api;
    },
    dismiss: function () {
      var cfg = api.config || resolveConfig();
      setDismissed(cfg.storageKey);
      var root = document.getElementById(ROOT_ID);
      if (root) hide(root);
      try {
        document.dispatchEvent(new CustomEvent('sc-cookie:dismissed'));
      } catch (e) {}
      return api;
    },
    reset: function () {
      var cfg = api.config || resolveConfig();
      clearDismissed(cfg.storageKey);
      return api;
    },
    isDismissed: function () {
      var cfg = api.config || resolveConfig();
      return isDismissed(cfg.storageKey);
    },
  };

  global.SC_COOKIE = Object.assign(global.SC_COOKIE || {}, api);

  function boot() {
    api.init();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(typeof window !== 'undefined' ? window : this);
