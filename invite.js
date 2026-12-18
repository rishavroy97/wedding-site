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

