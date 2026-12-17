const formUrl = null; // Replace null with the guest-facing Google Form URL in quotes.
const rsvp = document.querySelector('#rsvp');
if (formUrl) {
  rsvp.href = formUrl;
  rsvp.removeAttribute('aria-disabled');
  rsvp.textContent = 'RSVP ↗';
}

function countdown() {
  const days = Math.ceil((Date.parse('2027-01-29T00:00:00+05:30') - Date.now()) / 86400000);
  document.querySelector('#count').textContent = days > 0
    ? days + (days === 1 ? ' day' : ' days') + ' until we say I do'
    : days === 0 ? 'Today is our wedding day' : 'Our wedding day';
}
countdown();
setInterval(countdown, 30000);

// A quiet, original bell melody, played only on request.
const music = document.querySelector('button');
let audio, timer;
music.onclick = () => {
  if (audio) {
    clearInterval(timer);
    audio.close();
    audio = null;
  } else {
    audio = new AudioContext();
    const notes = [1, 7, 9, 14, 12, 9, 7, 4, 2, 4, 7, 9, 7, 2, 0, null];
    let index = 0;
    function play() {
      const step = notes[index++ % notes.length];
      if (step === null) return;
      const tone = audio.createOscillator();
      const volume = audio.createGain();
      const t = audio.currentTime;
      tone.frequency.value = 293.66 * 2 ** (step / 12);
      volume.gain.setValueAtTime(0, t);
      volume.gain.linearRampToValueAtTime(.055, t + .08);
      volume.gain.exponentialRampToValueAtTime(.0001, t + 3);
      tone.connect(volume).connect(audio.destination);
      tone.start();
      tone.stop(t + 3);
    }
    play();
    timer = setInterval(play, 750);
  }
  music.setAttribute('aria-pressed', String(!!audio));
  music.setAttribute('aria-label', audio ? 'Stop music' : 'Play music');
};
