/* ============================================
   Cookie Consent Banner — RGPD Compliance
   ============================================ */

(function () {
  'use strict';

  var COOKIE_NAME = 'abeilles_cookies_consent';
  var COOKIE_DAYS = 365;

  function getCookie(name) {
    var match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
    return match ? match[2] : null;
  }

  function setCookie(name, value, days) {
    var d = new Date();
    d.setTime(d.getTime() + days * 24 * 60 * 60 * 1000);
    document.cookie = name + '=' + value + ';expires=' + d.toUTCString() + ';path=/;SameSite=Lax';
  }

  function showBanner() {
    var banner = document.getElementById('cookie-banner');
    if (banner) {
      // Small delay to allow CSS transition
      requestAnimationFrame(function () {
        banner.classList.add('is-visible');
      });
    }
  }

  function hideBanner() {
    var banner = document.getElementById('cookie-banner');
    if (banner) {
      banner.classList.remove('is-visible');
    }
  }

  function acceptCookies() {
    setCookie(COOKIE_NAME, 'accepted', COOKIE_DAYS);
    hideBanner();
  }

  function refuseCookies() {
    setCookie(COOKIE_NAME, 'refused', COOKIE_DAYS);
    hideBanner();
  }

  function init() {
    var consent = getCookie(COOKIE_NAME);
    if (!consent) {
      showBanner();
    }

    var acceptBtn = document.getElementById('cookie-accept');
    var refuseBtn = document.getElementById('cookie-refuse');

    if (acceptBtn) {
      acceptBtn.addEventListener('click', acceptCookies);
    }
    if (refuseBtn) {
      refuseBtn.addEventListener('click', refuseCookies);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
