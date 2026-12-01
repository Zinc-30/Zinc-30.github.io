(function () {
  'use strict';

  var root = document.documentElement;
  var LANG_KEY = 'hx-lang-v2';
  var buttons = Array.prototype.slice.call(
    document.querySelectorAll('.lang-toggle button')
  );

  function syncLabels() {
    var isZh = root.lang === 'zh';
    var nav = document.querySelector('.nav');
    var langGroup = document.querySelector('.lang-toggle');
    var emailButton = document.querySelector('.email-copy');
    var portrait = document.querySelector('.intro-side img');

    if (nav) {
      nav.setAttribute('aria-label', isZh ? '主导航' : 'Primary');
    }
    if (langGroup) {
      langGroup.setAttribute('aria-label', isZh ? '语言' : 'Language');
    }
    if (emailButton) {
      emailButton.setAttribute(
        'aria-label',
        isZh ? '复制邮箱地址' : 'Copy email address'
      );
      emailButton.setAttribute('title', isZh ? '复制邮箱' : 'Copy email');
    }
    if (portrait) {
      portrait.setAttribute(
        'alt',
        isZh ? '辛浩的照片' : 'Portrait of Hao Xin (辛浩)'
      );
    }
  }

  function setLanguage(lang, persist) {
    root.lang = lang === 'zh' ? 'zh' : 'en';

    if (persist) {
      try {
        localStorage.setItem(LANG_KEY, root.lang);
      } catch (e) {
        /* Storage can be blocked; the toggle still works for this visit. */
      }
    }

    buttons.forEach(function (button) {
      button.setAttribute(
        'aria-pressed',
        String(button.getAttribute('data-lang') === root.lang)
      );
    });

    syncLabels();
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      setLanguage(button.getAttribute('data-lang'), true);
    });
  });

  // The saved language was already applied in <head>; sync the buttons.
  setLanguage(root.lang === 'zh' ? 'zh' : 'en', false);

  /* ------------------------------------------------------------------
     Skip link: move focus into main after the anchor jump.
     ------------------------------------------------------------------ */

  var skipLink = document.querySelector('.skip-link');
  var main = document.getElementById('main');

  if (skipLink && main) {
    skipLink.addEventListener('click', function () {
      window.setTimeout(function () {
        main.focus();
      }, 0);
    });
  }

  /* ------------------------------------------------------------------
     Email is shown in an obfuscated form; clicking copies the real
     address. The visible [at]/[dot] form reduces casual scraping; the
     address is still present in the data-email attribute.
     ------------------------------------------------------------------ */

  var emailButton = document.querySelector('.email-copy');
  var copyStatus = document.querySelector('.copy-status');

  if (emailButton) {
    function legacyCopy(text) {
      var field = document.createElement('textarea');
      field.value = text;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.top = '-1000px';
      document.body.appendChild(field);
      field.select();
      var ok = false;
      try {
        ok = document.execCommand('copy');
      } catch (e) {
        ok = false;
      }
      document.body.removeChild(field);
      return ok;
    }

    function copyText(text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(text).then(
          function () { return true; },
          function () { return legacyCopy(text); }
        );
      }
      return Promise.resolve(legacyCopy(text));
    }

    emailButton.addEventListener('click', function () {
      var address = emailButton.getAttribute('data-email');

      copyText(address).then(function (ok) {
        if (!ok || !copyStatus) return;
        copyStatus.textContent = root.lang === 'zh' ? '已复制' : 'Copied';
        window.setTimeout(function () {
          copyStatus.textContent = '';
        }, 1600);
      });
    });
  }

  /* ------------------------------------------------------------------
     Visitor count. Busuanzi counts per host; localhost reports a shared
     counter, so only load it on the deployed site.
     ------------------------------------------------------------------ */

  var visitor = document.getElementById('busuanzi_container_site_uv');
  var host = window.location.hostname;

  if (visitor) {
    if (host === 'localhost' || host === '127.0.0.1' || host === '') {
      visitor.style.display = 'none';
    } else {
      var counterScript = document.createElement('script');
      counterScript.async = true;
      counterScript.src =
        'https://busuanzi.ibruce.info/busuanzi/2.3/busuanzi.pure.mini.js';
      document.body.appendChild(counterScript);
    }
  }
})();
