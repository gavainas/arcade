#!/usr/bin/env node
/*
  Genera las miniaturas del catálogo en thumbs/<id>.jpg.

  Abre cada juego en un Chromium headless, intenta entrar al gameplay
  (clickea el botón de inicio si lo hay), espera a que la pantalla tenga
  algo interesante y saca la foto.

  Uso:
    node tools/thumbs.js            # sólo los que faltan
    node tools/thumbs.js --force    # regenera todos
    node tools/thumbs.js torre 2048-neon   # sólo esos ids
*/
"use strict";

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const OUT_DIR = path.join(ROOT, "thumbs");

// Ancho angosto a propósito: los juegos son mobile-first (max-width ~460-560px),
// así que a 480px el contenido ocupa toda la tarjeta en vez de flotar en el medio.
const VIEWPORT = { width: 480, height: 400 };
const SCALE = 1.5;

/*
  Ajustes por juego. `steps` es una secuencia de clicks:
    "selector"              -> clickea ese elemento del DOM
    { canvas: [fx, fy] }    -> clickea el canvas en esa fracción (0-1) de su caja,
                               para menús que se dibujan adentro del canvas
    { drag: [[fx, fy], …] } -> arrastra por el canvas pasando por esos puntos
    { key: "ArrowUp" }      -> aprieta esa tecla (para mover al jugador antes de la foto)
    []                      -> no clickear nada: se captura la portada
*/
const OVERRIDES = {
  // El primer click saltea el cartel; se cava una zanja (al llenarse, el balde se elige solo), se vuelca el muro y ENTER llama la ola.
  "castillo-neon": { steps: ["#btnStart", { canvas: [0.5, 0.004] }, { drag: [[0.3, 0.5], [0.4, 0.57], [0.5, 0.59], [0.6, 0.57], [0.7, 0.5], [0.6, 0.57], [0.5, 0.59], [0.4, 0.57], [0.3, 0.5]] }, { drag: [[0.36, 0.46], [0.43, 0.51], [0.5, 0.53], [0.57, 0.51], [0.64, 0.46], [0.57, 0.51], [0.5, 0.53], [0.43, 0.51], [0.36, 0.46]] }, { key: "Enter" }], wait: 2100 },
  // Se espera arriba del trampolín, con la pileta y la parábola a la vista.
  "clavados-neon": { steps: ["#btnStart", { canvas: [0.5, 0.45] }, { key: "ArrowUp" }, { key: "ArrowUp" }, { key: "ArrowUp" }], wait: 900 },
  // El primer click saltea el cartel; cada toque sirve un chorrito, así quedan las dos copas a medio llenar.
  "brindis-neon": { steps: ["#btnStart", { canvas: [0.34, 0.5] }, { key: "F2" }, { key: "F2" }, { key: "F2" }, { canvas: [0.66, 0.45] }, { canvas: [0.66, 0.45] }, { canvas: [0.66, 0.45] }, { canvas: [0.34, 0.45] }, { canvas: [0.34, 0.45] }], wait: 1 },
  // Los dos clicks (durante el semáforo, no hacen nada) centran la pista en pantalla; se espera a que larguen los rivales.
  "pista-neon": { steps: ["#btnStart", { canvas: [0.5, 0.004] }, { canvas: [0.5, 0.5] }], wait: 5000 },
  // El primer click saltea el cartel de la sala, el segundo manda a caminar; se rebobina para que aparezca un clon y se vuelve a caminar.
  "clones-neon": { steps: ["#btnStart", { canvas: [0.5, 0.5] }, { canvas: [0.5, 0.62] }, { key: "F2" }, { key: "F2" }, { key: "F2" }, { key: "Space" }, { key: "F2" }, { key: "F2" }, { key: "F2" }, { canvas: [0.4, 0.45] }], wait: 700 },
  // Click en el panel de arriba (no hace nada) para que Playwright scrollee al tope; se espera a que pase el cartel y entre el primer auto.
  "valet-neon": { steps: ["#btnStart", { canvas: [0.5, 0.004] }], wait: 3900 },
  // El click cae durante el cartel del circuito y hace que Playwright scrollee al medio de la pista; se espera a que pase el cartel y la moto quede en la largada.
  "motocross-neon": { steps: ["#btnStart", { canvas: [0.7, 0.5] }], wait: 2600 },
  // Click durante el cartel para que Playwright scrollee al medio de la mesa; después del saque pateamos una vez para que haya acción.
  "metegol-neon": { steps: ["#btnStart", { canvas: [0.5, 0.5] }], wait: 3300 },
  // Click durante el cartel para que Playwright scrollee al campo; se espera a que los duendes lleguen a sus fuertes y se tira una bola.
  "nieve-neon": { steps: ["#btnStart", { canvas: [0.5, 0.12] }, { canvas: [0.5, 0.53] }], wait: 4900 },
  // Click cerca del tope del canvas durante el cartel (no suelta nada) para que Playwright scrollee; después soltamos dos regalos con el teclado cuando ya hay chimeneas en pantalla.
  "trineo-neon": { steps: ["#btnStart", { canvas: [0.5, 0.45] }, { key: "F2" }, { key: "F2" }, { key: "F2" }, { key: "F2" }, { key: "F2" }, { key: "F2" }, { key: "F2" }, { key: "F2" }, { key: "F2" }, { key: "F2" }, { key: " " }, { key: " " }], wait: 250 },
  // Los primeros toques caen durante el cartel de la obra (no mueven la grúa) y hacen que Playwright scrollee; después los clicks mandan el carro de lado a lado para que la bola pegue.
  "demolicion-neon": { steps: ["#btnStart", { canvas: [0.5, 0.7] }, { canvas: [0.5, 0.7] }, { canvas: [0.5, 0.7] }, { canvas: [0.5, 0.7] }, { canvas: [0.5, 0.7] }, { canvas: [0.5, 0.7] }, { canvas: [0.12, 0.72] }, { canvas: [0.12, 0.72] }, { canvas: [0.93, 0.74] }], wait: 1250 },
  // Toque en el medio del canvas durante el cartel del pedido (no toca la arcilla) para que Playwright scrollee al torno.
  "alfarero-neon": { steps: ["#btnStart", { canvas: [0.5, 0.5] }], wait: 2300 },
  // Toque corto en el medio del canvas (apenas levanta la tabla) para que Playwright scrollee hasta la ola; la foto sale con la pared, el tubo y el surfista bajando.
  "surf-neon": { steps: ["#btnStart", { canvas: [0.5, 0.42] }], wait: 1750 },
  // Click del mouse arriba del canvas (durante el cartel del safari no dispara) para que Playwright scrollee al tope; esperamos a que pase el cartel y se vean los encargos, el visor y el obturador.
  "safari-neon": { steps: ["#btnStart", { canvas: [0.62, 0.004] }], wait: 3200 },
  // Toque arriba del canvas (mueve un instante al paracaidista) para que Playwright scrollee al tope; esperamos a que pase el cartel del salto y se vean aros, nubes y el altímetro.
  "paracaidas-neon": { steps: ["#btnStart", { canvas: [0.5, 0.004] }], wait: 3500 },
  // Toque sobre la plataforma (en la ronda 1 no hay mixtos, así que no hace nada) para que Playwright scrollee al medio del canvas y se vean la cinta y los tachos; esperamos a que pase el cartel de la ronda y la cinta traiga los primeros residuos a la plataforma.
  "reciclaje-neon": { steps: ["#btnStart", { canvas: [0.5, 0.48] }], wait: 6500 },
  // Toque arriba del canvas (arrastre de un instante, casi no mueve la bici) para que Playwright scrollee al tope y la miniatura muestre la avenida con casas, buzones prendidos y la bici.
  "cartero-neon": { steps: ["#btnStart", { canvas: [0.5, 0.004] }], wait: 1600 },
  // Trepamos unas presas con el teclado (flecha arriba) y tocamos el borde derecho del canvas (ahí no hay presas) para que Playwright scrollee hasta él y la miniatura lo muestre colgado entre presas de colores.
  "escalada-neon": { steps: ["#btnStart", { key: "ArrowUp" }, { key: "ArrowUp" }, { key: "ArrowUp" }, { canvas: [0.985, 0.5] }], wait: 1300 },
  // El toque en el canvas cae durante el cartel de la ronda (no mueve a Prisma) y sólo hace que Playwright scrollee al tope (barra de OBJETIVO y la punta de la pirámide); esperamos a que caiga el primer enemigo.
  "piramide-neon": { steps: ["#btnStart", { canvas: [0.5, 0.004] }], wait: 3400 },
  // Toque arriba del canvas (va a la barra de arriba) para que Playwright scrollee al tope; esperamos a que pase el cartel de la ronda y entren los primeros clientes.
  "barra-neon": { steps: ["#btnStart", { canvas: [0.5, 0.004] }], wait: 7000 },
  // Entramos a la figura 1 (Triángulo, con guía) desde el menú de figuras: la miniatura muestra el HUD y la silueta de luz.
  "tangram-neon": { steps: ["#btnStart", "#grid .lvl"], wait: 1200 },
  // Entramos al nivel 1 desde el menú de niveles; el toque en el medio del canvas (no corta nada) hace que Playwright scrollee hasta el orbe colgando, las estrellas y el portal.
  "hilos-neon": { steps: ["#btnStart", "#gridA .lvl", { canvas: [0.5, 0.6] }], wait: 1200 },
  // Toque corto en el medio del canvas (no corta nada: hace falta deslizar 30 px) para que Playwright scrollee hasta la figura.
  "mitad-neon": { steps: ["#btnStart", { canvas: [0.5, 0.45] }], wait: 1200 },
  // Toque en el tablero (no hace nada en el juego) para que Playwright scrollee hasta el medio y la miniatura muestre el tablero con escombros y la bandeja de piezas.
  "encastre-neon": { steps: ["#btnStart", { canvas: [0.5, 0.55] }], wait: 1200 },
  // Toque arriba del canvas para que Playwright scrollee al tope y, pasada la presentación del rival, la miniatura muestre el ring con el rival cargando un golpe.
  "boxeo-neon": { steps: ["#btnStart", { canvas: [0.5, 0.004] }], wait: 5200 },
  // Pintamos un par de países (toque arriba del canvas) para que Playwright scrollee al tope y la miniatura muestre el mapa con colores y fronteras.
  "mapa-neon": { steps: ["#btnStart", { canvas: [0.25, 0.01] }, { canvas: [0.75, 0.01] }], wait: 2600 },
  // Toque por debajo del núcleo para que Playwright scrollee hasta el vórtice y la miniatura muestre el núcleo con la nave y los anillos (el toque cae en la mitad derecha y gira la nave un poquito).
  "vortice-neon": { steps: ["#btnStart", { canvas: [0.5, 0.36] }], wait: 3200 },
  // Toque arriba del canvas apenas arranca (el primer cohete sale a los 2,2 s, así que no detona nada) para que Playwright scrollee al tope y la miniatura agarre la salva de apertura del show.
  "fuegos-neon": { steps: ["#btnStart", { canvas: [0.9, 0.004] }], wait: 600 },
  // Toque arriba del canvas (fila de pistas) para que Playwright scrollee al tope y se vea el tablero entero.
  "kakuro-neon": { steps: ["#btnStart", { canvas: [0.5, 0.004] }], wait: 1500 },
  // Toque arriba del canvas para que Playwright scrollee al tope; también da vuelta la gravedad y el cubo queda en el techo.
  "gravedad-neon": { steps: ["#btnStart", { canvas: [0.5, 0.004] }], wait: 6500 },
  // Toque arriba del canvas para que Playwright scrollee al tope y se vean el mar, las rocas y los barcos.
  "faro-neon": { steps: ["#btnStart", { canvas: [0.35, 0.004] }], wait: 9000 },
  // Un toque en el borde de arriba del canvas para que Playwright scrollee al tope y la miniatura muestre el archipiélago entero.
  "islas-neon": { steps: ["#btnStart", { canvas: [0.5, 0.004] }], wait: 1500 },
  "laser-neon": { steps: [".lvl-card"], wait: 1200 },
  "ajedrez-neon": { steps: [".lvl-card"], wait: 1200 },
  "domino-neon": { steps: ["#goBtn"], wait: 1500 },
  "cadena-neon": { steps: ["#startBtn"], wait: 1800 },
  "orbitas-neon": { steps: ["#startBtn"], wait: 900 },
  "tinta-neon": { steps: [".lvl-card"], wait: 900 },
  "gemelos-neon": { steps: ["#startBtn"], wait: 2200 },
  "cubetas-neon": { steps: ["#startBtn"], wait: 2200 },
  "territorio-neon": { steps: ["#startBtn"], wait: 1500 },
  "equilibrio-neon": { steps: ["#startBtn"], wait: 2500 },
  "sigilo-neon": { steps: ["#startBtn"], wait: 1800 },
  "hielo-neon": { steps: [".lvl-card"], wait: 1200 },
  "takuzu-neon": { steps: [".lvl-card"], wait: 800 },
  "eco-neon": { steps: ["#startBtn"], wait: 900 },
  "iman-neon": { steps: ["#startBtn"], wait: 900 },
  "transito-neon": { steps: ["#startBtn"], wait: 4500 },
  "espejo-neon": { steps: ["#startBtn"], wait: 2500 },
  "platillos-neon": { steps: ["#btnStart"], wait: 2500 },
  "resortera-neon": { steps: ["#btnStart"], wait: 1200 },
  "malabares-neon": { steps: ["#btnStart"], wait: 700 },
  // Unos lanzamientos (tocando arriba del canvas para que el núcleo quede a la vista) para que la miniatura muestre dagas clavadas en el núcleo.
  "dagas-neon": { steps: ["#btnStart", { canvas: [0.5, 0.02] }, { canvas: [0.5, 0.02] }, { canvas: [0.5, 0.02] }], wait: 2000 },
  "espiral-neon": { steps: ["#btnStart"], wait: 1600 },
  "puente-neon": { steps: ["#btnStart"], wait: 900 },
  // Un toque en el borde de arriba del canvas (fuera de la grilla, no elige color) para que
  // Playwright scrollee al tope del tablero y la miniatura muestre la mancha de la esquina.
  "bumeran-neon": { steps: ["#btnStart", { canvas: [0.72, 0.3] }], wait: 4200 },
  "sumo-neon": { steps: ["#btnStart"], wait: 2200 },
  // Un toque cerca del tope del canvas (y apenas a la derecha del esquiador) para que
  // Playwright scrollee arriba y la miniatura muestre al esquiador con su rastro.
  "barrilete-neon": { steps: ["#btnStart"], wait: 2400 },
  // Un toque abajo del canvas (prende un instante el quemador) para que Playwright scrollee hasta el globo en la terraza de salida con la ciudad y los vientos.
  // Arrancamos la partida y tocamos el mazo (no hace nada) para que Playwright scrollee a la mesa con las cartas españolas.
  // Un toque arriba del canvas (no cierra ningún lazo) para que Playwright scrollee al tope y la miniatura muestre el panel con meta, tiempo y racha.
  "lazo-neon": { steps: ["#btnStart", { canvas: [0.5, 0.02] }], wait: 2600 },
  // Un toque sobre el tambor (mueve la ganzúa al pin del medio) para que Playwright scrollee y la miniatura muestre pines, línea de corte y ganzúa.
  "ganzua-neon": { steps: ["#btnStart", { canvas: [0.5, 0.45] }], wait: 900 },
  "nudos-neon": { steps: ["#btnStart"], wait: 2600 },
  // Ponemos una ficha en el centro de arriba para que la miniatura muestre la
  // respuesta de la CPU y no sólo el tablero vacío.
  "molino-neon": { steps: ["#btnStart", { canvas: [0.5, 0.288] }], wait: 2200 },
  "escoba-neon": { steps: ["#startBtn", "#deck"], wait: 1400 },
  "globo-neon": { steps: ["#btnStart", { canvas: [0.3, 0.78] }], wait: 2200 },
  "esqui-neon": { steps: ["#btnStart", { canvas: [0.6, 0.05] }], wait: 2600 },
  // Un toque arriba del canvas (manda el ascensor al piso 5) para que Playwright scrollee arriba y la miniatura muestre la torre con el ascensor subiendo.
  // Tira tres chorizos (con el corte por defecto) en la parrilla y toca arriba (pedidos, no hace nada) para que Playwright scrollee arriba y la miniatura muestre cortes cocinándose con sus barras.
  "parrilla-neon": { steps: ["#btnStart", { canvas: [0.19, 0.42] }, { canvas: [0.5, 0.42] }, { canvas: [0.81, 0.66] }, { canvas: [0.5, 0.1] }], wait: 3500 },
  "ascensor-neon": { steps: ["#btnStart", { canvas: [0.6, 0.16] }], wait: 7000 },
  "arpon-neon": { steps: ["#btnStart"], wait: 2500 },
  "inundacion-neon": { steps: ["#btnStart", { canvas: [0.5, 0.01] }], wait: 1200 },
  "bombero-neon": { steps: ["#btnStart"], wait: 9000 },
  "pastor-neon": { steps: ["#btnStart"], wait: 1500 },
  "vias-neon": { steps: ["#btnStart"], wait: 4000 },
  "arquero-neon": { steps: ["#btnStart"], wait: 1200 },
  "rotor-neon": { steps: ["#startBtn"], wait: 2500 },
  "nenufares-neon": { steps: ["#startBtn"], wait: 1500 },
  "fusion-neon": { steps: ["#startBtn", { canvas: [0.3, 0.5] }], wait: 1800 },
  // El menú de Knight Quest está dibujado dentro del canvas: no hay nada que
  // seleccionar por DOM, así que le pegamos al botón "MODO ARCADE" por posición.
  "knight-quest": { steps: [{ canvas: [0.5, 0.57] }], wait: 2800 },
  // El botón JUGAR arranca oculto hasta que elegís dificultad.
  "4-en-linea": { steps: ['[data-diff="facil"]', "#startBtn"], wait: 1400 },
  "nonograma": { steps: [".lvl-card"], wait: 1600 },
  "sudoku-neon": { steps: [".lvl-card"], wait: 900 },
  "bodega-neon": { steps: [".lvl-card"], wait: 900 },
  "sopa-letras": { steps: ["#playBtn"], wait: 2600 },
  "head-soccer": { steps: [".btn"], wait: 3200 },
  "vector-pilot": { steps: [".btn"], wait: 2200 },
  "buscaminas": { steps: [".btn"], wait: 1600 },
  // Muere en menos de un segundo sin nadie a los controles, así que va la portada.
  "cambio-color": { steps: [], wait: 900 },
  // La linterna deja la pantalla casi negra, así que va la portada.
  "laberinto": { steps: [], wait: 900 },
  // Cae solo y choca rápido sin nadie aleteando: va la portada con las torres detrás.
  "alas-neon": { steps: [], wait: 900 },
  // Los que caen solos necesitan un ratito para que aparezcan cosas en pantalla.
  "tipeo-turbo": { wait: 3400 },
  "cruza-la-avenida": { wait: 2600 },
  "invasion-neon": { wait: 2600 },
  "ruta-neon": { wait: 2600 },
  "asteroides": { wait: 2600 },
  "serpiente-neon": { wait: 3000 },
  "bloques-neon": { wait: 3600 },
  // A los 2.2s por defecto el primer topo ya se escondió: agarramos el instante
  // en que está arriba para que la miniatura no sea una grilla de pozos vacíos.
  "topos-neon": { steps: ["#startBtn"], wait: 950 },
  // Apilamos un par de bloques para que la miniatura no sea una torre vacía.
  "torre": {
    steps: ["#startBtn", { canvas: [0.5, 0.5] }, { canvas: [0.5, 0.5] }],
    wait: 1200
  },
  // Disparamos una burbuja hacia arriba para que la miniatura no sea sólo
  // el tablero inicial con medio canvas vacío abajo del cañón.
  "burbujas-neon": {
    steps: ["#startBtn", { canvas: [0.5, 0.42] }],
    wait: 900
  },
  // A los 2.2s por defecto suele haber apenas una figura en pantalla: esperamos
  // más para que la miniatura muestre varias figuras (y alguna bomba) en vuelo.
  "corte-neon": { wait: 3200 },
  "frascos-neon": { steps: [".lvl-card"], wait: 700 },
  // Un click justo sobre la bola dispara un tiro con el apunte por defecto
  // (recto, potencia media): la agarramos a mitad de camino hacia el hoyo.
  "golf-neon": { steps: ["#startBtn", { canvas: [0.5, 0.14] }], wait: 280 },
  // Un click en el centro de la grilla enemiga deja un disparo marcado (agua o
  // tocado) para que la miniatura no sea sólo el mar vacío.
  "batalla-naval": { steps: ["#startBtn", { canvas: [0.5, 0.62] }], wait: 300 },
  // Elegimos dificultad antes de que aparezca JUGAR, y seleccionamos una ficha
  // propia para que la miniatura muestre el tablero con fichas y el resaltado
  // de selección, no sólo la pantalla de modos.
  "damas-neon": {
    steps: ['[data-mode="cpu"][data-diff="facil"]', "#startBtn", { canvas: [0.3125, 0.6875] }],
    wait: 500
  },
  // Jugamos una apertura válida para que la miniatura muestre fichas volteadas
  // y no sólo el tablero inicial de 4 discos.
  "otelo-neon": {
    steps: ['[data-mode="cpu"][data-diff="facil"]', "#startBtn", { canvas: [0.4375, 0.3125] }],
    wait: 900
  },
  "embotellamiento-neon": { steps: [".lvl-card"], wait: 800 },
  "mahjong-neon": { steps: [".lvl-card"], wait: 700 },
  // Elegimos dificultad y tocamos un par de colores de la paleta para que la
  // miniatura muestre fichas cargadas en la fila, no sólo el tablero vacío.
  "codigo-neon": {
    steps: [".lvl-card", ".swatch", ".swatch:nth-child(2)", ".swatch:nth-child(3)"],
    wait: 400
  },
  "flujo-neon": { steps: [".lvl-card"], wait: 500 },
  // Entramos al modo 1 jugador y tiramos los dados para que la miniatura
  // muestre la fila de dados y la planilla, no sólo el menú de modos.
  "cierre-neon": { steps: ["#startBtn", "#rollBtn"], wait: 900 },
  "generala-neon": { steps: [".lvl-card", "#btnRoll"], wait: 500 },
  // Dos clicks en el canvas frenan potencia y efecto y tiran la bola: la
  // agarramos a mitad de camino por el carril, con los bolos de pie.
  "bolos-neon": { steps: ["#startBtn", { canvas: [0.5, 0.2] }, { canvas: [0.5, 0.2] }], wait: 150 },
  // Apostamos 200 fichas y repartimos para que la miniatura muestre cartas
  // sobre la mesa (con la carta tapada del dealer), no sólo el menú de fichas.
  "veintiuno-neon": { steps: ["#startBtn", "#chip100", "#chip100", "#dealBtn"], wait: 700 },
  // Elegimos dificultad para que la miniatura muestre las notas cayendo por
  // los carriles, no sólo el menú de selección.
  "ritmo-neon": { steps: [".lvl-card"], wait: 1300 },
  // Elegimos dificultad para que la miniatura muestre la grilla con pistas
  // numeradas, no sólo el menú de selección.
  "crucigrama-neon": { steps: [".lvl-card"], wait: 600 },
  // Dejamos correr un ratito para que la miniatura muestre el laberinto con
  // el pac neón, los fantasmas y varios puntos ya comidos.
  "devora-neon": { steps: ["#startBtn"], wait: 1600 },
  // Modo 2 jugadores y las 4 líneas de una caja para que la miniatura muestre
  // una caja ya capturada y no sólo la grilla vacía.
  "cajas-neon": {
    steps: [
      '[data-mode="2p"]', "#startBtn",
      { canvas: [0.396, 0.293] }, { canvas: [0.396, 0.5] },
      { canvas: [0.293, 0.396] }, { canvas: [0.5, 0.396] }
    ],
    wait: 400
  },
  // Cualquier click cerca de la piedra (abajo del todo) hace que Playwright scrollee
  // la piedra al centro del viewport y tape la casa: mejor la portada, con la casa
  // y la línea de saque ya a la vista.
  "curling-neon": { steps: ["#startBtn"], wait: 900 },
  // JUGAR queda abajo del canvas y Playwright scrollea hasta los botones: un click
  // arriba del canvas (no hace nada en el juego) lo vuelve a poner a la vista, y un
  // par de toques en los canales muestran la mezcla de luz armándose.
  "mezcla-neon": { steps: ["#startBtn", ".ch.r .plus", ".ch.b .plus", { canvas: [0.5, 0.02] }], wait: 400 },
  // Elegimos dificultad y dejamos correr un ratito para que la miniatura muestre
  // el disco en movimiento y las dos paletas, no sólo la mesa vacía.
  "hockey-neon": { steps: ['[data-diff="normal"]', "#startBtn"], wait: 1400 },
  // Elegimos un nivel para que la miniatura muestre el tablero de fichas
  // numeradas y no sólo el menú de niveles.
  "quince-neon": { steps: [".lvl-card"], wait: 400 },
  // Elegimos un nivel y movemos el disco de arriba de la torre 1 a la torre 3
  // para que la miniatura muestre las tres torres con discos repartidos.
  // Elegimos el tablero inglés y tocamos una clavija con salto posible para que
  // la miniatura muestre el resaltado de destino, no sólo el menú de tableros.
  "clavijas-neon": { steps: [".lvl-card", { canvas: [0.5, 0.3] }], wait: 500 },
  "hanoi-neon": { steps: [".lvl-card", "#peg0", "#peg2"], wait: 300 },
  // Esperamos un poco más para que ya hayan bajado un par de misiles y se vea
  // el rastro en pantalla, no sólo el tablero vacío recién arrancado.
  "misiles-neon": { steps: ["#startBtn"], wait: 2800 },
  // Elegimos dificultad y tiramos un par de dardos para que la miniatura
  // muestre el tablero con dardos clavados, no sólo el menú de modos.
  "dardos-neon": {
    steps: ['[data-mode="cpu"][data-diff="facil"]', "#startBtn", { canvas: [0.5, 0.22] }, { canvas: [0.35, 0.65] }],
    wait: 400
  },
  // Jugamos una ficha en el centro y dejamos que la CPU responda sola para que
  // la miniatura muestre el tablero de intersecciones con un par de fichas,
  // no sólo el menú de modos.
  "gomoku-neon": {
    steps: ['[data-mode="cpu"][data-diff="facil"]', "#startBtn", { canvas: [0.5, 0.5] }],
    wait: 900
  },
  // Jugamos una esfera y dejamos que la CPU conteste para que se vean las dos.
  "reaccion-neon": {
    steps: ['[data-mode="cpu"][data-diff="facil"]', "#startBtn", { canvas: [0.5, 0.5] }],
    wait: 1500
  },
  // Un ratito de juego para que se vea el laberinto con bichos en movimiento.
  "dinamita-neon": { steps: ["#startBtn"], wait: 1200 },
  // Jugamos una ficha en el centro y dejamos que la CPU responda para ver el rombo con fichas.
  "hex-neon": {
    steps: ['[data-mode="cpu"][data-diff="medio"]', { canvas: [0.5, 0.5] }],
    wait: 1200
  }
};

