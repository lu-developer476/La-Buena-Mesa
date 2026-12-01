import { FormEvent, useState } from "react";
import { sendNotificationEmails } from "../lib/email";

export default function SuggestionForm() {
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
      "Sugerencia — La Buena Mesa",
      "Nombre: " + customerName,
      "Email: " + customerEmail,
      "Teléfono: " + String(data.get("phone") || "No informado"),
      "Mensaje: " + String(data.get("message") ?? ""),
    ].join("\n");
    setStatus("sending");
    setError("");
    try {
      await sendNotificationEmails({ customerEmail, customerName, subject: "Sugerencia — La Buena Mesa", message, template: "contact" });
      setStatus("sent");
      form.reset();
    } catch (sendError) {
      setStatus("error");
      setError(sendError instanceof Error ? sendError.message : "No se pudo enviar la sugerencia.");
    }
  }

  return (
    <form className="site-form" onSubmit={submit}>
      <label>Nombre<input name="name" autoComplete="name" placeholder="Tu nombre" required /></label>
      <label>Email<input name="email" type="email" autoComplete="email" placeholder="tu@email.com" required /></label>
      <label>Teléfono (opcional)<input name="phone" type="tel" autoComplete="tel" placeholder="11 1234 5678" /></label>
      <label>Tu mensaje<textarea name="message" rows={4} placeholder="Contanos qué podemos mejorar" required /></label>
      <button className="button button-full" type="submit" disabled={status === "sending"}>{status === "sending" ? "Enviando…" : "Enviar sugerencia"}</button>
      {status === "sent" && <p className="form-feedback" role="status">Tu sugerencia fue enviada. Recibiste una copia en tu correo.</p>}
      {status === "error" && <p className="form-error" role="alert">{error}</p>}
    </form>
  );
}
