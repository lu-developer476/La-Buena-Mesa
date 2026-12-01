# 🍽️ La Buena Mesa

**La Buena Mesa** es un proyecto de portfolio que simula la experiencia digital de un restaurante: una carta gastronómica, un flujo de compra, comprobantes con código QR y formularios de contacto con notificaciones por correo.

- **Demo en producción:** https://labuenamesa.vercel.app
- **Repositorio:** https://github.com/lu-developer476/La-Buena-Mesa

Desarrollado con React, TypeScript y Vite, con una interfaz responsive y una integración de EmailJS para las notificaciones.

## ✨ Funcionalidades

### Carta gastronómica
- 20 productos de ejemplo distribuidos en platos principales, bebidas y postres.
- Navegación y filtrado por categoría.
- Información, imágenes, porciones y precios de cada producto.

### Carrito y pedidos
- Agregar productos, modificar cantidades y consultar subtotales y total.
- Formulario de checkout con nombre, correo electrónico y teléfono.
- Selección de modalidad: delivery o retiro en el local.
- Campo de dirección requerido únicamente para delivery.
- Selección del medio de pago: efectivo, transferencia o QR.
- Generación de un código único de pedido y un comprobante con el detalle de la compra.

### Comprobante y código QR
- Código QR con los datos principales del pedido: código, fecha, cliente, modalidad, dirección cuando corresponde, medio de pago, productos y total.
- Descarga del QR en formato PNG.
- Comprobante preparado para impresión y exportación a PDF, con paginación según el contenido del pedido.
- Copia local del pedido en el almacenamiento del navegador mediante `localStorage`.

### Correos electrónicos
Los pedidos generan notificaciones para el restaurante y una copia para el cliente mediante EmailJS.

También se envían notificaciones dobles para:
- Solicitudes de reserva.
- Consultas de catering.
- Sugerencias de clientes.

Las reservas se reciben como solicitudes pendientes de confirmación; el envío del formulario no confirma disponibilidad de una mesa.

### Presentación y experiencia
- Diseño responsive para escritorio, tablet y dispositivos móviles.
- Metadata SEO y etiquetas Open Graph y Twitter.
- Datos estructurados de tipo restaurante mediante Schema.org.
- Estados de envío, validación de formularios y mensajes de confirmación y error.

## 🧰 Stack tecnológico

| Tecnología | Uso |
|---|---|
| React 18 | Interfaz y componentes |
| TypeScript 5 | Tipado estático |
| Vite 5 | Desarrollo y build |
| CSS3 | Estilos y diseño responsive |
| EmailJS Browser SDK | Envío de notificaciones por correo |
| qrcode.react | Generación de códigos QR |
| Vercel | Hosting y despliegue |

## 🚀 Ejecutar localmente

### Requisitos
- Node.js y npm.
- Una cuenta y un servicio configurado en EmailJS para probar los envíos de correo.

### Instalación

```bash
git clone https://github.com/lu-developer476/La-Buena-Mesa.git
cd La-Buena-Mesa
npm install
```

Crear un archivo `.env.local` a partir de `.env.example` y completar las variables necesarias:

```env
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_CONTACT_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
VITE_RESTAURANT_EMAIL=
```

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

## ✉️ Configuración de EmailJS

El proyecto no utiliza Firebase ni un backend propio. Los correos se envían desde el navegador mediante EmailJS.

Se necesitan dos plantillas:

| Variable | Plantilla | Uso |
|---|---|---|
| `VITE_EMAILJS_TEMPLATE_ID` | Feedback Request | Pedidos |
| `VITE_EMAILJS_CONTACT_TEMPLATE_ID` | Contact Us | Reservas, catering y sugerencias |

Configurar el servicio y las plantillas en EmailJS para que acepten estas variables:

- `to_email`: dirección del destinatario.
- `to_name`: nombre del destinatario.
- `customer_name`: nombre del cliente.
- `customer_email`: correo del cliente.
- `reply_to`: dirección para responder.
- `subject`: asunto del correo.
- `message`: contenido de la notificación.

En ambas plantillas, el destinatario debe usar `{{to_email}}). El remitente debe configurarse con una dirección válida y conectada al servicio de EmailJS.

### Variables de entorno

| Variable | Descripción |
|---|---|
| `VITE_EMAILJS_SERVICE_ID` | ID del servicio de EmailJS. |
| `VITE_EMAILJS_TEMPLATE_ID` | ID de la plantilla para pedidos. |
| `VITE_EMAILJS_CONTACT_TEMPLATE_ID` | ID de la plantilla para formularios de contacto. |
| `VITE_EMAILJS_PUBLIC_KEY` | Clave pública de EmailJS para uso desde el navegador. |
| `VITE_RESTAURANT_EMAIL` | Correo que recibe las notificaciones del restaurante. |

Por compatibilidad, el código también admite `VITE_CONTACT_EMAIL` como alternativa a `VITE_RESTAURANT_EMAIL`.

Configurar estas variables en el entorno local y en Vercel. Para producción, seleccionar el entorno **Production** en la configuración de variables de Vercel.

La clave pública está pensada para uso en el navegador, pero eso no elimina el riesgo de abuso. Configurar restricciones de dominio, límites de envío y medidas anti-spam en EmailJS. **No incorporar claves privadas en variables `VITE_*` ni subir archivos de entorno con credenciales al repositorio.**

## 🧾 Alcance y limitaciones

Este proyecto es una demostración de frontend e integración de servicios externos. No es una plataforma de ventas operativa.

- **Sin backend ni base de datos:** los pedidos se guardan en el `localStorage` del navegador donde se generan. No existe un registro central ni sincronización entre dispositivos.
- **QR informativo:** contiene los datos del pedido, pero no es una firma digital, no evita falsificaciones o duplicados y no permite validar el pedido desde un servidor.
- **Sin procesamiento de pagos:** elegir efectivo, transferencia o QR solo registra el medio seleccionado. No se ejecutan ni verifican transacciones.
- **Notificaciones por correo:** EmailJS transmite los mensajes al restaurante y al cliente; el envío no equivale a una validación operativa del pedido.
- **Reservas:** el formulario envía una solicitud. La disponibilidad debe revisarse y confirmarse por separado.
- **Contenido de ejemplo:** productos, precios, recetas, porciones, horarios y datos comerciales son ilustrativos y deben validarse antes de cualquier uso real.

## 🏗️ Build de producción

Compilar y comprobar el resultado localmente:

```bash
npm run build
npm run preview
```

El proyecto está conectado a Vercel y se despliega desde la rama `main`.

---

Desarrollado como proyecto de portfolio.
