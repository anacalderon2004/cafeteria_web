(() => {
  const botones = document.querySelectorAll('.categories button'), tarjetas = document.querySelectorAll('.menu-card');
  const buscar = document.getElementById('search');
  let categoria = 'all';
  const filtrar = () => tarjetas.forEach(t => {
    const ok = (categoria === 'all' || t.dataset.category === categoria) && t.textContent.toLowerCase().includes(buscar.value.toLowerCase().trim());
    t.style.display = ok ? '' : 'none';
  });
  botones.forEach(b => b.addEventListener('click', () => {
    botones.forEach(o => o.classList.toggle('active', o === b)); categoria = b.dataset.category; filtrar();
  }));
  buscar.addEventListener('input', filtrar);
})();
