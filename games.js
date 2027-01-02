/*
  Catálogo de Neon Arcade.
  Fuente única de verdad: la home, el buscador y los filtros se arman desde acá.

  Para sumar un juego: agregá un objeto al final de NEON_GAMES y corré
  `node tools/thumbs.js` para generar su miniatura. No hace falta tocar el HTML.

  Campos:
    id         slug único (= nombre del archivo sin .html)
    titulo     nombre visible
    archivo    ruta del .html jugable
    emoji      fallback visual si todavía no hay miniatura
    categoria  clave de NEON_CATEGORIAS
    tags       palabras sueltas para el buscador
    desc       una o dos frases, se muestra en la tarjeta
    controles  cómo se juega (teclado / táctil)
    fecha      alta en el catálogo (YYYY-MM-DD), ordena "Nuevos"
    origen     "propio" (hecho acá) | "externo" (de terceros)
    autor      a quién se le atribuye
    licencia   licencia del juego
    fuente     URL de origen. Sólo para los externos.

  Sobre los externos: `autor` + `licencia` + `fuente` NO son decorativos. Casi todas
  las licencias libres (MIT, Apache, CC-BY…) exigen mantener la atribución visible,
  así que `game.html` la muestra siempre. La etiqueta "DE AFUERA" de la grilla, en
  cambio, es sólo informativa y se apaga con MOSTRAR_ORIGEN en index.html.
*/
(function (root) {
  "use strict";

  var CATEGORIAS = {
    arcade:   { nombre: "Arcade",   emoji: "🕹️", color: "#27e8ff" },
    accion:   { nombre: "Acción",   emoji: "💥", color: "#ff4d5e" },
    puzzle:   { nombre: "Puzzle",   emoji: "🧩", color: "#8a4bff" },
    logica:   { nombre: "Lógica",   emoji: "🧠", color: "#39ff9e" },
    palabras: { nombre: "Palabras", emoji: "🔤", color: "#ffd23b" },
    mental:   { nombre: "Mental",   emoji: "⚡", color: "#ff2bd6" },
    deportes: { nombre: "Deportes", emoji: "🏆", color: "#ff9838" },
    reflejos: { nombre: "Reflejos", emoji: "🎯", color: "#4b7bff" }
  };

  var GAMES = [
    {
      id: "serpiente-neon", titulo: "Serpiente Neón", archivo: "serpiente-neon.html",
      emoji: "🐍", categoria: "arcade", tags: ["snake", "clasico", "supervivencia"],
      desc: "Snake con portales en los bordes y frutas especiales: dorada con turbo, hielo que frena y corte que achica la cola.",
      controles: "Flechas / WASD o deslizá el dedo", fecha: "2026-07-21",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "rompebloques", titulo: "Rompebloques", archivo: "rompebloques.html",
      emoji: "🧱", categoria: "arcade", tags: ["breakout", "clasico", "paleta", "powerups"],
      desc: "Breakout con power-ups: multi-bola, paleta gigante y bola de fuego. Rompé todos los bloques y subí de nivel.",
      controles: "Mouse, flechas o deslizá el dedo", fecha: "2026-07-22",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "knight-quest", titulo: "Knight Quest", archivo: "knight-quest.html",
      emoji: "♞", categoria: "arcade", tags: ["ajedrez", "runner", "saltos"],
      desc: "Runner de ajedrez: saltá en L como el caballo, esquivá a las piezas que te persiguen y subí lo más alto posible.",
      controles: "Toque o teclado", fecha: "2026-06-25",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },

    {
      id: "invasion-neon", titulo: "Invasión Neón", archivo: "invasion-neon.html",
      emoji: "👾", categoria: "accion", tags: ["shooter", "space invaders", "oleadas", "jefe"],
      desc: "Space invaders con oleadas cada vez más rápidas y un jefe con barra de vida cada 3 oleadas.",
      controles: "Flechas + espacio, o toque", fecha: "2026-07-23",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "asteroides", titulo: "Asteroides", archivo: "asteroides.html",
      emoji: "☄️", categoria: "accion", tags: ["shooter", "nave", "espacio", "inercia"],
      desc: "Nave con inercia y rotación real: volá las rocas antes de que te choquen y mirá cómo se parten en pedazos más chicos.",
      controles: "Flechas / WASD + espacio, o toque", fecha: "2026-07-25",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },

    {
      id: "2048-neon", titulo: "2048 Neón", archivo: "2048-neon.html",
      emoji: "🔢", categoria: "puzzle", tags: ["numeros", "deslizar", "fusion"],
      desc: "Deslizá y fusioná fichas iguales hasta llegar a 2048. Con teclado o swipe.",
      controles: "Flechas o deslizá el dedo", fecha: "2026-07-29",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "bloques-neon", titulo: "Bloques Neón", archivo: "bloques-neon.html",
      emoji: "🟣", categoria: "puzzle", tags: ["piezas", "caida", "lineas", "tetromino"],
      desc: "Piezas que caen estilo tetromino: armá líneas completas antes de que lleguen al tope.",
      controles: "Flechas + espacio, o deslizá", fecha: "2026-07-28",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "laberinto", titulo: "Laberinto", archivo: "laberinto.html",
      emoji: "🌀", categoria: "puzzle", tags: ["maze", "linterna", "contrarreloj", "memoria"],
      desc: "Laberintos generados al azar con una linterna de visión limitada, contra reloj. Memorizá el camino antes de que se acabe el tiempo.",
      controles: "Flechas / WASD o deslizá", fecha: "2026-08-01",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "vector-pilot", titulo: "Vector Pilot", archivo: "vector-pilot.html",
      emoji: "🚀", categoria: "puzzle", tags: ["fisica", "gravedad", "nave", "vectores"],
      desc: "Puzzle de física vectorial: aplicá impulsos con dirección y magnitud, dominá la gravedad y guiá la nave hasta el portal.",
      controles: "Mouse o dedo", fecha: "2026-07-06",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },

    {
      id: "buscaminas", titulo: "Buscaminas", archivo: "buscaminas.html",
      emoji: "💣", categoria: "logica", tags: ["minas", "banderitas", "clasico", "deduccion"],
      desc: "Buscaminas clásico con 3 dificultades, primer click siempre seguro y banderitas con toque largo o click derecho.",
      controles: "Click / toque (largo = bandera)", fecha: "2026-07-30",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "nonograma", titulo: "Nonograma", archivo: "nonograma.html",
      emoji: "🎨", categoria: "logica", tags: ["picross", "pistas", "dibujo", "deduccion"],
      desc: "Picross: pintá las celdas según las pistas numéricas y revelá el dibujo oculto. 8 niveles de 5×5 a 12×12.",
      controles: "Click / toque", fecha: "2026-08-02",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "4-en-linea", titulo: "4 en Línea", archivo: "4-en-linea.html",
      emoji: "🔴", categoria: "logica", tags: ["connect four", "cpu", "2 jugadores", "estrategia"],
      desc: "Cuatro en línea contra una CPU con 3 niveles de dificultad (minimax con poda alfa-beta), o de a dos en el mismo dispositivo.",
      controles: "Click / toque", fecha: "2026-08-04",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },

    {
      id: "sopa-letras", titulo: "Sopa de Letras", archivo: "sopa-letras.html",
      emoji: "🔤", categoria: "palabras", tags: ["niños", "buscar", "temas", "arrastrar"],
      desc: "Sopa de letras para los más chicos: 6 temas, 6 niveles (incluidos los que giran), pistas y sonido.",
      controles: "Arrastrá el dedo o el mouse", fecha: "2026-07-21",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "palabra-secreta", titulo: "Palabra Secreta", archivo: "palabra-secreta.html",
      emoji: "📗", categoria: "palabras", tags: ["wordle", "adivinar", "racha", "5 letras"],
      desc: "Estilo Wordle en español: adiviná la palabra de 5 letras en 6 intentos. Modo infinito con racha guardada.",
      controles: "Teclado en pantalla o físico", fecha: "2026-08-05",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "ahorcado", titulo: "Ahorcado Neón", archivo: "ahorcado.html",
      emoji: "🪢", categoria: "palabras", tags: ["categorias", "adivinar", "letras"],
      desc: "Ahorcado con categorías (animales, países, comida) y un muñeco de neón que se dibuja con cada error.",
      controles: "Teclado o click", fecha: "2026-08-06",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "tipeo-turbo", titulo: "Tipeo Turbo", archivo: "tipeo-turbo.html",
      emoji: "⌨️", categoria: "palabras", tags: ["tipeo", "velocidad", "teclado", "combos"],
      desc: "Palabras que caen del cielo: tipeá la primera letra para apuntar a una y completala antes de que toque el piso.",
      controles: "Teclado", fecha: "2026-08-08",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "anagramas", titulo: "Anagramas", archivo: "anagramas.html",
      emoji: "🔀", categoria: "palabras", tags: ["anagrama", "letras", "contrarreloj", "vocabulario"],
      desc: "Letras desordenadas contra reloj: tocá las fichas para armar la palabra en el orden correcto antes de que se acabe el tiempo.",
      controles: "Click / toque o teclado", fecha: "2026-08-10",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },

    {
      id: "brain-test", titulo: "Big Brain", archivo: "brain-test.html",
      emoji: "🧠", categoria: "mental", tags: ["calculo", "memoria", "vision", "contrarreloj"],
      desc: "Desafíos rápidos de cálculo, memoria, visión y lógica contra reloj. ¿Qué tan grande es tu cerebro?",
      controles: "Click / toque", fecha: "2026-06-26",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "memoria", titulo: "Memoria Neón", archivo: "memoria.html",
      emoji: "🃏", categoria: "mental", tags: ["memotest", "parejas", "cartas", "contrarreloj"],
      desc: "Memotest contra reloj: encontrá las parejas antes de que se acabe el tiempo. Cada nivel trae más cartas y menos segundos.",
      controles: "Click / toque", fecha: "2026-07-31",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },

    {
      id: "head-soccer", titulo: "Neon Heads", archivo: "head-soccer.html",
      emoji: "⚽", categoria: "deportes", tags: ["futbol", "2 jugadores", "cpu", "cabezazos"],
      desc: "Fútbol cabezón: 1 jugador contra la CPU o 2 jugadores. Cabezazos, saltos y patadas al arco.",
      controles: "WASD + flechas, o toque", fecha: "2026-06-26",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "pong-turbo", titulo: "Pong Turbo", archivo: "pong-turbo.html",
      emoji: "🏓", categoria: "deportes", tags: ["pong", "paletas", "2 jugadores", "powerups"],
      desc: "Pong contra la CPU o de a 2, con power-ups que agrandan o achican las paletas y curvan la pelota.",
      controles: "Mouse, W/S y flechas, o dedo", fecha: "2026-07-24",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },

    {
      id: "cambio-color", titulo: "Cambio de Color", archivo: "cambio-color.html",
      emoji: "🌀", categoria: "reflejos", tags: ["un boton", "colores", "aros", "timing"],
      desc: "Un solo toque para saltar. Cruzá los aros que giran pasando únicamente por el color de tu bolita.",
      controles: "Click, espacio o toque", fecha: "2026-07-22",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "cruza-la-avenida", titulo: "Cruzá la Avenida", archivo: "cruza-la-avenida.html",
      emoji: "🐸", categoria: "reflejos", tags: ["frogger", "trafico", "carriles", "esquivar"],
      desc: "Estilo Frogger: cruzá carriles de tráfico neón cada vez más rápidos y llegá a la meta sin que te pisen.",
      controles: "Flechas / WASD o deslizá", fecha: "2026-07-27",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "torre", titulo: "Torre", archivo: "torre.html",
      emoji: "🗼", categoria: "reflejos", tags: ["apilar", "timing", "combos", "precision"],
      desc: "Apilá bloques que se mueven como un péndulo: lo que sobresale se corta. Encadená bloques perfectos para no perder ancho.",
      controles: "Click, espacio o toque", fecha: "2026-08-03",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "simon-neon", titulo: "Simón Neón", archivo: "simon-neon.html",
      emoji: "🎵", categoria: "mental", tags: ["simon", "secuencias", "memoria", "sonido"],
      desc: "Repetí secuencias de luces y sonidos cada vez más largas. Un paso mal y se corta la racha.",
      controles: "Click / toque, o teclado (Q W A S / flechas)", fecha: "2026-08-10",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "el-impostor", titulo: "El Impostor", archivo: "el-impostor.html",
      emoji: "🔍", categoria: "mental", tags: ["vision", "atencion", "grilla", "contrarreloj"],
      desc: "Una figura de la grilla gira distinto a todas las demás: encontrala antes de que se acabe el tiempo. Cada ronda la diferencia es más sutil y la grilla crece.",
      controles: "Click / toque, o flechas + Enter", fecha: "2026-08-12",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "alas-neon", titulo: "Alas Neón", archivo: "alas-neon.html",
      emoji: "🚁", categoria: "reflejos", tags: ["flappy", "un boton", "torres", "reflejos"],
      desc: "Estilo flappy: tocá para aletear y pasá entre las torres de neón. El hueco se achica y la velocidad sube con cada punto.",
      controles: "Click, espacio o toque", fecha: "2026-08-13",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "salto-infinito", titulo: "Salto Infinito", archivo: "salto-infinito.html",
      emoji: "🦘", categoria: "reflejos", tags: ["plataformas", "doodle jump", "resortes", "altura"],
      desc: "Rebotá de plataforma en plataforma hacia arriba sin caerte. Plataformas móviles, resortes y otras que se rompen al pisarlas.",
      controles: "Flechas / A D, o arrastrá", fecha: "2026-08-14",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "topos-neon", titulo: "Topos Neón", archivo: "topos-neon.html",
      emoji: "🔨", categoria: "reflejos", tags: ["whack-a-mole", "topos", "bombas", "combo"],
      desc: "Whack-a-mole: golpeá los topos que se asoman de sus pozos antes de que se escondan y evitá las bombas. Combo por aciertos seguidos, contra reloj.",
      controles: "Click / toque, o teclado 1-9", fecha: "2026-08-15",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "ruta-neon", titulo: "Ruta Neón", archivo: "ruta-neon.html",
      emoji: "🏎️", categoria: "deportes", tags: ["carreras", "top-down", "trafico", "combustible", "turbo"],
      desc: "Carrera top-down: esquivá el tráfico, juntá bidones de combustible antes de quedarte tirado y agarrá los rayos de turbo para acelerar a fondo.",
      controles: "Flechas / A D, o arrastrá el dedo", fecha: "2026-08-16",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "geometria-imposible", titulo: "Geometría Imposible", archivo: "geometria-imposible.html",
      emoji: "📐", categoria: "reflejos", tags: ["geometry dash", "runner", "pinchos", "checkpoints", "ritmo"],
      desc: "Runner rítmico estilo geometry dash: saltá los pinchos sin frenar. Las banderas doradas son checkpoints que te devuelven una vida.",
      controles: "Click, espacio o toque", fecha: "2026-08-17",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "defensa-neon", titulo: "Defensa Neón", archivo: "defensa-neon.html",
      emoji: "🛡️", categoria: "logica", tags: ["tower defense", "torretas", "oleadas", "estrategia"],
      desc: "Tower defense: colocá torretas junto al camino serpenteante para frenar oleadas de invasores cada vez más duras. Mejorá tus torretas con el oro que ganás.",
      controles: "Click / toque, 1-3 elige torreta, espacio inicia oleada", fecha: "2026-08-18",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "rebote-estelar", titulo: "Rebote Estelar", archivo: "rebote-estelar.html",
      emoji: "🎯", categoria: "reflejos", tags: ["peggle", "fisica", "clavijas", "rebotes", "combos"],
      desc: "Estilo Peggle: apuntá y disparás la bola para encadenar rebotes en las clavijas y limpiar todo el tablero. Atrapala en la cesta para no gastarla y sumá bolas extra con las clavijas doradas.",
      controles: "Mouse / arrastrá el dedo apunta, click o toque dispara", fecha: "2026-08-19",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "gemas-neon", titulo: "Gemas Neón", archivo: "gemas-neon.html",
      emoji: "💎", categoria: "puzzle", tags: ["match-3", "gemas", "combos", "bombas", "cascadas"],
      desc: "Match-3 neón: intercambiá gemas vecinas para armar líneas de 3 o más y llegar al puntaje meta antes de quedarte sin movimientos. Las líneas de 4 crean bombas que explotan al combinarse.",
      controles: "Click / toque para elegir y swapear, o arrastrá; flechas + Enter con teclado", fecha: "2026-08-20",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "burbujas-neon", titulo: "Burbujas Neón", archivo: "burbujas-neon.html",
      emoji: "🫧", categoria: "puzzle", tags: ["bubble shooter", "puntería", "colores", "cadenas"],
      desc: "Bubble shooter: apuntá y disparás burbujas de colores para juntar 3 o más iguales y hacerlas estallar. Las que quedan sin conexión al techo también caen, y cada tantos disparos baja una fila nueva.",
      controles: "Mouse o dedo apunta, click/soltar dispara; flechas + espacio con teclado", fecha: "2026-08-21",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "bodega-neon", titulo: "Bodega Neón", archivo: "bodega-neon.html",
      emoji: "📦", categoria: "logica", tags: ["sokoban", "cajas", "empujar", "niveles"],
      desc: "Sokoban neón: empujá las cajas hasta las plataformas doradas sin trabarte en un rincón. 8 niveles con dificultad creciente, deshacer y contador de movidas.",
      controles: "Flechas / WASD o deslizá el dedo; cruceta táctil y deshacer en pantalla", fecha: "2026-08-22",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "pinball-neon", titulo: "Pinball Neón", archivo: "pinball-neon.html",
      emoji: "🕹️", categoria: "arcade", tags: ["pinball", "flippers", "fisica", "bumpers", "combos"],
      desc: "Pinball con flippers y lanzador de resorte: metela en juego, encadená bumpers y slingshots para sumar combo, y encendé los 3 bumpers en la misma bola para ganar una bola extra. 3 bolas por partida.",
      controles: "Flechas / A D mueven los flippers, mantené ESPACIO para cargar el lanzador; botones en pantalla en mobile", fecha: "2026-08-23",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "duelo-tanques", titulo: "Duelo de Tanques", archivo: "duelo-tanques.html",
      emoji: "💥", categoria: "accion", tags: ["artilleria", "tanques", "turnos", "viento", "terreno destructible"],
      desc: "Duelo de artillería por turnos: ajustá ángulo y potencia, tené en cuenta el viento y volále el tanque a la CPU antes de que te vuele a vos. El terreno se destruye con cada impacto y hay un misil especial por ronda.",
      controles: "Flechas / botones ajustan ángulo y potencia; ESPACIO o DISPARAR tira; E arma el misil especial", fecha: "2026-08-24",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "corte-neon", titulo: "Corte Neón", archivo: "corte-neon.html",
      emoji: "🔪", categoria: "reflejos", tags: ["fruit ninja", "corte", "combo", "bombas"],
      desc: "Fruit Ninja neón: arrastrá el dedo o el mouse para cortar las figuras que vuelan por el aire antes de que caigan, encadená combos cortando varias en el mismo trazo y evitá las bombas: cortar una termina la partida.",
      controles: "Arrastrá el dedo o el mouse; o flechas/WASD para moverte y ESPACIO para cortar", fecha: "2026-08-25",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "frascos-neon", titulo: "Frascos Neón", archivo: "frascos-neon.html",
      emoji: "🧪", categoria: "logica", tags: ["water sort", "frascos", "colores", "ordenar"],
      desc: "Water sort: tocá un frasco para elegirlo y otro para verter, sólo si coincide el color de arriba o está vacío. Ordená cada color en su propio frasco. 8 niveles generados al azar, siempre resolubles, con deshacer y contador de movidas.",
      controles: "Click / toque para elegir y verter; flechas + Enter con teclado", fecha: "2026-08-26",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "sudoku-neon", titulo: "Sudoku Neón", archivo: "sudoku-neon.html",
      emoji: "🧩", categoria: "logica", tags: ["sudoku", "numeros", "logica", "grilla"],
      desc: "Sudoku clásico: completá la grilla 9×9 sin repetir números en ninguna fila, columna o cuadrante. 4 dificultades generadas al azar (siempre con solución única), modo lápiz para anotar candidatos y pistas limitadas.",
      controles: "Click / toque en una celda + numpad en pantalla; flechas y teclas 1-9 con teclado, N para notas", fecha: "2026-08-27",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "solitario-neon", titulo: "Solitario Neón", archivo: "solitario-neon.html",
      emoji: "♠️", categoria: "logica", tags: ["solitario", "klondike", "cartas", "mazo"],
      desc: "Solitario Klondike con mazo de 52 cartas: armá las 4 fundaciones por palo desde el As y movés secuencias descendentes de colores alternados entre las 7 columnas. Robo de a una carta con reciclado del descarte, deshacer, cronómetro y autocompletar cuando ya no quedan cartas boca abajo.",
      controles: "Click / toque para elegir y jugar, doble toque manda una carta al palo; flechas + Enter con teclado", fecha: "2026-08-28",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "golf-neon", titulo: "Golf Neón", archivo: "golf-neon.html",
      emoji: "⛳", categoria: "deportes", tags: ["minigolf", "fisica", "punteria", "hoyos"],
      desc: "Minigolf de 6 hoyos: arrastrá desde la bola como una honda para apuntar y soltá para pegarle. Arena que frena, agua que penaliza, muros, postes elásticos y hasta un obstáculo que se mueve solo.",
      controles: "Arrastrá el dedo o el mouse desde la bola; flechas ajustan y ESPACIO pega con teclado", fecha: "2026-08-29",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "batalla-naval", titulo: "Batalla Naval Neón", archivo: "batalla-naval.html",
      emoji: "🚢", categoria: "logica", tags: ["batalla naval", "estrategia", "turnos", "flota", "deduccion"],
      desc: "Batalla naval por turnos: disparale al mar enemigo para hundir su flota antes de que hundan la tuya. Flotas nuevas al azar en cada partida, 3 niveles de dificultad de la CPU (la difícil caza en línea tras cada acierto) y récord de menos disparos para ganar.",
      controles: "Click / toque en el mar enemigo para disparar; flechas + ESPACIO con teclado", fecha: "2026-08-30",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "damas-neon", titulo: "Damas Neón", archivo: "damas-neon.html",
      emoji: "⚫", categoria: "logica", tags: ["damas", "checkers", "tablero", "cpu", "2 jugadores", "estrategia"],
      desc: "Damas clásicas: movés en diagonal y capturás saltando las fichas rivales (captura obligatoria, en cadena); llegá al fondo para coronar dama y moverte en las 4 diagonales. Contra una CPU con 3 dificultades (minimax con poda alfa-beta) o de a dos en el mismo dispositivo.",
      controles: "Click / toque para elegir ficha y destino; flechas + Enter con teclado", fecha: "2026-08-31",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "otelo-neon", titulo: "Otelo Neón", archivo: "otelo-neon.html",
      emoji: "🟢", categoria: "logica", tags: ["otelo", "reversi", "othello", "tablero", "cpu", "2 jugadores", "estrategia"],
      desc: "Otelo (Reversi) clásico en tablero 8×8: colocá una ficha para encerrar fichas rivales entre la tuya y otra propia (en línea o diagonal) y volteá todas las que quedan en el medio. Sin movimientos posibles, pasás el turno; gana quien tenga más fichas al llenarse el tablero. Contra una CPU con 3 dificultades (minimax con poda alfa-beta) o de a dos en el mismo dispositivo.",
      controles: "Click / toque en una casilla resaltada; flechas + Enter con teclado", fecha: "2026-09-01",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "embotellamiento-neon", titulo: "Embotellamiento Neón", archivo: "embotellamiento-neon.html",
      emoji: "🚗", categoria: "logica", tags: ["rush hour", "autos", "deslizar", "trafico", "niveles"],
      desc: "Rush Hour neón: deslizá los autos y camiones por la grilla de 6×6 (cada uno sólo en su sentido, horizontal o vertical) para abrirle paso al auto rojo hasta la salida. 8 niveles generados al azar y siempre resolubles, con deshacer y contador de movidas.",
      controles: "Arrastrá un vehículo, o tocalo/elegí su número y usá las flechas", fecha: "2026-09-02",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "mahjong-neon", titulo: "Mahjong Neón", archivo: "mahjong-neon.html",
      emoji: "🀄", categoria: "logica", tags: ["mahjong", "fichas", "parejas", "capas", "solitario"],
      desc: "Mahjong solitario: fichas apiladas en varias capas, sólo se levantan las que están libres (nada encima y un costado abierto). Tocá dos iguales para sacarlas y limpiá todo el tablero. 4 niveles con capas crecientes, siempre resolubles, con deshacer, pista y barajar.",
      controles: "Click / toque para elegir y emparejar; flechas + Enter con teclado", fecha: "2026-09-04",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "apagon-neon", titulo: "Apagón Neón", archivo: "apagon-neon.html",
      emoji: "💡", categoria: "logica", tags: ["lights out", "luces", "grilla", "logica"],
      desc: "Lights Out neón: tocá una luz para prenderla/apagarla a ella y a sus vecinas (arriba, abajo, izquierda, derecha) y apagá todo el panel para ganar. 8 niveles con grillas crecientes (3×3 a 7×7) generados al azar y siempre resolubles, con deshacer y contador de movidas.",
      controles: "Click / toque; flechas + Enter con teclado", fecha: "2026-09-05",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "codigo-neon", titulo: "Código Neón", archivo: "codigo-neon.html",
      emoji: "🔐", categoria: "logica", tags: ["mastermind", "deduccion", "colores", "codigo"],
      desc: "Mastermind neón: la máquina esconde un código de colores y vos proponés combinaciones, usando pistas de posición y color exactos para descifrarlo antes de quedarte sin intentos. 3 dificultades con más colores y espacios.",
      controles: "Click / toque en la paleta; teclas 1-8 + Enter con teclado", fecha: "2026-09-06",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "flujo-neon", titulo: "Flujo Neón", archivo: "flujo-neon.html",
      emoji: "🔗", categoria: "logica", tags: ["flow", "cables", "caminos", "conexion", "grilla"],
      desc: "Flow: conectá cada par de puntos del mismo color trazando un cable sin cruzarte con otro camino. Ganás cuando cubrís todas las celdas del tablero. 8 niveles con grillas y cantidad de colores crecientes, generados al azar y siempre resolubles, con deshacer y contador de trazos.",
      controles: "Arrastrá el dedo o el mouse desde un punto hasta su pareja; teclas 1-9 eligen color y flechas extienden el cable", fecha: "2026-09-07",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "generala-neon", titulo: "Generala Neón", archivo: "generala-neon.html",
      emoji: "🎲", categoria: "mental", tags: ["generala", "yahtzee", "dados", "azar", "2 jugadores"],
      desc: "Generala clásica: tirá los 5 dados hasta 3 veces por turno, guardá los que te sirvan y anotá el resultado en la planilla de 10 categorías. 1 jugador contra tu propio récord, o de a dos pasando el turno en el mismo dispositivo.",
      controles: "Click / toque en los dados para guardarlos y en la planilla para anotar; teclas 1-5 guardan, espacio tira", fecha: "2026-09-08",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "bolos-neon", titulo: "Bolos Neón", archivo: "bolos-neon.html",
      emoji: "🎳", categoria: "deportes", tags: ["bowling", "bolos", "carril", "chuzo", "spare"],
      desc: "Bolos con tiro a tiempo: frenás la barra de potencia y después la de efecto para tirar la bola por el carril y buscar el chuzo. 10 frames con el sistema de puntaje real de bolos (chuzos y spares suman los tiros extra), y récord guardado.",
      controles: "Tocá el canvas dos veces por tiro (potencia y efecto); espacio con teclado", fecha: "2026-09-09",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "veintiuno-neon", titulo: "Veintiuno Neón", archivo: "veintiuno-neon.html",
      emoji: "♦️", categoria: "mental", tags: ["blackjack", "cartas", "casino", "apuestas", "dealer"],
      desc: "Blackjack neón: pedí cartas para acercarte a 21 sin pasarte y ganale al dealer, que planta en 17. Apostá fichas, doblá la apuesta con tus dos primeras cartas y el blackjack natural (As + figura) paga 3 a 2.",
      controles: "Click / toque en fichas y botones; teclas 1-4 apuestan, H/S/D juegan, Enter avanza", fecha: "2026-09-10",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "ritmo-neon", titulo: "Ritmo Neón", archivo: "ritmo-neon.html",
      emoji: "🎧", categoria: "reflejos", tags: ["ritmo", "musica", "carriles", "combo", "precision"],
      desc: "Las notas caen por 4 carriles: tocá el botón o la tecla del carril justo cuando la nota llegue a la línea. 3 dificultades con más BPM y densidad, combo con multiplicador y nota final S/A/B/C/D según tu precisión.",
      controles: "Teclado D F J K o flechas; o tocá los botones de carril en pantalla", fecha: "2026-09-11",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "crucigrama-neon", titulo: "Crucigrama Neón", archivo: "crucigrama-neon.html",
      emoji: "📝", categoria: "palabras", tags: ["crucigrama", "palabras cruzadas", "pistas", "grilla"],
      desc: "Crucigrama clásico: resolvé las pistas horizontales y verticales para completar la grilla, generada al azar entrelazando palabras que comparten letras. 3 dificultades con más palabras y menos pistas, cronómetro y récord de mejor tiempo por dificultad.",
      controles: "Tocá una celda y escribí (toca de nuevo para cambiar de dirección); teclado y flechas también andan", fecha: "2026-09-12",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "devora-neon", titulo: "Devora Neón", archivo: "devora-neon.html",
      emoji: "👻", categoria: "arcade", tags: ["comecocos", "laberinto", "fantasmas", "persecucion"],
      desc: "Laberinto tipo comecocos: recorré el tablero comiendo todos los puntos mientras esquivás a los fantasmas neón que te persiguen. Las píldoras de las esquinas los vuelven vulnerables por unos segundos, ¡comételos para puntos extra! Niveles con más fantasmas y más velocidad.",
      controles: "Flechas / WASD o los botones en pantalla; deslizá el dedo en el canvas", fecha: "2026-09-13",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "cajas-neon", titulo: "Cajas Neón", archivo: "cajas-neon.html",
      emoji: "🔲", categoria: "logica", tags: ["dots and boxes", "puntos y cajas", "lineas", "estrategia", "2 jugadores"],
      desc: "Puntos y Cajas: por turnos trazá una línea entre dos puntos vecinos de la grilla; si completás los 4 lados de una caja te la quedás y jugás de nuevo. Tablero de 4×4 (16 cajas); gana quien tenga más al terminarse las líneas. Contra una CPU con 3 dificultades (la difícil sacrifica cajas a propósito para no perder el control de la partida) o de a dos en el mismo dispositivo.",
      controles: "Click / toque cerca de una línea para dibujarla; flechas + Enter con teclado", fecha: "2026-09-15",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "curling-neon", titulo: "Curling Neón", archivo: "curling-neon.html",
      emoji: "🥌", categoria: "deportes", tags: ["curling", "hielo", "efecto", "barrida", "2 jugadores", "cpu"],
      desc: "Curling: arrastrá hacia atrás desde la piedra para apuntar y definir la potencia, soltá para lanzarla sobre el hielo. Elegí el efecto (izquierda/derecha) antes de tirar para curvarla, y mantené presionado mientras se desliza para barrerla y estirar su recorrido. Chocá las piedras rivales para sacarlas de la zona de puntos. 4 piedras por jugador y por end; al terminar el end anota quien tenga piedras más cerca del centro (sólo las que estén más cerca que la mejor piedra rival). Partida a 4 ends contra la CPU, con récord de mejor diferencia guardado.",
      controles: "Arrastrá y soltá para lanzar (o flechas + ESPACIO); mantené presionado o ESPACIO para barrer; Q/E cambian el efecto", fecha: "2026-09-16",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "hockey-neon", titulo: "Hockey Neón", archivo: "hockey-neon.html",
      emoji: "🏒", categoria: "deportes", tags: ["air hockey", "fisica", "reflejos", "cpu"],
      desc: "Air hockey: movés tu paleta libremente por tu mitad de la mesa (arrastrando el dedo o el mouse, o con WASD/flechas) y le metés el disco a la CPU antes de que te lo meta a vos. El disco rebota en las paredes y se frena de a poco por fricción. 3 dificultades de CPU (más rápida y con mejor anticipación cuanto más difícil). Partidas a 7 goles, con récord del mejor tiempo para ganar guardado por dificultad.",
      controles: "Arrastrá el dedo o el mouse por tu mitad de la mesa; o WASD / flechas", fecha: "2026-09-17",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "billar-neon", titulo: "Billar Neón", archivo: "billar-neon.html",
      emoji: "🎱", categoria: "deportes", tags: ["billar", "pool", "fisica", "punteria", "troneras", "solitario"],
      desc: "Billar solitario: arrastrá hacia atrás desde la bola blanca para apuntar y definir la potencia, soltá para tirar. Meté las 9 bolas numeradas en las 6 troneras de la mesa usando la menor cantidad de tiros posible; meter varias en el mismo tiro suma combo, pero si la blanca cae en una tronera es falta y perdés una vida. Niveles infinitos con troneras cada vez más chicas, y récord de puntaje guardado.",
      controles: "Arrastrá desde la bola blanca; o flechas para apuntar + mantené ESPACIO para cargar y soltá para tirar", fecha: "2026-09-18",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "basquet-neon", titulo: "Básquet Neón", archivo: "basquet-neon.html",
      emoji: "🏀", categoria: "deportes", tags: ["basquet", "basketball", "tiros libres", "fisica", "puntaje", "arcade"],
      desc: "Tiros libres contra el reloj: arrastrá hacia atrás desde la pelota para apuntar y definir la potencia, soltá para tirarla al aro antes de que se acaben los 60 segundos. Los tiros cerca del aro valen 2 puntos y los de atrás de la línea valen 3; si encestás sin tocar el aro sumás +1 de bonus (SWISH). Cada enceste te regala un segundo extra y sube tu racha, que multiplica los puntos del próximo tiro; fallar corta la racha. Récord de mejor puntaje guardado.",
      controles: "Arrastrá desde la pelota; o flechas para el ángulo/potencia + ESPACIO para tirar", fecha: "2026-09-19",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "quince-neon", titulo: "Quince Neón", archivo: "quince-neon.html",
      emoji: "🧮", categoria: "logica", tags: ["15 puzzle", "sliding puzzle", "numeros", "deslizar", "niveles"],
      desc: "El clásico juego del 15: deslizá las fichas numeradas hacia el hueco vacío hasta ordenarlas todas en fila, de izquierda a derecha y de arriba abajo. 8 niveles con grillas crecientes (3×3 a 6×6), siempre resolubles porque se generan barajando con movimientos legales desde la posición ordenada, con deshacer, contador de movidas y cronómetro con récord guardado por nivel.",
      controles: "Click / toque en una ficha pegada al hueco; o flechas para deslizar en esa dirección", fecha: "2026-09-20",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "hanoi-neon", titulo: "Hanói Neón", archivo: "hanoi-neon.html",
      emoji: "🗿", categoria: "logica", tags: ["torres de hanoi", "discos", "puzzle", "logica", "niveles"],
      desc: "Torre de Hanói: tocá una torre para levantar su disco de arriba y tocá otra para soltarlo ahí, sin poner nunca un disco grande sobre uno más chico. Mové toda la pila desde la torre 1 hasta la torre 3 (la meta). 8 niveles de 3 a 10 discos, con contador de movidas comparado contra el óptimo matemático (2^n-1), deshacer y cronómetro con récord guardado por nivel.",
      controles: "Click / toque: tocá la torre de origen y después la de destino; o teclas 1/2/3", fecha: "2026-09-21",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "misiles-neon", titulo: "Misiles Neón", archivo: "misiles-neon.html",
      emoji: "🚀", categoria: "accion", tags: ["missile command", "defensa", "torres", "puntería", "oleadas"],
      desc: "Missile Command: defendé tus 6 ciudades lanzando misiles interceptores desde 3 bases antiaéreas hacia donde apuntes; el interceptor explota ahí y destruye todo misil enemigo que cruce la nube. Munición limitada por base (se recarga al superar la oleada); oleadas cada vez más numerosas y rápidas, y desde la oleada 4 algunos misiles se dividen en dos en pleno vuelo. Puntaje por cada misil derribado más bonus de fin de oleada por ciudades y munición sobrevivientes, con récord guardado.",
      controles: "Click / toque en la pantalla; o flechas/WASD para mover la mira + ESPACIO para disparar", fecha: "2026-09-22",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "ciclos-neon", titulo: "Ciclos de Luz", archivo: "ciclos-neon.html",
      emoji: "🏍️", categoria: "arcade", tags: ["tron", "motos de luz", "estelas", "supervivencia", "2 jugadores", "cpu"],
      desc: "Motos de luz estilo Tron: dejan una estela sólida detrás que se convierte en pared; esquivá tu propia estela, la del rival y los bordes de la arena el mayor tiempo posible (y no podés girar 180°). Contra una CPU con 3 dificultades (la difícil calcula qué dirección te deja más área libre para intentar encerrarte) o de a dos en el mismo dispositivo. La velocidad sube con cada ronda, con racha de rondas ganadas seguidas y récord guardado por dificultad.",
      controles: "Flechas o WASD mueven tu moto; en 2 jugadores, J1 usa WASD y J2 las flechas; también hay cruceta táctil en pantalla", fecha: "2026-09-23",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "trivia-neon", titulo: "Trivia Neón", archivo: "trivia-neon.html",
      emoji: "🎓", categoria: "mental", tags: ["trivia", "preguntas", "cultura general", "quiz", "contrarreloj"],
      desc: "Quiz de opción múltiple: respondé preguntas de cultura general (geografía, ciencia, historia, entretenimiento, deportes, naturaleza) antes de que se acabe el tiempo. Las rachas de aciertos multiplican el puntaje, tenés 3 comodines por partida (50/50, saltar pregunta y tiempo extra, uno de cada uno) y 3 vidas: fallar o dejar correr el reloj te cuesta una. 3 dificultades que acortan el tiempo por pregunta y suben la proporción de preguntas difíciles, con récord de puntaje guardado por dificultad.",
      controles: "Click / toque en una opción, o teclas 1-4", fecha: "2026-09-24",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "dardos-neon", titulo: "Dardos Neón", archivo: "dardos-neon.html",
      emoji: "🎯", categoria: "deportes", tags: ["dardos", "darts", "501", "puntería", "cpu", "2 jugadores"],
      desc: "Dardos 301 a doble: mantené presionado sobre el tablero para apuntar — un aro de precisión palpita alrededor de la mira — y soltá cuando esté chico para clavarla justo ahí; grande, y el dardo se desvía. Turnos de 3 dardos: restá lo que anotás hasta llegar justo a 0 con un doble o el centro dorado (bullseye); si te pasás, llegás a 1, o no cerrás con doble, se anula todo el turno. Contra una CPU con 3 dificultades (mejor puntería cuanto más difícil) o de a dos en el mismo dispositivo, con récord de menos dardos para cerrar la partida guardado por dificultad.",
      controles: "Mantené presionado (mouse/touch) o ESPACIO para apuntar y soltá para tirar, flechas mueven la mira", fecha: "2026-09-25",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "gomoku-neon", titulo: "Gomoku Neón", archivo: "gomoku-neon.html",
      emoji: "⚪", categoria: "logica", tags: ["gomoku", "cinco en linea", "five in a row", "tablero", "cpu", "2 jugadores", "estrategia"],
      desc: "Cinco en línea sobre un tablero de intersecciones de 15×15: por turnos colocá una ficha en cualquier cruce libre y ganá alineando 5 fichas propias seguidas en horizontal, vertical o diagonal. Sin capturas: sólo importa quién arma la línea primero, y si se llena el tablero sin ganador es empate. Contra una CPU con 3 dificultades (detecta jugadas ganadoras y bloqueos inmediatos, y en las más altas busca con minimax y poda alfa-beta sobre una heurística de amenazas) o de a dos en el mismo dispositivo.",
      controles: "Click / toque en una intersección; flechas + Enter con teclado", fecha: "2026-09-26",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "tubos-neon", titulo: "Tubos Neón", archivo: "tubos-neon.html",
      emoji: "🚰", categoria: "logica", tags: ["pipe mania", "caños", "rotar piezas", "flujo", "contrarreloj", "niveles"],
      desc: "Pipe Mania neón: la grilla arranca con caños ya colocados pero girados al azar; tocalos para rotarlos 90° y armar el camino continuo desde el generador celeste hasta el desagüe dorado antes de que se acabe la cuenta regresiva. Ahí arranca el flujo solo, avanzando caño por caño (los que ya atravesó quedan bloqueados): si llega a uno mal orientado es fuga y se termina la partida. Cada nivel superado agranda la grilla, acelera el flujo y acorta la cuenta regresiva, con puntaje según el largo del camino y el nivel alcanzado, y récord guardado.",
      controles: "Click / toque en un caño para rotarlo 90°; flechas mueven el foco y Enter/espacio lo rota", fecha: "2026-09-27",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "aterrizaje-neon", titulo: "Aterrizaje Neón", archivo: "aterrizaje-neon.html",
      emoji: "🛸", categoria: "reflejos", tags: ["lunar lander", "fisica", "nave", "combustible", "pilotaje", "niveles"],
      desc: "Lunar Lander neón: rotá la nave y usá el impulso del motor para contrarrestar la gravedad y posarte en una de las plataformas del terreno, llegando derecho, lento y centrado. Las plataformas angostas rinden más puntos pero exigen más precisión; tocar el suelo fuera de una, muy rápido, ladeado o contra los bordes es choque y perdés una vida (3 en total). El combustible no se recarga en el aire, cada nivel trae un terreno nuevo con más gravedad y plataformas más chicas, con récord de puntaje guardado.",
      controles: "Flechas/WASD rotan e impulsan (arriba/W/espacio); en mobile, botones de rotar e impulso en pantalla", fecha: "2026-09-28",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "celulas-neon", titulo: "Células Neón", archivo: "celulas-neon.html",
      emoji: "🦠", categoria: "arcade", tags: ["agar.io", "celulas", "crecer", "bots", "supervivencia"],
      desc: "Agar.io neón: movete con el dedo/mouse (o flechas/WASD) por una arena llena de células rivales. Comé puntitos y células más chicas (verdes) para crecer; las más grandes (rojas) te devoran, y cuanto más masa tenés, más lento te movés. Dash con ESPACIO a cambio de un poco de masa. Los bots huyen, cazan y se comen entre sí; récord de masa máxima guardado.",
      controles: "Mouse/dedo o flechas/WASD para moverte; ESPACIO o botón DASH para el empujón; P pausa", fecha: "2026-09-29",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "reaccion-neon", titulo: "Reacción Neón", archivo: "reaccion-neon.html",
      emoji: "⚛️", categoria: "logica", tags: ["reaccion en cadena", "chain reaction", "explosiones", "tablero", "cpu", "2 jugadores", "estrategia"],
      desc: "Reacción en cadena por turnos: sumá una esfera a una celda vacía o tuya; al llegar a su masa crítica (2 en esquinas, 3 en bordes, 4 en el centro) la celda explota, reparte una esfera a cada vecina y las convierte a tu color, disparando cadenas. Ganá eliminando todas las esferas rival en un tablero de 6×8. Contra una CPU con 3 dificultades (la difícil mira dos jugadas adelante) o de a dos en el mismo dispositivo, con récord de racha de victorias guardado.",
      controles: "Click / toque en una celda; flechas + Enter con teclado; R reinicia", fecha: "2026-09-30",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "dinamita-neon", titulo: "Dinamita Neón", archivo: "dinamita-neon.html",
      emoji: "🧨", categoria: "accion", tags: ["bomberman", "bombas", "laberinto", "explosiones", "enemigos", "mejoras", "niveles"],
      desc: "Bomberman neón: plantá dinamitas para volar los bloques y a los bichos del laberinto. Las explosiones hacen reacción en cadena y también te alcanzan a vos, así que escapá antes de que estalle. Matá a todos los enemigos y entrá por la puerta dorada escondida bajo un bloque; los bloques sueltan mejoras de alcance, bombas extra y velocidad. Niveles con más enemigos que te persiguen, 3 vidas, tiempo límite y récord guardado.",
      controles: "Flechas/WASD para moverte, ESPACIO planta dinamita, P pausa; en mobile, cruceta y botón de bomba en pantalla", fecha: "2026-10-01",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "minero-neon", titulo: "Minero Neón", archivo: "minero-neon.html",
      emoji: "⛏️", categoria: "reflejos", tags: ["gold miner", "minero", "garfio", "oro", "timing", "dinamita"],
      desc: "Gold Miner neón: el garfio oscila solo y vos elegís el momento de lanzarlo. El oro grande vale mucho pero sube lento, las rocas pesan y casi no valen, los diamantes suben volando, las bolsas sorpresa regalan puntos, tiempo o dinamita, y los barriles TNT explotan y vuelan todo lo cercano. Tenés 2 dinamitas por nivel para soltar lo que te estorba. Juntá la meta antes de que se acabe el tiempo: cada nivel exige más. Récord guardado.",
      controles: "Toque en el canvas / ESPACIO / flecha abajo lanza el garfio; flecha arriba o D usa dinamita; P pausa; botones táctiles abajo", fecha: "2026-10-02",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "hielo-neon", titulo: "Hielo Neón", archivo: "hielo-neon.html",
      emoji: "❄️", categoria: "logica", tags: ["hielo", "deslizar", "puzzle", "rocas", "portal", "niveles"],
      desc: "Puzzle de hielo resbaloso: no podés frenar a voluntad, te deslizás en línea recta hasta chocar con una roca o el borde. Planificá el recorrido para frenar justo en el portal dorado con la menor cantidad de deslizamientos. 8 niveles con mapas generados al azar (siempre resolubles, el óptimo se calcula con búsqueda en amplitud), con deshacer, otro mapa y récord guardado por nivel.",
      controles: "Flechas/WASD, deslizar el dedo o tocar hacia donde querés ir; Z deshace, R reinicia",
      fecha: "2026-10-03",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "orbitas-neon", titulo: "Órbitas Neón", archivo: "orbitas-neon.html",
      emoji: "🪐", categoria: "puzzle", tags: ["gravedad", "órbitas", "planetas", "honda", "física", "puntería", "niveles"],
      desc: "Lanzá la sonda como con una honda y dejá que la gravedad de los planetas curve su trayectoria hasta el portal dorado. Chocar con un planeta o perderte en el espacio gasta un tiro: tenés 3 por nivel. Cada nivel genera un sistema nuevo (siempre con solución) con más planetas; los tiros que te sobran suman bonus, con récord guardado.",
      controles: "Arrastrá hacia atrás y soltá (mouse o dedo); teclado: ←/→ ángulo, ↑/↓ potencia, ESPACIO dispara, P pausa",
      fecha: "2026-10-04",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "cadena-neon", titulo: "Cadena Neón", archivo: "cadena-neon.html",
      emoji: "🔮", categoria: "puzzle", tags: ["esferas", "zuma", "colores", "combos", "puntería", "espiral", "niveles"],
      desc: "Una cadena de esferas de colores avanza en espiral hacia el agujero. Disparale esferas desde el centro: al juntar 3 o más del mismo color estallan, y si al cerrarse el hueco los extremos coinciden se arma una reacción en cadena con multiplicador. Cada nivel trae más esferas, más colores y más velocidad; 3 vidas y récord guardado.",
      controles: "Mouse o dedo para apuntar y tocar para disparar (tocá el centro para cambiar de esfera); teclado: ←/→ apunta, ESPACIO dispara, S cambia, P pausa",
      fecha: "2026-10-05",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "liana-neon", titulo: "Liana Neón", archivo: "liana-neon.html",
      emoji: "🪢", categoria: "arcade", tags: ["soga", "gancho", "péndulo", "balanceo", "lava", "física", "infinito"],
      desc: "Colgado de un gancho de luz, balanceate de ancla en ancla sobre un mar de lava. Mantené apretado para lanzar la soga al punto más cercano y soltá en el momento justo para salir disparado con el impulso del péndulo. La soga se acorta mientras colgás, hay orbes para juntar y cada vez más distancia entre anclas; récord guardado.",
      controles: "Mantené apretado (mouse, dedo o botón AGARRAR) para colgarte y soltá para saltar; teclado: ESPACIO/↑ mantenido, P pausa",
      fecha: "2026-10-06",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "enjambre-neon", titulo: "Enjambre Neón", archivo: "enjambre-neon.html",
      emoji: "💫", categoria: "arcade", tags: ["supervivencia", "enjambre", "mejoras", "disparo automático", "survivors", "niveles", "jefes"],
      desc: "Un enjambre de bichos neón te rodea y tu nave dispara sola al más cercano: vos sólo te movés. Juntá los cristales que sueltan para subir de nivel y elegir 1 de 3 mejoras (multidisparo, orbitales, nova, imán...). Aparecen jefes gigantes y cada minuto el enjambre es más denso. Récord guardado.",
      controles: "Arrastrá el dedo o el mouse para moverte; teclado: WASD/flechas, 1-2-3 elige mejora, P pausa",
      fecha: "2026-10-07",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "plinko-neon", titulo: "Plinko Neón", archivo: "plinko-neon.html",
      emoji: "🔴", categoria: "arcade", tags: ["plinko", "azar", "apuestas", "física", "fichas", "multiplicadores", "clavijas"],
      desc: "Soltá bolitas desde arriba y mirá cómo rebotan entre las clavijas hasta caer en un casillero con multiplicador. Elegí la apuesta (10 a 100 fichas) y el riesgo: el bajo paga parejo, el alto casi siempre pierde pero los bordes pagan x26. Empezás con 1000 fichas; el récord es el máximo que llegaste a juntar.",
      controles: "Mouse o dedo sobre el tablero (o ← →) para apuntar y botón SOLTAR (Espacio); teclado: 1-4 apuesta, R cambia el riesgo",
      fecha: "2026-10-08",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "domino-neon", titulo: "Dominó Neón", archivo: "domino-neon.html",
      emoji: "🁣", categoria: "logica", tags: ["dominó", "fichas", "cpu", "estrategia", "mesa", "azar", "clásico"],
      desc: "Dominó doble seis contra la CPU: 7 fichas cada uno, jugá las que coincidan con alguna punta de la mesa, robá del pozo si no tenés y quedate sin fichas antes que ella. Quien hace dominó suma los puntos de la mano rival (o gana el que menos suma si el juego se traba). Primero en llegar a 100 gana; récord guardado.",
      controles: "Tocá una ficha verde y, si entra de los dos lados, elegí la punta; botones ROBAR / PASAR; teclado: 1-9 juega esa ficha, D roba",
      fecha: "2026-10-09",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "laser-neon", titulo: "Láser Neón", archivo: "laser-neon.html",
      emoji: "🪞", categoria: "logica", tags: ["laser", "espejos", "rayo", "puzzle", "logica"],
      desc: "Puzzle de espejos: tocá los espejos para girarlos (/ ↔ \\) y guiá cada rayo láser hasta su blanco esquivando paredes y señuelos. 10 niveles generados al azar y siempre resolubles, de 1 a 3 rayos, con par de giros y récord por nivel.",
      controles: "Click / toque sobre un espejo; flechas + Enter con teclado", fecha: "2026-10-10",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "ajedrez-neon", titulo: "Ajedrez Neón", archivo: "ajedrez-neon.html",
      emoji: "♛", categoria: "logica", tags: ["ajedrez", "estrategia", "cpu", "tablero", "clásico", "jaque mate"],
      desc: "Ajedrez completo contra la CPU con las reglas de verdad: enroque, captura al paso, coronación, jaque, mate y tablas. Tres dificultades (la CPU piensa de 1 a 3 jugadas adelante), pista, deshacer, notación de jugadas y récord de ganadas, empates y perdidas.",
      controles: "Tocá una pieza y su destino; teclado: flechas + Enter, U deshace, H pista, N nueva partida", fecha: "2026-10-11",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "mancala-neon", titulo: "Semillas Neón", archivo: "mancala-neon.html",
      emoji: "🌱", categoria: "logica", tags: ["mancala", "kalah", "estrategia", "cpu", "tablero", "semillas"],
      desc: "Mancala (Kalah) contra la CPU: sembrá tus semillas en sentido antihorario, terminá en tu depósito para repetir turno y capturá los hoyos rivales. 3 dificultades, pista y racha de victorias.",
      controles: "Tocá uno de tus hoyos; teclado: 1–6 juegan el hoyo, H pista, N nueva partida", fecha: "2026-10-12",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "tinta-neon", titulo: "Tinta Neón", archivo: "tinta-neon.html",
      emoji: "✏️", categoria: "logica", tags: ["dibujar", "tinta", "física", "puzzle", "bolitas", "líneas", "gravedad"],
      desc: "Puzzle de física: las bolitas caen solas y vos dibujás líneas de tinta con el dedo para guiarlas hasta la copa dorada, esquivando las zonas rojas. Tinta limitada, 8 niveles y hasta 3 estrellas según cuánta tinta te sobre.",
      controles: "Arrastrá sobre el tablero para dibujar; Espacio suelta las bolitas, Z deshace, C borra, R reinicia", fecha: "2026-10-13",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "gemelos-neon", titulo: "Gemelos Neón", archivo: "gemelos-neon.html",
      emoji: "👯", categoria: "reflejos", tags: ["gemelos", "espejo", "esquivar", "gemas", "reflejos", "arcade"],
      desc: "Controlás dos orbes a la vez: lo que hacés con uno, el otro lo hace en espejo. Juntá gemas en ambos campos para subir el combo, esquivá los pinchos y agarrá escudos. Cada vez más rápido.",
      controles: "Arrastrá el dedo/mouse sobre el tablero; teclado: ← → o A D, Espacio pausa", fecha: "2026-10-14",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "cubetas-neon", titulo: "Cubetas Neón", archivo: "cubetas-neon.html",
      emoji: "🪣", categoria: "reflejos", tags: ["kaboom", "bombas", "atrapar", "cubetas", "reflejos", "arcade"],
      desc: "Estilo Kaboom: un bombardero errático tira bombas y vos las atrapás con tus 3 cubetas apiladas. Si se escapa una, explotan todas y perdés una cubeta. Cada ronda cae más rápido.",
      controles: "Arrastrá el dedo/mouse sobre el tablero; teclado: ← → o A D, Espacio pausa", fecha: "2026-10-15",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "territorio-neon", titulo: "Territorio Neón", archivo: "territorio-neon.html",
      emoji: "🔷", categoria: "arcade", tags: ["xonix", "qix", "territorio", "conquista", "estela", "arcade"],
      desc: "Estilo Xonix/Qix: salí de tu territorio, trazá una estela por el campo y volvé para quedarte con toda la zona sin enemigos. Si una esfera toca tu estela perdés una vida. Conquistá el 75% para pasar de nivel.",
      controles: "Deslizá el dedo sobre el tablero; teclado: flechas o WASD, Espacio pausa", fecha: "2026-10-16",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "equilibrio-neon", titulo: "Equilibrio Neón", archivo: "equilibrio-neon.html",
      emoji: "⚖️", categoria: "reflejos", tags: ["equilibrio", "balance", "fisica", "bola", "estrellas", "viento"],
      desc: "Inclinás una barra para hacer rodar la bola: atrapá las estrellas que caen, esquivá las bombas y aguantá las ráfagas de viento sin que la bola se caiga.",
      controles: "Arrastrá el dedo/mouse a izquierda o derecha; teclado: ← → o A D, Espacio pausa", fecha: "2026-10-17",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "sigilo-neon", titulo: "Sigilo Neón", archivo: "sigilo-neon.html",
      emoji: "🥷", categoria: "arcade", tags: ["sigilo", "stealth", "guardias", "infiltracion", "vision", "gemas"],
      desc: "Infiltrate hasta el portal sin que te vean: los guardias patrullan con un cono de visión que las paredes y columnas bloquean. Colate por las aberturas, escondete y juntá gemas. Si te ven unos instantes, perdés una vida.",
      controles: "Arrastrá el dedo/mouse como joystick; teclado: flechas o WASD, Espacio pausa", fecha: "2026-10-18",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "hex-neon", titulo: "Hex Neón", archivo: "hex-neon.html",
      emoji: "⬡", categoria: "logica", tags: ["hex", "hexagonos", "conexion", "tablero", "cpu", "2 jugadores", "estrategia"],
      desc: "El clásico juego de conexión sobre un tablero de 11×11 hexágonos: por turnos colocá una ficha y unite arriba con abajo (celeste) antes de que la CPU una izquierda con derecha (rosa). No existen los empates: cada ficha es a la vez ataque y bloqueo. Contra una CPU con 3 dificultades (evalúa el camino más corto de ambos y la difícil mira la mejor respuesta rival) o de a dos en el mismo dispositivo, con récord de menos fichas para ganar por dificultad.",
      controles: "Click / toque en una celda; teclado: flechas para mover el cursor, Enter o Espacio para jugar", fecha: "2026-10-19",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "clavijas-neon", titulo: "Clavijas Neón", archivo: "clavijas-neon.html",
      emoji: "📍", categoria: "logica", tags: ["solitario", "clavijas", "peg solitaire", "saltos", "tablero", "puzzle", "un jugador"],
      desc: "El solitario de clavijas: saltá una ficha sobre otra vecina hacia un hueco vacío y retirá la saltada, hasta dejar una sola en el tablero. Tres tableros (inglés en cruz, europeo y triángulo con saltos en 6 direcciones), resaltado de saltos posibles, deshacer ilimitado y récord de menos clavijas por tablero. Si la última queda en el hueco de arranque, es un final perfecto.",
      controles: "Click / toque en una clavija y luego en el hueco marcado; teclado: flechas, Enter o Espacio para elegir, U deshace, R reinicia", fecha: "2026-10-20",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "takuzu-neon", titulo: "Takuzu Neón", archivo: "takuzu-neon.html",
      emoji: "🔟", categoria: "logica", tags: ["takuzu", "binairo", "binario", "grilla", "puzzle", "deduccion", "un jugador"],
      desc: "Puzzle de lógica binaria: llená la grilla con fichas celestes y rosas sin poner nunca tres iguales seguidas, con la misma cantidad de cada color en cada fila y columna y sin filas ni columnas repetidas. Tres tamaños (6×6, 8×8 y 10×10) con puzzles generados al azar y solución única garantizada, errores marcados en rojo, pistas, deshacer y récord de tiempo por nivel.",
      controles: "Click / toque en una casilla para alternar vacío → celeste → rosa; teclado: flechas, 1 celeste, 2 rosa, 0 borra, Espacio alterna, U deshace, H pista", fecha: "2026-10-21",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "eco-neon", titulo: "Eco Neón", archivo: "eco-neon.html",
      emoji: "🦇", categoria: "arcade", tags: ["sonar", "ecolocalizacion", "cueva", "laberinto", "sigilo", "un jugador"],
      desc: "Explorá una cueva totalmente a oscuras lanzando pulsos de sonar que iluminan las paredes por unos segundos. Juntá los 3 cristales y escapá por el portal, pero cuidado: los murciélagos oyen cada pulso y salen a buscarte. Cuevas generadas al azar, más murciélagos en cada nivel, bonus por velocidad y récord guardado.",
      controles: "Flechas / WASD o arrastrar el dedo para moverte; Espacio o botón PULSO para lanzar el sonar", fecha: "2026-10-22",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "iman-neon", titulo: "Imán Neón", archivo: "iman-neon.html",
      emoji: "🧲", categoria: "arcade", tags: ["iman", "polaridad", "magnetismo", "fisica", "reflejos", "un jugador"],
      desc: "Tu partícula tiene carga positiva o negativa y los polos fijos del tablero la atraen o la repelen: las cargas opuestas se atraen. Invertí tu polaridad en el momento justo para curvar el camino, esquivar las paredes móviles y llegar a la meta antes de que se acabe el tiempo. Niveles al azar con más polos y paredes cada vez, bonus por tiempo y récord guardado.",
      controles: "Espacio, toque en el tablero o botón INVERTIR para cambiar la polaridad; flechas / WASD para un empujoncito", fecha: "2026-10-23",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "fusion-neon", titulo: "Fusión Neón", archivo: "fusion-neon.html",
      emoji: "🔮", categoria: "puzzle", tags: ["suika", "fusion", "orbes", "fisica", "merge"],
      desc: "Soltá orbes en el frasco: cuando dos iguales se tocan se fusionan en uno más grande, con física real. Llegá al orbe supernova y no dejes que la pila pase la línea roja.",
      controles: "Mouse / dedo para apuntar y soltar; ◄ ► o A D + Espacio con teclado", fecha: "2026-10-24",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "transito-neon", titulo: "Tránsito Neón", archivo: "transito-neon.html",
      emoji: "🚦", categoria: "reflejos", tags: ["transito", "semaforo", "interseccion", "autos", "control", "un jugador"],
      desc: "Vos sos el semáforo: tocá un auto para frenarlo y volvé a tocarlo para que siga. Dejá pasar a todos por la intersección sin que choquen en el cruce y sin que se desborde la fila en los bordes. Cada 10 autos sube el nivel y el tránsito se pone más denso; 3 vidas y récord guardado.",
      controles: "Tocá / cliqueá un auto para frenarlo o soltarlo; con teclado, las flechas frenan o sueltan el próximo auto que va en esa dirección", fecha: "2026-10-25",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "espejo-neon", titulo: "Espejo Neón", archivo: "espejo-neon.html",
      emoji: "🪞", categoria: "reflejos", tags: ["espejo", "dos naves", "carriles", "esquivar", "gemas", "un jugador"],
      desc: "Manejás dos naves a la vez, una en cada mitad de la pantalla, y se mueven en espejo: cuando una va a la izquierda, la otra va a la derecha. Esquivá los bloques rojos en las dos mitades y juntá gemas con cualquiera. Cada 8 gemas sube el nivel; 3 vidas y récord guardado.",
      controles: "◄ ► o A D; en el celu, tocá la mitad izquierda/derecha o deslizá", fecha: "2026-10-26",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "rotor-neon", titulo: "Rotor Neón", archivo: "rotor-neon.html",
      emoji: "🌀", categoria: "reflejos", tags: ["anillos", "orbita", "circular", "esquivar", "gemas", "combo", "un jugador"],
      desc: "Tu chispa gira sola por uno de tres anillos concéntricos. Saltá al anillo de adentro o de afuera para esquivar los arcos rojos (parpadean antes de volverse sólidos) y juntá las gemas doradas: cada una seguida sin chocar sube el combo hasta x5. Cada 8 gemas sube el nivel y la velocidad; 3 vidas y récord guardado.",
      controles: "▲▼ ◄► o W S A D; en el celu, tocá la mitad izquierda (adentro) o derecha (afuera)", fecha: "2026-10-27",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "nenufares-neon", titulo: "Nenúfares Neón", archivo: "nenufares-neon.html",
      emoji: "🐸", categoria: "reflejos", tags: ["rana", "nenufares", "saltar", "agua", "luciernagas", "racha", "un jugador"],
      desc: "Tocá un nenúfar cercano para que tu rana salte hasta ahí: cada pad se hunde mientras estás encima, los rosados rápido y los celestes se mueven. Juntá luciérnagas, encadená saltos rápidos para subir la racha hasta x5 y trepá lo más alto que puedas. Récord guardado.",
      controles: "Tocá o cliqueá un nenúfar; con teclado ▲▼◄► o W A S D saltan al pad más cercano en esa dirección", fecha: "2026-10-28",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "cierre-neon", titulo: "Cierre Neón", archivo: "cierre-neon.html",
      emoji: "🔢", categoria: "mental", tags: ["dados", "shut the box", "cajas", "suma", "azar", "logica", "un jugador"],
      desc: "Shut the Box: tirá los dados y cerrá las cajas del 1 al 9 que sumen exactamente el total. Cuando ya no hay combinación posible la ronda termina y sumás 45 menos lo que quedó abierto; cerrá las 9 para un bonus de +50. Cinco rondas y récord guardado.",
      controles: "Tocá las cajas o usá las teclas 1-9; Espacio/Enter tira los dados, Esc limpia la selección", fecha: "2026-10-29",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "garra-neon", titulo: "Garra Neón", archivo: "garra-neon.html",
      emoji: "🕹️", categoria: "reflejos", tags: ["garra", "claw", "maquina", "premios", "punteria", "azar", "un jugador"],
      desc: "Máquina de premios: mové la garra, bajala sobre un osito, regalo o diamante y llevalo a la salida. Cuanto más centrada, más firme el agarre; los premios caros se resbalan y las bombas restan puntos. 8 intentos, bonus por vaciar la máquina y récord guardado.",
      controles: "◄ ► / A D mueven, Espacio / ↓ baja la garra; en táctil arrastrá sobre la máquina y tocá BAJAR", fecha: "2026-10-30",
      origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "pesca-neon", titulo: "Pesca Neón", archivo: "pesca-neon.html",
      emoji: "🎣", categoria: "reflejos", tags: ["pesca", "caña", "tension", "timing", "peces", "un jugador"],
      desc: "Lanzá la caña, esperá el ¡! y clavá el anzuelo a tiempo. Después mantené apretado para subir la zona verde y soltá para bajarla: seguí al pez para llenar la barra antes de que se escape. Desde pececitos hasta tiburones, con racha de bonus, 10 lanzamientos y récord guardado.",
      controles: "Tocá / Espacio para lanzar y clavar; mantené apretado (Espacio / ↑ / W) para subir la zona de tensión",
      fecha: "2026-10-31", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "platillos-neon", titulo: "Platillos Neón", archivo: "platillos-neon.html",
      emoji: "🎯", categoria: "accion", tags: ["tiro al plato", "punteria", "combos", "platillos", "un jugador"],
      desc: "Tiro al plato neón: salen platillos volando y vos tenés 2 cartuchos para dispararles tocando donde van a pasar. Cada disparo explota en un círculo, así que juntar varios en un tiro da bonus. Los dorados recargan al instante, las minas rojas restan vida y si un platillo cae al piso también. Oleadas cada vez más rápidas, combo hasta x5 y récord guardado.",
      controles: "Tocá / clic para disparar donde apuntás; con teclado, flechas o WASD para mover la mira y Espacio para disparar",
      fecha: "2026-11-01", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "arquero-neon", titulo: "Arquero Neón", archivo: "arquero-neon.html",
      emoji: "🏹", categoria: "accion", tags: ["arco", "flechas", "viento", "punteria", "blanco", "un jugador"],
      desc: "Tiro con arco: arrastrá hacia atrás desde el arco y soltá para disparar. El viento desvía la flecha y los blancos se achican y se mueven; el centro da 150, los globos dorados +25 y las rachas multiplican. 10 flechas y récord guardado.",
      controles: "Arrastrá hacia atrás y soltá; con teclado ▲▼ ángulo, mantené Espacio para cargar y soltá para disparar",
      fecha: "2026-11-02", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "penales-neon", titulo: "Penales Neón", archivo: "penales-neon.html",
      emoji: "⚽", categoria: "accion", tags: ["futbol", "penales", "arquero", "punteria", "timing", "un jugador"],
      desc: "Tanda de 5 penales: fijá la mira sobre el arco y frená la barra de potencia en la zona verde. Muy floja la ataja cualquiera, muy fuerte se va por arriba; los ángulos valen doble, las rachas multiplican y el arquero aprende a leerte.",
      controles: "Mové la mira y tocá; tocá de nuevo en la zona verde. Teclado: flechas mueven la mira, Espacio confirma",
      fecha: "2026-11-03", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "ola-neon", titulo: "Ola Neón", archivo: "ola-neon.html",
      emoji: "🏄", categoria: "reflejos", tags: ["colinas", "velocidad", "surf", "estrellas", "un jugador"],
      desc: "Surfeá colinas neón al atardecer: mantené apretado para clavarte en las bajadas, ganá velocidad y salí volando en la cresta. Aterrizá apretando en una bajada para un deslizamiento perfecto. Juntá estrellas para alargar el día; si te quedás sin velocidad o se pone el sol, se acabó. Récord guardado.",
      controles: "Mantené apretado (toque / clic / Espacio / ↓) para clavarte; soltá para volar",
      fecha: "2026-11-04", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "radar-neon", titulo: "Radar Neón", archivo: "radar-neon.html",
      emoji: "📡", categoria: "reflejos", tags: ["radar", "sonar", "puntería", "visión", "un jugador"],
      desc: "El radar sólo muestra lo que su barrido ilumina: tocá los intrusos rojos mientras brillan antes de que lleguen al centro, evitá a los aliados verdes y usá el pulso dorado para limpiar todo. Combos, niveles y récord guardado.",
      controles: "Tocá / clic sobre los blips mientras brillan. Teclado: Espacio golpea el blip más brillante",
      fecha: "2026-11-05", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "soga-neon", titulo: "Soga Neón", archivo: "soga-neon.html",
      emoji: "🪢", categoria: "reflejos", tags: ["soga", "salto", "timing", "ritmo", "un jugador"],
      desc: "Saltá la soga al ritmo justo: si seguís en el piso cuando pasa por tus pies, te enreda. Saltá en el momento perfecto para duplicar los puntos y armá rachas hasta x5. Desde el nivel 3 aparece una segunda soga y más adelante el ritmo se acelera y se descompone. 3 vidas y récord guardado.",
      controles: "Tocá la pantalla / clic, o Espacio / ↑ para saltar",
      fecha: "2026-11-06", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "rayo-neon", titulo: "Rayo Neón", archivo: "rayo-neon.html",
      emoji: "⚡", categoria: "accion", tags: ["rayo", "cadena", "electricidad", "defensa", "puntería", "un jugador"],
      desc: "Defendé el núcleo lanzando rayos que saltan de enemigo en enemigo: cuanto más juntos, más larga la cadena y más puntos. Morados de 2 golpes, dorados veloces y drones verdes que no hay que tocar. Energía limitada, olas y récord guardado.",
      controles: "Tocá / clic sobre los enemigos. Teclado: Espacio lanza el rayo al más cercano",
      fecha: "2026-11-07", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "vias-neon", titulo: "Vías Neón", archivo: "vias-neon.html",
      emoji: "🚂", categoria: "reflejos", tags: ["trenes", "vías", "cambiavías", "colores", "gestión", "un jugador"],
      desc: "Los trenes de colores bajan por 4 vías: tocá los cruces para activar o desactivar los desvíos y guiar cada uno a la estación de su mismo color. Un tren en la estación equivocada cuesta una vida; las entregas seguidas multiplican hasta x5. Cada nivel acelera el servicio. Récord guardado.",
      controles: "Tocá / clic sobre los cruces numerados. Teclado: 1-8 activan cada cruce",
      fecha: "2026-11-08", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "pastor-neon", titulo: "Pastor Neón", archivo: "pastor-neon.html",
      emoji: "🐕", categoria: "accion", tags: ["perro", "ovejas", "pastoreo", "lobos", "arcade", "un jugador"],
      desc: "Sos el perro pastor: las ovejas huyen de vos, así que arrealas hasta el corral antes de que se acabe el tiempo. Desde el nivel 2 aparecen lobos que se llevan ovejas si no los espantás. Tres ovejas perdidas y termina la jornada. Récord guardado.",
      controles: "Arrastrá el dedo / mouse para mover al perro. Teclado: flechas o WASD",
      fecha: "2026-11-09", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "resortera-neon", titulo: "Resortera Neón", archivo: "resortera-neon.html",
      emoji: "🎯", categoria: "accion", tags: ["honda", "resortera", "puntería", "rebotes", "física", "un jugador"],
      desc: "Arrastrá hacia atrás y soltá: la bola rebota en paredes y barreras. Rompé todos los cristales con las bolas que tengas; los dorados dan bola extra y los rojos explotan y arrastran a los vecinos. Combos, niveles y récord guardado.",
      controles: "Arrastrá hacia atrás y soltá. Teclado: ←→ apuntar, ↑↓ fuerza, espacio dispara",
      fecha: "2026-11-10", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "malabares-neon", titulo: "Malabares Neón", archivo: "malabares-neon.html",
      emoji: "🤹", categoria: "reflejos", tags: ["malabares", "pelotas", "circo", "toques", "racha", "un jugador"],
      desc: "Tocá las pelotas para mantenerlas en el aire: si les pegás de costado salen para el otro lado. Los toques en la zona caliente, abajo de todo, valen doble y arman racha hasta x5. Cada 12 toques entra una pelota más; agarrá las estrellas y no toques las bombas. Tres caídas y se termina el show. Récord guardado.",
      controles: "Tocá / clic sobre las pelotas. Teclado: espacio tira la más baja, ← → para mandarla de costado, P pausa",
      fecha: "2026-11-11", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "espiral-neon", titulo: "Espiral Neón", archivo: "espiral-neon.html",
      emoji: "🔻", categoria: "reflejos", tags: ["espiral", "torre", "caida", "pelota", "girar", "bola de fuego", "un jugador"],
      desc: "La pelota rebota sola: girá la torre para que caiga por los huecos de cada piso y llegue a la meta dorada. Los tramos rojos te sacan una vida; atravesá 3 pisos seguidos sin rebotar y te volvés una bola de fuego que rompe todo. Gemas, pisos que giran solos desde el nivel 3 y récord guardado.",
      controles: "Arrastrá de costado para girar la torre. Teclado: ← → (A D) giran, P pausa",
      fecha: "2026-11-12", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "bombero-neon", titulo: "Bombero Neón", archivo: "bombero-neon.html",
      emoji: "🚒", categoria: "accion", tags: ["bombero", "fuego", "manguera", "agua", "puntería", "rescate", "un jugador"],
      desc: "Se prende fuego el Hotel Neón: mantené apretado para tirar agua y apuntá un poco más arriba, porque el chorro cae con la gravedad. Los fuegos crecen y se contagian a las ventanas vecinas; salvá a los vecinos que piden ayuda, cuidá el tanque y, desde el nivel 3, calculá el viento. Combos, niveles y récord guardado.",
      controles: "Mantené apretado y arrastrá para apuntar el chorro (el camión te sigue). Teclado: ← → mueven, ↑ ↓ apuntan, espacio tira agua, P pausa",
      fecha: "2026-11-13", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "mezcla-neon", titulo: "Mezcla Neón", archivo: "mezcla-neon.html",
      emoji: "🖌️", categoria: "mental", tags: ["colores", "rgb", "mezcla", "luz", "memoria", "contra reloj", "un jugador"],
      desc: "Mezclá luz roja, verde y azul hasta clavar el color objetivo antes de que se acabe el tiempo: cuando coincide exacto, pasa solo. Llegar con la menor cantidad de toques da PERFECTO y racha hasta x5; cada nivel suma tonos por canal, aparecen objetivos dorados y desde el nivel 4 el color se apaga y hay que memorizarlo. Pistas, 3 vidas y récord guardado.",
      controles: "Tocá + / − en cada canal. Teclado: Q/A rojo, W/S verde, E/D azul, 1 2 3 suman y vuelven a cero, H pista, V ver objetivo, P pausa",
      fecha: "2026-11-14", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "dagas-neon", titulo: "Dagas Neón", archivo: "dagas-neon.html",
      emoji: "🗡️", categoria: "reflejos", tags: ["dagas", "lanzar", "núcleo", "giro", "timing", "jefes", "un jugador"],
      desc: "Lanzá dagas a un núcleo que gira y clavalas todas para romperlo, pero si pegás contra otra daga rebota y perdés una vida. Las gemas del borde suman puntos, los lanzamientos seguidos arman racha hasta x5 y el núcleo cambia de ritmo: vaivén, arranca y frena, y cada 5 niveles un jefe errático. Récord guardado.",
      controles: "Tocá / clic en cualquier lado para lanzar. Teclado: espacio o ↑ lanza, P pausa",
      fecha: "2026-11-15", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "puente-neon", titulo: "Puente Neón", archivo: "puente-neon.html",
      emoji: "🌉", categoria: "reflejos", tags: ["puente", "estirar", "timing", "pilares", "saltar", "estrellas", "un jugador"],
      desc: "Mantené apretado para estirar un puente de luz y soltalo para que caiga sobre el próximo pilar: si queda corto o largo, al vacío. Clavarlo en el centro rosa es PERFECTO y arma racha hasta x5. Mientras cruzás, saltá para juntar estrellas y esquivar chispas; los pilares se achican, se alejan y desde el nivel 3 se mueven. Pilares dorados dan vida extra. Récord guardado.",
      controles: "Mantené apretado (o espacio / ↑) para estirar y soltá para tirar el puente; tocá mientras cruzás para saltar. P pausa",
      fecha: "2026-11-16", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "inundacion-neon", titulo: "Inundación Neón", archivo: "inundacion-neon.html",
      emoji: "🌊", categoria: "logica", tags: ["inundar", "colores", "flood", "mancha", "movidas", "estrategia", "un jugador"],
      desc: "Tu mancha arranca en la esquina: elegí un color y se tiñe entera, absorbiendo las celdas vecinas de ese color. Cubrí todo el tablero antes de quedarte sin movidas. Estrellas que suman puntos, rayos que dan una movida extra, piedras desde el nivel 5 y OLAS cuando absorbés 12+ celdas de una. Terminar con la mínima cantidad de movidas es PERFECTO, con racha hasta x5. Récord guardado.",
      controles: "Tocá un color de la paleta o una celda del tablero. Teclado: 1-6 elegís color, H pista",
      fecha: "2026-11-18", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "arpon-neon", titulo: "Arpón Neón", archivo: "arpon-neon.html",
      emoji: "🔱", categoria: "accion", tags: ["arpón", "burbujas", "partir", "rebote", "disparar", "plataformas", "un jugador"],
      desc: "Disparale el arpón a las burbujas que rebotan: cada una se parte en dos más chicas hasta que las más chiquitas revientan, y si una te toca perdés una vida. Reventar seguido arma racha hasta x5; premios de doble arpón, reloj que congela, escudo y ancla; burbujas doradas que valen oro, plataformas desde el nivel 4 y bonus por tiempo y por nivel PERFECTO. Récord guardado.",
      controles: "Botones ◀ ▶ y 🔱 en pantalla, o arrastrá el dedo para moverte. Teclado: ← → / A D moverse, espacio / ↑ disparar, P pausa",
      fecha: "2026-11-19", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "bumeran-neon", titulo: "Bumerán Neón", archivo: "bumeran-neon.html",
      emoji: "🪃", categoria: "accion", tags: ["bumerán", "boomerang", "puntería", "invasores", "combo", "ida y vuelta", "un jugador"],
      desc: "Tocá donde quieras tirar el bumerán: hace un rulo hasta ese punto y vuelve a tu mano, pegándole a todo lo que cruza a la ida y a la vuelta. Que ningún invasor toque el piso. Cada golpe del mismo tiro sube el combo hasta x5 y pegar a la ida y a la vuelta da bonus. Acorazados de 2 golpes, escudados que sólo caen desde arriba, zigzagueantes y dorados; premios de doble bumerán, fuego, cámara lenta y vida. Récord guardado.",
      controles: "Tocá arriba para tirar al punto; arrastrá en la franja de abajo (o en cualquier lado mientras vuela) para moverte. Teclado: ← → / A D moverse, ↑ / espacio tirar a la mira, Q / E diagonal, P pausa",
      fecha: "2026-11-20", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "sumo-neon", titulo: "Sumo Neón", archivo: "sumo-neon.html",
      emoji: "🤼", categoria: "accion", tags: ["sumo", "empujar", "ring", "física", "embestida", "combo", "un jugador"],
      desc: "Empujá a todos los rivales fuera del ring antes de que te saquen a vos. Tocá un punto para embestir hacia ahí y arrastrá para moverte; el ring se achica en cada oleada. Sacar varios seguidos sube el combo hasta x5. Pesados que casi no se mueven, embestidores que avisan antes de cargar, jefes cada 5 oleadas y dorados que sueltan premios: ancla, turbo, red de seguridad y vida. PERFECTO por oleada sin caerte y récord guardado.",
      controles: "Tocá un punto para embestir hacia ahí; arrastrá para moverte como con un joystick (con un segundo dedo embestís). Teclado: flechas / WASD moverse, espacio embestir, P pausa",
      fecha: "2026-11-21", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "esqui-neon", titulo: "Esquí Neón", archivo: "esqui-neon.html",
      emoji: "🎿", categoria: "deportes", tags: ["esquí", "slalom", "nieve", "bajada", "puertas", "saltos", "combo", "un jugador"],
      desc: "Slalom de luz: bajá la montaña pasando entre los dos banderines de cada puerta. Cuanto más derecho bajás, más rápido vas; doblar fuerte frena. Pasar por el centro es PERFECTO y la racha sube hasta x5; las puertas doradas valen doble. Esquivá pinos, rocas y bolas de nieve, cuidado con el hielo resbaloso y volá en las rampas haciendo giros de 360° (¡aterrizá derecho!). Premios: cámara lenta, escudo y vida. Bonus por tiempo, PERFECTO por pista y récord guardado.",
      controles: "Mantené apretado a un costado del esquiador para doblar hacia ahí; en el aire, tocá para girar 360°. Teclado: ← → / A D doblar, espacio girar en el aire, P pausa",
      fecha: "2026-11-22", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "ascensor-neon", titulo: "Ascensor Neón", archivo: "ascensor-neon.html",
      emoji: "🛗", categoria: "reflejos", tags: ["ascensor", "gestión", "pasajeros", "pisos", "paciencia", "combo", "un jugador"],
      desc: "Sos el ascensorista de una torre de luz: tocá un piso y el ascensor va para allá. Al abrir las puertas bajan los que llegaron a destino y suben los que esperan (entran 6). Cada pasajero muestra a qué piso va y un anillo de paciencia: si se le acaba, se va enojado y perdés una vida. Entregá rápido para hacer PERFECTO y subir la racha hasta x5. VIP que valen doble, mudanzas que ocupan dos lugares, gente apurada y más pisos en cada turno. Premios: turbo, calma, vida y estrellas. Récord guardado.",
      controles: "Tocá el piso al que querés mandar el ascensor (podés cambiar de idea en el camino). Teclado: ↑ ↓ / W S piso a piso, 0-9 ir directo (0 = PB), P pausa",
      fecha: "2026-11-23", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "parrilla-neon", titulo: "Parrilla Neón", archivo: "parrilla-neon.html",
      emoji: "🥩", categoria: "reflejos", tags: ["parrilla", "asado", "cocina", "timing", "gestión", "pedidos", "combo", "un jugador"],
      desc: "Sos el parrillero de un asado de luz: elegí un corte de la tabla (chorizo, morcilla, provoleta, vacío, molleja) y tiralo en la parrilla. Cuando la barra de cocción llega a la zona verde, dalo vuelta; cuando el otro lado también está, servilo al comensal que lo pidió. Clavar los dos lados en la franja dorada es PERFECTO y la racha sube hasta x5. Atrás el fuego es fuerte y adelante suave, desde la mesa 3 hay llamaradas y clientes VIP. Si algo se quema o alguien se cansa de esperar, perdés una vida. Premios: chimichurri x2, brasas bajas, picada y vida. Récord guardado.",
      controles: "Tocá un corte de la tabla y después un lugar libre de la parrilla; tocá lo que se está cocinando para darlo vuelta y otra vez para servirlo. Teclado: Q W E R T elegir corte, 1-6 lugar de la parrilla, espacio agarrar premio, P pausa",
      fecha: "2026-11-24", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "barrilete-neon", titulo: "Barrilete Neón", archivo: "barrilete-neon.html",
      emoji: "🪁", categoria: "reflejos", tags: ["barrilete", "cometa", "viento", "tensión", "física", "combo", "un jugador"],
      desc: "Remontá un barrilete de luz sobre la ciudad: mantené apretado para tirar del hilo y que suba hacia donde apuntás, soltá para que baje planeando con el viento. Cuanto más alto, más puntos por segundo, pero arriba sopla más fuerte y la tensión sube más rápido: si te quedás en la zona roja, el hilo se corta. Juntá estrellas para la racha hasta x5, esquivá pájaros (si chocan el hilo te dan un tirón), y desde la ronda 2 cruzá tu hilo con el de los barriletes rivales tirando fuerte para cortarlos antes de que te corten a vos. Ráfagas, bandadas y rayos desde la ronda 4. Premios: hilo de vidrio, brisa suave, puntos x2 y vida. Récord guardado.",
      controles: "Mantené apretado (táctil/mouse) para tirar del hilo y movete para apuntar; con mouse apuntás también sin apretar. Teclado: espacio / ↑ / W tirar, ← → / A D mover, P pausa",
      fecha: "2026-11-25", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "globo-neon", titulo: "Globo Neón", archivo: "globo-neon.html",
      emoji: "🎈", categoria: "reflejos", tags: ["globo", "aerostático", "viento", "altura", "aterrizaje", "física", "combo", "un jugador"],
      desc: "Pilotá un globo aerostático sobre la ciudad de noche: sólo controlás la altura. Mantené apretado para prender el quemador y que el aire se caliente (subís con retardo), soltá para que se enfríe o abrí la válvula para bajar rápido. Cada capa de altura tiene su propio viento, así que para avanzar tenés que buscar la que sopla para tu lado. Aterrizá suave en la pista dorada al final de cada etapa (al centro es PERFECTO). Cuidá el gas, juntá estrellas para la racha hasta x5 y esquivá edificios, antenas, pájaros, tormentas con rayos y drones. Los vientos cambian desde la etapa 3. Premios: gas, escudo, puntos x2 y vida. Récord guardado.",
      controles: "Mantené apretado en cualquier lado para el quemador; botón VÁLVULA abajo a la izquierda para bajar rápido. Teclado: espacio / ↑ / W quemador, ↓ / S válvula, P pausa",
      fecha: "2026-11-26", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "escoba-neon", titulo: "Escoba Neón", archivo: "escoba-neon.html",
      emoji: "🧹", categoria: "logica", tags: ["escoba", "escoba de 15", "cartas", "naipes", "cartas españolas", "suma", "vs cpu", "un jugador"],
      desc: "El clásico de cartas españolas contra la CPU: tocá una carta de tu mano y las de la mesa hasta sumar 15 justo para levantarlas (sota 8, caballo 9, rey 10). Si dejás la mesa vacía es ESCOBA y sumás un punto al toque. Al final de cada mano se cuentan más cartas, más oros, el 7 de oro y más sietes. Cuidado con lo que tirás: si la mesa queda sumando entre 5 y 14, la CPU te barre. Tres dificultades, partidas a 15, 21 o 30, 3 pistas por partida y racha de victorias guardada.",
      controles: "Tocá una carta de tu mano, después las de la mesa, y LEVANTAR (o TIRAR A LA MESA). Teclado: 1-3 tu mano, A-Z cartas de la mesa, Enter levantar, T tirar, H pista, Esc limpiar",
      fecha: "2026-11-27", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "lazo-neon", titulo: "Lazo Neón", archivo: "lazo-neon.html",
      emoji: "➰", categoria: "reflejos", tags: ["lazo", "dibujar", "encerrar", "luces", "trazo", "combo", "táctil", "un jugador"],
      desc: "Dibujá un lazo de luz con el dedo y cruzá tu propia línea para cerrarlo: todo lo que quede adentro es tuyo. Varias luces en un mismo lazo multiplican los puntos y suben la racha hasta x5 (5 o más es PERFECTO). Las chispas rojas cortan tu línea si la tocan y te sacan una vida si las encerrás; las moradas tienen cáscara y hay que enlazarlas dos veces, las doradas dan tiempo. La línea tiene largo limitado, cada nivel tiene una meta contra reloj y desde el nivel 5 las chispas te persiguen. Premios: cámara lenta, lazo largo, puntos x2 y vida. Récord guardado.",
      controles: "Arrastrá para dibujar y cruzá tu propia línea (o volvé cerca del inicio) para cerrar el lazo. Teclado: flechas / WASD mueven el lápiz, mantené espacio para dibujar, P pausa",
      fecha: "2026-11-28", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "ganzua-neon", titulo: "Ganzúa Neón", archivo: "ganzua-neon.html",
      emoji: "🔐", categoria: "reflejos", tags: ["ganzúa", "cerradura", "lockpicking", "pines", "timing", "sigilo", "combo", "un jugador"],
      desc: "Abrí cerraduras con una ganzúa: mantené apretado sobre un pin para levantarlo y soltá justo cuando la separación entre los pernos toque la línea de corte, ¡CLIC! Sólo traba un pin a la vez y el orden es secreto: el que traba sube lento y con resistencia, los sueltos suben rápido. Si lo pasás de largo se gasta la ganzúa. Clavá el centro para un PERFECTO (racha hasta x5). Pines carrete con falso clic, pines trampa que tiran todo abajo, cerraduras blindadas donde sólo te guían las luces, alarma contra reloj y pines dorados con premios (refuerzo, tiempo, lupa, x2, ganzúa extra). Récord guardado.",
      controles: "Mantené apretado sobre un pin para levantarlo y soltá en la línea verde (podés deslizar a otro pin sin levantar el dedo). Teclado: ← → / A D o 1-7 eligen pin, mantené espacio / ↑ / W para levantar, P pausa",
      fecha: "2026-11-29", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "nudos-neon", titulo: "Nudos Neón", archivo: "nudos-neon.html",
      emoji: "🪢", categoria: "puzzle", tags: ["nudos", "desenredar", "grafo", "red", "cruces", "contrarreloj", "combo", "un jugador"],
      desc: "Una red de luz quedó toda enredada: arrastrá los nudos hasta que ningún hilo se cruce con otro. Los hilos que se cruzan brillan en rojo y los nudos libres se ponen verdes; siempre tiene solución. Corrés contra reloj y cada red resuelta te devuelve tiempo; resolvela antes del tiempo par para un PERFECTO (racha hasta x5) y un premio. Redes cada vez más grandes, nudos clavados que no se mueven, nudos inquietos que bailan solos y dorados que dan bonus. Pistas, congelar el reloj y mezclar. Récord guardado.",
      controles: "Arrastrá cada nudo con el dedo o el mouse. Teclado: Tab / Q E eligen nudo, flechas / WASD lo mueven (Shift rápido), H pista, F congelar, M mezclar, P pausa",
      fecha: "2026-11-30", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "molino-neon", titulo: "Molino Neón", archivo: "molino-neon.html",
      emoji: "⚙️", categoria: "logica", tags: ["molino", "nine men's morris", "tres en línea", "tablero", "estrategia", "vs cpu", "un jugador"],
      desc: "El clásico juego del Molino contra la CPU: cada uno tiene 9 fichas. Primero las ponen por turnos, después las mueven por las líneas a un punto vecino libre. Armá tres en línea para hacer MOLINO y sacale una ficha al rival (las que están en un molino quedan protegidas). Con sólo 3 fichas podés volar a cualquier punto. Ganás si dejás a la CPU con 2 fichas o encerrada sin movidas. Tres dificultades (x1, x2, x3), racha de victorias que multiplica hasta x5, PERFECTO si ganás sin perder fichas, 3 pistas por partida y récord guardado.",
      controles: "Tocá un punto libre para poner ficha; para mover tocá tu ficha y después el destino (o arrastrala). Con molino, tocá la ficha rosa a sacar. Teclado: flechas mueven el cursor, Enter / espacio eligen, Esc suelta, H pista",
      fecha: "2026-12-01", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "islas-neon", titulo: "Islas Neón", archivo: "islas-neon.html",
      emoji: "🏝️", categoria: "logica", tags: ["islas", "puentes", "hashi", "hashiwokakero", "lógica", "contrarreloj", "combo", "un jugador"],
      desc: "Un archipiélago de luz para unir con puentes: cada isla dice cuántos puentes tienen que salir de ella. Tendelos horizontales o verticales, de a uno o dos por par, sin que se crucen nunca, y dejá todas las islas conectadas. Mapas generados al azar y cada vez más grandes, contra reloj: cada mapa resuelto te devuelve tiempo. Terminalo antes del tiempo par y sin pistas para un PERFECTO (racha hasta x5); las islas doradas dan segundos extra. Deshacer, pistas, borrar y récord guardado.",
      controles: "Arrastrá desde una isla hacia su vecina (o tocá una y después la otra): 1 → 2 → ningún puente. Tocar un puente también lo cambia. Teclado: flechas mueven el cursor, WASD tienden puente, Z deshacer, H pista, R borrar, P pausa",
      fecha: "2026-12-02", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "faro-neon", titulo: "Faro Neón", archivo: "faro-neon.html",
      emoji: "🗼", categoria: "reflejos", tags: ["faro", "barcos", "haz de luz", "rocas", "piratas", "noche", "combo", "un jugador"],
      desc: "Sos el farero en una noche cerrada: girá el haz de luz para guiar a los barcos hasta el puerto. Un barco iluminado ve las rocas, las esquiva y navega rápido; a oscuras va lento, a ciegas y se pone nervioso hasta entrar en pánico. Si choca perdés una vida. Entregá seguido para la racha (hasta x5) y llevalos sin que se pongan nerviosos para un PERFECTO. Desde la noche 2 aparecen piratas que acechan en la oscuridad (alumbralos para espantarlos), después niebla que tapa el haz y témpanos que se mueven. Barriles con premios, bengalas para iluminar una zona y récord guardado.",
      controles: "Mové el dedo o el mouse sobre el mar para apuntar el faro. Teclado: ← → / A D giran el haz, B o espacio tiran una bengala, P pausa",
      fecha: "2026-12-03", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "gravedad-neon", titulo: "Gravedad Neón", archivo: "gravedad-neon.html",
      emoji: "🔃", categoria: "reflejos", tags: ["gravedad", "runner", "invertir", "pinchos", "abismo", "un botón", "combo", "un jugador"],
      desc: "Tu cubo corre solo por un túnel de luz y no puede saltar: lo único que podés hacer es invertir la gravedad para caer al techo o volver al piso. Esquivá pinchos, abismos y bloques flotantes; juntá orbes seguidos para la racha (hasta x5) y cruzá un sector entero sin golpes para un PERFECTO. Cada sector es más rápido y suma trampas: puentes sobre el vacío, sierras que suben y bajan y placas que te dan vuelta solas. Cajas con escudo, imán, cámara lenta y vida, y récord guardado.",
      controles: "Tocá el túnel o el botón INVERTIR (o clic, espacio, ↑ ↓, W S) para dar vuelta la gravedad; sólo funciona apoyado. P pausa, M silencia",
      fecha: "2026-12-04", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "kakuro-neon", titulo: "Kakuro Neón", archivo: "kakuro-neon.html",
      emoji: "➕", categoria: "logica", tags: ["kakuro", "sumas", "números", "crucigrama", "lógica", "contrarreloj", "combo", "un jugador"],
      desc: "Un crucigrama de números: completá cada casillero con un dígito del 1 al 9 para que cada fila y columna sume lo que dice su pista, sin repetir dígitos dentro de una misma suma. Tableros generados al azar con solución única, cada vez más grandes (de 4×4 a 8×8). Corrés contra reloj: resolvé antes del tiempo par y sin pistas para un PERFECTO con racha hasta x5. Sumas doradas que dan segundos extra, modo notas, ayudita de combinaciones posibles, pistas, deshacer y récord guardado.",
      controles: "Tocá un casillero y elegí el número en el teclado de abajo (NOTAS para anotar candidatos). Teclado: flechas/WASD mueven, 1-9 escriben, 0 o ⌫ borran, N notas, C combos, Z deshacer, H pista, P pausa",
      fecha: "2026-12-05", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "fuegos-neon", titulo: "Fuegos Neón", archivo: "fuegos-neon.html",
      emoji: "🎆", categoria: "reflejos", tags: ["fuegos artificiales", "timing", "reflejos", "puntería", "combo", "un jugador"],
      desc: "Sos el pirotécnico del show: los cohetes salen de 5 morteros y suben hacia su aro marcado en el cielo; tocá su columna para hacerlos explotar justo adentro. En el centro es PERFECTO y la racha multiplica hasta x5; si un cohete se apaga sin explotar o lo detonás fuera del aro, perdés una mecha. Cohetes rojos fallados que hay que dejar pasar, dobles con dos aros, zigzag, rápidos y aros que se mueven. Cada show cierra con un GRAN FINAL; los cohetes dorados sueltan cámara lenta, aros grandes, puntos dobles o una mecha extra. Récord guardado.",
      controles: "Tocá la columna del cohete (o 1-5 / A S D F G) para detonarlo; ESPACIO detona el que está más cerca de su aro. P pausa, M silencia",
      fecha: "2026-12-06", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "vortice-neon", titulo: "Vórtice Neón", archivo: "vortice-neon.html",
      emoji: "🌀", categoria: "reflejos", tags: ["vórtice", "órbita", "anillos", "esquivar", "supervivencia", "combo", "un jugador"],
      desc: "Tu nave gira en órbita alrededor del núcleo mientras desde afuera se cierran anillos de luz con huecos: dá la vuelta y metete por el hueco antes de que te encierren. Juntá los orbes de los huecos para la racha (hasta x5), pasá rozando los bordes para un ROCE y aguantá 30 s por fase; sin golpes es FASE PERFECTA. Escaleras, anillos alternados, muros gruesos, anillos que giran y una cámara que cambia de sentido. Orbes dorados con cámara lenta, escudo, puntos dobles o vida, y récord guardado.",
      controles: "Mantené apretada la mitad izquierda o derecha de la pantalla (o ← → / A D) para girar alrededor del núcleo. P pausa, M silencia",
      fecha: "2026-12-07", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "mapa-neon", titulo: "Mapa Neón", archivo: "mapa-neon.html",
      emoji: "🗺️", categoria: "logica", tags: ["mapa", "colorear", "cuatro colores", "países", "lógica", "contrarreloj", "combo", "un jugador"],
      desc: "Un mapa de países apagados que tenés que pintar sin que dos vecinos compartan color, contra reloj. Las fronteras que chocan se prenden rojas, los países con candado ya vienen pintados y cada tercer mapa se juega con sólo 3 colores. Terminá antes del par, sin choques y sin pistas para un PERFECTO (racha hasta x5); los países dorados dan segundos extra. Mapas al azar cada vez más grandes, pistas que pintan o corrigen, deshacer y récord guardado.",
      controles: "Elegí un color (botones o 1-4) y tocá un país para pintarlo; tocalo otra vez para borrarlo. Teclado: flechas/WASD mueven el cursor, espacio pinta, 0 borra, Z deshacer, H pista, P pausa, M silencia",
      fecha: "2026-12-08", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "boxeo-neon", titulo: "Boxeo Neón", archivo: "boxeo-neon.html",
      emoji: "🥊", categoria: "reflejos", tags: ["boxeo", "esquivar", "contragolpe", "pelea", "reflejos", "timing", "combo", "un jugador"],
      desc: "Subí al ring contra una escalera de rivales que avisan cada golpe: mirá qué guante se prende y esquivá al costado justo o agachate. Si esquivás quedan ABIERTOS para contragolpear; a último momento es PERFECTO (racha hasta x5). Amagues que te descolocan, combinaciones, guardia que cubre un lado, rivales que casi no avisan, la ⭐ ESTRELLA, 3 caídas y récord.",
      controles: "◀ ▶ esquivar y ▼ agacharse (botones, deslizar o ← → ↓ / A D S), pegar con los botones de puño, tocando cada mitad de la pantalla o J/K (Z/X), ⭐ estrella con espacio/↑ o deslizando para arriba, P pausa, M silencia",
      fecha: "2026-12-09", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "encastre-neon", titulo: "Encastre Neón", archivo: "encastre-neon.html",
      emoji: "🟦", categoria: "puzzle", tags: ["encastre", "bloques", "piezas", "líneas", "grilla", "combo", "un jugador"],
      desc: "Arrastrá piezas de luz a un tablero de 8×8 y encajalas donde entren: completá filas o columnas para borrarlas. Varias líneas juntas valen mucho más y borrar seguido arma racha hasta x5; dejá el tablero vacío para un PERFECTO. Las celdas ★ doradas te dan GIROS para rotar piezas, desde el nivel 3 cae chatarra y si ninguna pieza entra, se terminó. Récord guardado.",
      controles: "Arrastrá una pieza de la bandeja al tablero y soltala; tocala sin arrastrar para girarla (si tenés giros). Teclado: 1-3 eligen pieza, flechas/WASD la mueven, espacio/Enter la encajan, R gira, P pausa, M silencia",
      fecha: "2026-12-10", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "mitad-neon", titulo: "Mitad Neón", archivo: "mitad-neon.html",
      emoji: "✂️", categoria: "mental", tags: ["cortar", "mitad", "porcentaje", "geometría", "precisión", "ojo", "figuras", "un jugador"],
      desc: "Una figura de luz y un solo tajo recto: partila justo por la mitad, sacale el 30% exacto o dividila en tercios con dos cortes. Errá por menos de 1 punto para un PERFECTO (racha hasta x5); más de 10 de error o quedarte sin tiempo te cuesta una vida. Con los niveles aparecen estrellas, lunas y corazones que giran y se mueven, y las figuras ★ doradas pagan doble y devuelven vidas. Récord guardado.",
      controles: "Deslizá en línea recta sobre la figura y soltá para cortar (la línea sigue de largo). Teclado: ← → giran la línea, ↑ ↓ la corren (Shift = fino), espacio/Enter corta, P pausa, M silencia",
      fecha: "2026-12-11", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "hilos-neon", titulo: "Hilos Neón", archivo: "hilos-neon.html",
      emoji: "🧵", categoria: "puzzle", tags: ["hilos", "cortar", "física", "péndulo", "burbujas", "estrellas", "niveles", "un jugador"],
      desc: "Un orbe de luz cuelga de hilos: deslizá para cortarlos y dejalo hamacarse, volar y caer en el portal juntando las 3 estrellas. Anclas que enganchan hilos nuevos, burbujas que lo hacen flotar, paredes de luz para rebotar, pinchos y anclas sobre rieles. 12 niveles + 12 en modo espejo, PERFECTO con 3 ★ y progreso guardado.",
      controles: "Deslizá el dedo o el mouse por encima de un hilo para cortarlo; tocá para reventar la burbuja. Teclado: 1-9 cortan el hilo con ese número, espacio revienta la burbuja, R reinicia, Enter sigue, L niveles, P pausa, M silencia",
      fecha: "2026-12-12", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "tangram-neon", titulo: "Tangram Neón", archivo: "tangram-neon.html",
      emoji: "🔺", categoria: "puzzle", tags: ["tangram", "piezas", "siluetas", "geometría", "encajar", "figuras", "niveles", "contrarreloj", "un jugador"],
      desc: "Las 7 piezas del tangram y una silueta de luz: arrastralas, girálas y espejá el paralelogramo hasta llenarla entera sin pisarse. 24 figuras (clásicas como el barco, la corona o el corazón, y siluetas misteriosas) con 3 ★ por resolver rápido y sin pistas, más un DESAFÍO de 2 minutos con siluetas al azar, racha RELÁMPAGO hasta x5 y récord guardado.",
      controles: "Arrastrá las piezas a la silueta y tocá una para girarla 90° (clic derecho o ESPEJAR la da vuelta). Teclado: 1-7 / Tab eligen pieza, flechas/WASD la mueven, R gira (Q al revés), F espeja, H pista, X ordena (en el desafío: saltar), P pausa, M silencia",
      fecha: "2026-12-13", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "barra-neon", titulo: "Barra Neón", archivo: "barra-neon.html",
      emoji: "🥤", categoria: "arcade", tags: ["barra", "licuados", "servir", "carriles", "atajar", "reflejos", "rondas", "un jugador"],
      desc: "Cuatro barras, una canilla y clientes que no paran de entrar: mandá licuados deslizando para empujarlos hasta sacarlos por la puerta y atajá los vasos vacíos que te devuelven. Un vaso que no choca con nadie se estrella y un cliente en tu canilla te cuesta una vida. Desde la ronda 3 cada uno pide un sabor de color, con apurados, tozudos y clientes ★ dorados, racha hasta x5 e \"invita la casa\". Récord guardado.",
      controles: "Tocá otra barra para ir y tocá la tuya para servir (o los botones SUBIR / SERVIR / BAJAR). Teclado: ↑ ↓ / W S cambian de barra, espacio / ← sirven, 1-3 (o Q E) eligen sabor, C invita la casa, P pausa, M silencia",
      fecha: "2026-12-14", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "piramide-neon", titulo: "Pirámide Neón", archivo: "piramide-neon.html",
      emoji: "🔶", categoria: "arcade", tags: ["pirámide", "cubos", "saltar", "pintar", "isométrico", "esquivar", "niveles", "un jugador"],
      desc: "Sos Prisma, una chispa que salta en diagonal por una pirámide isométrica de 28 cubos de luz: cada cubo que pisás cambia de color y hay que dejarlos todos del color OBJETIVO, sin saltar al vacío. Gotas rojas que bajan rebotando, gomas verdes que despintan (¡atrapalas!) y una sombra que te persigue. Desde el nivel 2 cada cubo pide dos pisadas y desde el 3 se despintan si te pasás. Pulso que pulveriza a los enemigos cercanos, estrellas ★ y récord guardado.",
      controles: "Tocá arriba-izq., arriba-der., abajo-izq. o abajo-der. de Prisma (o los botones ↖ ↗ ↙ ↘) para saltar. Teclado: flechas (← ↖, ↑ ↗, ↓ ↙, → ↘), Q E A D o numérico 7 9 1 3; espacio/1 lanza el pulso, P pausa, M silencia",
      fecha: "2026-12-15", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "escalada-neon", titulo: "Escalada Neón", archivo: "escalada-neon.html",
      emoji: "🧗", categoria: "reflejos", tags: ["escalada", "trepar", "presas", "agarre", "resistencia", "piedras", "altura", "infinito", "un jugador"],
      desc: "Trepá una pared de luz infinita presa por presa: tocá una presa dentro de tu alcance y la mano libre va para allá, mientras el AGARRE se gasta (las regletas cansan más y con una sola mano el doble). Presas flojas que se desarman, resbalosas que te sueltan, presas sobre rieles, repisas cada 30 m para recuperar aire, magnesio, estrellas, piedras que caen desde los 40 m, racha hasta x5 y récord de altura.",
      controles: "Tocá o hacé clic en una presa iluminada para agarrarla (se mueve la mano más lejana). Teclado: flechas/WASD eligen la presa más a mano en esa dirección (Q E en diagonal), 1-9 agarran la presa numerada, espacio usa magnesio, P pausa, M silencia",
      fecha: "2026-12-16", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "cartero-neon", titulo: "Cartero Neón", archivo: "cartero-neon.html",
      emoji: "📮", categoria: "arcade", tags: ["cartero", "repartir", "paquetes", "bici", "puntería", "esquivar", "rutas", "un jugador"],
      desc: "Repartí paquetes en bici por una avenida de luz: tiralos hacia el costado a las casas con el buzón prendido, adelantándote porque el paquete sigue avanzando con vos. Al buzón es DIRECTO (racha hasta x5), al jardín vale menos y a la casa equivocada resta. Casas ★ URGENTES, cajas para recargar la bolsa, conos, autos, contramano, peatones, perros que se calman con un paquete y charcos que patinan. Ruta PERFECTA con vida extra y récord guardado.",
      controles: "Arrastrá sobre la calle para moverte de costado; botones TIRAR ⬅ / TIRAR ➡ y FRENO / TURBO (mantenelos). Teclado: ← → se mueven, ↑ ↓ turbo / freno, A o Z tira a la izquierda, D o X a la derecha, P pausa, M silencia",
      fecha: "2026-12-17", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "reciclaje-neon", titulo: "Reciclaje Neón", archivo: "reciclaje-neon.html",
      emoji: "♻️", categoria: "reflejos", tags: ["reciclaje", "separar", "clasificar", "tachos", "cinta", "residuos", "rapidez", "un jugador"],
      desc: "Una cinta trae residuos a la plataforma y tenés que tirar cada uno al tacho de su material deslizando hacia él: plástico, papel o vidrio. Si la cinta se llena, se atasca. MIXTOS que hay que desarmar en dos, PILAS que van al tacho rojo antes de derramarse, residuos ★ dorados x3, bonus por rapidez, racha hasta x5 y, desde la ronda 4, tachos que cambian de lugar. Ronda limpia devuelve una vida.",
      controles: "Deslizá desde cualquier lado hacia el tacho (← ↓ →, pilas ↑) o tocá el tacho; tocá un MIXTO en la plataforma para desarmarlo. Teclado: flechas o WASD tiran al tacho de ese lado, ESPACIO o E desarma, P pausa, M silencia",
      fecha: "2026-12-18", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "paracaidas-neon", titulo: "Paracaídas Neón", archivo: "paracaidas-neon.html",
      emoji: "🪂", categoria: "reflejos", tags: ["paracaidas", "caida libre", "aros", "viento", "aterrizaje", "diana", "timing", "un jugador"],
      desc: "Saltá del avión, pasá por los aros en caída libre y elegí cuándo abrir: cuanto más bajo, más puntos, pero menos tiempo para corregir el viento y caer en la diana. Frená justo antes de tocar el piso para un aterrizaje suave x1.5. Pájaros, drones, nubes de tormenta, laguna y árboles fuera de la pista. Salto perfecto = vida extra.",
      controles: "Mantené apretada la mitad izquierda o derecha (o ← →) para moverte; botón de abajo, ESPACIO o ↑ para abrir el paracaídas y para frenar. P pausa, M silencia",
      fecha: "2026-12-19", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "safari-neon", titulo: "Safari Neón", archivo: "safari-neon.html",
      emoji: "📸", categoria: "reflejos", tags: ["safari", "fotografia", "camara", "animales", "zoom", "punteria", "timing", "un jugador"],
      desc: "Recorré la sabana de luz en jeep con la cámara en la mano y cumplí los 3 encargos de la revista: la jirafa comiendo, el león rugiendo, la garza en vuelo… Encuadrá entero, grande y centrado, y acompañá al animal con el visor para que no salga movida (con más zoom, más cuesta). Momentos x2, animales dorados x3, racha hasta x5, arbustos que tapan, baches y rollo limitado.",
      controles: "Mouse apunta y click dispara; en el celu arrastrá para apuntar y tocá (o el botón 📷) para disparar. Zoom con la rueda, los botones − + o Q / E. Teclado: flechas o WASD para el visor y ESPACIO para la foto. P pausa, M silencia",
      fecha: "2026-12-20", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "surf-neon", titulo: "Surf Neón", archivo: "surf-neon.html",
      emoji: "🏄", categoria: "deportes", tags: ["surf", "ola", "tubo", "aereo", "giros", "un boton", "fisica", "un jugador"],
      desc: "La ola rompe detrás tuyo y te persigue: mantené apretado para subir por la pared y soltá para bajar ganando velocidad. Metete en el tubo pegado a la rompiente, salí volando por el labio y girá 360, 720 o 1080 en el aire, pero caé con la tabla derecha. Estrellas, ★ dorados, racha hasta x5, rocas, bodyboarders y gaviotas. Ola perfecta = vida extra.",
      controles: "Mantené apretada la pantalla, el mouse, ESPACIO o ↑ para subir; soltá para bajar. En el aire soltá y volvé a apretar para girar, y soltá para caer derecho. P pausa, M silencia",
      fecha: "2026-12-21", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "alfarero-neon", titulo: "Alfarero Neón", archivo: "alfarero-neon.html",
      emoji: "🏺", categoria: "mental", tags: ["ceramica", "torno", "arcilla", "vasija", "precision", "modelar", "horno", "un jugador"],
      desc: "La arcilla gira en el torno: arrastrá el borde hacia adentro o hacia afuera hasta copiar la silueta de luz que pidió el cliente. Si tirás de golpe tiembla y se desploma, si se seca se agrieta. Después al horno: soltá en la franja dorada para x1.5. Burbujas de aire, pedidos dorados y de memoria, racha hasta x5 y tu estante de piezas esmaltadas. Obra maestra = vida extra.",
      controles: "Arrastrá el borde de la pieza para modelar; botones MOJAR (mantener) y AL HORNO; en el horno mantené y soltá. Teclado: ↑ ↓ mueven la mano, ← → achican / agrandan, ESPACIO moja o pincha la burbuja, ENTER al horno. P pausa, M silencia",
      fecha: "2026-12-22", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "demolicion-neon", titulo: "Demolición Neón", archivo: "demolicion-neon.html",
      emoji: "🏗️", categoria: "arcade", tags: ["demolicion", "grua", "bola", "derrumbe", "fisica", "edificios", "explosiones", "un jugador"],
      desc: "Manejás una grúa con bola de demolición: mové el carro para hamacarla, regulá el largo del cable y tirá abajo el 90% de los edificios antes de que se acabe el tiempo. Sacá los pisos de abajo y lo de arriba se derrumba solo. Tanques de gas, bola pesada, viento y combo hasta x5, pero ¡no le pegues al patrimonio! Obra perfecta = vida extra.",
      controles: "Mouse: la bola sigue al puntero. Táctil: arrastrá en cualquier lado (de costado mueve el carro, arriba y abajo el cable). Teclado: ← → carro, ↑ ↓ cable. P pausa, M silencia",
      fecha: "2026-12-23", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "trineo-neon", titulo: "Trineo Neón", archivo: "trineo-neon.html",
      emoji: "🎅", categoria: "arcade", tags: ["navidad", "papa noel", "trineo", "regalos", "chimeneas", "punteria", "nochebuena", "un jugador"],
      desc: "Es Nochebuena y el trineo no frena: soltá cada regalo antes de llegar a la chimenea, porque sigue de largo mientras cae. Más alto vale más, el color justo vale x2 y la racha llega a x5. Esquivá cañitas voladoras, globos, drones y edificios, no tires donde están de asado y cumplí la meta del barrio. Reparto perfecto = vida extra.",
      controles: "Mouse: el trineo sigue al puntero y el click suelta el regalo. Táctil: arrastrá para subir y bajar, tocá la pantalla o el botón 🎁 para soltar. Teclado: ↑ ↓ y ESPACIO. P pausa, M silencia",
      fecha: "2026-12-24", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "nieve-neon", titulo: "Nieve Neón", archivo: "nieve-neon.html",
      emoji: "☃️", categoria: "arcade", tags: ["navidad", "nieve", "guerra", "bolas de nieve", "duendes", "trinchera", "punteria", "un jugador"],
      desc: "Guerra de bolas de nieve contra los duendes en plena Navidad: mantené apretado para asomarte y cargar, soltá cuando la mira pise al duende y volvé a esconderte. La trinchera se rompe, las bolas se amasan agachado y cada 4 oleadas aparece el muñeco gigante. Regalos con poderes, reno dorado, racha hasta x5 y una abuela a la que no hay que pegarle. Oleada perfecta = vida extra.",
      controles: "Mouse o dedo: mantené para asomarte y cargar, movete de costado, soltá para tirar; arrastrá hacia abajo para cancelar. Teclado: ← →, ESPACIO (mantener y soltar), ↓ cancela. P pausa, M silencia",
      fecha: "2026-12-25", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "metegol-neon", titulo: "Metegol Neón", archivo: "metegol-neon.html",
      emoji: "⚽", categoria: "deportes", tags: ["metegol", "futbolin", "futbol", "varillas", "copa", "arcade", "un jugador", "dos jugadores"],
      desc: "El metegol del bar, en neón: movés todas tus varillas a la vez, mantenés para pisar la bola y cargar, y soltás para patear. Correte mientras soltás y sale cruzada. Gol del arquero x3, de primera o con banda x1.5, racha hasta x5, fichas con poderes, multibola y copas de 5 rivales. También de a dos en el mismo dispositivo. Valla invicta = vida extra.",
      controles: "Mouse o dedo: movete de costado, mantené para pisarla y soltá para patear. Teclado: ← → y ESPACIO. De a dos: cada uno en su mitad de la pantalla, o A D W (arriba) y ← → ↑ (abajo). P pausa, M silencia",
      fecha: "2026-12-26", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "motocross-neon", titulo: "Motocross Neón", archivo: "motocross-neon.html",
      emoji: "🏍️", categoria: "deportes", tags: ["moto", "motocross", "trial", "fisica", "acrobacias", "saltos", "carrera", "un jugador"],
      desc: "Motocross de dos pedales con física de verdad: gas y freno manejan la moto en el piso y la hacen girar en el aire. Metele mortales para atrás o adelante y clavá la caída para ganar turbo. Ciudad, desierto, nieve y luna, con pozos, puentes que se caen y láseres. Racha hasta x5 y circuito perfecto = vida extra.",
      controles: "Mouse o dedo: mitad derecha = gas, mitad izquierda = freno; en el aire giran la moto. Teclado: → gas, ← freno (o D / A). P pausa, M silencia",
      fecha: "2026-12-27", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "valet-neon", titulo: "Valet Neón", archivo: "valet-neon.html",
      emoji: "🅿️", categoria: "reflejos", tags: ["auto", "estacionar", "parking", "valet", "manejo", "marcha atras", "precision", "un jugador"],
      desc: "Te tiran las llaves y la playa está casi llena: estacioná cada auto sin rayarlo antes de que el cliente pierda la paciencia. El auto va hacia tu dedo y dobla de verdad, también marcha atrás. Shopping, cordón, diagonales, subsuelo a oscuras y terraza con lluvia. Lugar VIP x2, culata +50, retiros, racha hasta x5 y turno perfecto = vida extra.",
      controles: "Mouse o dedo: mantené apretado y el auto va hacia el puntero (atrás del auto = marcha atrás); segundo dedo o 📣 = bocina. Teclado: flechas o WASD, ESPACIO bocina. P pausa, M silencia",
      fecha: "2026-12-28", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "clones-neon", titulo: "Clones Neón", archivo: "clones-neon.html",
      emoji: "⏪", categoria: "puzzle", tags: ["tiempo", "clones", "bucle", "rebobinar", "puertas", "placas", "ingenio", "un jugador"],
      desc: "Las puertas se abren sólo mientras alguien pisa su placa, y estás solo… hasta que rebobinás el tiempo y tu yo anterior repite todo lo que hiciste. Armá equipo con vos mismo para llegar al portal esquivando drones y láseres. Salas al azar siempre resolubles, placas con reloj, puertas dobles, racha hasta x5 y sala perfecta = vida extra.",
      controles: "Mouse o dedo: tocá adónde ir; botones para rebobinar y borrar. Teclado: flechas o WASD, ESPACIO rebobina, X borra el intento o el último clon. P pausa, M silencia",
      fecha: "2026-12-29", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "pista-neon", titulo: "Pista Neón", archivo: "pista-neon.html",
      emoji: "🏎️", categoria: "deportes", tags: ["autitos", "pista", "slot", "carrera", "reflejos", "timing", "turbo", "un jugador"],
      desc: "Los autitos de pista de toda la vida: van enganchados al riel, vos manejás el gas y el carril. Soltá antes de la curva o salís volando. Rozá el límite para sumar racha y cargar el turbo, empujá rivales y esquivá aceite, rieles cortados y barreras. Circuitos al azar con puentes, cinco escenarios y carrera perfecta = vida extra.",
      controles: "Dedo: botones de gas, carril y turbo. Mouse: mantené en la pista = gas, rueda = carril, clic derecho = turbo. Teclado: ESPACIO o ↑ gas, ← → carril, SHIFT o X turbo. P pausa, M silencia",
      fecha: "2026-12-30", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "brindis-neon", titulo: "Brindis Neón", archivo: "brindis-neon.html",
      emoji: "🥂", categoria: "reflejos", tags: ["ano nuevo", "brindis", "copas", "servir", "espuma", "precision", "timing", "fiesta", "un jugador"],
      desc: "Especial de Fin de Año: llená cada copa justo hasta la marca sin que rebalse. La espuma sube rápido y después baja, así que mientras se asienta atendés a otro invitado. Siete copas, seis bebidas, copas que bailan, viento, un tío colado que se toma todo y, a las doce, la torre de copas contra las campanadas. Racha hasta x5 y ronda perfecta = vida extra.",
      controles: "Mouse o dedo: mantené sobre la copa para servir; más arriba, más chorro y más espuma. Teclado: ← → copa, ↑ ↓ chorro, ESPACIO servir. P pausa, M silencia",
      fecha: "2026-12-31", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "clavados-neon", titulo: "Clavados Neón", archivo: "clavados-neon.html",
      emoji: "🤿", categoria: "deportes", tags: ["clavados", "saltos", "trampolin", "pileta", "verano", "piruetas", "timing", "un jugador"],
      desc: "Arranca el verano: hamacá el trampolín, hacete bolita para girar y estirate justo para entrar derecho, sin salpicar. El jurado pide mortales, tirabuzones y paradas de manos, y vos elegís cuándo saltar para no caerle a un flamenco inflable. Cinco escenarios, de la pileta del club al domo lunar. Racha hasta x5 y torneo perfecto = vida extra.",
      controles: "Mouse, dedo o ESPACIO: mantené y soltá para saltar; en el aire, mantené para hacerte bolita. Tirabuzón: botón 🌀, clic derecho o ← →. P pausa, M silencia",
      fecha: "2027-01-01", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    },
    {
      id: "castillo-neon", titulo: "Castillo Neón", archivo: "castillo-neon.html",
      emoji: "🏰", categoria: "accion", tags: ["castillo", "arena", "playa", "mar", "olas", "marea", "verano", "defensa", "agua", "un jugador"],
      desc: "Sube la marea y tus castillos de arena están en el camino. Cavá zanjas para desviar el agua, volcá el balde para levantar muros y reparalos antes de la próxima ola. Las piletas sí quieren agua: abriles un canal. Tesoros enterrados, cangrejos que rompen muros y cinco playas. Racha hasta x5 y playa perfecta = vida extra.",
      controles: "Mouse o dedo: arrastrá para cavar o volcar; clic derecho, la otra herramienta. Teclado: flechas mueven, ESPACIO usa, X cambia, ENTER llama la ola. P pausa, M silencia",
      fecha: "2027-01-02", origen: "propio", autor: "Neon Arcade", licencia: "MIT"
    }
  ];

  root.NEON_CATEGORIAS = CATEGORIAS;
  root.NEON_GAMES = GAMES;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { NEON_GAMES: GAMES, NEON_CATEGORIAS: CATEGORIAS };
  }
})(typeof window !== "undefined" ? window : globalThis);
