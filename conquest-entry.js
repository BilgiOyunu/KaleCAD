(() => {
  'use strict';

  function mount() {
    if (document.getElementById('kaConquestEntry')) return true;

    const button = document.createElement('button');
    button.id = 'kaConquestEntry';
    button.type = 'button';
    button.textContent = 'Fetih Oyununa Giriş';
    button.style.cssText = 'position:fixed!important;right:14px!important;bottom:14px!important;left:auto!important;top:auto!important;z-index:2147483647!important;width:auto!important;max-width:calc(100vw - 28px)!important;min-height:52px!important;padding:12px 18px!important;margin:0!important;border:1px solid #f7d27b!important;border-radius:14px!important;background:linear-gradient(120deg,#f0a12e,#d97821)!important;box-shadow:0 8px 24px #0008!important;color:#102844!important;font-family:Arial,sans-serif!important;font-size:15px!important;font-weight:900!important;line-height:1.2!important;cursor:pointer!important;touch-action:manipulation!important;display:block!important;opacity:1!important;visibility:visible!important;pointer-events:auto!important';

    button.addEventListener('click', () => {
      const map = document.getElementById('kalecadHistoricMap')
        || document.getElementById('conquestMap')
        || document.querySelector('[id*="conquest" i]');

      if (map) {
        map.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }

      const launch = document.getElementById('launchBtn')
        || document.querySelector('[id*="launch" i]');

      if (launch) {
        launch.click();
        setTimeout(() => {
          const loadedMap = document.getElementById('kalecadHistoricMap')
            || document.getElementById('conquestMap')
            || document.querySelector('[id*="conquest" i]');
          if (loadedMap) loadedMap.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 700);
      }
    });

    document.body.appendChild(button);
    return true;
  }

  function init() {
    if (mount()) return;
    const observer = new MutationObserver(() => {
      if (mount()) observer.disconnect();
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
