import { ChangeEvent, FormEvent, useRef, useState } from "react";

function buildReservationSummary(form: HTMLFormElement) {
  const formData = new FormData(form);
  return [
    "Solicitud de reserva — La Buena Mesa",
    "Nombre: " + String(formData.get("name") ?? ""),
    "Teléfono: " + String(formData.get("phone") ?? ""),
    "Fecha: " + String(formData.get("date") ?? ""),
    "Horario solicitado: " + String(formData.get("time") ?? ""),
    "Personas: " + String(formData.get("guests") ?? ""),
    "Comentarios: " + String(formData.get("notes") || "Sin comentarios"),
  ].join("\n");
}

export default function ReservationForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [preparedSummary, setPreparedSummary] = useState("");
  const [copyStatus, setCopyStatus] = useState("Copiar solicitud");

  const today = new Date();
  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPreparedSummary(buildReservationSummary(event.currentTarget));
    setCopyStatus("Copiar solicitud");
  }

  function handleChange(event: ChangeEvent<HTMLFormElement>) {
    if (!preparedSummary) return;
    setPreparedSummary(buildReservationSummary(event.currentTarget));
    setCopyStatus("Copiar solicitud");
  }

  async function copyRequest() {
    const form = formRef.current;
    if (!form || !form.reportValidity()) return;

    const currentSummary = buildReservationSummary(form);
    setPreparedSummary(currentSummary);

    try {
      await navigator.clipboard.writeText(currentSummary);
      setCopyStatus("Solicitud copiada");
    } catch {
      setCopyStatus("No se pudo copiar");
    }
  }

  return (
    <div className="reservation-layout">
      <div className="reservation-copy">
        <span className="eyebrow">Una mesa te espera</span>
        <h2>Reservá tu lugar</h2>
        <p>
          Contanos cuándo querés venir y cuántas personas son. En esta versión podés preparar
          los datos de tu solicitud; la confirmación de disponibilidad se conectará en la etapa
          de backend.
        </p>
        <div className="reservation-points">
          <p><span>01</span> Elegí día y horario.</p>
          <p><span>02</span> Indicá cuántas personas vienen.</p>
          <p><span>03</span> Prepará tu solicitud para compartirla.</p>
        </div>
      </div>

      <form
        ref={formRef}
        className="site-form reservation-form"
        onSubmit={handleSubmit}
        onChange={handleChange}
      >
        <label>
          Nombre y apellido
          <input name="name" autoComplete="name" placeholder="Tu nombre" required />
        </label>
        <label>
          Teléfono
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="11 1234 5678"
            minLength={8}
            required
          />
        </label>
        <div className="form-row">
          <label>
            Fecha
            <input name="date" type="date" min={minDate} required />
          </label>
          <label>
            Horario
            <input name="time" type="time" min="12:00" max="22:30" required />
          </label>
        </div>
        <label>
          Cantidad de personas
          <select name="guests" defaultValue="2" required>
            {Array.from({ length: 12 }, (_, index) => index + 1).map((number) => (
              <option value={number} key={number}>
                {number} {number === 1 ? "persona" : "personas"}
              </option>
            ))}
          </select>
        </label>
        <label>
          Comentarios (opcional)
          <textarea name="notes" rows={3} placeholder="Preferencias o alguna aclaración" />
        </label>
        <button className="button button-full" type="submit">
          Preparar solicitud
        </button>

        {preparedSummary && (
          <div className="form-feedback" role="status">
            <strong>Datos preparados.</strong>
            <p>
              Todavía no se enviaron al restaurante y no representan una reserva confirmada.
              Podés copiar el resumen para conservarlo.
            </p>
            <button className="button button-outline button-full" type="button" onClick={copyRequest}>
              {copyStatus}
            </button>
            <pre>{preparedSummary}</pre>
          </div>
        )}
      </form>
    </div>
  );
}
