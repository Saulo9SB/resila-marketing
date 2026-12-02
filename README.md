# Resila Marketing · Sitio web

**[Ver la página web](https://saulo9sb.github.io/resila-marketing/)**

Página estática de una sola página para Resila Marketing.

## Estructura del contenido

| Sección | Qué contiene |
|---|---|
| Inicio | Logo a todo lo ancho, titular basado en la visión ("Que te vean. Que te recuerden. Que crezcas.") y botones a precios y WhatsApp |
| Servicios | Edición de video · Redes sociales · Páginas web · Google Maps |
| Precios | Pestañas: paquetes combinados y servicios por separado, más servicios adicionales |
| Portafolio | Capturas de cargatel.com.mx y hospitalhdr.com con enlace |
| Cómo trabajamos | Diagnóstico → Estrategia → Producción → Medición |
| Nosotros | Misión y visión |
| Contacto | Datos de contacto y un formulario que arma el mensaje y lo envía por WhatsApp |

## Precios (MXN, sin IVA)

**Paquetes combinados**

| Paquete | Precio | Incluye |
|---|---|---|
| Arranque | $7,900 pago único + $2,500/mes | Google Maps, landing page, 4 reels, 1 red el primer mes |
| Impulso (el más pedido) | $6,900/mes | Instagram y Facebook, 16 publicaciones + 4 reels, Maps, anuncios Meta, reporte |
| Resiliencia total | $11,900/mes | 3 redes, 20 publicaciones + 8 reels, sitio web, anuncios Meta y Google, sesión trimestral |

**Servicios por separado**

| Servicio | Precio |
|---|---|
| Reel editado / paquete de 8 reels | $350 / $2,800 |
| Redes sociales (1 red, 12 publicaciones) | desde $3,500/mes |
| Landing page / sitio completo / tienda en línea | $4,500 / $9,000 / $15,000 |
| Google Maps: alta / mantenimiento | $1,500 / $800 al mes |

**Adicionales:** logotipo desde $2,500 · fotos de producto desde $1,800 · campañas de anuncios desde $2,500/mes · WhatsApp Business desde $1,500 · textos y guiones desde $900 · correo y dominio desde $1,200/año.

## Tecnología

HTML5 + CSS + JavaScript, sin frameworks ni compilación. Es lo más rápido de cargar, cuesta $0 en hosting y cualquier persona lo puede editar.

```
index.html        → todo el contenido
css/styles.css    → diseño
js/main.js        → menú, pestañas, WhatsApp
assets/img/       → logo y capturas del portafolio
```

## Antes de publicar

1. **WhatsApp:** ya configurado (479 104 3726). Se cambia en `WHATSAPP` al inicio de `js/main.js`.
2. **Contacto:** en `index.html`, sección `#contacto`, cambia el número visible, el correo y los enlaces de Instagram y Facebook.
3. **Imágenes:** convierte los PNG del portafolio a WebP (por ejemplo en squoosh.app) para que carguen más rápido.

## Publicar gratis

- **Netlify:** arrastra la carpeta a app.netlify.com/drop.
- **GitHub Pages / Vercel / Cloudflare Pages:** sube la carpeta a un repositorio y conéctalo.
- **Hosting propio (cPanel):** sube los archivos a `public_html`.
