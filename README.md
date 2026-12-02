# Resila Marketing · Sitio web

**[Ver la página web](https://saulo9sb.github.io/resila-marketing/)**

Página estática de una sola página para Resila Marketing.

## Estructura del contenido

| Sección | Qué contiene |
|---|---|
| Inicio | Logo a todo lo ancho, titular basado en la visión ("Que te vean. Que te recuerden. Que crezcas.") y botones a precios y WhatsApp |
| Servicios | Videos · Manejo de redes sociales · Página web estática · Sitio web |
| Precios | Pestañas por servicio. Precio promedio en México tachado y precio Resila (20% menos) |
| Portafolio | Capturas de cargatel.com.mx y hospitalhdr.com con enlace |
| Cómo trabajamos | Diagnóstico → Estrategia → Producción → Medición |
| Nosotros | Misión y visión |
| Contacto | Datos de contacto y un formulario que arma el mensaje y lo envía por WhatsApp |

## Precios (MXN + IVA)

| Servicio | Promedio México 2026 | Resila (-20%) |
|---|---|---|
| Redes · Esencial (1 red, 12 posts) | $6,000/mes | $4,800/mes |
| Redes · Crecimiento (2 redes, 16 posts + 2 reels) | $12,000/mes | $9,600/mes |
| Redes · Integral (3 redes, 20 posts + 4 reels, anuncios) | $20,000/mes | $16,000/mes |
| Video suelto | $2,500 | $2,000 |
| Videos · Arranque (4 al mes) | $6,000/mes | $4,800/mes |
| Videos · Constante (8 al mes) | $12,000/mes | $9,600/mes |
| Página web estática | $8,000 | $6,400 |
| Sitio web (5 a 8 páginas) | $20,000 | $16,000 |

## Tecnología

HTML5 + CSS + JavaScript, sin frameworks ni compilación. Es lo más rápido de cargar, cuesta $0 en hosting y cualquier persona lo puede editar.

```
index.html        → todo el contenido
css/styles.css    → diseño
js/main.js        → menú, pestañas, WhatsApp
assets/img/       → logo y capturas del portafolio
```

## Antes de publicar

1. **WhatsApp:** cambia `WHATSAPP` al inicio de `js/main.js` (formato `521` + 10 dígitos).
2. **Contacto:** en `index.html`, sección `#contacto`, cambia el número visible, el correo y los enlaces de Instagram y Facebook.
3. **Imágenes:** convierte los PNG del portafolio a WebP (por ejemplo en squoosh.app) para que carguen más rápido.

## Publicar gratis

- **Netlify:** arrastra la carpeta a app.netlify.com/drop.
- **GitHub Pages / Vercel / Cloudflare Pages:** sube la carpeta a un repositorio y conéctalo.
- **Hosting propio (cPanel):** sube los archivos a `public_html`.
