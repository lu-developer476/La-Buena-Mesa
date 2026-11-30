import { useMemo, useState } from "react";
import { formatPrice, menuCategories, menuItems, type MenuCategory, type MenuItem } from "../data/menu";

type MenuProps = {
  onAddToCart: (item: MenuItem) => void;
};

export default function Menu({ onAddToCart }: MenuProps) {
  const [selectedCategory, setSelectedCategory] = useState<"Todos" | MenuCategory>("Todos");

  const filteredItems = useMemo(
    () =>
      selectedCategory === "Todos"
        ? menuItems
        : menuItems.filter((item) => item.category === selectedCategory),
    [selectedCategory],
  );

  return (
    <div className="menu-content" id="menu-list">
      <div className="menu-section-intro">
        <span className="eyebrow">Cocina para compartir</span>
        <h2>La carta</h2>
        <p>Platos principales, bebidas y algo dulce para cerrar la comida.</p>
      </div>

      <div className="menu-filters" role="group" aria-label="Filtrar carta por categoría">
        {menuCategories.map((category) => (
          <button
            key={category}
            type="button"
            className={selectedCategory === category ? "filter-btn active" : "filter-btn"}
            aria-pressed={selectedCategory === category}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <p className="menu-result-count" aria-live="polite">
        {filteredItems.length} {filteredItems.length === 1 ? "opción" : "opciones"}
      </p>

      <div className="menu-grid">
        {filteredItems.map((item) => (
          <article className="menu-card" key={item.id}>
            <div className="menu-image-wrap">
              <img
                src={"/assets/" + item.image}
                alt={item.name}
                loading="lazy"
                decoding="async"
              />
              {item.featured && <span className="menu-ribbon">Favorito de la casa</span>}
            </div>

            <div className="menu-card-body">
              <div className="menu-card-heading">
                <h3>{item.name}</h3>
                <span className="menu-category">{item.category}</span>
              </div>
              <p className="menu-description">{item.description}</p>
              <p className="menu-details">{item.portion}</p>
              <p className="menu-allergens">
                {item.allergens.length > 0
                  ? "Alérgenos orientativos: " + item.allergens.join(", ")
                  : "Sin alérgenos declarados en esta ficha de muestra"}
              </p>

              <div className="menu-card-footer">
                <strong className="menu-price">{formatPrice(item.price)}</strong>
                <button
                  className="button button-small"
                  type="button"
                  onClick={() => onAddToCart(item)}
                  aria-label={"Agregar " + item.name + " al pedido"}
                >
                  Agregar +
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <p className="menu-disclaimer">
        Carta de demostración: precios, recetas, porciones, alérgenos y disponibilidad son
        ilustrativos. Deben confirmarse con el establecimiento antes de publicarse.
      </p>
    </div>
  );
}
