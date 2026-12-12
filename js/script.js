const $ = (id) => document.getElementById(id);

// Mobile menu
function setMenu(open) {
  $('nav').classList.toggle('open', open);
  $('menuBtn').setAttribute('aria-expanded', open);
}
$('menuBtn').addEventListener('click', () => setMenu(!$('nav').classList.contains('open')));
$('nav').querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

// Certificate viewer
document.querySelectorAll('[data-img]').forEach((button) => {
  button.addEventListener('click', () => {
    $('viewerImg').src = button.dataset.img;
    $('viewerImg').alt = button.querySelector('strong').textContent + ' certificate';
    $('viewer').showModal();
  });
});
$('closeBtn').addEventListener('click', () => $('viewer').close());

// Contact form: validate, then open the visitor's email app
$('form').addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(event.target);
  const name = data.get('name').trim();
  const email = data.get('email').trim();
  const message = data.get('message').trim();

  if (!name || !message || !/^\S+@\S+\.\S+$/.test(email)) {
    $('status').textContent = 'Enter your name, a valid email, and a message.';
    return;
  }
  const subject = encodeURIComponent('Portfolio message from ' + name);
  const body = encodeURIComponent(message + '\n\n' + name + '\n' + email);
  location.href = `mailto:jpduro0608@gmail.com?subject=${subject}&body=${body}`;
  $('status').textContent = 'Your email app should open with the draft. Press send there.';
});

$('year').textContent = new Date().getFullYear();
