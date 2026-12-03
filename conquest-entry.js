(() => {
  'use strict';

  function findPlatformLaunch() {
    return document.getElementById('launchBtn')
      || Array.from(document.querySelectorAll('button')).find(button =>
        /platforma\s*(gir|başla)|oyuna\s*(gir|başla)/i.test((button.textContent || '').trim())
      );
  }

  async function waitFor(selector, timeout = 8000) {
    const started = Date.now();
    while (Date.now() - started < timeout) {
      const element = document.querySelector(selector);
      if (element) return element;
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    return null;
  }

  function mount() {
    const settings = document.querySelector('.settings');
    if (!settings || document.getElementById('kaConquestEntry')) return Boolean(settings);

    const button = document.createElement('button');
    button.id = 'kaConquestEntry';
    button.type = 'button';
    button.className = 'primary';
    button.textContent = 'Fetih Oyununa Giriş';
    button.style.cssText = 'position:static!important;right:auto!important;bottom:auto!important;left:auto!important;top:auto!important;width:100%!important;min-height:52px!important;margin:14px 0 18px!important;padding:12px 18px!important;border-radius:14px!important;font-size:15px!important;font-weight:900!important;z-index:auto!important;display:block!important';

    button.addEventListener('click', async () => {
      const launch = findPlatformLaunch();
      if (launch) launch.click();

      const map = await waitFor('#kalecadHistoricMap, #conquestMap, [id*="conquest" i]', 10000);
      if (map) {
        map.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        const start = document.getElementById('start');
        if (start && !start.disabled) start.click();
      }
    });

    settings.insertAdjacentElement('afterend', button);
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
