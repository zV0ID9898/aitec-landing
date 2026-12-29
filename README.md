# AITEC — Sitio Oficial (`aitecsistema.com`)

Landing page estática de **AITEC — Asesoría Integral en Tecnología** (Hermosillo, Sonora), diseñada para desplegarse directamente en **Cloudflare Pages** sin paso de compilación.

## Contenido incluido

- **Catálogo interactivo de 12 paquetes de renta** (Blanco y Negro, A Color, Doble Carta para imprentas y Paquetes Dúo) con filtros por categoría y volumen mensual.
- **Visor de fichas oficiales** (`assets/paquetes/`): las 12 hojas originales en alta resolución listas para consultar o compartir.
- **Servicios técnicos y consumibles**: multifuncionales, computadoras, laptops, impresoras 3D, televisiones, electrónicos y venta de consumibles para Brother, Epson, Xerox, Ricoh, HP, Samsung y Canon.
- **Contacto directo**: enlaces a WhatsApp (`662 847 9463` y `662 113 0904`), ubicación en Google Maps y formulario de cotización listo para enviar a WhatsApp.

## Cómo publicar en Cloudflare Pages (`aitecsistema.com`)

1. Entra a [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → **Pages** → **Import an existing Git repository**.
2. Selecciona el repositorio `zV0ID9898/aitec-landing` (rama `main`).
3. En **Build settings**:
   - **Framework preset**: `None`
   - **Build command**: *(dejar vacío)*
   - **Build output directory**: `/` (o `.`)
4. Haz clic en **Save and Deploy**. En menos de 1 minuto tendrás la vista previa en `*.pages.dev`.
5. Ve a la pestaña **Custom domains** del proyecto en Cloudflare Pages y agrega:
   - `aitecsistema.com`
   - `www.aitecsistema.com`
   Cloudflare configurará automáticamente los registros DNS y el certificado SSL sin afectar tu subdominio `base.aitecsistema.com` del túnel de PrintWatch.

## Estructura del proyecto

```text
index.html          # Página principal (HTML semántico + SEO + JSON-LD)
styles/main.css     # Sistema de diseño Vanilla CSS
js/paquetes.js      # Datos de los 12 paquetes, filtros, visor de fichas y formulario
assets/equipos/     # Fotografías reales de los equipos multifuncionales
assets/paquetes/    # Las 12 fichas oficiales de paquetes en alta resolución
assets/img/         # Logotipo oficial de AITEC
_headers            # Encabezados de seguridad y caché en el borde de Cloudflare
robots.txt          # Indexación para buscadores
sitemap.xml         # Mapa del sitio
```