const DEFAULT_STEPS = ["#startBtn", "#playBtn", ".btn", "button"];
const DEFAULT_WAIT = 2200;

function loadCatalog() {
  const mod = require(path.join(ROOT, "games.js"));
  return mod.NEON_GAMES;
}

function findChromium() {
  // Playwright normalmente lo resuelve solo vía PLAYWRIGHT_BROWSERS_PATH.
  // Si no, buscamos el chromium instalado en el sistema.
  try {
    const base = process.env.PLAYWRIGHT_BROWSERS_PATH || "/opt/pw-browsers";
    const dirs = fs
      .readdirSync(base)
      .filter((d) => /^chromium-\d+$/.test(d))
      .sort();
    if (dirs.length) {
      const exe = path.join(base, dirs[dirs.length - 1], "chrome-linux", "chrome");
      if (fs.existsSync(exe)) return exe;
    }
  } catch (_) {
    /* usamos el default de playwright */
  }
  return undefined;
}

function requirePlaywright() {
  try {
    return require("playwright");
  } catch (_) {
    // Instalado global en este entorno; lo resolvemos por npm root -g.
    const globalRoot = execSync("npm root -g", { encoding: "utf8" }).trim();
    return require(path.join(globalRoot, "playwright"));
  }
}

async function clickCanvas(page, [fx, fy]) {
  const canvas = page.locator("canvas").first();
  const box = await canvas.boundingBox();
  if (!box) throw new Error("no se encontró el canvas");
  await canvas.click({ position: { x: box.width * fx, y: box.height * fy } });
}

