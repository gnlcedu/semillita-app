# Licencias y procedencia de los recursos gráficos

Semillita es de uso personal. Aun así, este archivo anota **de dónde sale cada recurso** para poder rastrearlo, actualizarlo o reemplazarlo.

## Estado (2026-11-10)

Desde la versión de estilo plano, **la app ya no muestra las imágenes PNG ni los renders 3D de Kenney**. Las escenas sí usan formas vectoriales 2D de «Background Elements» (ver «Piezas de paisaje» abajo), recoloreadas al estilo plano. Todas las ilustraciones son SVG propios (`public/js/12-estilo-plano.js`, `13-plano-lugares.js` y `14-plano-mundo.js`). Los archivos de `public/kenney/` siguen en el repositorio como respaldo, pero ninguna pantalla los usa. La tabla de abajo queda como historial.

## Resumen

| Recurso | Autor | Licencia | Atribución obligatoria |
| --- | --- | --- | --- |
| Paquetes de Kenney (tabla de abajo) | Kenney Vleugels · [kenney.nl](https://kenney.nl) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | No (se agradece) |
| Mapa de la República Dominicana por provincias (`public/js/15-mapa-rd.js`, generado con `npm run mapa`) | MapSVG · [mapsvg.com/maps/dominican-republic](https://mapsvg.com/maps/dominican-republic/) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | No |
| Mapa del mundo por continentes (`public/js/16-mapa-mundo.js`, generado con `npm run mapa`) | MapSVG · [mapsvg.com/maps/world](https://mapsvg.com/maps/world/) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | No |
| Piezas de paisaje y de fondo marino: árboles, casas, cerca, montañas, algas, corales, rocas (`public/js/17-entorno.js`, generado con `npm run entorno`) | Kenney Vleugels · «Background Elements» y «Fish Pack» en [OpenGameArt](https://opengameart.org/content/background-elements) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | No (se agradece) |
| Ilustraciones SVG propias en estilo plano (`public/js/12-estilo-plano.js`, `13-plano-lugares.js`, `14-plano-mundo.js`) | Hechas para Semillita | Del proyecto | — |
| Ilustraciones SVG antiguas (`public/js/08-ilustraciones.js`, redibujadas en plano por `14-plano-mundo.js`) | Hechas para Semillita | Del proyecto | — |
| Animalitos `creature()` (`public/js/04-personajes.js`) | Hechos para Semillita | Del proyecto | — |
| Letra Nunito (`@fontsource/nunito`) | Vernon Adams y colaboradores | SIL Open Font License 1.1 | Incluida en el paquete npm |

> **Crédito:** "Gráficos de Kenney (www.kenney.nl), CC0". Se mostrará también en la zona de adultos (fase K).

## Paquetes de Kenney

**Fuente de descarga:** Kenney publica los mismos paquetes en su página y en su perfil de OpenGameArt. kenney.nl no permite descargas automáticas (responde 403), así que se usan las copias oficiales de OpenGameArt ([colección "All CC0 – Uploader: Kenney"](https://opengameart.org/content/all-cc0-uploader-kenney)). Cada paquete trae su propio `License.txt` con la licencia CC0. Revisado el 2026-11-09.

| Paquete | Tipo | Página | Archivo descargado | Uso previsto en Semillita |
| --- | --- | --- | --- | --- |
| Animal Pack Redux | 2D | [OGA](https://opengameart.org/content/animal-pack-redux) | `kenney_animalPackRedux.zip` | Granja, clientes, sudoku, stickers |
| Cube Pets | 3D (renders PNG) | [OGA](https://opengameart.org/content/cube-pets) | `kenney_cube-pets_1.0_0.zip` | Clientes del colmado (con bata 3D) |
| Fish Pack 2.0 | 2D | [OGA](https://opengameart.org/content/fish-pack-0) | `kenney_fish-pack_2.0.zip` | Acuario: peces, algas, rocas, burbujas, arena |
| Food Kit | 3D (renders PNG) | [OGA](https://opengameart.org/content/food-kit) | `kenney_food-kit.zip` | Colmado, Pizzería, Ordenar, Sudoku, Laboratorio, cosecha del jardín |
| Mini Shop 2.1 | 3D (renders PNG) | [OGA](https://opengameart.org/content/mini-shop) | `kenney_mini-shop_2.1.zip` | Colmado: caja registradora, exhibidores, canasta |
| Nature Kit 2.1 | 3D (renders PNG) | [OGA](https://opengameart.org/content/nature-kit) | `Nature Kit (2.1).zip` | Jardín: cultivos por etapas, flores, árboles, cercas |
| Foliage Pack | 2D | [OGA](https://opengameart.org/content/foliage-pack-100x) | `kenney_foliagePack.zip` | Plantas y árboles planos de fondo |
| Background Elements Redux | 2D | [OGA](https://opengameart.org/content/background-elements-redux) | `Background Elements Redux.zip` | Escenarios por capas: sol, luna, nubes, colinas, árboles, casas |
| Platformer Pack Redux | 2D | [OGA](https://opengameart.org/content/platformer-pack-redux-360-assets) | `Platformer Pack Redux (360 assets).zip` | Estrellas, monedas, gemas, banderas, pesas |
| Physics Assets | 2D | [OGA](https://opengameart.org/content/physics-assets) | `kenney_physicsAssets_v2.zip` | Estrellas oro/plata/bronce, bloques de madera/piedra |
| Toy Brick Pack | 2D | [OGA](https://opengameart.org/content/toy-brick-pack) | `kenney_brick-pack.zip` | Bloques |
| Shape Characters | 2D | [OGA](https://opengameart.org/content/shape-characters) | `kenney_shape-characters.zip` | Encaje de figuras, Tangram (caritas) |
| Puzzle Pack 2 | 2D | [OGA](https://opengameart.org/content/puzzle-pack-2-795-assets) | `Puzzle Pack II.zip` | Cuentas, Burbujas, Rompecabezas, Laberinto, Hanói |
| Letter Tiles | 2D | [OGA](https://opengameart.org/content/letter-tiles) | `assets_letterTiles_0.zip` | Traza letras, Arma la palabra |
| Robot Pack | 2D | [OGA](https://opengameart.org/content/robot-pack) | `Robot pack.zip` | Programa a tu amigo (decorado) |
| Map Pack | 2D | [OGA](https://opengameart.org/content/map-pack-180-assets) | `mapPack.zip` | Mapas: marcadores, brújula |
| Sports Pack | 2D | [OGA](https://opengameart.org/content/sports-pack-350) | `kenney_sportsPack.zip` | Ordenar (pelotas y juguetes) |
| Splat Pack | 2D | [OGA](https://opengameart.org/content/splat-pack) | `kenney_splatpack.zip` | Pintar y Mezcla colores (manchas de pintura) |
| Particle Pack | 2D | [OGA](https://opengameart.org/content/particle-pack-80-sprites) | `kenney_particlePack.zip` | Destellos y estrellas de recompensa |
| Emotes Pack | 2D | [OGA](https://opengameart.org/content/emotes-pack) | `kenney_emotesPack.zip` | Globitos de emoción del animalito |
| Medals | 2D | [OGA](https://opengameart.org/content/medals-2) | `kenneyMedals.zip` | Pantalla de subir de nivel |
| Game Icons | 2D (íconos) | [OGA](https://opengameart.org/content/game-icons) | `Kenney_gameIcons.zip` | Íconos de las barras: play, pausa, grabar, borrar, sonido |
| Board Game Icons | 2D (íconos) | [OGA](https://opengameart.org/content/board-game-icons) | `kenney_board-game-icons.zip` | Íconos: reloj de arena, matraz, dados, libro |
| Generic Items | 2D | [OGA](https://opengameart.org/content/generic-items) | `kenney_genericItems_updatedCross.zip` | Reserva (objetos sueltos) |
| Toon Characters 1 | 2D | [OGA](https://opengameart.org/content/toon-characters-1) | `kenney_toonCharacters1.zip` | Reserva (Mi cuerpo, cuentos) |
| UI Pack | 2D | [OGA](https://opengameart.org/content/ui-pack) | `kenney_ui-pack.zip` | Reserva; la interfaz sigue con el sistema CSS propio |

Las URL exactas de cada `.zip` están en `scripts/kenney-fuentes.json` (se crea en la fase K), que usa el script de importación.

## Lo que Kenney no tiene

Para estos casos se siguen usando las ilustraciones SVG propias del mismo estilo:

- **Instrumentos musicales** (piano, guitarra, flauta, violín, batería, xilófono, tambora y güira).
- **Animales que faltan:** oveja y gato de la granja; pulpo, calamar, cangrejo, langosta, tortuga, delfín, tiburón y medusa del acuario.
- **Flores del Caribe y frutas:** girasol, tulipán, rosa, cayena, habichuela, mango, plátano.
- **Objetos dominicanos:** funda, güira, tambora.
- **Reloj, cuerpo humano y mapa de la isla:** se mantienen como SVG propios.
- **Animalito del niño:** `creature()`, porque se personaliza con color y ropa.

## Archivos en uso

<!-- Sección generada por scripts/kenney.mjs (npm run kenney) desde scripts/kenney-manifiesto.json -->
178 piezas · 749 KB en `public/kenney/`.

| Pieza en Semillita | Paquete de Kenney | Archivo original | Cómo se usa |
| --- | --- | --- | --- |
| `vaca` | Animal Pack Redux | `PNG/Round (outline)/cow.png` | PNG |
| `cerdo` | Animal Pack Redux | `PNG/Round (outline)/pig.png` | PNG |
| `gallina` | Animal Pack Redux | `PNG/Round (outline)/chicken.png` | PNG |
| `pato` | Animal Pack Redux | `PNG/Round (outline)/duck.png` | PNG |
| `caballo` | Animal Pack Redux | `PNG/Round (outline)/horse.png` | PNG |
| `chivo` | Animal Pack Redux | `PNG/Round (outline)/goat.png` | PNG |
| `perro` | Animal Pack Redux | `PNG/Round (outline)/dog.png` | PNG |
| `conejo` | Animal Pack Redux | `PNG/Round (outline)/rabbit.png` | PNG |
| `oso` | Animal Pack Redux | `PNG/Round (outline)/bear.png` | PNG |
| `mono` | Animal Pack Redux | `PNG/Round (outline)/monkey.png` | PNG |
| `buho` | Animal Pack Redux | `PNG/Round (outline)/owl.png` | PNG |
| `rana` | Animal Pack Redux | `PNG/Round (outline)/frog.png` | PNG |
| `panda` | Animal Pack Redux | `PNG/Round (outline)/panda.png` | PNG |
| `loro` | Animal Pack Redux | `PNG/Round (outline)/parrot.png` | PNG |
| `elefante` | Animal Pack Redux | `PNG/Round (outline)/elephant.png` | PNG |
| `jirafa` | Animal Pack Redux | `PNG/Round (outline)/giraffe.png` | PNG |
| `pinguino` | Animal Pack Redux | `PNG/Round (outline)/penguin.png` | PNG |
| `morsa` | Animal Pack Redux | `PNG/Round (outline)/walrus.png` | PNG |
| `narval` | Animal Pack Redux | `PNG/Round (outline)/narwhal.png` | PNG |
| `ballena` | Animal Pack Redux | `PNG/Round (outline)/whale.png` | PNG |
| `pez` | Fish Pack 2.0 | `Vector/fish_blue_outline.svg` | vector |
| `pez_tropical` | Fish Pack 2.0 | `Vector/fish_orange_outline.svg` | vector |
| `pez_rosa` | Fish Pack 2.0 | `Vector/fish_pink_outline.svg` | vector |
| `pez_verde` | Fish Pack 2.0 | `Vector/fish_green_outline.svg` | vector |
| `pez_rojo` | Fish Pack 2.0 | `Vector/fish_red_outline.svg` | vector |
| `alga` | Fish Pack 2.0 | `Vector/seaweed_green_a_outline.svg` | vector |
| `coral` | Fish Pack 2.0 | `Vector/seaweed_pink_a_outline.svg` | vector |
| `roca` | Fish Pack 2.0 | `Vector/rock_a_outline.svg` | vector |
| `burbuja` | Fish Pack 2.0 | `Vector/bubble_a.svg` | vector |
| `pan` | Food Kit | `Models/GLB format/loaf.glb` | modelo 3D renderizado |
| `huevo` | Food Kit | `Models/GLB format/egg.glb` | modelo 3D renderizado |
| `guineo` | Food Kit | `Models/GLB format/banana.glb` | modelo 3D renderizado |
| `leche` | Food Kit | `Models/GLB format/carton.glb` | modelo 3D renderizado |
| `jugo` | Food Kit | `Models/GLB format/carton-small.glb` | modelo 3D renderizado |
| `queso` | Food Kit | `Models/GLB format/cheese.glb` | modelo 3D renderizado |
| `chocolate` | Food Kit | `Models/GLB format/chocolate.glb` | modelo 3D renderizado |
| `aguacate` | Food Kit | `Models/GLB format/advocado-half.glb` | modelo 3D renderizado |
| `dulce` | Food Kit | `Models/GLB format/lollypop.glb` | modelo 3D renderizado |
| `limon` | Food Kit | `Models/GLB format/lemon.glb` | modelo 3D renderizado |
| `refresco` | Food Kit | `Models/GLB format/soda.glb` | modelo 3D renderizado |
| `funda` | Food Kit | `Models/GLB format/bag.glb` | modelo 3D renderizado |
| `tomate` | Food Kit | `Models/GLB format/tomato.glb` | modelo 3D renderizado |
| `maiz` | Food Kit | `Models/GLB format/corn.glb` | modelo 3D renderizado |
| `fresa` | Food Kit | `Models/GLB format/strawberry.glb` | modelo 3D renderizado |
| `zanahoria` | Food Kit | `Models/GLB format/carrot.glb` | modelo 3D renderizado |
| `sandia` | Food Kit | `Models/GLB format/watermelon.glb` | modelo 3D renderizado |
| `manzana` | Food Kit | `Models/GLB format/apple.glb` | modelo 3D renderizado |
| `pera` | Food Kit | `Models/GLB format/pear.glb` | modelo 3D renderizado |
| `uvas` | Food Kit | `Models/GLB format/grapes.glb` | modelo 3D renderizado |
| `cerezas` | Food Kit | `Models/GLB format/cherries.glb` | modelo 3D renderizado |
| `naranja` | Food Kit | `Models/GLB format/orange.glb` | modelo 3D renderizado |
| `pina` | Food Kit | `Models/GLB format/pineapple.glb` | modelo 3D renderizado |
| `pizza` | Food Kit | `Models/GLB format/pizza.glb` | modelo 3D renderizado |
| `caja` | Mini Shop 2.1 | `Models/GLB format/cash-register.glb` | modelo 3D renderizado |
| `canasta` | Mini Shop 2.1 | `Models/GLB format/shopping-basket.glb` | modelo 3D renderizado |
| `puesto_frutas` | Mini Shop 2.1 | `Models/GLB format/display-fruit.glb` | modelo 3D renderizado |
| `puesto_pan` | Mini Shop 2.1 | `Models/GLB format/display-bread.glb` | modelo 3D renderizado |
| `brote` | Nature Kit 2.1 | `Models/GLTF format/crops_leafsStageA.glb` | modelo 3D renderizado |
| `planta` | Nature Kit 2.1 | `Models/GLTF format/crops_leafsStageB.glb` | modelo 3D renderizado |
| `arbusto` | Nature Kit 2.1 | `Models/GLTF format/plant_bush.glb` | modelo 3D renderizado |
| `arbol` | Nature Kit 2.1 | `Models/GLTF format/tree_default.glb` | modelo 3D renderizado |
| `palmera` | Nature Kit 2.1 | `Models/GLTF format/tree_palmShort.glb` | modelo 3D renderizado |
| `flor_roja` | Nature Kit 2.1 | `Models/GLTF format/flower_redA.glb` | modelo 3D renderizado |
| `flor_amarilla` | Nature Kit 2.1 | `Models/GLTF format/flower_yellowA.glb` | modelo 3D renderizado |
| `flor_morada` | Nature Kit 2.1 | `Models/GLTF format/flower_purpleA.glb` | modelo 3D renderizado |
| `maiz_a` | Nature Kit 2.1 | `Models/GLTF format/crops_cornStageA.glb` | modelo 3D renderizado |
| `maiz_b` | Nature Kit 2.1 | `Models/GLTF format/crops_cornStageB.glb` | modelo 3D renderizado |
| `maiz_c` | Nature Kit 2.1 | `Models/GLTF format/crops_cornStageC.glb` | modelo 3D renderizado |
| `maiz_d` | Nature Kit 2.1 | `Models/GLTF format/crops_cornStageD.glb` | modelo 3D renderizado |
| `mata_zanahoria` | Nature Kit 2.1 | `Models/GLTF format/crop_carrot.glb` | modelo 3D renderizado |
| `calabaza` | Nature Kit 2.1 | `Models/GLTF format/crop_pumpkin.glb` | modelo 3D renderizado |
| `melon` | Nature Kit 2.1 | `Models/GLTF format/crop_melon.glb` | modelo 3D renderizado |
| `cliente_gato` | Cube Pets | `Models/GLB format/animal-cat.glb` | modelo 3D renderizado |
| `cliente_perro` | Cube Pets | `Models/GLB format/animal-dog.glb` | modelo 3D renderizado |
| `cliente_conejo` | Cube Pets | `Models/GLB format/animal-bunny.glb` | modelo 3D renderizado |
| `cliente_pollito` | Cube Pets | `Models/GLB format/animal-chick.glb` | modelo 3D renderizado |
| `cliente_vaca` | Cube Pets | `Models/GLB format/animal-cow.glb` | modelo 3D renderizado |
| `cliente_cerdo` | Cube Pets | `Models/GLB format/animal-pig.glb` | modelo 3D renderizado |
| `cliente_leon` | Cube Pets | `Models/GLB format/animal-lion.glb` | modelo 3D renderizado |
| `cliente_mono` | Cube Pets | `Models/GLB format/animal-monkey.glb` | modelo 3D renderizado |
| `cliente_tigre` | Cube Pets | `Models/GLB format/animal-tiger.glb` | modelo 3D renderizado |
| `cliente_jirafa` | Cube Pets | `Models/GLB format/animal-giraffe.glb` | modelo 3D renderizado |
| `cliente_elefante` | Cube Pets | `Models/GLB format/animal-elephant.glb` | modelo 3D renderizado |
| `cliente_loro` | Cube Pets | `Models/GLB format/animal-parrot.glb` | modelo 3D renderizado |
| `kic_play` | Game Icons | `PNG/Black/2x/right.png` | PNG |
| `kic_pausa` | Game Icons | `PNG/Black/2x/pause.png` | PNG |
| `kic_parar` | Game Icons | `PNG/Black/2x/stop.png` | PNG |
| `kic_borrar` | Game Icons | `PNG/Black/2x/trashcan.png` | PNG |
| `kic_deshacer` | Game Icons | `PNG/Black/2x/return.png` | PNG |
| `kic_sonido` | Game Icons | `PNG/Black/2x/audioOn.png` | PNG |
| `kic_silencio` | Game Icons | `PNG/Black/2x/audioOff.png` | PNG |
| `kic_inicio` | Game Icons | `PNG/Black/2x/home.png` | PNG |
| `kic_info` | Game Icons | `PNG/Black/2x/information.png` | PNG |
| `kic_estrella` | Game Icons | `PNG/Black/2x/star.png` | PNG |
| `kic_ajustes` | Game Icons | `PNG/Black/2x/gear.png` | PNG |
| `kic_ok` | Game Icons | `PNG/Black/2x/checkmark.png` | PNG |
| `kic_no` | Game Icons | `PNG/Black/2x/cross.png` | PNG |
| `kic_mas` | Game Icons | `PNG/Black/2x/plus.png` | PNG |
| `kic_menos` | Game Icons | `PNG/Black/2x/minus.png` | PNG |
| `kic_musica` | Game Icons | `PNG/Black/2x/musicOn.png` | PNG |
| `kic_pregunta` | Game Icons | `PNG/Black/2x/question.png` | PNG |
| `kic_siguiente` | Game Icons | `PNG/Black/2x/next.png` | PNG |
| `kic_anterior` | Game Icons | `PNG/Black/2x/previous.png` | PNG |
| `kic_izq` | Game Icons | `PNG/Black/2x/left.png` | PNG |
| `kic_der` | Game Icons | `PNG/Black/2x/right.png` | PNG |
| `kic_arriba` | Game Icons | `PNG/Black/2x/up.png` | PNG |
| `kic_abajo` | Game Icons | `PNG/Black/2x/down.png` | PNG |
| `kic_lupa` | Game Icons | `PNG/Black/2x/zoom.png` | PNG |
| `sol_k` | Background Elements Redux | `PNG/Default/sun.png` | PNG |
| `luna` | Background Elements Redux | `PNG/Default/moon.png` | PNG |
| `nube1` | Background Elements Redux | `PNG/Default/cloud1.png` | PNG |
| `nube2` | Background Elements Redux | `PNG/Default/cloud3.png` | PNG |
| `nube3` | Background Elements Redux | `PNG/Default/cloud5.png` | PNG |
| `casa` | Background Elements Redux | `PNG/Default/house1.png` | PNG |
| `casa_peq` | Background Elements Redux | `PNG/Default/houseSmall1.png` | PNG |
| `arbol_fondo` | Background Elements Redux | `PNG/Default/tree.png` | PNG |
| `arbol_peq` | Background Elements Redux | `PNG/Default/treeSmall_green1.png` | PNG |
| `pino` | Background Elements Redux | `PNG/Default/treePine.png` | PNG |
| `palmera_fondo` | Background Elements Redux | `PNG/Default/treePalm.png` | PNG |
| `arbusto_fondo` | Background Elements Redux | `PNG/Default/bush1.png` | PNG |
| `arbusto_fondo2` | Background Elements Redux | `PNG/Default/bushAlt1.png` | PNG |
| `cerca` | Background Elements Redux | `PNG/Default/fence.png` | PNG |
| `arena` | Fish Pack 2.0 | `Vector/terrain_sand_top_a.svg` | vector |
| `arena_fondo` | Fish Pack 2.0 | `Vector/terrain_sand_a.svg` | vector |
| `alga_fondo1` | Fish Pack 2.0 | `Vector/background_seaweed_a.svg` | vector |
| `alga_fondo2` | Fish Pack 2.0 | `Vector/background_seaweed_c.svg` | vector |
| `alga_fondo3` | Fish Pack 2.0 | `Vector/background_seaweed_e.svg` | vector |
| `roca_fondo` | Fish Pack 2.0 | `Vector/background_rock_a.svg` | vector |
| `alga_hierba` | Fish Pack 2.0 | `Vector/seaweed_grass_a_outline.svg` | vector |
| `alga2` | Fish Pack 2.0 | `Vector/seaweed_green_c_outline.svg` | vector |
| `estante_cajas` | Mini Shop 2.1 | `Models/GLB format/shelf-boxes.glb` | modelo 3D renderizado |
| `estante_fundas` | Mini Shop 2.1 | `Models/GLB format/shelf-bags.glb` | modelo 3D renderizado |
| `nevera` | Mini Shop 2.1 | `Models/GLB format/freezer.glb` | modelo 3D renderizado |
| `puesto_flores` | Mini Shop 2.1 | `Models/GLB format/display-flowers.glb` | modelo 3D renderizado |
| `estrella_oro` | Physics Assets | `PNG/Other/starGold.png` | PNG |
| `estrella_plata` | Physics Assets | `PNG/Other/starSilver.png` | PNG |
| `estrella_bronce` | Physics Assets | `PNG/Other/starBronze.png` | PNG |
| `moneda_oro` | Physics Assets | `PNG/Other/coinGold.png` | PNG |
| `gema_azul` | Platformer Pack Redux | `PNG/Items/gemBlue.png` | PNG |
| `gema_roja` | Platformer Pack Redux | `PNG/Items/gemRed.png` | PNG |
| `bandera` | Platformer Pack Redux | `PNG/Items/flagRed1.png` | PNG |
| `estrella` | Platformer Pack Redux | `PNG/Items/star.png` | PNG |
| `medalla_1` | Medals | `PNG/flatshadow_medal1.png` | PNG |
| `medalla_2` | Medals | `PNG/flatshadow_medal2.png` | PNG |
| `medalla_3` | Medals | `PNG/flatshadow_medal3.png` | PNG |
| `ladrillo` | Toy Brick Pack | `PNG/Default/Red/brick_medium_4.png` | PNG |
| `ladrillo_azul` | Toy Brick Pack | `PNG/Default/Blue/brick_medium_2.png` | PNG |
| `ladrillo_amarillo` | Toy Brick Pack | `PNG/Default/Yellow/brick_medium_2.png` | PNG |
| `ladrillo_verde` | Toy Brick Pack | `PNG/Default/Green/brick_high_2.png` | PNG |
| `letra_a` | Letter Tiles | `PNG/Wood/letter_A.png` | PNG |
| `bola_azul` | Puzzle Pack 2 | `PNG/Balls/Blue/ballBlue_01.png` | PNG |
| `bola_amarilla` | Puzzle Pack 2 | `PNG/Balls/Yellow/ballYellow_01.png` | PNG |
| `robot` | Robot Pack | `PNG/Side view/robot_blueBody.png` | PNG |
| `figura` | Shape Characters | `PNG/Default/purple_body_squircle.png` | PNG |
| `figura_circulo` | Shape Characters | `PNG/Default/red_body_circle.png` | PNG |
| `figura_cuadrado` | Shape Characters | `PNG/Default/blue_body_square.png` | PNG |
| `figura_rombo` | Shape Characters | `PNG/Default/green_body_rhombus.png` | PNG |
| `kic_mancha1` | Splat Pack | `PNG/Default (256px)/splat00.png` | PNG |
| `kic_mancha2` | Splat Pack | `PNG/Default (256px)/splat03.png` | PNG |
| `kic_mancha3` | Splat Pack | `PNG/Default (256px)/splat07.png` | PNG |
| `hongo` | Food Kit | `Models/GLB format/mushroom.glb` | modelo 3D renderizado |
| `aji` | Food Kit | `Models/GLB format/paprika-slice.glb` | modelo 3D renderizado |
| `tomate_rodaja` | Food Kit | `Models/GLB format/tomato-slice.glb` | modelo 3D renderizado |
| `queso_lonja` | Food Kit | `Models/GLB format/cheese-cut.glb` | modelo 3D renderizado |
| `salsa` | Food Kit | `Models/GLB format/bottle-ketchup.glb` | modelo 3D renderizado |
| `brocoli` | Food Kit | `Models/GLB format/broccoli.glb` | modelo 3D renderizado |
| `galleta` | Food Kit | `Models/GLB format/cookie.glb` | modelo 3D renderizado |
| `miel` | Food Kit | `Models/GLB format/honey.glb` | modelo 3D renderizado |
| `cafe` | Food Kit | `Models/GLB format/cup-coffee.glb` | modelo 3D renderizado |
| `cuchara` | Food Kit | `Models/GLB format/utensil-spoon.glb` | modelo 3D renderizado |
| `madera` | Nature Kit 2.1 | `Models/GLTF format/log.glb` | modelo 3D renderizado |
| `piedra` | Nature Kit 2.1 | `Models/GLTF format/rock_smallA.glb` | modelo 3D renderizado |
| `pollito` | Animal Pack Redux | `PNG/Round (outline)/chick.png` | PNG |
| `serpiente` | Animal Pack Redux | `PNG/Round (outline)/snake.png` | PNG |
| `cocodrilo` | Animal Pack Redux | `PNG/Round (outline)/crocodile.png` | PNG |
| `pelota` | Sports Pack | `PNG/Equipment/ball_soccer1.png` | PNG |
| `balon` | Sports Pack | `PNG/Equipment/ball_basket1.png` | PNG |
| `cara_a` | Shape Characters | `PNG/Default/face_a.png` | PNG |

## Mapa de la República Dominicana

- **Fuente:** [MapSVG · Dominican Republic](https://mapsvg.com/maps/dominican-republic/), archivo `dominican-republic.svg` (32 provincias, geo-calibrado). Licencia CC0 1.0: uso personal y comercial, sin atribución obligatoria. Descargado el 2026-11-10.
- **Dónde vive:** el original va en `vendor/mapsvg/` (fuera de git). `npm run mapa` (`scripts/mapa-rd.mjs`) lo reduce a un lienzo de 400 de ancho, simplifica los contornos y genera `public/js/15-mapa-rd.js`.
- **Cambios propios:** nombres oficiales actuales (Elías Piña, Bahoruco), región y capital de cada provincia, colores pastel por región y ubicación de los lugares del juego. La franja de Haití, el lago Enriquillo, las montañas y el mapa del mundo son dibujos propios simplificados.

## Mapa del mundo

- **Fuente:** [MapSVG · World](https://mapsvg.com/maps/world/), archivo `world.svg` (256 países, geo-calibrado, Mercator). Licencia CC0 1.0. Descargado el 2026-11-10; el original va en `vendor/mapsvg/` (fuera de git).
- **Cambios propios:** `scripts/mapa-mundo.mjs` agrupa los países en 6 continentes, parte Rusia en los Urales (60° E), pasa todo a la proyección Equal Earth (tamaños reales), simplifica los contornos y quita las islas diminutas. La Antártida no viene en el archivo: es una franja dibujada a mano.

## Piezas de paisaje (entorno)

- **Fuente:** «Background Elements» de Kenney, archivo `kenney_backgroundElements.zip` descargado de [OpenGameArt](https://opengameart.org/content/background-elements) el 2026-11-10. Licencia CC0 1.0 (ver `License.txt` del paquete). Es un paquete **2D vectorial**; se descomprime en `vendor/oga/be/` (fuera de git).
- **Qué se usa:** 15 formas de `Vector/bgElements_elements.svg` (pinos, abetos, árboles, arbusto, casas, cerca, montañas, nube).
- **Cambios propios:** `scripts/entorno.mjs` las recolorea a tonos pastel y las normaliza; `ent()` en `12-estilo-plano.js` les pone el contorno del estilo plano. Se usan en las escenas del jardín, la granja, el tiempo y los bloques.
- **Fondo marino:** 16 formas vectoriales de «Fish Pack» de Kenney ([OpenGameArt](https://opengameart.org/content/fish-pack-0), CC0; el mismo `fish-pack-0.zip` de la tabla de abajo, carpeta `Vector/`, descomprimida en `vendor/kenney/fish/`): algas verdes y rosadas, corales, pasto marino, rocas y siluetas de fondo. Se usan en la escena del acuario, recoloreadas y con contorno plano igual que las de tierra.
- **Juego de plataformas:** 20 formas vectoriales de «Platformer Pack Redux» de Kenney ([OpenGameArt](https://opengameart.org/content/platformer-pack-redux-360-assets), CC0; `platformer-pack-redux-360-assets.zip`, archivo `Vector/vector_tiles.svg`, descomprimido en `vendor/kenney/plat/`): suelo con pasto, plataforma, caja, resorte, hongo, arbusto, pasto, roca, cerca, letrero, nube, estrella y otras. Los degradados se pasan a color plano y todo se recolorea a pastel. Del mismo paquete, archivo `Vector/vector_enemies.svg`, salen los obstáculos: gusano, caracol y abeja; las espinas vienen de `vector_tiles.svg`. Se usan en «El camino de la semilla» (`public/js/18-plataformas.js`). Se prefirió este paquete al «Pixel Platformer» porque es vectorial y se puede recolorear al estilo plano; el otro es pixel art.
- **También revisado y no usado:** «Background Elements Redux» de Kenney (CC0; sus árboles solo vienen en PNG), «Flat Game BG» de OpenGameArt (CC0; colores muy fuertes), itch.io con filtro CC0 (casi todo es pixel art o isométrico).

## Sonidos de animales

Grabaciones de [Freesound](https://freesound.org), todas con licencia **CC0 1.0** (se buscó con el filtro «Creative Commons 0»). Son las vistas previas en MP3 de alta calidad, descargadas el 2026-11-10 a `public/sonidos/`. No piden atribución; se anota el autor por cortesía y para poder reemplazarlas. Se usan en «Granja de sonidos».

| Archivo | Sonido en Freesound | Autor | Duración |
| --- | --- | --- | --- |
| `vaca.mp3` | [Cow - Moo 3](https://freesound.org/s/233128/) | JarredGibb | 2,1 s |
| `cerdo.mp3` | [Pig - Multiple Snorts 2](https://freesound.org/s/233183/) | JarredGibb | 1,7 s |
| `gallina.mp3` | [Chicken clucking 3](https://freesound.org/s/668803/) | MBPL | 1,0 s |
| `oveja.mp3` | [Ewe baa](https://freesound.org/s/677221/) | satoristudios3 | 1,3 s |
| `caballo.mp3` | [Renill de cavall / Horse Neigh](https://freesound.org/s/826753/) | Salsero_classic | 2,1 s |
| `pato.mp3` | [Duck quacking](https://freesound.org/s/558858/) | DigPro120 | 1,8 s |
| `perro.mp3` | [single bark - small to medium dog](https://freesound.org/s/630648/) | haulaway | 1,4 s |
| `gato.mp3` | [cat meow](https://freesound.org/s/110011/) | tuberatanka | 1,5 s |
| `chivo.mp3` | [Nigerian Dwarf Buck Goat](https://freesound.org/s/677220/) | satoristudios3 | 1,4 s |

## Melodías

| Melodía | Dónde | Licencia |
| --- | --- | --- |
| «Noche de paz» (Franz Xaver Gruber, 1818) | «Arbolito de Navidad», tocada nota por nota con el sintetizador de la app (`23-temporadas-plan-copia.js`) | Dominio público |
