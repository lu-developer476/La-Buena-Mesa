# 🍽️ La Buena Mesa

Sitio gastronómico responsive desarrollado con **React 18, TypeScript y Vite**. La primera etapa prioriza la experiencia pública del restaurante: identidad visual, carta detallada, carrito de selección, reservas y datos de visita.

## Estado de esta etapa

- Landing gastronómica con diseño cálido y responsive.
- Navegación por carta, propuesta gastronómica, reservas, ubicación y contacto.
- Carta estructurada en src/data/menu.ts con 20 productos, precios, descripciones, porciones y alérgenos orientativos.
- Filtros por categoría y carrito con cantidades, subtotal estimado y opción de copiar el resumen.
- Formulario de reserva que prepara una solicitud local y permite copiarla.
- Formularios de catering y sugerencias con mensajes transparentes sobre su estado.
- Ubicación de referencia en Palermo y horarios heredados del sitio, identificados como información pendiente de confirmar.
- Metadata SEO y datos estructurados básicos.

## Importante antes de publicar

Los precios, recetas, porciones y alérgenos de src/data/menu.ts son **datos de demostración**. Deben reemplazarse por información aprobada por el establecimiento. La ubicación y los horarios también requieren confirmación; el sitio no publica una dirección exacta ni un teléfono inexistente.

Esta etapa es frontend. El carrito no procesa pagos ni genera pedidos y el formulario no transmite reservas. Las solicitudes se preparan localmente para revisar/copiar. La recepción, persistencia, confirmación de disponibilidad, autenticación y pagos se incorporarán en la etapa de backend.

## Stack

- React 18
- TypeScript 5
- Vite 5
- CSS3
- Vercel (deploy)

## Desarrollo local

\`\`\`bash
npm install
npm run dev
\`\`\`

## Build de producción

\`\`\`bash
npm run build
npm run preview
\`\`\`

## Estructura principal

\`\`\`text
src/
├── components/
│   ├── CartDrawer.tsx
│   ├── CateringForm.tsx
│   ├── Menu.tsx
│   ├── ReservationForm.tsx
│   └── SuggestionForm.tsx
├── data/
│   └── menu.ts
├── styles/
│   └── responsive.css
├── App.tsx
└── main.tsx
\`\`\`

## Próxima etapa

Conectar catálogo, carrito, reservas y formularios a una API y base de datos; incorporar autenticación y un panel administrativo. El modelo de carta ya está separado del componente visual para facilitar esa integración.
