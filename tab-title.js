'use strict';

(() => {
  const title = () => window.demoLocale.title();
  const awayTitle = () => window.demoLocale.t('Order a website!','Zamów stronę!');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const delay = 1000;
  let timer;

  function clearTimer() {
    window.clearTimeout(timer);
    timer = undefined;
  }
  function reduced() {
    if (motion.matches) return true;
    try {
      return localStorage.getItem('forma-reduce-motion') === 'yes';
    } catch {
      return false;
    }
  }
  function updateTitle() {
    clearTimer();
    if (!document.hidden) {
      document.title = title();
      return;
    }
    document.title = awayTitle();
    if (reduced()) return;

    let changes = 0;
    function pulse() {
      if (!document.hidden) {
        document.title = title();
        return;
      }
      changes += 1;
      document.title = changes % 2 ? title() : awayTitle();
      if (changes < 8) timer = window.setTimeout(pulse, delay);
    }
    timer = window.setTimeout(pulse, delay);
  }
  document.addEventListener('visibilitychange', updateTitle);
  document.addEventListener('demo:language', updateTitle);
  motion.addEventListener?.('change', updateTitle);
  window.addEventListener('pagehide', () => {
    clearTimer();
    document.title = title();
  });
  window.addEventListener('pageshow', updateTitle);
  updateTitle();
})();
