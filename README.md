# 🌱 Semillita · Aprende jugando

Sala de juegos tipo Montessori y retos educativos para niños de **5 a 12 años** (1ro a 6to de Primaria, República Dominicana).

## Qué incluye (versión 0.6)
- **28 juguetes**: 21 de juego libre (Pintar, Mi jardín, Música con 7 instrumentos, Acuario, Colmado, Laboratorio…), 6 retos de ingenio (Programa a tu amigo, Laberinto, Hanói, Sudoku, Rompecabezas, Balanza) y **El camino de la semilla** (plataformas, 12 caminos).
- **Temporadas**: en Navidad (1 dic – 6 ene) el **Arbolito de Navidad**, y en Carnaval (febrero) **Mi careta**, con adornos y saludo en el inicio, gorro o careta para el animalito y el niño, y stickers propios.
- **Plan del día**: 3 actividades sugeridas (Crear, Pensar, Explorar) entre los juguetes menos usados, sin reloj ni presión.
- **3 niveles automáticos por edad** (5–6, 7–9, 10–12 años) que suben solos al ganar 3 veces seguidas.
- **Mi personaje**: el niño o la niña se dibuja a sí mismo (cara, pelo, ropa, zapatos y cosas) y juega junto a su animalito.
- **12 animalitos** dibujados como animales reales, con rasgos propios de cada especie, ropa y accesorios, 10 niveles de crecimiento, medallas y un álbum de 84 stickers (comida dominicana, Mi país, Navidad, Carnaval…).
- **Todo en estilo plano propio**, con paleta pastel y animaciones suaves (se apagan con «reducir movimiento»).
- **Aprender**: 20 retos por grado (7 áreas), cálculo mental diario, lectura en voz alta, mundo de inglés y 3 cuentos interactivos.
- **Zona de adultos**: reporte por niño, límite de tiempo diario, modo aula, temporadas, instalar la app y **copia de seguridad** (descargar o copiar el progreso y restaurarlo en otro dispositivo).

## Cómo abrirlo en VS Code (primera vez)
1. Instala **Node.js LTS**: https://nodejs.org (siguiente, siguiente, finalizar).
2. Descomprime esta carpeta y ábrela en VS Code: *Archivo → Abrir carpeta…*
3. Abre la terminal (*Terminal → Nueva terminal*) y escribe:
   ```
   npm install
   npm run dev
   ```
4. Abre el enlace que aparece (por ejemplo `http://localhost:5173`).
   - Para probarlo en tu celular: conéctalo al **mismo Wi‑Fi** y abre la dirección **Network** que muestra la terminal.

## Publicarla e instalarla como app
La app está publicada en **https://gnlcedu.github.io/semillita-app/**. Se actualiza sola cada vez que se sube un cambio a `main` (GitHub Actions, `.github/workflows/pages.yml`).

En Android, abre la página en Chrome y elige **«Instalar app»**: quedará instalada y funcionará **sin internet** después de la primera visita.

Para probar la versión publicada en tu computadora:
```
npm run build
npx vite preview
```
y abre `http://localhost:4173/semillita-app/`. Con `npm run offline` se genera un solo archivo, `entrega/semillita.html`, para compartir sin internet.

## Estructura
```
semillita/
├─ index.html              página principal (carga los scripts en orden)
├─ src/main.js             letra Nunito sin internet + modo app (PWA)
├─ public/
│  ├─ css/styles.css       estilos y paleta pastel
│  ├─ js/                  la app, dividida en 23 archivos (orden de carga en CLAUDE.md)
│  ├─ icons/               íconos de la app
│  ├─ ilustraciones/       ilustraciones sueltas (SVG)
│  └─ sonidos/             aquí van los sonidos grabados (MP3/OGG)
├─ scripts/                generadores (mapas, piezas de paisaje)
├─ docs/                   hoja de ruta, guías, catálogos y licencias
└─ CLAUDE.md               instrucciones para Claude Code
```

## Trabajar con Claude Code
Instala la extensión **Claude Code** (VS Code te la sugerirá al abrir la carpeta). Claude leerá `CLAUDE.md` automáticamente. En `docs/PROMPTS.md` hay instrucciones listas para copiar y pegar, fase por fase.

## Datos y privacidad
El progreso se guarda **solo en el dispositivo** (localStorage). No hay cuentas, anuncios ni envío de datos. Para no perderlo al cambiar de celular o borrar datos, usa **Copia de seguridad** en la zona de adultos: el archivo o texto queda en tus manos.
