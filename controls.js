'use strict';
for (const player of document.querySelectorAll('.player')) {
  const tabs = [...player.querySelectorAll('[data-go]')];
  const frames = [...player.querySelectorAll('[data-frame]')];
  const [previous, next] = player.querySelectorAll('[data-dir]');
  const play = player.querySelector('[data-play]');
  const label = play.querySelector('span');
  const last = frames.length - 1;
  let position = 0;
  let timer = null;

  function stop() {
    clearInterval(timer);
    timer = null;
    play.classList.remove('playing');
    label.textContent = position === last ? play.dataset.again : play.dataset.start;
  }

  function show(n) {
    position = Math.max(0, Math.min(last, n));
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-current', i === position ? 'step' : 'false');
      frames[i].hidden = i !== position;
    });
    previous.disabled = position === 0;
    next.disabled = position === last;
    player.querySelector('.count').textContent = '0' + (position + 1) + ' / 0' + frames.length;
    player.querySelector('.progress i').style.width = (position + 1) / frames.length * 100 + '%';
    if (position === last || !timer) stop();
  }

  tabs.forEach((button, i) => {
    button.addEventListener('click', () => { stop(); show(i); });
  });
  for (const control of [previous, next]) {
    control.addEventListener('click', () => { stop(); show(position + Number(control.dataset.dir)); });
  }
  play.addEventListener('click', () => {
    if (timer) return stop();
    if (position === last) show(0);
    play.classList.add('playing');
    label.textContent = play.dataset.pause;
    timer = setInterval(() => show(position + 1), 4300);
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  show(0);
  player.classList.add('interactive');
}
