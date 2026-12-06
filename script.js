// Stele animate, navigatie mobilă și elemente interactive.
(() => {
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  if (menuToggle && nav) menuToggle.addEventListener('click', () => nav.classList.toggle('open'));

  const canvas = document.getElementById('stars');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let stars = [];
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = Array.from({length: Math.min(110, Math.floor(window.innerWidth / 10))}, () => ({
        x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight,
        r: Math.random() * 1.5 + .3, a: Math.random() * .55 + .15, speed: Math.random() * .004 + .001
      }));
    }
    function draw(t) {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (const s of stars) {
        ctx.globalAlpha = s.a + Math.sin(t * s.speed) * .18;
        ctx.fillStyle = '#fff0ff';
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(draw);
    }
    resize(); window.addEventListener('resize', resize); requestAnimationFrame(draw);
  }

  const heartButton = document.getElementById('heartButton');
  const heartMessage = document.getElementById('heartMessage');
  if (heartButton && heartMessage) heartButton.addEventListener('click', () => {
    heartMessage.hidden = false;
    heartButton.textContent = '♡ O inimioară pentru tine ♡';
  });

  document.querySelectorAll('.surprise-card').forEach(card => {
    card.addEventListener('click', () => {
      const output = document.getElementById('messageOutput');
      if (output) output.textContent = card.dataset.message || 'Ești minunată! 💗';
    });
  });

  const wishes = [
    'Să ai parte de o zi în care totul pare puțin mai ușor. 🌷',
    'Să nu uiți niciodată câtă lumină aduci în viețile celor din jur. ✨',
    'Să ți se întoarcă înzecit tot binele pe care îl oferi. 💗',
    'Să găsești mereu un motiv mic pentru un zâmbet mare. 🌈',
    'Să ai parte de sănătate, liniște și oameni sinceri alături. 🫶'
  ];
  const wishButton = document.getElementById('wishButton');
  const wishOutput = document.getElementById('wishOutput');
  if (wishButton && wishOutput) wishButton.addEventListener('click', () => {
    wishOutput.textContent = wishes[Math.floor(Math.random() * wishes.length)];
  });
})();
