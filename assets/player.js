/* Reudiger Jonas – Musik-Player
   PLAYLIST HIER PFLEGEN: Titel und Datei (im Ordner /musik/) */
const PLAYLIST = [
  { title: 'Track 1', src: '/musik/track1.mp3' }
];

(function () {
  const bar = document.getElementById('player');
  if (!bar || !PLAYLIST.length) return;
  const audio = new Audio();
  audio.preload = 'metadata';
  let i = 0, started = false;
  const $ = s => bar.querySelector(s);
  const btn = $('.pl-play'), title = $('.pl-title span'), fill = $('.pl-fill'), time = $('.pl-time'), prog = $('.pl-prog');
  const fmt = s => isFinite(s) ? Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0') : '0:00';
  let off = false; try { off = localStorage.getItem('rj-music-off') === '1'; } catch (e) {}

  function load(n) { i = (n + PLAYLIST.length) % PLAYLIST.length; audio.src = PLAYLIST[i].src; title.textContent = 'Reudiger Jonas – ' + PLAYLIST[i].title; }
  function setState() { const p = !audio.paused; bar.classList.toggle('playing', p); btn.textContent = p ? '❚❚' : '▶'; btn.setAttribute('aria-label', p ? 'Pause' : 'Abspielen'); }
  function play() { started = true; audio.play().then(() => { try { localStorage.removeItem('rj-music-off'); } catch (e) {} }).catch(() => {}); }
  function pause() { audio.pause(); try { localStorage.setItem('rj-music-off', '1'); } catch (e) {} }

  load(0);
  btn.onclick = () => audio.paused ? play() : pause();
  $('.pl-prev').onclick = () => { load(audio.currentTime > 3 ? i : i - 1); play(); };
  $('.pl-next').onclick = () => { load(i + 1); play(); };
  audio.addEventListener('ended', () => { load(i + 1); if (PLAYLIST.length > 1) play(); else setState(); });
  audio.addEventListener('play', setState); audio.addEventListener('pause', setState);
  audio.addEventListener('timeupdate', () => { const d = audio.duration || 0; fill.style.width = d ? (audio.currentTime / d * 100) + '%' : '0'; time.textContent = fmt(audio.currentTime) + ' / ' + fmt(d); prog.setAttribute('aria-valuenow', Math.round(d ? audio.currentTime / d * 100 : 0)); });
  prog.addEventListener('click', e => { const r = prog.getBoundingClientRect(), d = audio.duration; if (d) audio.currentTime = (e.clientX - r.left) / r.width * d; });
  prog.addEventListener('keydown', e => { if (e.key === 'ArrowRight') audio.currentTime += 5; if (e.key === 'ArrowLeft') audio.currentTime -= 5; });

  /* Browser erlauben Ton erst nach einer Aktion: Musik startet beim ersten Klick, Tipp oder Tastendruck irgendwo auf der Seite */
  function firstTouch(e) {
    if (started || off) return cleanup();
    if (e.target.closest && e.target.closest('#player')) return cleanup();
    play(); cleanup();
  }
  function cleanup() { bar.classList.add('touched'); ['pointerdown', 'keydown'].forEach(ev => document.removeEventListener(ev, firstTouch, true)); }
  ['pointerdown', 'keydown'].forEach(ev => document.addEventListener(ev, firstTouch, true));
  if (off) bar.classList.add('touched');
  setState();
})();
