/*
 * Leo Paso a Paso — Fichas en CASTELLANO
 * © 2026 Aula TIC · Licencia CC BY-NC-SA 4.0
 *
 * Para añadir fichas: añade textos a la lista "fichas" de una lección.
 * Regla de oro: cada palabra debe usar solo letras ya trabajadas en bloques anteriores.
 * "aleatorio: true" baraja las fichas al empezar la lección.
 */
window.CONTENIDO = window.CONTENIDO || {};
CONTENIDO.es = [
  {
    titulo: "Las vocales",
    descripcion: "a, e, i, o, u",
    muestra: "a · e · i · o · u",
    lecciones: [
      { titulo: "Vocales en orden", fichas: ["a", "e", "i", "o", "u"] },
      { titulo: "Vocales desordenadas", aleatorio: true, fichas: ["a", "e", "i", "o", "u"] }
    ]
  },
  {
    titulo: "Vocales juntas",
    descripcion: "Parejas y tríos de vocales",
    muestra: "ai · au · ue",
    lecciones: [
      { titulo: "Parejas de vocales", fichas: ["ai", "au", "ei", "eu", "oi", "ia", "ie", "io", "iu", "ua", "ue", "ui", "uo"] },
      { titulo: "Más parejas", aleatorio: true, fichas: ["ae", "ao", "ea", "eo", "oa", "oe", "aa", "ee", "oo", "ou"] },
      { titulo: "Tríos de vocales", aleatorio: true, fichas: ["aei", "oua", "iea", "uoi", "eia", "aiu", "oie", "uai", "eoa", "iuo"] }
    ]
  },
  {
    titulo: "Primeras sílabas",
    descripcion: "m, p, l, s",
    muestra: "ma · pe · li",
    lecciones: [
      { titulo: "Con la m", fichas: ["ma", "me", "mi", "mo", "mu"] },
      { titulo: "Con la p", fichas: ["pa", "pe", "pi", "po", "pu"] },
      { titulo: "Con la l", fichas: ["la", "le", "li", "lo", "lu"] },
      { titulo: "Con la s", fichas: ["sa", "se", "si", "so", "su"] },
      { titulo: "Mezcla m, p, l, s", aleatorio: true, fichas: ["mo", "pa", "li", "se", "mu", "pi", "lo", "sa", "me", "pu", "la", "si"] }
    ]
  },
  {
    titulo: "Primeras palabras",
    descripcion: "Palabras con m, p, l, s",
    muestra: "mesa · pala",
    lecciones: [
      { titulo: "Palabras 1", fichas: ["mamá", "papá", "mapa", "mesa", "mimo", "mula", "malo", "pala", "pelo", "palo", "pila", "pipa", "puma", "mopa", "mole"] },
      { titulo: "Palabras 2", fichas: ["lupa", "lima", "loma", "lame", "sala", "sapo", "sopa", "suma", "sola", "oso", "ala", "ola", "masa", "piso", "peso"] }
    ]
  },
  {
    titulo: "Más sílabas",
    descripcion: "t, d, n, f, b, v",
    muestra: "ta · de · nu",
    lecciones: [
      { titulo: "Con la t", fichas: ["ta", "te", "ti", "to", "tu"] },
      { titulo: "Con la d", fichas: ["da", "de", "di", "do", "du"] },
      { titulo: "Con la n", fichas: ["na", "ne", "ni", "no", "nu"] },
      { titulo: "Con la f", fichas: ["fa", "fe", "fi", "fo", "fu"] },
      { titulo: "Con la b", fichas: ["ba", "be", "bi", "bo", "bu"] },
      { titulo: "Con la v", fichas: ["va", "ve", "vi", "vo", "vu"] },
      { titulo: "Mezcla", aleatorio: true, fichas: ["te", "do", "ni", "fa", "bu", "vo", "ta", "di", "ne", "fo", "be", "vi"] }
    ]
  },
  {
    titulo: "Palabras nuevas",
    descripcion: "Bisílabas y trisílabas",
    muestra: "luna · tomate",
    lecciones: [
      { titulo: "Dos sílabas", fichas: ["dedo", "dado", "nido", "nube", "luna", "mono", "moto", "pato", "foto", "bota", "tubo", "vela", "vaso", "nota", "tapa", "lobo", "mano", "bebé", "fila", "bata"] },
      { titulo: "Tres sílabas", fichas: ["tomate", "pelota", "patata", "moneda", "paloma", "pepino", "bonito", "maleta", "avena", "novela", "nevada", "sábana", "banana", "lavabo"] },
      { titulo: "Cuatro sílabas", fichas: ["teléfono", "palomita", "pelotita", "tomatito", "monedita", "maletita", "pepinito"] }
    ]
  },
  {
    titulo: "Letras con truco",
    descripcion: "r, c, qu, z, g, gu, j, ñ, ll, ch, y, h",
    muestra: "que · gui · ña",
    lecciones: [
      { titulo: "r y rr", fichas: ["ra", "re", "ri", "ro", "ru", "rra", "rre", "rri", "rro", "rru"] },
      { titulo: "ca, co, cu, que, qui", fichas: ["ca", "co", "cu", "que", "qui"] },
      { titulo: "za, ce, ci, zo, zu", fichas: ["za", "ce", "ci", "zo", "zu"] },
      { titulo: "ga, go, gu, gue, gui", fichas: ["ga", "go", "gu", "gue", "gui"] },
      { titulo: "j (y ge, gi)", fichas: ["ja", "je", "ji", "jo", "ju", "ge", "gi"] },
      { titulo: "La ñ", fichas: ["ña", "ñe", "ñi", "ño", "ñu"] },
      { titulo: "La ll", fichas: ["lla", "lle", "lli", "llo", "llu"] },
      { titulo: "La ch", fichas: ["cha", "che", "chi", "cho", "chu"] },
      { titulo: "La y", fichas: ["ya", "ye", "yi", "yo", "yu"] },
      { titulo: "La h (no suena)", fichas: ["ha", "he", "hi", "ho", "hu"] },
      { titulo: "Mezcla de truco", aleatorio: true, fichas: ["rre", "qui", "ce", "gue", "jo", "ñu", "lla", "chi", "yo", "ha", "ca", "zu", "gi", "ro"] }
    ]
  },
  {
    titulo: "Palabras con truco",
    descripcion: "Palabras con las letras nuevas",
    muestra: "perro · llave",
    lecciones: [
      { titulo: "r y rr", fichas: ["rosa", "rana", "rama", "rueda", "ropa", "rata", "perro", "burro", "torre", "carro", "loro", "pera", "toro", "cara", "mira"] },
      { titulo: "c, qu y z", fichas: ["casa", "cama", "cuna", "vaca", "foca", "boca", "queso", "paquete", "taza", "zapato", "zumo", "cena", "cine", "cocina", "cielo"] },
      { titulo: "g, gu y j", fichas: ["gato", "gota", "goma", "laguna", "guiso", "águila", "juguete", "jirafa", "ojo", "caja", "abeja", "pijama", "jabalí", "gemelo", "lechuga"] },
      { titulo: "ñ, ll, ch, y, h", fichas: ["niño", "uña", "piña", "araña", "mañana", "llave", "lluvia", "pollo", "silla", "gallina", "chupete", "coche", "leche", "noche", "payaso", "yema", "hada", "helado", "búho", "hilo"] },
      { titulo: "k, x y w", fichas: ["kilo", "kiwi", "koala", "kárate", "kimono", "taxi", "xilófono"] }
    ]
  },
  {
    titulo: "Sílabas inversas y mixtas",
    descripcion: "al, en, sol, pan…",
    muestra: "sol · papel",
    lecciones: [
      { titulo: "Inversas con l y n", fichas: ["al", "el", "il", "ol", "ul", "an", "en", "in", "on", "un"] },
      { titulo: "Inversas con s y r", fichas: ["as", "es", "is", "os", "us", "ar", "er", "ir", "or", "ur"] },
      { titulo: "Palabras de una sílaba", fichas: ["sol", "pan", "mar", "sal", "mil", "luz", "pez", "red", "gol", "col", "miel", "mes", "tos", "voz", "bus"] },
      { titulo: "Palabras más largas", fichas: ["árbol", "papel", "ratón", "camión", "jardín", "botón", "lápiz", "canción", "pantalón", "elefante", "cartel", "martes", "campo", "bombero", "ventana", "insecto", "falda", "pasta"] }
    ]
  },
  {
    titulo: "Sílabas trabadas",
    descripcion: "bl, br, cl, cr, dr, fl, fr, gl, gr, pl, pr, tr",
    muestra: "flor · tren",
    lecciones: [
      { titulo: "Sílabas trabadas 1", fichas: ["bla", "bra", "cla", "cra", "dra", "fla", "fra", "gla", "gra", "pla", "pra", "tra"] },
      { titulo: "Sílabas trabadas 2", aleatorio: true, fichas: ["ble", "bri", "clo", "cru", "dre", "fli", "fro", "glu", "gre", "pli", "pro", "tru"] },
      { titulo: "Palabras trabadas 1", fichas: ["blusa", "brazo", "clavo", "cruz", "dragón", "flor", "fresa", "globo", "grande", "plato"] },
      { titulo: "Palabras trabadas 2", fichas: ["primo", "tren", "libro", "cabra", "tigre", "sombrero", "bicicleta", "cocodrilo", "plátano", "trompeta"] }
    ]
  },
  {
    titulo: "Frases muy cortas",
    descripcion: "De 2 a 4 palabras",
    muestra: "El sol sale.",
    lecciones: [
      { titulo: "Frases 1", fichas: ["Mi mamá me mima.", "Papá lee.", "El sol sale.", "La rana salta.", "El pez nada.", "Ana come pan.", "Veo una nube.", "Hace sol."] },
      { titulo: "Frases 2", fichas: ["Mi gato duerme.", "La luna es bonita.", "Tengo un perro.", "Me gusta la sopa.", "Mi casa es azul.", "Toca la flauta.", "Pepe pinta.", "El tren pita."] }
    ]
  },
  {
    titulo: "Frases cortas",
    descripcion: "De 5 a 8 palabras",
    muestra: "Mi gato duerme.",
    lecciones: [
      { titulo: "Frases 1", fichas: ["El perro come en su plato.", "Mi abuela tiene un gato negro.", "¿Dónde está mi pelota roja?", "¡Qué bonita es la flor!", "Los niños juegan en el parque.", "La tortuga camina muy despacio.", "Mañana vamos a la playa.", "El tren pasa por el puente."] },
      { titulo: "Frases 2", fichas: ["Me gusta leer cuentos con mamá.", "¿Quieres jugar conmigo al escondite?", "El pájaro canta en el árbol.", "Hoy hace frío y llueve mucho.", "Mi hermano tiene una bicicleta azul.", "¡Qué rico está el helado!", "La luna brilla por la noche."] }
    ]
  }
];
