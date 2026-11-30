import { FormEvent, useState } from "react";

export default function CateringForm() {
  const [prepared, setPrepared] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPrepared(true);
  }

  if (prepared) {
    return (
      <p className="form-feedback" role="status">
        Los datos están completos, pero todavía no se enviaron. La recepción de consultas se
        conectará al backend en la siguiente etapa.
      </p>
    );
  }

  return (
    <form className="site-form" onSubmit={submit}>
      <label>
        Nombre
        <input name="name" autoComplete="name" placeholder="Tu nombre" required />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" placeholder="tu@email.com" required />
      </label>
      <label>
        Cantidad de personas
        <input name="guests" type="number" min={1} max={1000} placeholder="Ej. 40" required />
      </label>
      <label>
        Detalles del evento
        <textarea name="details" rows={4} placeholder="Fecha, lugar y tipo de evento" required />
      </label>
      <button className="button button-full" type="submit">Preparar consulta</button>
    </form>
  );
}
