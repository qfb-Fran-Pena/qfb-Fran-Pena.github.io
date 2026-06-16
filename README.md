# Plataforma interactiva — Taller IA en Farmacovigilancia (Sesión 2)

Sitio estático multi-página (estilo libro de datos) que acompaña la sesión.
Sirve como **material de nivelación estadística** y como **plataforma del mini-hackatón** (dos retos por niveles).

## Cómo abrirlo
- **Local:** abre `index.html` en cualquier navegador. Requiere conexión a internet para los gráficos interactivos (Plotly) y las tipografías (Google Fonts); el resto funciona sin conexión.
- **Publicar en GitHub Pages:** sube toda la carpeta a un repositorio, entra en *Settings → Pages*, elige la rama y la raíz (`/`). El sitio queda en línea sin configuración adicional (rutas relativas).

## Estructura
- `index.html` — bienvenida y cómo usar.
- `stats-1/2/3.html` — nivelación estadística (del dato a la señal; tabla 2×2 y ROR/PRR; aciertos, errores y umbrales).
- `retoA-1/2/3.html` — Reto A, detección de señales (explorar → cuantificar → evaluar), sobre sandbox + referencia a openFDA.
- `retoB-1/2/3.html` — Reto B, revisión de literatura (leer → filtrar/clasificar → diseñar el pipeline).
- `assets/` — estilos y lógica compartida. `data/sandbox.js` — dataset simulado (sin datos reales de pacientes).

## Notas
- Todos los datos son **simulados o públicos**; no hay información identificable.
- El enfoque es **ejecutivo**: entender y evaluar las herramientas, no programarlas.
