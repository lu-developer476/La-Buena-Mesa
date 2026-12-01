# 🍽️ La Buena Mesa

Sitio gastronómico responsive desarrollado con **React 18, TypeScript y Vite**.

## Funcionalidades

- Carta gastronómica con categorías, precios y detalle de productos.
- Carrito con cantidades, modalidad de entrega/retiro y datos del cliente.
- Confirmación local de pedidos con código único y QR que contiene el detalle de compra.
- Formularios de reservas, catering y sugerencias con notificaciones por correo al restaurante y al cliente mediante EmailJS.
- Diseño responsive, metadata SEO y datos estructurados.

## Configuración de correo (EmailJS)

No se utiliza Firebase ni un backend propio. El envío de correos se realiza desde el navegador mediante EmailJS.

1. Crear una cuenta y un servicio en EmailJS.
2. Crear dos plantillas: **Feedback Request** para pedidos y **Contact Us** para reservas, catering y sugerencias.
3. En ambas plantillas, configurar el destinatario como `{{to_email}}` y utilizar las variables `to_email`, `to_name`, `customer_name`, `customer_email`, `reply_to`, `subject` y `message`.
4. Configurar `VITE_EMAILJS_TEMPLATE_ID` con el ID de Feedback Request y `VITE_EMAILJS_CONTACT_TEMPLATE_ID` con el ID de Contact Us.
5. Cargar las variables del archivo `.env.example` en el entorno local y en Vercel (Production).

La clave pública de EmailJS está diseñada para uso desde el navegador. Configurá restricciones de dominio y límites anti-spam en EmailJS. No coloques claves privadas en variables `VITE_*`.

## Alcance y limitaciones del QR

El QR incluye código de pedido, fecha, cliente, modalidad, dirección, productos y total. Se guarda una copia del pedido en el almacenamiento local del navegador. Puede presentarse desde el celular para delivery o retiro.

**No existe un servidor que registre ni valide los pedidos.** El QR no es una firma digital, no evita modificaciones o duplicados y no acredita un pago. El navegador del cliente genera el código; el restaurante debe revisar la información antes de entregar el pedido. El carrito no procesa pagos online.

Las solicitudes de reserva se envían por correo, pero el envío no confirma disponibilidad: el restaurante debe responder y confirmar la mesa.

## Datos comerciales

Los precios, recetas y porciones de la carta deben ser revisados y aprobados por el establecimiento antes de aceptar pedidos reales. La dirección exacta y los horarios también requieren confirmación.

## Stack

- React 18, TypeScript 5 y Vite 5
- EmailJS Browser SDK
- qrcode.react
- CSS3
- Vercel

## Desarrollo local

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```
