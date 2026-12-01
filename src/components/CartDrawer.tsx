import { FormEvent, useEffect, useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { formatPrice, type MenuItem } from "../data/menu";

export type PaymentMethod = "Efectivo" | "Transferencia" | "QR";

export type CartLine = {
  item: MenuItem;
  quantity: number;
};

type OrderDetails = {
  code: string;
  createdAt: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  fulfillment: "delivery" | "pickup";
  address: string;
  paymentMethod: PaymentMethod;
  items: Array<{ name: string; quantity: number; unitPrice: number; lineTotal: number }>;
  total: number;
};

type CartDrawerProps = {
  items: CartLine[];
  total: number;
  onClose: () => void;
  onIncrement: (id: string) => void;
  onDecrement: (id: string) => void;
  onConfirmOrder: (order: OrderDetails) => Promise<boolean>;
};

export default function CartDrawer({
  items,
  total,
  onClose,
  onIncrement,
  onDecrement,
  onConfirmOrder,
}: CartDrawerProps) {
  const dialogRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [order, setOrder] = useState<OrderDetails | null>(null);
  const [fulfillment, setFulfillment] = useState<"delivery" | "pickup">("delivery");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("Efectivo");
  const [submitting, setSubmitting] = useState(false);
  const [emailStatus, setEmailStatus] = useState<"sent" | "failed" | null>(null);
  const [error, setError] = useState("");
  const [qrDownloadStatus, setQrDownloadStatus] = useState("");
  const qrContainerRef = useRef<HTMLDivElement>(null);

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
      );
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (!dialog.contains(active)) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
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

  async function confirmPurchase(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setSubmitting(true);
    setError("");

    const data = new FormData(form);
    const now = new Date();
    const code = "LBM-" + now.toISOString().slice(0, 10).replace(/-/g, "") + "-" +
      Math.random().toString(36).slice(2, 8).toUpperCase();
    const orderDetails: OrderDetails = {
      code,
      createdAt: now.toISOString(),
      customerName: String(data.get("customerName") ?? ""),
      customerEmail: String(data.get("customerEmail") ?? ""),
      customerPhone: String(data.get("customerPhone") ?? ""),
      fulfillment,
      address: fulfillment === "delivery" ? String(data.get("address") ?? "") : "Retiro en el local",
      paymentMethod,
      items: items.map(({ item, quantity }) => ({
        name: item.name,
        quantity,
        unitPrice: item.price,
        lineTotal: item.price * quantity,
      })),
      total,
    };

    try {
      localStorage.setItem("la-buena-mesa-order-" + code, JSON.stringify(orderDetails));
      setOrder(orderDetails);
      const notified = await onConfirmOrder(orderDetails);
      setEmailStatus(notified ? "sent" : "failed");
    } catch {
      setOrder(orderDetails);
      setEmailStatus("failed");
    } finally {
      setSubmitting(false);
    }
  }

  const qrValue = order ? JSON.stringify({
    restaurant: "La Buena Mesa",
    code: order.code,
    createdAt: order.createdAt,
    customer: order.customerName,
    email: order.customerEmail,
    phone: order.customerPhone,
    fulfillment: order.fulfillment,
    address: order.address,
    paymentMethod: order.paymentMethod,
    items: order.items,
    totalARS: order.total,
  }) : "";

  async function downloadQr() {
    const svg = qrContainerRef.current?.querySelector("svg");
    if (!svg) return;

    const svgCopy = svg.cloneNode(true) as SVGSVGElement;
    const qrSize = 660;
    const padding = 36;
    svgCopy.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    svgCopy.setAttribute("width", String(qrSize));
    svgCopy.setAttribute("height", String(qrSize));

    const svgMarkup = new XMLSerializer().serializeToString(svgCopy);
    const svgUrl = URL.createObjectURL(
      new Blob([svgMarkup], { type: "image/svg+xml;charset=utf-8" }),
    );

    try {
      const image = new Image();
      const imageLoaded = new Promise<void>((resolve, reject) => {
        image.onload = () => resolve();
        image.onerror = () => reject(new Error("No se pudo preparar la imagen del QR."));
      });
      image.src = svgUrl;
      await imageLoaded;

      const canvas = document.createElement("canvas");
      canvas.width = qrSize + padding * 2;
      canvas.height = qrSize + padding * 2;
      const context = canvas.getContext("2d");
      if (!context) throw new Error("No se pudo crear la imagen PNG.");

      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, padding, padding, qrSize, qrSize);

      const pngBlob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob((blob) => {
          if (blob) resolve(blob);
          else reject(new Error("No se pudo generar el archivo PNG."));
        }, "image/png");
      });

      const pngUrl = URL.createObjectURL(pngBlob);
      const link = document.createElement("a");
      link.href = pngUrl;
      link.download = "La-Buena-Mesa-" + (order?.code ?? "pedido") + ".png";
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(pngUrl), 1000);
      setQrDownloadStatus("QR descargado en formato PNG.");
    } catch {
      setQrDownloadStatus("No se pudo descargar el QR. Probá nuevamente.");
    } finally {
      URL.revokeObjectURL(svgUrl);
    }
  }

  return (
    <div className="drawer-backdrop" role="presentation">
      <button className="drawer-dismiss" type="button" aria-label="Cerrar pedido" onClick={onClose} />
      <aside ref={dialogRef} className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
        <div className="drawer-header">
          <div>
            <span className="eyebrow">{order ? "Comprobante de compra" : "Tu selección"}</span>
            <h2 id="cart-title">{order ? "Pedido confirmado" : "Mi pedido"}</h2>
          </div>
          <button ref={closeButtonRef} className="icon-button" type="button" onClick={onClose} aria-label="Cerrar">×</button>
        </div>

        {order ? (
          <div className="order-confirmation">
            <section className="print-receipt" aria-label="Comprobante de pedido">
              <header className="print-receipt-header">
                <span className="print-brand">La Buena Mesa</span>
                <h1>Comprobante de pedido</h1>
                <strong className="order-code">{order.code}</strong>
                <p>
                  {new Intl.DateTimeFormat("es-AR", {
                    dateStyle: "long",
                    timeStyle: "short",
                  }).format(new Date(order.createdAt))}
                </p>
              </header>

              <p className="order-confirmation-lead">
                Presentá este QR al recibir el delivery o al retirar tu pedido en el local.
              </p>

              <div className="order-qr" ref={qrContainerRef}>
                <QRCodeSVG value={qrValue} size={220} level="M" includeMargin />
              </div>

              <div className="order-receipt">
                <h3>Detalle de la compra</h3>
                {order.items.map((line) => (
                  <div className="order-receipt-line" key={line.name}>
                    <span>{line.quantity} × {line.name}</span>
                    <strong>{formatPrice(line.lineTotal)}</strong>
                  </div>
                ))}
                <div className="order-receipt-total">
                  <span>Total del pedido</span>
                  <strong>{formatPrice(order.total)}</strong>
                </div>

                <div className="order-receipt-details">
                  <section className="order-receipt-group" aria-labelledby="receipt-customer-title">
                    <header className="receipt-group-heading">
                      <span className="receipt-group-number" aria-hidden="true">01</span>
                      <div>
                        <h4 id="receipt-customer-title">Datos del cliente</h4>
                        <p>Información de contacto</p>
                      </div>
                    </header>
                    <dl className="receipt-detail-list">
                      <div>
                        <dt>Nombre</dt>
                        <dd>{order.customerName}</dd>
                      </div>
                      <div>
                        <dt>Email</dt>
                        <dd>{order.customerEmail}</dd>
                      </div>
                      <div>
                        <dt>Teléfono</dt>
                        <dd>{order.customerPhone}</dd>
                      </div>
                    </dl>
                  </section>

                  <section className="order-receipt-group" aria-labelledby="receipt-delivery-title">
                    <header className="receipt-group-heading">
                      <span className="receipt-group-number" aria-hidden="true">02</span>
                      <div>
                        <h4 id="receipt-delivery-title">Entrega y pago</h4>
                        <p>Cómo recibir tu pedido</p>
                      </div>
                    </header>
                    <dl className="receipt-detail-list">
                      <div>
                        <dt>Modalidad</dt>
                        <dd>{order.fulfillment === "delivery" ? "Delivery" : "Retiro en el local"}</dd>
                      </div>
                      {order.fulfillment === "delivery" && (
                        <div>
                          <dt>Dirección</dt>
                          <dd>{order.address}</dd>
                        </div>
                      )}
                      <div className="receipt-payment-row">
                        <dt>Medio de pago</dt>
                        <dd><span className="receipt-payment-method">{order.paymentMethod}</span></dd>
                      </div>
                    </dl>
                  </section>
                </div>
              </div>

              <p className="print-disclaimer">
                Este comprobante identifica el pedido, pero no acredita que el pago haya sido realizado.
              </p>
            </section>

            <div className="order-screen-actions">
              <button className="button button-full" type="button" onClick={downloadQr}>Descargar QR</button>
              {qrDownloadStatus && <p className="order-email-status" role="status">{qrDownloadStatus}</p>}
              <p className="order-email-status" role="status">
                {emailStatus === "sent"
                  ? "Avisamos al restaurante y enviamos una copia a tu correo."
                  : "El QR quedó generado en este dispositivo, pero no pudimos enviar los correos. Mostrá el código al local y guardá esta pantalla."}
              </p>
              <button className="button button-full" type="button" onClick={() => window.print()}>Imprimir comprobante</button>
              <p className="cart-checkout-note">
                El QR no es una validación antifraude ni acredita un pago. Conservá este comprobante hasta recibirlo.
              </p>
            </div>
          </div>
        ) : items.length === 0 ? (
          <div className="cart-empty">
            <span aria-hidden="true">🥣</span>
            <h3>Sin pedidos</h3>
            <button className="button" type="button" onClick={onClose}>Volver a la carta</button>
          </div>
        ) : (
          <>
            <form className="cart-checkout-form" onSubmit={confirmPurchase}>
              <section className="cart-items-section" aria-labelledby="cart-items-heading">
                <h3 className="cart-section-title" id="cart-items-heading">Detalle de tu pedido</h3>
                <div className="cart-lines">
                  {items.map(({ item, quantity }) => (
                    <article className="cart-line" key={item.id}>
                      <img src={"/assets/" + item.image} alt="" />
                      <div className="cart-line-info">
                        <strong>{item.name}</strong>
                        <span>{formatPrice(item.price)} c/u</span>
                        <div className="quantity-control" aria-label={"Cantidad de " + item.name}>
                          <button type="button" onClick={() => onDecrement(item.id)} aria-label={"Quitar una unidad de " + item.name}>−</button>
                          <span>{quantity}</span>
                          <button type="button" onClick={() => onIncrement(item.id)} aria-label={"Agregar una unidad de " + item.name}>+</button>
                        </div>
                      </div>
                      <strong className="cart-line-total">{formatPrice(item.price * quantity)}</strong>
                    </article>
                  ))}
                </div>
              </section>

              <div className="cart-summary">
                <div className="cart-total-row"><span>Total del pedido</span><strong>{formatPrice(total)}</strong></div>
                <p>El envío, si corresponde, se coordina por separado.</p>
              </div>

              <section className="cart-customer-section" aria-labelledby="cart-customer-heading">
                <h3 className="cart-section-title" id="cart-customer-heading">Datos para completar el pedido</h3>
                <label>Nombre y apellido<input name="customerName" autoComplete="name" required /></label>
                <label>Correo electrónico<input name="customerEmail" type="email" autoComplete="email" required /></label>
                <label>Teléfono<input name="customerPhone" type="tel" autoComplete="tel" minLength={8} required /></label>
                <label>Modalidad
                  <select value={fulfillment} onChange={(event) => setFulfillment(event.target.value as "delivery" | "pickup")}>
                    <option value="delivery">Delivery</option>
                    <option value="pickup">Retiro en el local</option>
                  </select>
                </label>
                {fulfillment === "delivery" && <label>Dirección de entrega<textarea name="address" rows={2} required placeholder="Calle, número, piso/departamento y localidad" /></label>}
                <label>Medio de pago
                  <select value={paymentMethod} onChange={(event) => setPaymentMethod(event.target.value as PaymentMethod)}>
                    <option value="Efectivo">Efectivo</option>
                    <option value="Transferencia">Transferencia</option>
                    <option value="QR">QR</option>
                  </select>
                </label>
              </section>

              {error && <p className="form-error" role="alert">{error}</p>}
              <button className="button button-full" type="submit" disabled={submitting}>
                {submitting ? "Generando comprobante…" : "Confirmar pedido y generar QR"}
              </button>
              <p className="cart-checkout-note">La confirmación genera un comprobante QR. No se procesa ningún pago online.</p>
            </form>
          </>
        )}
      </aside>
    </div>
  );
}
