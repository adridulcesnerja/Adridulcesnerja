
Action: file_editor create /app/frontend/src/App.js --file-text "import React, { useEffect, useMemo, useState } from \"react\";
import axios from \"axios\";
import { ShoppingCart, Plus, Minus, Trash2, X, Search, Instagram, Facebook, Youtube, MessageCircle, MapPin } from \"lucide-react\";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const fmt = (n) => `${n.toFixed(2).replace(\".\", \",\")} €`;

function useCart() {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem(\"adri_cart\") || \"[]\"); } catch { return []; }
  });
  useEffect(() => { localStorage.setItem(\"adri_cart\", JSON.stringify(items)); }, [items]);
  const add = (p) => setItems((it) => {
    const existing = it.find((x) => x.id === p.id);
    if (existing) return it.map((x) => x.id === p.id ? { ...x, qty: x.qty + 1 } : x);
    return [...it, { id: p.id, name: p.name, price: p.price, img: p.img, qty: 1 }];
  });
  const dec = (id) => setItems((it) => it.flatMap((x) => x.id === id ? (x.qty > 1 ? [{ ...x, qty: x.qty - 1 }] : []) : [x]));
  const remove = (id) => setItems((it) => it.filter((x) => x.id !== id));
  const clear = () => setItems([]);
  const count = items.reduce((s, x) => s + x.qty, 0);
  const total = items.reduce((s, x) => s + x.qty * x.price, 0);
  return { items, add, dec, remove, clear, count, total };
}

function Header({ cartCount, onOpenCart, shop }) {
  return (
    <header className=\"sticky top-0 z-40 backdrop-blur bg-[rgba(255,246,230,0.85)] border-b-2 border-[var(--plum)]\">
      <div className=\"max-w-6xl mx-auto px-5 py-4 flex items-center justify-between gap-4\">
        <a href=\"#top\" className=\"flex items-center gap-3\" data-testid=\"logo-link\">
          <span className=\"text-3xl bouncing\">🍭</span>
          <div className=\"leading-tight\">
            <div className=\"font-display font-black text-[20px] md:text-2xl\">Adri Dulces</div>
            <div className=\"text-xs uppercase tracking-[0.18em] text-[var(--plum-soft)]\">Nerja</div>
          </div>
        </a>
        <nav className=\"hidden md:flex items-center gap-6 text-sm font-semibold\">
          <a href=\"#categorias\" className=\"hover:text-[var(--berry)]\">Categorías</a>
          <a href=\"#productos\" className=\"hover:text-[var(--berry)]\">Productos</a>
          <a href=\"#contacto\" className=\"hover:text-[var(--berry)]\">Contacto</a>
        </nav>
        <button data-testid=\"open-cart-btn\" onClick={onOpenCart} className=\"btn-primary relative\" aria-label=\"Abrir carrito\">
          <ShoppingCart size={18} />
          <span className=\"hidden sm:inline\">Carrito</span>
          {cartCount > 0 && (
            <span data-testid=\"cart-count-badge\" className=\"absolute -top-2 -right-2 bg-[var(--lemon)] text-[var(--plum)] text-xs font-black rounded-full min-w-[22px] h-[22px] px-1 flex items-center justify-center border-2 border-[var(--plum)]\">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}

function Hero({ shop }) {
  return (
    <section id=\"top\" className=\"max-w-6xl mx-auto px-5 pt-10 md:pt-16 pb-8 grid md:grid-cols-2 gap-8 items-center\">
      <div>
        <span className=\"chip\" style={{ background: 'var(--lemon)' }}>🌟 Tienda en Nerja · Pedidos por WhatsApp</span>
        <h1 className=\"font-display font-black text-5xl md:text-7xl leading-[0.95] mt-5\">
          Dulces que <span className=\"text-[var(--berry)] italic\">despiertan</span> sonrisas.
        </h1>
        <p className=\"mt-6 text-lg text-[var(--plum-soft)] max-w-md\">
          Chuches, chocolates, caramelos, bebidas y mucho más. Elige tus favoritos y envíanos tu pedido directo por WhatsApp en un clic.
        </p>
        <div className=\"mt-7 flex flex-wrap gap-3\">
          <a href=\"#categorias\" className=\"btn-primary\" data-testid=\"hero-explore-btn\">Ver productos →</a>
          <a href={`https://wa.me/${shop.whatsapp}`} target=\"_blank\" rel=\"noreferrer\" className=\"btn-ghost\" data-testid=\"hero-whatsapp-btn\">
            <MessageCircle size={16} className=\"inline mr-1\" /> WhatsApp
          </a>
        </div>
      </div>
      <div className=\"relative\">
        <div className=\"absolute -inset-6 bg-[var(--lemon)] rounded-[40px] rotate-[-3deg] border-2 border-[var(--plum)]\" />
        <div className=\"relative bg-white rounded-[40px] p-6 border-2 border-[var(--plum)] rotate-[1deg]\">
          <div className=\"grid grid-cols-3 gap-3 text-5xl text-center\">
            <div className=\"aspect-square flex items-center justify-center bg-[var(--cream-2)] rounded-2xl border-2 border-[var(--plum)]\">🍫</div>
            <div className=\"aspect-square flex items-center justify-center bg-[var(--cream)] rounded-2xl border-2 border-[var(--plum)]\">🍬</div>
            <div className=\"aspect-square flex items-center justify-center bg-[var(--cream-2)] rounded-2xl border-2 border-[var(--plum)]\">🥤</div>
            <div className=\"aspect-square flex items-center justify-center bg-[var(--cream)] rounded-2xl border-2 border-[var(--plum)]\">🍭</div>
            <div className=\"aspect-square flex items-center justify-center bg-[var(--berry)] text-white rounded-2xl border-2 border-[var(--plum)]\">🍩</div>
            <div className=\"aspect-square flex items-center justify-center bg-[var(--cream-2)] rounded-2xl border-2 border-[var(--plum)]\">🍪</div>
            <div className=\"aspect-square flex items-center justify-center bg-[var(--cream)] rounded-2xl border-2 border-[var(--plum)]\">🥔</div>
            <div className=\"aspect-square flex items-center justify-center bg-[var(--cream-2)] rounded-2xl border-2 border-[var(--plum)]\">🎉</div>
            <div className=\"aspect-square flex items-center justify-center bg-[var(--lemon)] rounded-2xl border-2 border-[var(--plum)]\">✨</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CategoryBar({ categories, active, onSelect }) {
  return (
    <section id=\"categorias\" className=\"max-w-6xl mx-auto px-5 py-6\">
      <h2 className=\"font-display text-3xl md:text-4xl font-black mb-4\">Categorías</h2>
      <div className=\"flex gap-3 overflow-x-auto pb-2 scroll-x\">
        <button data-testid=\"cat-all\" className={`chip ${active === \"all\" ? \"active\" : \"\"}`} onClick={() => onSelect(\"all\")}>
          <span>🛍️</span> Todo
        </button>
        {categories.map((c) => (
          <button key={c.slug} data-testid={`cat-${c.slug}`} className={`chip ${active === c.slug ? \"active\" : \"\"}`} onClick={() => onSelect(c.slug)}>
            <span>{c.emoji}</span> {c.name}
          </button>
        ))}
      </div>
    </section>
  );
}

function ProductCard({ product, onAdd }) {
  return (
    <div className=\"card-product fade-in\" data-testid={`product-card-${product.id}`}>
      <div className=\"aspect-square bg-[var(--cream-2)] overflow-hidden flex items-center justify-center\">
        <img
          src={product.img}
          alt={product.name}
          loading=\"lazy\"
          className=\"w-full h-full object-cover\"
          onError={(e) => { e.currentTarget.src = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'><rect width='200' height='200' fill='%23FFEED4'/><text x='50%25' y='55%25' font-size='90' text-anchor='middle'>🍬</text></svg>`; }}
        />
      </div>
      <div className=\"p-4 flex flex-col gap-3 flex-1\">
        <h3 className=\"font-display font-bold text-[15px] leading-tight line-clamp-2 min-h-[40px]\">{product.name}</h3>
        <div className=\"mt-auto flex items-center justify-between gap-2\">
          <span className=\"font-display font-black text-lg text-[var(--berry)]\" data-testid={`price-${product.id}`}>{fmt(product.price)}</span>
          <button data-testid={`add-${product.id}`} className=\"btn-primary !py-2 !px-4 text-sm\" onClick={() => onAdd(product)} aria-label={`Añadir ${product.name}`}>
            <Plus size={16} /> Añadir
          </button>
        </div>
      </div>
    </div>
  );
}

function CartDrawer({ open, onClose, cart, shop }) {
  if (!open) return null;
  const buildMsg = () => {
    const lines = cart.items.map((it) => `• ${it.qty} × ${it.name} — ${fmt(it.price * it.qty)}`).join(\"\n\");
    return `¡Hola Adri! 🍭 Quiero hacer este pedido:\n\n${lines}\n\nTotal: ${fmt(cart.total)}\n\n¡Gracias!`;
  };
  const sendWhatsApp = () => {
    const url = `https://wa.me/${shop.whatsapp}?text=${encodeURIComponent(buildMsg())}`;
    window.open(url, \"_blank\");
  };
  return (
    <div className=\"fixed inset-0 z-50 flex\" data-testid=\"cart-drawer\">
      <div className=\"flex-1 bg-black/40\" onClick={onClose} />
      <aside className=\"w-full max-w-md bg-[var(--cream)] border-l-2 border-[var(--plum)] flex flex-col\">
        <div className=\"flex items-center justify-between p-5 border-b-2 border-[var(--plum)]\">
          <h3 className=\"font-display font-black text-2xl\">Tu carrito</h3>
          <button onClick={onClose} className=\"p-2 rounded-full hover:bg-[var(--lemon)]\" data-testid=\"close-cart-btn\" aria-label=\"Cerrar carrito\"><X size={20} /></button>
        </div>
        <div className=\"flex-1 overflow-y-auto p-5 space-y-3\">
          {cart.items.length === 0 && (
            <div className=\"text-center py-16\">
              <div className=\"text-6xl mb-3\">🛒</div>
              <p className=\"text-[var(--plum-soft)]\">Tu carrito está vacío. ¡Elige tus dulces!</p>
            </div>
          )}
          {cart.items.map((it) => (
            <div key={it.id} className=\"flex gap-3 bg-white rounded-2xl p-3 border-2 border-[var(--plum)]\" data-testid={`cart-item-${it.id}`}>
              <img src={it.img} alt={it.name} className=\"w-16 h-16 rounded-xl object-cover bg-[var(--cream-2)]\" />
              <div className=\"flex-1 min-w-0\">
                <div className=\"font-semibold text-sm truncate\">{it.name}</div>
                <div className=\"text-xs text-[var(--plum-soft)]\">{fmt(it.price)} c/u</div>
                <div className=\"mt-1 flex items-center gap-2\">
                  <button onClick={() => cart.dec(it.id)} className=\"w-7 h-7 rounded-full border-2 border-[var(--plum)] flex items-center justify-center\" data-testid={`dec-${it.id}`}><Minus size={14} /></button>
                  <span className=\"font-bold w-6 text-center\" data-testid={`qty-${it.id}`}>{it.qty}</span>
                  <button onClick={() => cart.add(it)} className=\"w-7 h-7 rounded-full border-2 border-[var(--plum)] flex items-center justify-center\" data-testid={`inc-${it.id}`}><Plus size={14} /></button>
                  <button onClick={() => cart.remove(it.id)} className=\"ml-auto p-1 text-[var(--berry)]\" data-testid={`remove-${it.id}`}><Trash2 size={16} /></button>
                </div>
              </div>
              <div className=\"font-display font-black text-[var(--berry)]\">{fmt(it.price * it.qty)}</div>
            </div>
          ))}
        </div>
        <div className=\"border-t-2 border-[var(--plum)] p-5 space-y-3 bg-white\">
          <div className=\"flex items-center justify-between font-display font-black text-xl\">
            <span>Total</span>
            <span data-testid=\"cart-total\" className=\"text-[var(--berry)]\">{fmt(cart.total)}</span>
          </div>
          <button
            disabled={cart.items.length === 0}
            onClick={sendWhatsApp}
            data-testid=\"checkout-whatsapp-btn\"
            className=\"btn-primary w-full justify-center disabled:opacity-40 disabled:cursor-not-allowed\"
            style={{ background: '#25D366', boxShadow: '0 6px 0 #128C7E' }}
          >
            <MessageCircle size={18} /> Enviar pedido por WhatsApp
          </button>
          {cart.items.length > 0 && (
            <button onClick={cart.clear} className=\"text-sm underline text-[var(--plum-soft)] w-full text-center\" data-testid=\"clear-cart-btn\">Vaciar carrito</button>
          )}
        </div>
      </aside>
    </div>
  );
}

function Footer({ shop }) {
  return (
    <footer id=\"contacto\" className=\"mt-16 bg-[var(--plum)] text-[var(--cream)]\">
      <div className=\"max-w-6xl mx-auto px-5 py-12 grid md:grid-cols-3 gap-8\">
        <div>
          <div className=\"flex items-center gap-2 mb-3\">
            <span className=\"text-3xl\">🍭</span>
            <span className=\"font-display font-black text-2xl\">Adri Dulces Nerja</span>
          </div>
          <p className=\"text-sm opacity-80\">{shop.tagline}</p>
        </div>
        <div>
          <h4 className=\"font-display font-bold text-lg mb-3\">Contacto</h4>
          <ul className=\"space-y-2 text-sm\">
            <li className=\"flex items-center gap-2\"><MapPin size={16}/> {shop.location}</li>
            <li>
              <a className=\"flex items-center gap-2 hover:text-[var(--lemon)]\" href={`https://wa.me/${shop.whatsapp}`} target=\"_blank\" rel=\"noreferrer\" data-testid=\"footer-whatsapp\">
                <MessageCircle size={16}/> {shop.whatsapp_display}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className=\"font-display font-bold text-lg mb-3\">Síguenos</h4>
          <div className=\"flex gap-3\">
            <a aria-label=\"Instagram\" data-testid=\"social-instagram\" href={shop.instagram} target=\"_blank\" rel=\"noreferrer\" className=\"w-10 h-10 rounded-full bg-[var(--berry)] flex items-center justify-center hover:bg-[var(--lemon)] hover:text-[var(--plum)]\"><Instagram size={18}/></a>
            <a aria-label=\"Facebook\" data-testid=\"social-facebook\" href={shop.facebook} target=\"_blank\" rel=\"noreferrer\" className=\"w-10 h-10 rounded-full bg-[var(--berry)] flex items-center justify-center hover:bg-[var(--lemon)] hover:text-[var(--plum)]\"><Facebook size={18}/></a>
            <a aria-label=\"YouTube\" data-testid=\"social-youtube\" href={shop.youtube} target=\"_blank\" rel=\"noreferrer\" className=\"w-10 h-10 rounded-full bg-[var(--berry)] flex items-center justify-center hover:bg-[var(--lemon)] hover:text-[var(--plum)]\"><Youtube size={18}/></a>
            <a aria-label=\"TikTok\" data-testid=\"social-tiktok\" href={shop.tiktok} target=\"_blank\" rel=\"noreferrer\" className=\"w-10 h-10 rounded-full bg-[var(--berry)] flex items-center justify-center hover:bg-[var(--lemon)] hover:text-[var(--plum)] font-black text-sm\">TT</a>
          </div>
        </div>
      </div>
      <div className=\"border-t border-white/20 py-4 text-center text-xs opacity-70\">© {new Date().getFullYear()} Adri Dulces Nerja</div>
    </footer>
  );
}

export default function App() {
  const [shop, setShop] = useState({ name: \"Adri Dulces Nerja\", whatsapp: \"34611352713\", whatsapp_display: \"+34 611 35 27 13\", instagram: \"#\", facebook: \"#\", tiktok: \"#\", youtube: \"#\", location: \"Nerja, Málaga\", tagline: \"\" });
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [active, setActive] = useState(\"all\");
  const [query, setQuery] = useState(\"\");
  const [cartOpen, setCartOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const cart = useCart();

  useEffect(() => {
    (async () => {
      try {
        const [s, c, p] = await Promise.all([
          axios.get(`${API}/shop`),
          axios.get(`${API}/categories`),
          axios.get(`${API}/products`),
        ]);
        setShop(s.data);
        setCategories(c.data);
        setProducts(p.data);
      } catch (e) {
        console.error(\"Error loading shop\", e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const filtered = useMemo(() => {
    let list = products;
    if (active !== \"all\") list = list.filter((p) => p.category === active);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q));
    }
    return list;
  }, [products, active, query]);

  return (
    <div className=\"min-h-screen flex flex-col\" data-testid=\"app-root\">
      <Header cartCount={cart.count} onOpenCart={() => setCartOpen(true)} shop={shop} />
      <Hero shop={shop} />
      <CategoryBar categories={categories} active={active} onSelect={setActive} />

      <section id=\"productos\" className=\"max-w-6xl mx-auto px-5 pb-12 w-full\">
        <div className=\"flex items-end justify-between flex-wrap gap-4 mb-5\">
          <div>
            <h2 className=\"font-display text-3xl md:text-4xl font-black\">
              {active === \"all\" ? \"Todos los productos\" : categories.find(c => c.slug === active)?.name || \"\"}
            </h2>
            <p className=\"text-sm text-[var(--plum-soft)] mt-1\">{filtered.length} productos</p>
          </div>
          <div className=\"relative\">
            <Search className=\"absolute left-3 top-1/2 -translate-y-1/2 text-[var(--plum-soft)]\" size={18} />
            <input
              data-testid=\"search-input\"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder=\"Buscar dulce…\"
              className=\"pl-10 pr-4 py-2.5 rounded-full border-2 border-[var(--plum)] bg-white focus:outline-none focus:ring-2 focus:ring-[var(--berry)] w-full sm:w-72\"
            />
          </div>
        </div>

        {loading ? (
          <div className=\"text-center py-20 text-[var(--plum-soft)]\">Cargando dulces…</div>
        ) : filtered.length === 0 ? (
          <div className=\"text-center py-16\">
            <div className=\"text-5xl mb-2\">🔎</div>
            <p>No encontramos productos. Prueba con otra categoría.</p>
          </div>
        ) : (
          <div className=\"grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5\" data-testid=\"products-grid\">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} onAdd={cart.add} />
            ))}
          </div>
        )}
      </section>

      <Footer shop={shop} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} shop={shop} />

      {/* Floating WhatsApp button */}
      <a
        href={`https://wa.me/${shop.whatsapp}`}
        target=\"_blank\"
        rel=\"noreferrer\"
        data-testid=\"floating-whatsapp-btn\"
        aria-label=\"WhatsApp\"
        className=\"fixed bottom-5 right-5 z-30 w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center text-white shadow-[0_6px_0_#128C7E] hover:translate-y-[-2px] transition-transform border-2 border-[var(--plum)]\"
      >
        <MessageCircle size={26} />
      </a>
    </div>
  );
}
"
Observation: Overwrite successful: /app/frontend/src/App.js