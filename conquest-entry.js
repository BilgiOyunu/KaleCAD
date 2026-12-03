(() => {
  const TARGET_KEY = 'kalecad_campus';
  const names = { Istanbul: 'İstanbul', Kocaeli: 'Kocaeli', Sakarya: 'Sakarya', Mugla: 'Muğla' };

  function selectedTarget() {
    return localStorage.getItem(TARGET_KEY);
  }

  function syncButton(button) {
    const target = selectedTarget();
    const label = target
      ? `Fetih Oyununu Başlat · ${names[target] || target}`
      : 'Fetih Oyunu · Önce Şehir Seç';
    const disabled = !target;

    if (button.textContent !== label) button.textContent = label;
    if (button.disabled !== disabled) button.disabled = disabled;
    if (button.getAttribute('aria-disabled') !== String(disabled)) {
      button.setAttribute('aria-disabled', String(disabled));
    }
    if (button.dataset.ready !== String(!disabled)) {
      button.dataset.ready = String(!disabled);
    }
  }

  function mount() {
    const home = document.getElementById('home');
    if (!home) return false;

    let button = document.getElementById('conquestGameButton');
    if (!button) {
      button = document.createElement('button');
      button.id = 'conquestGameButton';
      button.type = 'button';
      button.className = 'primary';
      button.style.cssText = 'width:100%;min-height:52px;margin:12px 0 16px;border-radius:14px;font-size:15px;font-weight:900';
      button.addEventListener('click', () => {
        const target = selectedTarget();
        if (!target) {
          document.getElementById('kalecadHistoricMap')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
          return;
        }
        const start = document.getElementById('start');
        if (start && !start.disabled) {
          start.click();
          setTimeout(() => document.getElementById('quiz')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
        }
      });

      const map = document.getElementById('kalecadHistoricMap');
      if (map) map.insertAdjacentElement('afterend', button);
      else if (home.querySelector('.actions')) home.querySelector('.actions').appendChild(button);
      else home.appendChild(button);
    }

    syncButton(button);
    return true;
  }

  function init() {
    if (mount()) return;
    // Observe only until the asynchronously injected game screen exists.
    const observer = new MutationObserver(() => {
      if (mount()) observer.disconnect();
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
  }

  window.addEventListener('kalecad:campus-selected', () => {
    const button = document.getElementById('conquestGameButton');
    if (button) syncButton(button);
  });
  window.addEventListener('storage', event => {
    if (event.key === TARGET_KEY) {
      const button = document.getElementById('conquestGameButton');
      if (button) syncButton(button);
    }
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
