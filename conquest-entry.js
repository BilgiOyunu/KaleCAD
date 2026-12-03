(() => {
  const TARGET_KEY = 'kalecad_campus';
  const names = { Istanbul: 'İstanbul', Kocaeli: 'Kocaeli', Sakarya: 'Sakarya', Mugla: 'Muğla' };

  function selectedTarget() {
    return localStorage.getItem(TARGET_KEY);
  }

  function findStartButton() {
    const candidates = [
      document.getElementById('start'),
      ...Array.from(document.querySelectorAll('button, [role="button"]'))
    ].filter(Boolean);

    return candidates.find(el => {
      const text = (el.textContent || '').toLowerCase().replace(/\s+/g, ' ').trim();
      return text.includes('yarışmaya başla') || text.includes('oyuna başla') || text.includes('başla') || el.id === 'start';
    }) || null;
  }

  function syncButton(button) {
    const target = selectedTarget();
    if (target) {
      const cityName = names[target] || target;
      button.disabled = false;
      button.setAttribute('aria-disabled', 'false');
      button.textContent = `Fetih Oyununu Başlat · ${cityName}`;
      button.dataset.ready = 'true';
    } else {
      button.disabled = true;
      button.setAttribute('aria-disabled', 'true');
      button.textContent = 'Fetih Oyunu · Önce Şehir Seç';
      button.dataset.ready = 'false';
    }
  }

  function mount() {
    const home = document.getElementById('home');
    if (!home || document.getElementById('conquestGameButton')) return;

    const button = document.createElement('button');
    button.id = 'conquestGameButton';
    button.type = 'button';
    button.className = 'primary';
    button.style.cssText = 'width:100%;min-height:52px;margin:12px 0 16px;border-radius:14px;font-size:15px;font-weight:900';

    button.addEventListener('click', () => {
      const target = selectedTarget();
      if (!target) {
        const map = document.getElementById('kalecadHistoricMap') || document.querySelector('[id*="conquest" i]');
        if (map) map.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }

      const start = findStartButton();
      if (start) {
        start.click();
        setTimeout(() => {
          const quiz = document.getElementById('quiz');
          if (quiz) quiz.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      } else {
        window.dispatchEvent(new CustomEvent('kalecad:start-conquest', { detail: { target } }));
      }
    });

    const map = document.getElementById('kalecadHistoricMap');
    if (map) map.insertAdjacentElement('afterend', button);
    else if (home.querySelector('.actions')) home.querySelector('.actions').appendChild(button);
    else home.appendChild(button);

    syncButton(button);

    window.addEventListener('kalecad:campus-selected', () => syncButton(button));
    window.addEventListener('storage', event => {
      if (event.key === TARGET_KEY) syncButton(button);
    });
  }

  function init() {
    mount();
    const observer = new MutationObserver(() => {
      if (!document.getElementById('conquestGameButton')) mount();
      const button = document.getElementById('conquestGameButton');
      if (button) syncButton(button);
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
