import { FormEvent, useState } from "react";
import { sendNotificationEmails } from "../lib/email";

export default function CateringForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const customerName = String(data.get("name") ?? "");
    const customerEmail = String(data.get("email") ?? "");
    const message = [
      "Consulta de catering — La Buena Mesa",
      "Nombre: " + customerName,
      "Email: " + customerEmail,
      "Cantidad de personas: " + String(data.get("guests") ?? ""),
      "Detalles: " + String(data.get("details") ?? ""),
    ].join("\n");
    setStatus("sending");
    setError("");
    try {
      await sendNotificationEmails({ customerEmail, customerName, subject: "Consulta de catering — La Buena Mesa", message, template: "contact" });
      setStatus("sent");
      form.reset();
    } catch (sendError) {
      setStatus("error");
      setError(sendError instanceof Error ? sendError.message : "No se pudo enviar la consulta.");
    }
  }

  return (
    <form className="site-form" onSubmit={submit}>
      <label>Nombre<input name="name" autoComplete="name" placeholder="Tu nombre" required /></label>
      <label>Email<input name="email" type="email" autoComplete="email" placeholder="tu@email.com" required /></label>
      <label>Cantidad de personas<input name="guests" type="number" min={1} max={1000} placeholder="Ej. 40" required /></label>
      <label>Detalles del evento<textarea name="details" rows={4} placeholder="Fecha, lugar y tipo de evento" required /></label>
      <button className="button button-full" type="submit" disabled={status === "sending"}>{status === "sending" ? "Enviando…" : "Enviar consulta"}</button>
      {status === "sent" && <p className="form-feedback" role="status">Tu consulta fue enviada. Recibiste una copia en tu correo.</p>}
      {status === "error" && <p className="form-error" role="alert">{error}</p>}
    </form>
  );
}
