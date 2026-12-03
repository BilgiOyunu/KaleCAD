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
    ].filter(el => el && el.id !== 'conquestGameButton');

    return candidates.find(el => {
      const text = (el.textContent || '').toLowerCase().replace(/\s+/g, ' ').trim();
      return el.id === 'start' || text.includes('yarışmaya başla') || text.includes('oyuna başla') || text.includes('başla');
    }) || null;
  }

  function syncButton(button) {
    const target = selectedTarget();
    const label = target
      ? `Fetih Oyununu Başlat · ${names[target] || target}`
      : 'Fetih Oyunu · Önce Şehir Seç';
    const ready = Boolean(target);

    // Avoid unnecessary DOM mutations: writing textContent on every observer
    // callback would otherwise create an infinite mutation loop and freeze the page.
    if (button.textContent !== label) button.textContent = label;
    if (button.disabled === ready) button.disabled = !ready;
    button.setAttribute('aria-disabled', String(!ready));
    button.dataset.ready = String(ready);
  }

  function mount() {
    const home = document.getElementById('home');
    if (!home) return false;
    if (document.getElementById('conquestGameButton')) return true;

    const button = document.createElement('button');
    button.id = 'conquestGameButton';
    button.type = 'button';
    button.className = 'primary';
    button.style.cssText = 'width:100%;min-height:52px;margin:12px 0 16px;border-radius:14px;font-size:15px;font-weight:900';

    button.addEventListener('click', () => {
      const target = selectedTarget();
      if (!target) {
        const map = document.getElementById('kalecadHistoricMap');
        if (map) map.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }

      const start = findStartButton();
      if (start && !start.disabled) {
        start.click();
        setTimeout(() => {
          const quiz = document.getElementById('quiz');
          if (quiz) quiz.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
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
    return true;
  }

  function init() {
    if (mount()) return;
    // The game HTML can be injected asynchronously; observe only until its
    // home screen appears, then disconnect to avoid observing quiz updates.
    const observer = new MutationObserver(() => {
      if (mount()) observer.disconnect();
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
