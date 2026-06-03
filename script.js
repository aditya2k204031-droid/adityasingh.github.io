const splash = document.getElementById('splashScreen');

if (splash) {
  window.addEventListener('load', () => {
    setTimeout(() => {
      splash.classList.add('hidden');
      document.body.classList.remove('home-page');
    }, 3100);
  });

  splash.addEventListener('click', () => {
    splash.classList.add('hidden');
    document.body.classList.remove('home-page');
  });
}

const confettiButton = document.getElementById('confettiButton');
const colors = ['#fff0c0', '#d9b76e', '#ffb7c8', '#9ee7ff', '#ffffff'];

function birthdayConfetti() {
  for (let i = 0; i < 80; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random() * 100 + 'vw';
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDelay = Math.random() * 0.7 + 's';
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 3600);
  }
}

if (confettiButton) {
  confettiButton.addEventListener('click', birthdayConfetti);
  setTimeout(birthdayConfetti, 700);
}
