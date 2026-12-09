<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="AdridulcesNerja: tienda de chuches, chocolates, galletas, bebidas y snacks.">
<title>AdridulcesNerja | Tienda Online</title>
<style>
:root{--pink:#ff4f91;--yellow:#ffd84d;--purple:#7139a8;--blue:#55c7e8;--ink:#33233d;--cream:#fffaf2}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;font-family:system-ui,-apple-system,Segoe UI,sans-serif;color:var(--ink);background:var(--cream)}
a{color:inherit;text-decoration:none}.top{background:var(--purple);color:white;text-align:center;padding:9px 16px;font-weight:700;font-size:.9rem}
header{position:sticky;top:0;z-index:10;background:#fff;box-shadow:0 3px 18px #3b16401a}
.nav{max-width:1180px;margin:auto;padding:14px 22px;display:flex;align-items:center;justify-content:space-between;gap:20px}
.logo{font-size:1.55rem;font-weight:1000;letter-spacing:-1px;color:var(--pink)}.logo span{color:var(--purple)}
nav{display:flex;gap:18px;align-items:center;flex-wrap:wrap;font-weight:700;font-size:.94rem}nav a:hover{color:var(--pink)}
.menu{display:none;border:0;background:var(--yellow);border-radius:10px;padding:9px 12px;font-size:1.2rem}
.hero{background:radial-gradient(circle at 85% 20%,#fff5a9 0 8%,transparent 8.5%),linear-gradient(125deg,#ff75a8,#ffb5ce 50%,#ffe48a);overflow:hidden}
.hero-inner{max-width:1180px;min-height:440px;margin:auto;padding:70px 24px;display:grid;grid-template-columns:1.1fr .9fr;align-items:center;gap:30px}
.eyebrow{display:inline-block;background:white;color:var(--purple);padding:8px 14px;border-radius:30px;font-weight:800}
h1{font-size:clamp(2.7rem,6vw,5rem);line-height:.98;margin:18px 0;color:#55266f;letter-spacing:-3px}
.hero p{font-size:1.15rem;max-width:530px;line-height:1.6}.btn{display:inline-block;background:var(--purple);color:#fff;padding:14px 22px;border-radius:30px;font-weight:800;margin-top:12px;box-shadow:0 6px 0 #4b2470}
.candy-art{min-height:290px;display:grid;place-items:center;font-size:clamp(7rem,18vw,13rem);filter:drop-shadow(0 15px 10px #6b2b4a30);transform:rotate(-7deg)}
section{padding:72px 22px}.wrap{max-width:1180px;margin:auto}.section-head{text-align:center;margin:0 auto 34px}.section-head small{color:var(--pink);font-weight:900;text-transform:uppercase;letter-spacing:2px}.section-head h2{font-size:clamp(2rem,4vw,3rem);margin:7px 0;color:var(--purple)}.section-head p{margin:0;color:#725f78}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
.category{background:white;border-radius:22px;overflow:hidden;box-shadow:0 8px 25px #4c24500e;transition:.2s;border:1px solid #f5eaf2}
.category:hover{transform:translateY(-5px);box-shadow:0 14px 30px #4c24501c}
.art{height:185px;display:grid;place-items:center;font-size:5.7rem;background:linear-gradient(135deg,#ffe6ef,#fff2b8)}
.category:nth-child(3n+2) .art{background:linear-gradient(135deg,#e1f7ff,#f3e7ff)}.category:nth-child(3n) .art{background:linear-gradient(135deg,#fff0bd,#ffe0e8)}
.category-body{padding:20px}.category h3{margin:0 0 7px;color:var(--purple);font-size:1.2rem}.category p{margin:0;color:#766a7b;line-height:1.5;font-size:.94rem}
.about{background:#fff0f6}.about-grid{display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:center}.about-art{border-radius:28px;min-height:310px;display:grid;place-items:center;background:linear-gradient(135deg,#ffd7e6,#ffe99b);font-size:8rem}.about h2{font-size:2.5rem;color:var(--purple);margin:8px 0}.about p{line-height:1.8;color:#65566a}
.features{display:flex;gap:12px;flex-wrap:wrap;margin-top:20px}.features span{background:white;border-radius:30px;padding:9px 13px;font-weight:750;font-size:.9rem}
.gallery-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}.gallery-grid div{height:180px;border-radius:18px;background:linear-gradient(135deg,#ffe2ed,#fff0b6);display:grid;place-items:center;font-size:4rem}
.contact{background:var(--purple);color:white}.contact .section-head h2{color:white}.contact .section-head p{color:#eadcf4}
.contact-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:18px;max-width:800px;margin:auto}
.contact-card{background:#ffffff18;border:1px solid #ffffff35;padding:24px;border-radius:18px;text-align:center}.contact-card b{display:block;font-size:1.1rem;margin:8px}
.contact-card a{color:#ffe27a;font-weight:800;overflow-wrap:anywhere}
footer{background:#3b2050;color:#eadcf4;text-align:center;padding:25px 18px;font-size:.9rem}footer strong{color:#ff9bc0}
@media(max-width:850px){.nav{flex-wrap:wrap}.menu{display:block}nav{display:none;width:100%;flex-direction:column;align-items:flex-start;padding:12px 0}nav.open{display:flex}.hero-inner{grid-template-columns:1fr;text-align:center;padding-top:55px}.hero p{margin-left:auto;margin-right:auto}.candy-art{min-height:170px}.grid{grid-template-columns:repeat(2,1fr)}.about-grid{grid-template-columns:1fr}.about-art{min-height:220px}}
@media(max-width:540px){section{padding:52px 16px}.grid{grid-template-columns:1fr}.gallery-grid{grid-template-columns:repeat(2,1fr)}.gallery-grid div{height:140px}.contact-grid{grid-template-columns:1fr}.logo{font-size:1.3rem}.hero-inner{padding-left:18px;padding-right:18px}h1{letter-spacing:-2px}}
</style>
</head>
<body>
<div class="top">🍬 ¡Un mundo de dulces y sonrisas en Nerja! 🍭</div>
<header><div class="nav">
<a class="logo" href="#inicio">Adri<span>dulces</span>Nerja 🍬</a>
<button class="menu" aria-label="Abrir menú" onclick="document.querySelector('nav').classList.toggle('open')">☰</button>
<nav>
<a href="#inicio">Inicio</a><a href="#categorias">Surtidos</a><a href="#categorias">Productos</a><a href="#chocolate">Chocolate y galletas</a><a href="#caramelos">Caramelos y chicles</a><a href="#bebidas">Bebidas</a><a href="#patatas">Patatas</a><a href="#divertilandia">Divertilandia</a><a href="#novedades">Novedades</a><a href="#contacto">Servicios</a><a href="#contacto">Contacto</a>
</nav></div></header>
<main>
<section class="hero" id="inicio"><div class="hero-inner">
<div><span class="eyebrow">✨ TIENDA ONLINE · NERJA</span><h1>¡El mundo más dulce!</h1><p>El mejor servicio y los mejores productos. Descubre un universo de chuches, chocolates, snacks y muchas sorpresas para compartir momentos felices.</p><a class="btn" href="#categorias">Descubre nuestros productos</a></div>
<div class="candy-art" aria-label="Ilustración de golosinas">🍭🍬</div>
</div></section>
<section id="categorias"><div class="wrap"><div class="section-head"><small>Un capricho para cada momento</small><h2>Nuestras categorías</h2><p>Encuentra tus favoritos y descubre algo nuevo.</p></div>
<div class="grid">
<article class="category"><div class="art">🍬</div><div class="category-body"><h3>Surtidos al peso</h3><p>Una gran variedad de golosinas para llenar tu bolsa de color y sabor.</p></div></article>
<article class="category" id="chocolate"><div class="art">🍫</div><div class="category-body"><h3>Chocolates y galletas</h3><p>Tabletas, chocolatinas, bombones y galletas para los más golosos.</p></div></article>
<article class="category" id="caramelos"><div class="art">🍭</div><div class="category-body"><h3>Caramelos y chicles</h3><p>Sabores clásicos y novedades divertidas para todos los gustos.</p></div></article>
<article class="category" id="bebidas"><div class="art">🥤</div><div class="category-body"><h3>Bebidas</h3><p>Una selección refrescante para acompañar tus momentos favoritos.</p></div></article>
<article class="category" id="patatas"><div class="art">🥔</div><div class="category-body"><h3>Bolsa de patatas</h3><p>Patatas y aperitivos crujientes para compartir y disfrutar.</p></div></article>
<article class="category" id="divertilandia"><div class="art">🎈</div><div class="category-body"><h3>Divertilandia</h3><p>Un rincón lleno de diversión, color y pequeños caprichos.</p></div></article>
<article class="category"><div class="art">🍿</div><div class="category-body"><h3>Paquetes y snacks</h3><p>Opciones para llevar, picar entre horas o compartir.</p></div></article>
<article class="category" id="novedades"><div class="art">⭐</div><div class="category-body"><h3>Novedades</h3><p>Descubre productos nuevos y sorpresas que van llegando a la tienda.</p></div></article>
<article class="category"><div class="art">🎁</div><div class="category-body"><h3>Detalles especiales</h3><p>Ideas dulces para regalar y hacer cualquier día un poco más especial.</p></div></article>
</div></div></section>
<section class="about"><div class="wrap about-grid"><div class="about-art">🍬🍫🍭</div><div><small style="color:#ff4f91;font-weight:900;letter-spacing:2px">CONÓCENOS</small><h2>Bienvenidos a AdridulcesNerja</h2>
<p>AdridulcesNerja es una tienda de chuches pensada para despertar sonrisas desde el primer vistazo. Un espacio donde los colores, los aromas dulces y la variedad de productos crean una experiencia llena de alegría.</p>
<p>Desde las gominolas de toda la vida hasta chocolates, galletas, chicles, caramelos y snacks, seleccionamos opciones para todos los gustos. Queremos que disfrutes explorando nuestro catálogo y encuentres ese capricho que te alegra el día.</p>
<div class="features"><span>💖 Variedad</span><span>🍬 Dulces para todos</span><span>😊 Atención cercana</span></div></div></div></section>
<section><div class="wrap"><div class="section-head"><small>Un vistazo a nuestro mundo</small><h2>Galería de dulces</h2><p>Colores, sabores y diversión en cada rincón.</p></div>
<div class="gallery-grid"><div>🍭</div><div>🍫</div><div>🍬</div><div>🍪</div><div>🥤</div><div>🍿</div><div>🎁</div><div>🍡</div></div></div></section>
<section class="contact" id="contacto"><div class="wrap"><div class="section-head"><small>Estamos aquí para ayudarte</small><h2>¡Hablemos!</h2><p>Para consultas, reservas o más información, ponte en contacto con nosotros.</p></div>
<div class="contact-grid"><div class="contact-card"><div style="font-size:2rem">📞</div><b>Llámanos</b><a href="tel:+34611352713">+34 611 35 27 13</a></div><div class="contact-card"><div style="font-size:2rem">✉️</div><b>Escríbenos</b><a href="mailto:adridulcesnerja@gmail.com">adridulcesnerja@gmail.com</a></div></div>
</div></section>
</main>
<footer>Hecho con <strong>♥</strong> y mucho azúcar · <strong>AdridulcesNerja</strong></footer>
</body></html>
