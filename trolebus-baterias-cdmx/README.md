# Gestión numérica de baterías en la red de trolebuses de la CDMX

Presentación interactiva del proyecto de **Métodos Numéricos**: aplicación ilustrativa al Circuito Politécnico de Zacatenco (Línea 8 del STE).

**Equipo:** Amaya López Jesús · Eduardo Duarte Sierra · Labastida Rico Víctor Horacio
**Docente:** Eduardo Gutiérrez Aldana

## Contenido

13 apartados navegables (incluye un análisis de alternativas: cambiar la química de la batería, hacer el trolebús híbrido, etc.) (también con las flechas ← →), modo exposición y notas para el expositor. El núcleo interactivo implementa:

| Método | Uso en el proyecto | Resultado de referencia |
|---|---|---|
| Splines cúbicos naturales | Reconstrucción del perfil de potencia Pb(t) | Puntos medios 33.75 / 35.00 kW |
| Regresión no lineal | Tendencia del SOH, Ĥ(x) = 70 + 30·e^(−kx) | k = 0.204099 año⁻¹, SSE = 5.13777 |
| Simpson 1/3 compuesto | Energía del servicio sintético | 33.75 kWh |
| Diferencias finitas | Tasa local de degradación H′(x) | −4.0 a −5.0 p.p./año |
| Newton-Raphson | Cruce del umbral ilustrativo de 80 % | x* = 5.382732 años |

Las series de potencia y SOH son **sintéticas**; la afluencia (STE) y las temperaturas (CONAGUA) son datos documentados de febrero de 2026.

## Ejecutar en local

Requiere Node.js 18 o superior.

```bash
npm install
npm run dev
```

## Publicar en GitHub Pages

1. Sube el repositorio a GitHub (rama `main`).
2. En **Settings → Pages → Build and deployment**, elige **Source: GitHub Actions**.
3. Cada `push` a `main` compila y publica el sitio automáticamente (`.github/workflows/deploy.yml`).

## Tecnologías

React 18 · Vite · Tailwind CSS · Recharts · lucide-react

## Referencia base

Chapra, S. C. y Canale, R. P. *Métodos numéricos para ingenieros*, 5.ª ed. McGraw-Hill, 2007.
