// Foto del desayuno: al tocarla, la esquina se dobla y deja ver el mensaje;
// al tocarla otra vez, se desdobla.
document.querySelectorAll('.foto--enrollable').forEach((foto) => {
  const alternar = () => {
    const abierta = foto.classList.toggle('abierta');
    foto.setAttribute('aria-pressed', abierta ? 'true' : 'false');
  };

  foto.addEventListener('click', alternar);
  foto.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      alternar();
    }
  });
});
