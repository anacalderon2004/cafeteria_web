const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const calma = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Inclinación 3D y luz en las tarjetas
if (!calma) $$('.product-card, .menu-card').forEach(c => {
  c.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    c.style.setProperty('--x', x * 100 + '%'); c.style.setProperty('--y', y * 100 + '%');
    c.style.transform = `perspective(900px) rotateY(${(x - .5) * 9}deg) rotateX(${(.5 - y) * 9}deg)`;
  });
  c.addEventListener('pointerleave', () => c.style.transform = '');
});

const hero = $('#hero');
if (hero) {
  const bebidas = [
    ['ESPRESSO', 'Espresso', 'Café intenso y aromático, en su forma más pura.', '15.000', 'img/pngwing.com.png', '#5b230f'],
    ['CAPUCCINO', 'Capuccino', 'Equilibrio perfecto entre café, leche y espuma cremosa.', '18.000', 'img/pngwing.com (2).png', '#8a4a17'],
    ['LATTE', 'Latte', 'Suave, cremoso y delicado, ideal para cualquier momento.', '17.000', 'img/pngwing.com (3).png', '#7d5b3c'],
    ['MOCHA', 'Mocha', 'Combinación irresistible de café, chocolate y leche.', '19.000', 'img/pngwing.com (4).png', '#4c1a24']
  ];
  const botones = $$('.selector button'), foto = $('#foto'), onda = $('.onda');
  let actual = 0, reloj;
  const reiniciar = (el, clase) => { el.classList.remove(clase); void el.offsetWidth; el.classList.add(clase); };
  const mostrar = i => {
    actual = i;
    const [grande, nombre, texto, precio, img, color] = bebidas[i];
    $('.gigante').textContent = grande; $('#nombre').textContent = nombre; $('#texto').textContent = texto;
    $('#precio').textContent = 'Gs. ' + precio; foto.src = img; foto.alt = nombre;
    hero.style.setProperty('--fondo', color);
    reiniciar(foto, 'entra'); reiniciar(onda, 'abrir');
    botones.forEach((b, n) => b.setAttribute('aria-pressed', n === i));
  };
  const auto = () => { if (!calma) reloj = setInterval(() => mostrar((actual + 1) % bebidas.length), 6000); };
  botones.forEach((b, i) => b.addEventListener('click', () => { clearInterval(reloj); mostrar(i); }));
  auto();

  // Menú móvil y cabecera
  const menu = $('#menu'), header = $('.header');
  $('#hamburger').addEventListener('click', () => menu.classList.toggle('active'));
  $$('.menu a').forEach(a => a.addEventListener('click', () => menu.classList.remove('active')));
  let antes = 0;
  addEventListener('scroll', () => {
    header.classList.toggle('oculto', scrollY > antes && scrollY > 200); antes = scrollY;
  }, { passive: true });

  // Granos de café flotando en profundidad
  const lienzo = $('#granos'), ctx = lienzo.getContext('2d');
  let mx = 0, my = 0;
  const ajustar = () => { lienzo.width = hero.clientWidth; lienzo.height = hero.clientHeight; };
  ajustar(); addEventListener('resize', () => { ajustar(); if (calma) pintar(0); });
  const granos = Array.from({ length: 34 }, () => ({ x: Math.random(), y: Math.random(), z: Math.random() * .9 + .3, a: Math.random() * 6 }));
  function pintar(t) {
    ctx.clearRect(0, 0, lienzo.width, lienzo.height);
    for (const g of granos) {
      const y = ((g.y - t * g.z * .000025) % 1 + 1) % 1, r = 15 * g.z;
      ctx.save();
      ctx.translate(g.x * lienzo.width + mx * 50 * g.z, y * (lienzo.height + 80) - 40 + my * 35 * g.z);
      ctx.rotate(g.a + t * .0004 * g.z); ctx.globalAlpha = Math.min(1, g.z);
      ctx.fillStyle = '#4a2412'; ctx.beginPath(); ctx.ellipse(0, 0, r * .72, r, 0, 0, 7); ctx.fill();
      ctx.strokeStyle = '#b8743f'; ctx.lineWidth = r * .14; ctx.beginPath();
      ctx.moveTo(0, -r * .85); ctx.bezierCurveTo(r * .5, -r * .3, -r * .5, r * .3, 0, r * .85); ctx.stroke();
      ctx.restore();
    }
  }
  if (calma) pintar(0);
  else {
    requestAnimationFrame(function ciclo(t) { pintar(t); requestAnimationFrame(ciclo); });
    hero.addEventListener('pointermove', e => {
      mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5;
      $('.bebida').style.transform = `perspective(900px) rotateY(${mx * 18}deg) rotateX(${-my * 14}deg)`;
    });
  }
}
