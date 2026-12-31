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

// Do not fetch either movie until a viewer asks for it. Keep a direct MP4
// link for browsers without the dialog API and for opening in another tab.
(() => {
  const watch = document.querySelector('.watch');
  const film = document.querySelector('#film');
  if (!watch || !film) return;
  const video = film.querySelector('video');
  const close = film.querySelector('.dismiss');
  const start = film.querySelector('.start-film');
  const failure = film.querySelector('.film-error');
  const chapters = [...film.querySelectorAll('[data-jump]')];
  const portrait = matchMedia('(orientation:portrait) and (max-width:820px)');
  const english = document.documentElement.lang === 'en';
  let opener = watch;

  function updateChapter() {
    const current = chapters.filter(c => +c.dataset.jump <= video.currentTime + 0.02).pop();
    for (const c of chapters) {
      if (c === current) c.setAttribute('aria-current','true');
      else c.removeAttribute('aria-current');
    }
  }

  function playAt(seconds) {
    if (!film.open) return;
    if (failure.hidden === false) {
      failure.hidden = true;
      video.load();
    }
    video.currentTime = seconds;
    start.hidden = true;
    video.play()?.catch(() => {
      if (film.open && video.paused && !video.error) start.hidden = false;
    });
  }

  function show(autoplay) {
    if (film.open) return;
    if (!film.showModal) { location.href = watch.href; return; }
    opener = autoplay ? watch : null;
    const aspect = portrait.matches ? '9x16' : '16x9';
    const src = watch.dataset.media + 'ORBIT-RAIL-' + aspect + '.mp4';
    film.classList.toggle('portrait',portrait.matches);
    failure.hidden = true;
    film.querySelector('.film-links a[download][href$=".mp4"]').href = src;
    failure.querySelector('a').href = src;
    video.poster = watch.dataset.media + 'poster-' + aspect + '.jpg';
    if (video.getAttribute('src') !== src || video.error) {
      video.src = src;
      if (english) video.textTracks[1].mode = 'showing';
      video.load();
    } else video.currentTime = 0;
    start.hidden = autoplay;
    film.showModal();
    updateChapter();
    if (autoplay) playAt(0);
    else start.focus({preventScroll:true});
  }

  watch.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !film.showModal) return;
    event.preventDefault();
    show(true);
  });
  start.addEventListener('click', () => playAt(video.currentTime));
  close.addEventListener('click', () => film.close());
  for (const button of chapters) button.addEventListener('click', () => playAt(+button.dataset.jump));
  video.addEventListener('play', () => { start.hidden = true; });
  video.addEventListener('timeupdate', updateChapter);
  video.addEventListener('seeked', updateChapter);
  video.addEventListener('error', () => { failure.hidden = false; start.hidden = true; });
  film.addEventListener('cancel', () => video.pause());
  film.addEventListener('close', () => {
    video.pause();
    if (location.hash === '#video') history.replaceState(null,'',location.pathname + location.search);
    if (opener) opener.focus({preventScroll:true});
    else watch.focus({preventScroll:true});
  });
  film.addEventListener('click', event => {
    if (event.target !== film) return;
    const r = film.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) film.close();
  });
  window.addEventListener('pagehide', () => video.pause());
  const openLink = () => { if (location.hash === '#video') show(false); };
  window.addEventListener('hashchange', openLink);
  openLink();
})();
