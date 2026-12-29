'use strict';
// All scenarios are fixed, offline test results. No input leaves the page.
for (const lab of document.querySelectorAll('.lab')) {
  const buttons = [...lab.querySelectorAll('[aria-controls]')];
  const panels = buttons.map(button => document.getElementById(button.getAttribute('aria-controls')));
  function select(active) {
    buttons.forEach((button, i) => {
      button.setAttribute('aria-pressed', String(i === active));
      panels[i].hidden = i !== active;
    });
  }
  buttons.forEach((button, i) => button.addEventListener('click', () => select(i)));
  select(0);
  lab.classList.add('xjs');
}
