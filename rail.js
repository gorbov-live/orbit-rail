const rail = document.querySelector('.rail');
const tip = document.querySelector('.tip');
const buttons = [...document.querySelectorAll('.dot')];
const [before, after] = document.querySelectorAll('.choice button');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let startTimer;
let selected = -1;

function inspect(index) {
  clearTimeout(startTimer);
  const target = buttons[index];
  selected = index;
  for (const [i, button] of buttons.entries()) {
    const distance = Math.abs(i - index);
    button.style.setProperty('--lift', target && i < 7 ? [1, .56, .17][distance] || 0 : 0);
  }
  tip.hidden = !target;
  if (!target) return;
  tip.querySelector('b').textContent = target.dataset.name;
  tip.querySelector('span').textContent = target.dataset.stats;
  tip.style.top = (index + .5) * 12.5 + '%';
}

function arrange(side, animate = true) {
  inspect(-1);
  const desktop = document.querySelector('.desktop');
  const scale = desktop.parentNode.parentNode.clientWidth / 100;
  const previous = rail.classList.contains('open');
  rail.classList.toggle('open', side);
  before.setAttribute('aria-pressed', String(!side));
  after.setAttribute('aria-pressed', String(side));
  for (const [i, button] of buttons.entries()) {
    button.disabled = !side;
    button.getAnimations().forEach(a => a.cancel());
    if (!animate || reduced.matches || previous === side || !button.animate) continue;
    const dx = (6.3 * (i - 6) - 30) * scale;
    const dy = (-6.8 * i - 13.9) * scale;
    const poses = [
      {transform:'translate(' + dx + 'px,' + dy + 'px) scale(.7)',opacity:i === 7 ? 0 : 1},
      {transform:'translate(' + dx * .26 + 'px,' + dy * .66 + 'px) scale(1.13)',opacity:i === 7 ? 0 : 1},
      {transform:'none',opacity:1}
    ];
    button.animate(side ? poses : poses.reverse(), {
      duration: 840, delay:(side ? 7-i : i)*54, easing:'cubic-bezier(.33,0,.2,1)', fill:'backwards'
    });
  }
}
before.addEventListener('click', () => arrange(false));
after.addEventListener('click', () => arrange(true));
for (const [i, button] of buttons.entries()) {
  button.addEventListener('pointerenter', event => { if (!button.disabled && event.pointerType !== 'touch') inspect(i) });
  button.addEventListener('focus', () => inspect(i));
  button.addEventListener('click', () => inspect(i));
  button.addEventListener('blur', () => { if (selected === i) inspect(-1) });
}
rail.addEventListener('pointerleave', () => { if (selected !== -1) inspect(-1) });
document.addEventListener('pointerdown', event => { if (!rail.contains(event.target) && selected !== -1) inspect(-1) });
document.addEventListener('keydown', event => { if (event.key === 'Escape') inspect(-1) });
if (!reduced.matches) {
  arrange(false, false);
  startTimer = setTimeout(() => arrange(true), 650);
}
