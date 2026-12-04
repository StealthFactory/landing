const figures = Array.from(document.querySelectorAll('.film'));
const links = Array.from(document.querySelectorAll('.playlist a'));
const playlist = document.querySelector('.playlist');
const label = document.createElement('label');
const picker = document.createElement('select');
label.className = 'mobile-picker';
label.append('Watch', picker);
for (const link of links) {
  const [name, duration] = link.children;
  picker.add(new Option(`${name.textContent} (${duration.textContent})`, link.hash));
}
playlist.prepend(label);

function showFilm(hash, play = false) {
  const current = figures.find(figure => '#' + figure.id === hash) || figures[0];
  for (const figure of figures) {
    if (figure !== current && !figure.hidden) figure.querySelector('video').pause();
    figure.hidden = figure !== current;
  }
  picker.value = '#' + current.id;
  for (const link of links) {
    if (link.hash === picker.value) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
  if (play) {
    const video = current.querySelector('video');
    video.currentTime = 0;
    video.play().catch(() => {});
  }
}

function choose(hash) {
  showFilm(hash, true);
  if (location.hash !== hash) history.pushState(null, '', hash);
}

showFilm(location.hash);
document.documentElement.classList.add('enhanced');
picker.addEventListener('change', () => choose(picker.value));
document.addEventListener('click', event => {
  const anchor = event.target.closest('a[href^="#film-"]');
  if (!anchor || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  choose(anchor.hash);
  if (!playlist.contains(anchor)) {
    document.getElementById('demos').scrollIntoView();
    const selected = picker.offsetWidth ? picker : links.find(link => link.hash === anchor.hash);
    selected.focus({preventScroll: true});
  }
});
window.addEventListener('hashchange', () => {
  if (location.hash.startsWith('#film-') || !location.hash) showFilm(location.hash);
});
