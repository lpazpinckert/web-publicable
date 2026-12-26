# Cotización BOB – versión para internet

Un solo servicio: sirve la página y el endpoint /api/cotizacion.
Necesita Node.js 18 o superior (el servidor en la nube lo trae; no es el Node 4 de tu PC).

## Publicar en Render (gratis)
1. Sube esta carpeta a un repositorio de GitHub.
2. En render.com: New > Web Service > elige el repositorio.
3. Build Command: `npm install`   Start Command: `npm start`
4. Al terminar te da una dirección tipo https://tu-servicio.onrender.com

El ajuste de Compra (-1.00) se cambia con la variable de entorno COMPRA_AJUSTE
en Render, sin tocar el código.
Nota: en el plan gratis el servicio se duerme tras unos minutos sin visitas y la
primera carga puede tardar alrededor de un minuto.

## Probar en tu PC (solo si tienes Node 18+)
npm install && npm start  ->  http://localhost:3000
