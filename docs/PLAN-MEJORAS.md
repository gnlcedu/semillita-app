# Plan · Mejoras tomadas de «Semillita mejoras»

## Qué hay en la carpeta
`Semillita mejoras/` es una copia de la app en **v0.5** (8 archivos JS, sin estilo plano, sin personaje, sin Camino de la semilla) con **un solo módulo nuevo**: `07-temporadas-plan-copia.js`. Ese módulo trae tres cosas:

1. **Copia de seguridad** del progreso (descargar archivo, copiar texto, restaurar archivo o pegar texto).
2. **Temporadas**: Navidad (1 dic – 6 ene) y Carnaval (febrero), con juguete «Arbolito de Navidad», adorno en el inicio, saludo especial, gorro navideño y careta de carnaval para el animalito, 6 stickers de Navidad y 2 láminas para colorear.
3. **Plan del día**: 3 actividades (Crear, Pensar, Explorar) elegidas entre los juguetes menos usados; se marcan al jugar 45 s o cumplir un reto; al completar las 3 da estrellas y un sticker.

El resto de los archivos (`01`–`06`, `08`, `styles.css`, `index.html`, `main.js`, `CLAUDE.md`, `README.md`, `docs/`) son **versiones anteriores** de lo que ya está en `main`.

## Qué se toma y qué no
| Mejora | Decisión | Por qué |
|---|---|---|
| Copia de seguridad | **Sí, primero** | Todo vive en `localStorage`; con la PWA instalada, cambiar de celular o borrar datos hace perder perfiles, personaje, stickers y medallas. |
| Navidad + Arbolito | **Sí, ya** | Hoy es 7 de diciembre: la temporada está activa hasta el 6 de enero. |
| Plan del día | **Sí** | Da rumbo sin presión, reparte el juego entre juguetes poco usados y usa `p.toyTime`, que ya existe. |
| Carnaval | **Sí, después** | Muy dominicano; hay tiempo hasta febrero. |
| Archivos `01`–`06`, `08`, CSS, `index.html`, `main.js` | **No** | Son más viejos que `main`; copiarlos borraría el estilo plano, el personaje, las recompensas, el camino y la PWA. |
| `CLAUDE.md`, `README.md`, `docs/` de la carpeta | **No** | Ya están más completos en `main`. |

## Cómo se adapta a v0.6
- Nuevo archivo **`public/js/23-temporadas-plan-copia.js`**, cargado **después de `18-plataformas.js` y antes de `07-aprender-adultos.js`** (así envuelve la última `go`, `win`, `giveSticker` y `vHome`, y `07` sigue llamando `render()` al final).
- **Estilo plano**: sin emojis visibles nuevos. Cada emoji nuevo (🎄 🔔 🍭 🎁 ⭐ 🕯️ 🍪 ⛄ 🎭 💾 📅) lleva su pieza en `PLANO_KIT` y su entrada en `ILU_EMO`; botones con `kic()`; colores, radios, sombras y letra con los tokens de `styles.css`.
- **Movimiento**: luces, estrellas y guirnaldas con versión quieta para `RM`.
- **`semillita.v1` no cambia de formato**: solo se agregan campos opcionales (`S.settings.lastBackup`, `S.settings.season`, `p.plan`).
- Se quita la rama `window.claude.use('downloads')` (no existe en la PWA).

---

## Fase 1 · Copia de seguridad (zona de adultos) — hecha
1. Crear `23-temporadas-plan-copia.js` con `backupData()` y `restoreData()`; la copia incluye `S` completo (perfiles con `nino`, `rasgos`, `medallas`, `paisaje`, `camino`) y los dibujos `semillita.gal.*`.
2. Validar antes de restaurar: `app==='semillita'`, `S.profiles` es lista; mostrar fecha y número de perfiles y pedir confirmación («Reemplazar el progreso actual»).
3. Tarjeta «Copia de seguridad» en `vAdults`: Descargar archivo · Copiar texto · Restaurar archivo · Pegar texto; aviso suave si la última copia tiene más de 14 días.
4. Todo `localStorage` y `clipboard` en `try/catch`; textarea de respaldo si no se puede copiar.
5. Probar: copiar → borrar datos → restaurar en `npm run dev` y en `semillita-pages` (build).
6. Build + commit.

## Fase 2 · Navidad — hecha
1. `season()` (auto / Navidad / Carnaval / ninguna) y selector «Temporadas» en la zona de adultos.
2. Juguete **Arbolito de Navidad** redibujado en plano: escena de noche con `scene()`, árbol con piezas `ent()`, bolas de 5 colores, campana, bastón, regalo y estrella en la punta, luces y «Noche de paz» (melodía de dominio público); animalito con `scenePet()`. Retos en nivel 2 (contar colores) y 3 (la mitad de N adornos).
3. Inicio: guirnalda plana sobre el saludo, saludo navideño y sección «Especial de Navidad»; el arbolito se esconde fuera de temporada.
4. Gorro navideño con los anclajes `anc` de `21-animales.js`; y una pieza para el niño en `NINO_OPC` (sin nivel mínimo, solo en temporada).
5. 6 stickers navideños dibujados (`st_nav_…`, como `st_rd_…`) y página «Navidad» del álbum; lámina «Arbolito» en Pintar.
6. Verificar en 390 y 768 px y con `prefers-reduced-motion`. Build + commit + publicar (para que llegue a tiempo).

## Fase 3 · Plan del día — hecha
1. `PLAN_CAT` actualizado: Crear (pintar, música, bloques, mezcla, pizzería, arbolito), Pensar (ingenio + camino), Explorar (jardín, acuario, granja, tiempo, laboratorio, mapas, cuerpo, colmado, burbujas).
2. `getPlan(p)` elige 1 juguete por categoría entre los menos usados (`p.toyTime`); se guarda en `p.plan` y cambia cada día.
3. Marcar al jugar 45 s o al cumplir un reto (envolver `go` y `win`); al completar las 3: estrellas, XP y un sticker, menos de 2 s.
4. Tarjeta «Plan de hoy» bajo el saludo del inicio, con íconos `toyIcon(t)` y marca plana de «listo». Sin reloj ni aviso de «te faltan».
5. Medalla nueva en `MEDALLAS`: «Plan completo» (1 día) y «Constante» (5 días).
6. Build + commit.

## Fase 4 · Carnaval — hecha (con el juguete «Mi careta»)
1. Careta de carnaval para el animalito (anclaje de ojos) y para el niño.
2. Adorno de banderines en el inicio y saludo de Carnaval.
3. Lámina «Careta» en Pintar y 4–6 stickers de Carnaval dominicano (diablo cojuelo, careta, vejiga, serpentina) dibujados en plano.
4. Opcional: juguete «Mi careta» (decorar una careta con colores y piezas).
5. Build + commit.

## Fase 5 · Cierre — hecha
1. Actualizar `CLAUDE.md` (archivo `23` en el orden de carga), `docs/HOJA-DE-RUTA.md` y `README.md`.
2. Anotar en `docs/LICENCIAS.md` la melodía «Noche de paz» (dominio público).
3. Decidir qué hacer con `Semillita mejoras/` (borrarla o moverla fuera del repo; hoy no está en git).
