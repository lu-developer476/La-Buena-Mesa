import { useEffect, useMemo, useState } from "react";
import Menu from "./components/Menu";
import CartDrawer from "./components/CartDrawer";
import ReservationForm from "./components/ReservationForm";
import CateringForm from "./components/CateringForm";
import SuggestionForm from "./components/SuggestionForm";
import { formatPrice, menuItems, type MenuItem } from "./data/menu";
import type { CartLine, PaymentMethod } from "./components/CartDrawer";
import { sendNotificationEmails } from "./lib/email";

type SectionId = "menu" | "quienes-somos" | "reservas" | "ubicacion" | "contacto";

const navItems: { id: SectionId; label: string }[] = [
  { id: "menu", label: "La carta" },
  { id: "quienes-somos", label: "Nuestra cocina" },
  { id: "reservas", label: "Reservas" },
  { id: "ubicacion", label: "Cómo llegar" },
  { id: "contacto", label: "Contacto" },
];

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>("menu");
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<Record<string, number>>({});

  const cartItems = useMemo<CartLine[]>(
    () =>
      Object.entries(cart)
        .map(([id, quantity]) => ({
          item: menuItems.find((product) => product.id === id),
          quantity,
        }))
        .filter((line): line is CartLine => Boolean(line.item) && line.quantity > 0),
    [cart],
  );

  const cartCount = cartItems.reduce((count, line) => count + line.quantity, 0);
  const cartTotal = cartItems.reduce(
    (total, line) => total + line.item.price * line.quantity,
    0,
  );

  useEffect(() => {
    if (!cartOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setCartOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [cartOpen]);

  function handleSectionChange(section: SectionId) {
    setActiveSection(section);
    setMenuOpen(false);
    setCartOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function addToCart(item: MenuItem) {
    setCart((current) => ({ ...current, [item.id]: (current[item.id] ?? 0) + 1 }));
    setCartOpen(true);
  }

  function incrementItem(id: string) {
    setCart((current) => ({ ...current, [id]: (current[id] ?? 0) + 1 }));
  }

  function decrementItem(id: string) {
    setCart((current) => {
      const quantity = current[id] ?? 0;
      if (quantity <= 1) {
        const next = { ...current };
        delete next[id];
        return next;
      }
      return { ...current, [id]: quantity - 1 };
    });
  }

  async function notifyOrder(order: {
    code: string; createdAt: string; customerName: string; customerEmail: string;
    customerPhone: string; fulfillment: "delivery" | "pickup"; address: string;
    paymentMethod: PaymentMethod;
    items: Array<{ name: string; quantity: number; unitPrice: number; lineTotal: number }>;
    total: number;
  }) {
    setCart({});
    const orderDate = new Intl.DateTimeFormat("es-AR", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(order.createdAt));
    const message = [
      "Código de pedido: " + order.code,
      "Fecha: " + orderDate,
      "",
      "DATOS DEL CLIENTE",
      "Nombre: " + order.customerName,
      "Correo electrónico: " + order.customerEmail,
      "Teléfono: " + order.customerPhone,
      "",
      "ENTREGA Y PAGO",
      "Modalidad: " + (order.fulfillment === "delivery" ? "Delivery" : "Retiro en el local"),
      ...(order.fulfillment === "delivery" ? ["Dirección: " + order.address] : []),
      "Medio de pago: " + order.paymentMethod,
      "",
      "DETALLE DEL PEDIDO",
      ...order.items.map((line) => "• " + line.quantity + " × " + line.name + " — " + formatPrice(line.lineTotal)),
      "",
      "TOTAL DEL PEDIDO: " + formatPrice(order.total),
    ].join("\n");
    try {
      await sendNotificationEmails({
        customerEmail: order.customerEmail,
        customerName: order.customerName,
        subject: "Pedido " + order.code + " — La Buena Mesa",
        message,
        template: "order",
      });
      return true;
    } catch {
      return false;
    }
  }

  return (
    <div className="app-shell">
      <div className="announcement-bar">
        Cocina cotidiana, platos para compartir <span aria-hidden="true">·</span> Palermo, Buenos Aires
      </div>

      <header className="main-header">
        <button
          className="brand-button"
          type="button"
          onClick={() => handleSectionChange("menu")}
          aria-label="Ir a la carta de La Buena Mesa"
        >
          <img src="/logo.png" width="54" height="54" alt="" />
          <span className="brand-copy">
            <strong>La Buena Mesa</strong>
            <small>Sabores que reúnen</small>
          </span>
        </button>

        <button
          type="button"
          className="hamburger-btn"
          aria-label={menuOpen ? "Cerrar navegación" : "Abrir navegación"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={"site-nav " + (menuOpen ? "open" : "")} aria-label="Navegación principal">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={activeSection === item.id ? "site-nav-link active" : "site-nav-link"}
              aria-current={activeSection === item.id ? "page" : undefined}
              onClick={() => handleSectionChange(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <button
          className="cart-trigger"
          type="button"
          onClick={() => setCartOpen(true)}
          aria-label={"Abrir pedido. " + cartCount + " productos"}
        >
          <span>Mi pedido</span>
          <b>{cartCount}</b>
        </button>
      </header>

      <main>
        {activeSection === "menu" && (
          <section className="page-section section-menu">
            <div className="hero-banner">
              <div className="hero-content">
                <span className="eyebrow eyebrow-light">Cocina honesta · Momentos compartidos</span>
                <h1>Sentate a la mesa.<br />Lo demás, lo ponemos nosotros.</h1>
                <p>
                  Platos clásicos, sabores conocidos y algo rico para cada momento.
                  Descubrí nuestra carta.
                </p>
                <div className="hero-actions">
                  <button
                    className="button button-light"
                    type="button"
                    onClick={() => document.getElementById("menu-list")?.scrollIntoView({ behavior: "smooth" })}
                  >
                    Explorar la carta
                  </button>
                  <button
                    className="button button-ghost-light"
                    type="button"
                    onClick={() => handleSectionChange("reservas")}
                  >
                    Reservar una mesa
                  </button>
                </div>
              </div>
              <div className="hero-side-note">
                <span>La Buena Mesa</span>
                <strong>Comer rico<br />también es<br />compartir.</strong>
              </div>
            </div>

            <div className="trust-strip" aria-label="Características de la propuesta">
              <div><span aria-hidden="true">✳︎</span><strong>Platos clásicos</strong><small>Sabores de siempre</small></div>
              <div><span aria-hidden="true">⌂</span><strong>Ambiente cercano</strong><small>Para venir y quedarse</small></div>
              <div><span aria-hidden="true">♡</span><strong>Para compartir</strong><small>En cualquier ocasión</small></div>
            </div>

            <Menu onAddToCart={addToCart} />
          </section>
        )}

        {activeSection === "quienes-somos" && (
          <section className="page-section story-section">
            <div className="story-image">
              <img src="/assets/pasta-casera.jpg" alt="Plato de pasta casera servido en mesa" loading="lazy" />
            </div>
            <div className="story-copy">
              <span className="eyebrow">Nuestra manera de cocinar</span>
              <h1>Una buena mesa empieza mucho antes del primer plato.</h1>
              <p>
                La Buena Mesa propone una cocina cercana, inspirada en esos platos que invitan
                a bajar el ritmo y disfrutar el momento. Una carta con clásicos, opciones para
                compartir y sabores que se sienten familiares.
              </p>
              <p>
                Nos gusta la mesa larga, la charla sin apuro y la comida que reúne. Por eso
                nuestra propuesta combina platos principales, bebidas y postres en una
                experiencia simple: elegir algo rico y disfrutarlo.
              </p>
              <button className="button" type="button" onClick={() => handleSectionChange("menu")}>
                Conocer la carta
              </button>
            </div>
          </section>
        )}

        {activeSection === "reservas" && (
          <section className="page-section reservation-section">
            <ReservationForm />
          </section>
        )}

        {activeSection === "ubicacion" && (
          <section className="page-section location-section">
            <div className="section-heading">
              <span className="eyebrow">Te esperamos</span>
              <h1>Encontranos en Palermo</h1>
              <p>La dirección exacta se comunica una vez realizada la reserva</p>
            </div>
            <div className="location-grid">
              <article className="info-card">
                <span className="info-icon" aria-hidden="true">⌖</span>
                <h2>Ubicación</h2>
                <p>Palermo, Ciudad Autónoma de Buenos Aires.</p>
                <p className="subtle-copy">Dirección comercial exacta: pendiente de confirmar.</p>
                <a
                  className="text-link"
                  href="https://www.google.com/maps/search/?api=1&query=Palermo%2C%20Buenos%20Aires%2C%20Argentina"
                  target="_blank"
                  rel="noreferrer"
                >
                  Explorar el barrio en Google Maps ↗
                </a>
              </article>
              <article className="info-card">
                <span className="info-icon" aria-hidden="true">◷</span>
                <h2>Horarios de atención</h2>
                <ul className="hours-list">
                  <li><span>Lunes a jueves</span><strong>12:00–15:00 · 19:00–23:00</strong></li>
                  <li><span>Viernes y sábado</span><strong>12:00–16:00 · 19:00–00:00</strong></li>
                  <li><span>Domingos</span><strong>12:00–16:00 · 19:00–22:30</strong></li>
                </ul>
                <p className="subtle-copy">Horarios de referencia heredados del sitio; confirmar antes de visitarnos.</p>
              </article>
            </div>
            <div className="map-frame">
              <iframe
                title="Mapa referencial de Palermo, Buenos Aires"
                src="https://maps.google.com/maps?q=Palermo%2C%20Buenos%20Aires%2C%20Argentina&t=&z=13&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </section>
        )}

        {activeSection === "contacto" && (
          <section className="page-section contact-section">
            <div className="section-heading">
              <span className="eyebrow">Hablemos</span>
              <h1>Estamos para escucharte.</h1>
              <p>Realizanos tu consulta de catering o compartinos una sugerencia.</p>
            </div>
            <div className="contact-grid">
              <article className="contact-card">
                <span className="info-icon" aria-hidden="true">✳</span>
                <h2>Catering y eventos</h2>
                <p>Contanos qué estás organizando y qué tipo de servicio tenés en mente.</p>
                <CateringForm />
              </article>
              <article className="contact-card">
                <span className="info-icon" aria-hidden="true">♡</span>
                <h2>Sugerencias</h2>
                <p>Tu opinión puede ayudarnos a mejorar la experiencia.</p>
                <SuggestionForm />
              </article>
            </div>
          </section>
        )}
      </main>

      <footer className="site-footer">
        <div className="footer-brand">
          <strong>La Buena Mesa</strong>
          <span>Sabores que reúnen.</span>
        </div>
        <p>Palermo · Buenos Aires, Argentina</p>
        <small>© {new Date().getFullYear()} Todos los derechos reservados - Diseño y Programación realizado por <a href="https://www.linkedin.com/in/l-montenegro/" target="_blank" rel="noopener noreferrer">Lucas Montenegro</a> ®</small>
      </footer>

      {cartOpen && (
        <CartDrawer
          items={cartItems}
          total={cartTotal}
          onClose={() => setCartOpen(false)}
          onIncrement={incrementItem}
          onDecrement={decrementItem}
          onConfirmOrder={notifyOrder}
        />
      )}
    </div>
  );
}