async function shoot(page, game) {
  const cfg = OVERRIDES[game.id] || {};
  const waitMs = cfg.wait || DEFAULT_WAIT;
  // Sin override usamos la cascada de selectores: se clickea el primero visible.
  const explicit = Array.isArray(cfg.steps);
  const steps = explicit ? cfg.steps : DEFAULT_STEPS;

  await page.goto("file://" + path.join(ROOT, game.archivo), {
    waitUntil: "load"
  });
  await page.waitForTimeout(500);

  for (const step of steps) {
    try {
      if (typeof step === "object" && step.canvas) {
        await clickCanvas(page, step.canvas);
      } else if (typeof step === "object" && step.drag) {
        // La ventana es baja: se scrollea para que el arranque del trazo quede en el medio.
        await page.locator("canvas").first().evaluate((c, fy) => { const r = c.getBoundingClientRect(); window.scrollBy(0, r.top + r.height * fy - innerHeight / 2); }, step.drag[0][1]);
        const box = await page.locator("canvas").first().boundingBox();
        const at = ([fx, fy]) => [box.x + box.width * fx, box.y + box.height * fy];
        await page.mouse.move(...at(step.drag[0]));
        await page.mouse.down();
        for (const p of step.drag.slice(1)) await page.mouse.move(...at(p), { steps: 25 }).then(() => page.waitForTimeout(300));
        await page.mouse.up();
      } else if (typeof step === "object" && step.key) {
        await page.keyboard.press(step.key);
      } else {
        const el = page.locator(step).first();
        if (!(await el.isVisible({ timeout: 250 }))) {
          if (explicit) continue;
          continue;
        }
        await el.click({ timeout: 1000 });
        // La cascada por defecto se corta con el primer botón que ande;
        // una secuencia explícita se ejecuta entera.
        if (!explicit) break;
      }
      await page.waitForTimeout(350);
    } catch (err) {
      if (explicit) throw new Error(`paso "${JSON.stringify(step)}": ${err.message}`);
    }
  }

  await page.waitForTimeout(waitMs);

  const out = path.join(OUT_DIR, game.id + ".jpg");
  await page.screenshot({ path: out, type: "jpeg", quality: 80 });
  return out;
}

