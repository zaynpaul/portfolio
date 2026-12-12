// Game mode: a retro look plus XP for exploring the portfolio
const sections = document.querySelectorAll('main > section');
const visited = new Set();
let playing = false;

function updateHud() {
  $('xp').max = sections.length;
  $('xp').value = visited.size;
  $('level').textContent = 'Level ' + Math.max(1, visited.size);
  $('quest').textContent = visited.size === sections.length
    ? 'Quest complete! You explored it all.'
    : `Explored ${visited.size} of ${sections.length}`;
}

// A section counts once it reaches the middle of the screen
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (playing && entry.isIntersecting) {
      visited.add(entry.target.id);
      updateHud();
    }
  });
}, { rootMargin: '-40% 0px -50% 0px' });

$('gameBtn').addEventListener('click', () => {
  playing = !playing;
  document.documentElement.classList.toggle('game', playing);
  $('hud').hidden = !playing;
  $('gameBtn').textContent = playing ? 'Exit game' : 'Game mode';
  $('gameBtn').setAttribute('aria-pressed', playing);
  setMenu(false);

  // Start a fresh run each time
  observer.disconnect();
  visited.clear();
  updateHud();
  if (playing) sections.forEach((section) => observer.observe(section));
});
