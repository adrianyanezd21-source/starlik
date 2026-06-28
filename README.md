# Red Mesh La Guaira 📡

Aplicación web de **demostración** que explica e ilustra, de forma interactiva,
cómo una comunidad puede compartir una conexión a internet **Starlink** durante
un **desastre natural** en La Guaira (Venezuela), usando los teléfonos como
**repetidores** que forman una **red mesh** (malla) multi-salto.

> Un solo punto Starlink se conecta a internet satelital. Un teléfono cercano
> activa su **hotspot** y comparte la señal. Cada teléfono que recibe la señal
> la vuelve a retransmitir, así la conexión "salta" de dispositivo en
> dispositivo y llega mucho más lejos del punto original.

## ✨ Qué incluye

- **Visualización interactiva** de la red mesh (SVG animado): nodo Starlink y
  teléfonos conectados por saltos, con pulsos de señal viajando por los enlaces.
- **Añadir / mover / quitar teléfonos**: toca un espacio vacío para añadir,
  arrastra para mover, selecciona y pulsa ✕ para eliminar.
- **Indicadores de calidad de señal** por número de saltos desde la fuente
  (excelente → muy débil → sin conexión), con código de color.
- **Controles**: alcance del hotspot, máximo de saltos, área de cobertura y
  animación.
- **Estadísticas en vivo**: teléfonos conectados, sin conexión y saltos máximos.
- **Sección explicativa en español**: cómo funciona el concepto y cómo
  configurar el hotspot en Android/iPhone para unirse a la red en una emergencia.
- **Diseño responsive**: funciona en móvil y escritorio.
- **Interfaz 100% en español** con identidad visual de ayuda humanitaria.

## 🚀 Cómo ejecutarlo

Requiere **Node.js 18+** (probado con Node 22).

```bash
# 1. Instalar dependencias
npm install

# 2. Entorno de desarrollo (recarga en caliente)
npm run dev
# Abre la URL que muestra la terminal (por defecto http://localhost:5173)

# 3. Compilar para producción
npm run build

# 4. Previsualizar la versión de producción
npm run preview
```

## 🧱 Estructura del proyecto

```
/
├── index.html               # Punto de entrada HTML (lang="es")
├── package.json
├── vite.config.ts           # Configuración de Vite + plugin de React
├── tsconfig*.json           # Configuración de TypeScript
├── public/
│   └── favicon.svg          # Ícono de la app
└── src/
    ├── main.tsx             # Bootstrap de React
    ├── App.tsx              # Estado global y composición de la UI
    ├── index.css            # Estilos (tema emergencia/humanitario, responsive)
    ├── types.ts             # Tipos: MeshNode, MeshLink, NodeStatus...
    ├── mesh.ts              # Lógica de la red: BFS de saltos, señal, colores
    ├── data.ts              # Escenario inicial y generación de IDs
    └── components/
        ├── Header.tsx       # Cabecera e introducción
        ├── MeshCanvas.tsx   # Lienzo SVG interactivo (núcleo de la app)
        ├── Controls.tsx     # Controles (alcance, saltos, toggles)
        ├── Stats.tsx        # Tarjetas de estado de la red
        ├── Legend.tsx       # Leyenda de colores/calidad
        ├── InfoSection.tsx  # Explicación + guía de hotspot
        └── Footer.tsx       # Pie de página
```

## 🧠 Cómo se calcula la red

La conectividad se modela con una **búsqueda en anchura (BFS)** desde el nodo
Starlink (`src/mesh.ts`):

1. El Starlink es la fuente (0 saltos, señal 100%).
2. Un teléfono se conecta si está dentro del **alcance del hotspot** de algún
   nodo ya conectado.
3. Cada conexión añade un **salto**; la señal se **degrada** progresivamente
   por salto y se respeta un **máximo de saltos** configurable.
4. Los enlaces dibujados forman el **árbol de propagación** desde la fuente.

> ⚠️ Es una **simulación conceptual simplificada** con fines educativos y de
> divulgación. No representa mediciones reales de radiofrecuencia ni cobertura.

## 🛠️ Decisiones técnicas

- **React + Vite + TypeScript**: arranque rápido, recarga en caliente, tipado
  seguro y build optimizado para producción. Stack moderna y ampliamente
  soportada.
- **Visualización en SVG nativo** (sin librerías de grafos pesadas): control
  total de la geometría e interacción (puntero/arrastre), animaciones con SMIL
  y CSS, y un bundle ligero.
- **Sin dependencias de UI externas**: estilos propios en CSS con variables,
  layout responsive con CSS Grid y `clamp()`.
- **Coordenadas en porcentaje (0–100)** sobre un `viewBox` cuadrado, lo que hace
  que la escena sea totalmente responsive sin recalcular posiciones.
