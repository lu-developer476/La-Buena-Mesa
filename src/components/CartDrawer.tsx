import { useEffect, useRef } from "react";
import { formatPrice, type MenuItem } from "../data/menu";

export type CartLine = {
  item: MenuItem;
  quantity: number;
};

type CartDrawerProps = {
  items: CartLine[];
  total: number;
  onClose: () => void;
  onIncrement: (id: string) => void;
  onDecrement: (id: string) => void;
  onCopyOrder: () => void;
  copyLabel: string;
};

export default function CartDrawer({
  items,
  total,
  onClose,
  onIncrement,
  onDecrement,
  onCopyOrder,
  copyLabel,
}: CartDrawerProps) {
  const dialogRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const dialog = dialogRef.current;
      if (!dialog) return;

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.getAttribute("aria-hidden") !== "true");

      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const activeElement = document.activeElement;

      if (!dialog.contains(activeElement)) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [onClose]);

  return (
    <div className="drawer-backdrop" role="presentation">
      <button
        className="drawer-dismiss"
        type="button"
        aria-label="Cerrar pedido"
        onClick={onClose}
      />
      <aside
        ref={dialogRef}
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
      >
        <div className="drawer-header">
          <div>
            <span className="eyebrow">Tu selección</span>
            <h2 id="cart-title">Mi pedido</h2>
          </div>
          <button
            ref={closeButtonRef}
            className="icon-button"
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
          >
            ×
          </button>
        </div>

        {items.length === 0 ? (
          <div className="cart-empty">
            <span aria-hidden="true">🥣</span>
            <h3>Tu pedido está vacío</h3>
            <p>Sumá platos de la carta para verlos acá.</p>
            <button className="button" type="button" onClick={onClose}>
              Volver a la carta
            </button>
          </div>
        ) : (
          <>
            <div className="cart-lines">
              {items.map(({ item, quantity }) => (
                <article className="cart-line" key={item.id}>
                  <img src={"/assets/" + item.image} alt="" />
                  <div className="cart-line-info">
                    <strong>{item.name}</strong>
                    <span>{formatPrice(item.price)} c/u</span>
                    <div className="quantity-control" aria-label={"Cantidad de " + item.name}>
                      <button
                        type="button"
                        onClick={() => onDecrement(item.id)}
                        aria-label={"Quitar una unidad de " + item.name}
                      >
                        −
                      </button>
                      <span>{quantity}</span>
                      <button
                        type="button"
                        onClick={() => onIncrement(item.id)}
                        aria-label={"Agregar una unidad de " + item.name}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <strong className="cart-line-total">{formatPrice(item.price * quantity)}</strong>
                </article>
              ))}
            </div>

            <div className="cart-summary">
              <div className="cart-total-row">
                <span>Subtotal estimado</span>
                <strong>{formatPrice(total)}</strong>
              </div>
              <p>El total no incluye envío. La disponibilidad y el precio final deben confirmarse.</p>
              <button className="button button-full" type="button" onClick={onCopyOrder}>
                {copyLabel}
              </button>
              <p className="cart-checkout-note">
                El envío del pedido y el pago online se habilitarán al conectar el backend en la
                siguiente etapa. Copiar el resumen no genera una compra ni una reserva.
              </p>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
