# PlayStudio — Landing Page

Landing premium para **PlayStudio**, salón de eventos infantiles y teen en Castelar.
HTML/CSS/JS vanilla, sin dependencias de build. Lista para desplegar en Vercel.

## Antes de publicar (IMPORTANTE)

1. **WhatsApp** → configurado en `js/main.js`, `CONFIG.WHATSAPP_NUMBER = "5491126485388"`
   (+54 9 11 2648-5388). Si cambia el número, se edita solo ahí y se actualizan los 11 botones.
2. **Dirección exacta** → si querés fijarla, cambiá el `iframe` de Google Maps en la sección
   Ubicación y el link "Abrir en Google Maps" (`index.html`). Hoy resuelve por búsqueda
   "playstudio eventos Castelar".
3. **Testimonios** → son ilustrativos (marcados con una nota). Reemplazar por reseñas reales
   de Google/Instagram cuando estén.
4. **Dominio** → el `<link rel="canonical">`, Open Graph y schema usan `playstudio.com.ar`.
   Ajustar si el dominio final es otro.

## Estructura

```
Playstudio/
├── index.html
├── css/styles.css
├── js/main.js
├── assets/
│   ├── logo-white.png / logo-black.png   (wordmark transparente)
│   ├── favicon.svg / apple-touch-icon.png
│   ├── og.jpg                            (imagen para compartir)
│   └── img/*.webp                        (fotos optimizadas + variantes -sm)
├── fotos/                                (originales sin tocar)
└── Logo Playstudio.svg                   (logo original)
```

## Sistema visual

- **Estilo:** cinematográfico oscuro premium. Base negro/blanco/grises (derivada del logo B/N)
  con acentos: rosa `#ff2e7e` (de Pipo, el oso) + violeta `#b14bff`, y azul teen `#38a9ff`
  para diferenciar la sección adolescente.
- **Tipografías:** Clash Display (títulos) + Satoshi (texto) vía Fontshare. Sin Poppins/Montserrat/Roboto/Open Sans/Arial.
- **Mobile first**, animaciones al hacer scroll, lightbox en galería, acordeón en FAQ, WhatsApp flotante.

## Probar localmente

```bash
python -m http.server 5178
```

Luego abrir http://localhost:5178

## Deploy en Vercel

Sitio estático: importar el repo en Vercel (framework "Other", sin build command).
El output es la raíz del proyecto.
