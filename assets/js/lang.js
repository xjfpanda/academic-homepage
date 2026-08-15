/**
 * Language switching for bilingual academic homepage
 * Supports English (en) and Chinese (zh)
 */
(function() {
  'use strict';

  const LANG_KEY = 'academic-homepage-lang';
  const DEFAULT_LANG = 'en';

  function getLang() {
    return localStorage.getItem(LANG_KEY) || DEFAULT_LANG;
  }

  function setLang(lang) {
    localStorage.setItem(LANG_KEY, lang);
    applyLang(lang);
  }

  function applyLang(lang) {
    document.documentElement.classList.remove('lang-en', 'lang-zh');
    document.documentElement.classList.add('lang-' + lang);
    updateToggleButtons(lang);
    updateDataLangElements(lang);
  }

  function updateToggleButtons(lang) {
    var toggles = document.querySelectorAll('.lang-toggle-btn');
    for (var i = 0; i < toggles.length; i++) {
      var btn = toggles[i];
      if (lang === 'zh') {
        btn.setAttribute('data-next-lang', 'en');
        btn.title = 'Switch to English';
        btn.innerHTML = '<i class="fas fa-globe"></i> EN';
      } else {
        btn.setAttribute('data-next-lang', 'zh');
        btn.title = '切换到中文';
        btn.innerHTML = '<i class="fas fa-globe"></i> 中文';
      }
    }
  }

  function updateDataLangElements(lang) {
    var elements = document.querySelectorAll('[data-lang-en][data-lang-zh]');
    for (var i = 0; i < elements.length; i++) {
      var el = elements[i];
      var text = el.getAttribute('data-lang-' + lang);
      if (text !== null) {
        // Preserve HTML tags in the text
        el.innerHTML = text;
      }
    }
  }

  function toggleLang() {
    var current = getLang();
    var next = (current === 'zh') ? 'en' : 'zh';
    setLang(next);
  }

  // Initialize language on page load
  var savedLang = getLang();
  applyLang(savedLang);

  // Expose toggle function globally
  window.switchLang = toggleLang;
  window.getCurrentLang = getLang;
  window.setLang = setLang;

  // Attach click handlers to all lang toggle buttons
  document.addEventListener('DOMContentLoaded', function() {
    var toggles = document.querySelectorAll('.lang-toggle-btn');
    for (var i = 0; i < toggles.length; i++) {
      toggles[i].addEventListener('click', toggleLang);
    }
  });

  // Also attach to any dynamically added buttons
  document.addEventListener('click', function(e) {
    if (e.target.closest('.lang-toggle-btn')) {
      var btn = e.target.closest('.lang-toggle-btn');
      if (!btn.hasAttribute('data-lang-bound')) {
        btn.setAttribute('data-lang-bound', '1');
        toggleLang();
      }
    }
  });
})();