(async () => {
  const args = process.argv.slice(2);
  const force = args.includes("--force");
  const only = args.filter((a) => !a.startsWith("--"));

  const games = loadCatalog().filter((g) => (only.length ? only.includes(g.id) : true));
  if (!games.length) {
    console.error("No hay juegos que coincidan con:", only.join(", "));
    process.exit(1);
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });

  const { chromium } = requirePlaywright();
  const browser = await chromium.launch({ executablePath: findChromium() });
  const context = await browser.newContext({
    viewport: VIEWPORT,
    deviceScaleFactor: SCALE,
    reducedMotion: "no-preference"
  });

  let hechas = 0,
    saltadas = 0,
    fallidas = 0;

  for (const game of games) {
    const dest = path.join(OUT_DIR, game.id + ".jpg");
    if (!force && fs.existsSync(dest)) {
      saltadas++;
      continue;
    }
    const page = await context.newPage();
    const errores = [];
    page.on("pageerror", (e) => errores.push(e.message));
    try {
      await shoot(page, game);
      const kb = Math.round(fs.statSync(dest).size / 1024);
      console.log(`✓ ${game.id.padEnd(20)} ${String(kb).padStart(4)} kb` +
        (errores.length ? `  ⚠ ${errores.length} error(es) de JS` : ""));
      hechas++;
    } catch (err) {
      console.error(`✗ ${game.id.padEnd(20)} ${err.message}`);
      fallidas++;
    } finally {
      await page.close();
    }
  }

  await browser.close();
  console.log(`\n${hechas} generadas · ${saltadas} ya existían · ${fallidas} fallaron`);
  process.exit(fallidas ? 1 : 0);
})();
