import { FormEvent, useState } from "react";

export default function SuggestionForm() {
  const [prepared, setPrepared] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPrepared(true);
  }

  if (prepared) {
    return (
      <p className="form-feedback" role="status">
        Tu sugerencia está lista, pero esta versión todavía no la envía ni la almacena.
        La recepción de mensajes se incorporará en la siguiente etapa.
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
        Teléfono (opcional)
        <input name="phone" type="tel" autoComplete="tel" placeholder="11 1234 5678" />
      </label>
      <label>
        Tu mensaje
        <textarea name="message" rows={4} placeholder="Contanos qué podemos mejorar" required />
      </label>
      <button className="button button-full" type="submit">Preparar sugerencia</button>
    </form>
  );
}
