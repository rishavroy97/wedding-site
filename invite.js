function countdown() {
  const days = Math.ceil((Date.parse('2027-01-29T00:00:00+05:30') - Date.now()) / 86400000);
  if (document.documentElement.lang === 'bn') {
    document.querySelector('#count').textContent = days > 0
      ? 'আমাদের বিয়ের আর ' + days.toLocaleString('bn-BD') + ' দিন বাকি'
      : days === 0 ? 'আজ আমাদের বিয়ে' : 'আমাদের বিয়ের দিন';
    return;
  }
  document.querySelector('#count').textContent = days > 0
    ? days + (days === 1 ? ' day' : ' days') + ' until we say I do'
    : days === 0 ? 'Today is our wedding day' : 'Our wedding day';
}
countdown();
setInterval(countdown, 30000);

const music = document.querySelector('.controls > button');
const track = new Audio('assets/music.mp3');
track.loop = true;
track.volume = 0.4;

function showPlayback(playing) {
  music.setAttribute('aria-pressed', String(playing));
  music.title = document.documentElement.lang === 'bn' ? (playing ? 'গান থামান' : 'গান চালান') : playing ? 'Pause music' : 'Play music';
  music.setAttribute('aria-label', music.title);
}
async function startMusic() {
  try {
    await track.play();
    showPlayback(!track.paused);
  } catch (error) {
    if (error.name !== 'AbortError') showPlayback(false);
  }
}
// If audible autoplay is blocked, retry during the first invitation tap.
function firstTap(event) {
  if (!music.contains(event.target) && track.paused) startMusic();
}
function clearRetry() {
  document.removeEventListener('click', firstTap, true);
}
music.onclick = () => {
  clearRetry();
  if (track.paused) startMusic();
  else track.pause();
};
track.onplaying = clearRetry;
track.onpause = () => showPlayback(false);
track.onerror = () => showPlayback(false);
window.addEventListener('pagehide', () => {
  clearRetry();
  track.pause();
});
document.addEventListener('click', firstTap, {capture:true, once:true});
startMusic();


// Play decorative entrances once and honor changes to reduced motion.
(() => {
  const find = selector => document.querySelector(selector);
  if (!("IntersectionObserver" in window)) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const join = find('.join');
  const last = find('.journey .shared:last-child');
  const fronds = find('.fronds');
  const scenes = [...document.querySelectorAll('#invite, .weds, .journey .day, .stops, .join, .shared, .resort, #rsvp')];
  let enabled = true;
  function show(el) {
    el.classList.add('play');
    if (el === last) fronds.classList.add('play');
    if (el === join) join.nextElementSibling.classList.add('play');
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting || !enabled) continue;
      show(entry.target);
      observer.unobserve(entry.target);
    }
  },{rootMargin:'0px 0px -5% 0px'});
  function configure() {
    observer.disconnect();
    enabled = !reduced.matches;
    document.body.classList.toggle('animated',enabled);
    for(const el of [...scenes,fronds]) el.classList.remove('play');
    if(enabled) scenes.forEach(el=>observer.observe(el));
  }
  reduced.addEventListener('change', configure);
  configure();
})();
