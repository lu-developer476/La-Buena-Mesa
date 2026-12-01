import { FormEvent, useState } from "react";
import { sendNotificationEmails } from "../lib/email";

export default function ReservationForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  const today = new Date();
  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const customerName = String(data.get("name") ?? "");
    const customerEmail = String(data.get("email") ?? "");
    const message = [
      "Solicitud de reserva — La Buena Mesa",
      "Nombre: " + customerName,
      "Email: " + customerEmail,
      "Teléfono: " + String(data.get("phone") ?? ""),
      "Fecha: " + String(data.get("date") ?? ""),
      "Horario solicitado: " + String(data.get("time") ?? ""),
      "Personas: " + String(data.get("guests") ?? ""),
      "Comentarios: " + String(data.get("notes") || "Sin comentarios"),
    ].join("\n");

    setStatus("sending");
    setError("");
    try {
      await sendNotificationEmails({
        customerEmail,
        customerName,
        subject: "Solicitud de reserva — La Buena Mesa",
        message,
        template: "contact",
      });
      setStatus("sent");
      form.reset();
    } catch (sendError) {
      setStatus("error");
      setError(sendError instanceof Error ? sendError.message : "No se pudo enviar la solicitud.");
    }
  }

  return (
    <div className="reservation-layout">
      <div className="reservation-copy">
        <span className="eyebrow">Una mesa te espera</span>
        <h2>Reservá tu lugar</h2>
        <p>Contanos cuándo querés venir y cuántas personas son.</p>
        <div className="reservation-points">
          <p><span>01</span> Elegí día y horario.</p>
          <p><span>02</span> Indicá cuántas personas vienen.</p>
          <p><span>03</span> Recibí por correo los datos de tu solicitud.</p>
        </div>
      </div>

      <form className="site-form reservation-form" onSubmit={handleSubmit}>
        <label>Nombre y apellido<input name="name" autoComplete="name" placeholder="Tu nombre" required /></label>
        <label>Correo electrónico<input name="email" type="email" autoComplete="email" placeholder="tu@email.com" required /></label>
        <label>Teléfono<input name="phone" type="tel" autoComplete="tel" placeholder="11 1234 5678" minLength={8} required /></label>
        <div className="form-row">
          <label>Fecha<input name="date" type="date" min={minDate} required /></label>
          <label>Horario<input name="time" type="time" min="12:00" max="22:30" required /></label>
        </div>
        <label>Cantidad de personas
          <select name="guests" defaultValue="2" required>
            {Array.from({ length: 12 }, (_, index) => index + 1).map((number) => (
              <option value={number} key={number}>{number} {number === 1 ? "persona" : "personas"}</option>
            ))}
          </select>
        </label>
        <label>Comentarios (opcional)<textarea name="notes" rows={3} placeholder="Preferencias o alguna aclaración" /></label>
        <button className="button button-full" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Enviando solicitud…" : "Enviar solicitud de reserva"}
        </button>
        {status === "sent" && <div className="form-feedback" role="status"><strong>Solicitud enviada.</strong><p>Enviamos los datos al restaurante y una copia a tu correo. La reserva queda pendiente de confirmación de disponibilidad.</p></div>}
        {status === "error" && <p className="form-error" role="alert">{error}</p>}
      </form>
    </div>
  );
}
