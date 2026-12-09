/*
 * Leo Paso a Paso — Fichas en GALEGO
 * © 2026 Aula TIC · Licenza CC BY-NC-SA 4.0
 *
 * Regra de ouro: cada palabra debe usar só letras xa traballadas en bloques anteriores.
 * Díagrafos que se iluminan xuntos: ch, ll, nh, rr, qu e gu (diante de e/i).
 */
window.CONTENIDO = window.CONTENIDO || {};
CONTENIDO.gl = [
  {
    titulo: "As vogais",
    descripcion: "a, e, i, o, u",
    muestra: "a · e · i · o · u",
    lecciones: [
      { titulo: "Vogais en orde", fichas: ["a", "e", "i", "o", "u"] },
      { titulo: "Vogais desordenadas", aleatorio: true, fichas: ["a", "e", "i", "o", "u"] }
    ]
  },
  {
    titulo: "Vogais xuntas",
    descripcion: "Parellas de vogais",
    muestra: "ai · ou · ue",
    lecciones: [
      { titulo: "Parellas de vogais", fichas: ["ai", "au", "ei", "eu", "oi", "ou", "ui", "iu", "ia", "ie", "io", "ua", "ue", "uo"] },
      { titulo: "Máis parellas", aleatorio: true, fichas: ["ae", "ao", "ea", "eo", "oa", "oe", "aa", "ee", "oo"] }
    ]
  },
  {
    titulo: "Primeiras sílabas",
    descripcion: "m, p, l, s",
    muestra: "ma · pe · li",
    lecciones: [
      { titulo: "Coa m", fichas: ["ma", "me", "mi", "mo", "mu"] },
      { titulo: "Coa p", fichas: ["pa", "pe", "pi", "po", "pu"] },
      { titulo: "Coa l", fichas: ["la", "le", "li", "lo", "lu"] },
      { titulo: "Coa s", fichas: ["sa", "se", "si", "so", "su"] },
      { titulo: "Mestura m, p, l, s", aleatorio: true, fichas: ["mo", "pa", "li", "se", "mu", "pi", "lo", "sa", "me", "pu", "la", "si"] }
    ]
  },
  {
    titulo: "Primeiras palabras",
    descripcion: "Palabras con m, p, l, s",
    muestra: "mesa · lume",
    lecciones: [
      { titulo: "Palabras 1", fichas: ["mamá", "papá", "mapa", "mesa", "mimo", "mula", "malo", "pala", "pipa", "pila", "lupa", "lume"] },
      { titulo: "Palabras 2", fichas: ["sala", "sapo", "sopa", "sola", "oso", "ola", "asa", "piso", "peso", "pesa", "suma", "pomo"] }
    ]
  },
  {
    titulo: "Máis sílabas",
    descripcion: "t, d, n, f, b, v",
    muestra: "ta · de · nu",
    lecciones: [
      { titulo: "Coa t", fichas: ["ta", "te", "ti", "to", "tu"] },
      { titulo: "Coa d", fichas: ["da", "de", "di", "do", "du"] },
      { titulo: "Coa n", fichas: ["na", "ne", "ni", "no", "nu"] },
      { titulo: "Coa f", fichas: ["fa", "fe", "fi", "fo", "fu"] },
      { titulo: "Coa b", fichas: ["ba", "be", "bi", "bo", "bu"] },
      { titulo: "Coa v", fichas: ["va", "ve", "vi", "vo", "vu"] },
      { titulo: "Mestura", aleatorio: true, fichas: ["te", "do", "ni", "fa", "bu", "vo", "ta", "di", "ne", "fo", "be", "vi"] }
    ]
  },
  {
    titulo: "Palabras novas",
    descripcion: "Dúas e tres sílabas",
    muestra: "lúa · tomate",
    lecciones: [
      { titulo: "Dúas sílabas", fichas: ["dedo", "dado", "neno", "nena", "nube", "lúa", "mono", "moto", "pato", "foto", "bota", "tubo", "vela", "vaso", "nota", "tapa", "lobo", "bebé", "fada"] },
      { titulo: "Tres sílabas", fichas: ["tomate", "patata", "pepino", "bonito", "maleta", "banana", "lavabo", "moeda", "avelá", "novela", "nevada", "pomada"] }
    ]
  },
  {
    titulo: "Letras con truco",
    descripcion: "r, c, qu, z, g, gu, x, ñ, ll, ch, h",
    muestra: "que · xi · cha",
    lecciones: [
      { titulo: "r e rr", fichas: ["ra", "re", "ri", "ro", "ru", "rra", "rre", "rri", "rro", "rru"] },
      { titulo: "ca, co, cu, que, qui", fichas: ["ca", "co", "cu", "que", "qui"] },
      { titulo: "za, ce, ci, zo, zu", fichas: ["za", "ce", "ci", "zo", "zu"] },
      { titulo: "ga, go, gu, gue, gui", fichas: ["ga", "go", "gu", "gue", "gui"] },
      { titulo: "A x", fichas: ["xa", "xe", "xi", "xo", "xu"] },
      { titulo: "A ñ", fichas: ["ña", "ñe", "ñi", "ño", "ñu"] },
      { titulo: "A ll", fichas: ["lla", "lle", "lli", "llo", "llu"] },
      { titulo: "A ch", fichas: ["cha", "che", "chi", "cho", "chu"] },
      { titulo: "A h (non soa)", fichas: ["ha", "he", "hi", "ho", "hu"] },
      { titulo: "Mestura de truco", aleatorio: true, fichas: ["rre", "qui", "ce", "gue", "xo", "ñu", "lla", "chi", "ha", "ca", "zu", "gi", "ro", "xa"] }
    ]
  },
  {
    titulo: "Palabras con truco",
    descripcion: "Palabras coas letras novas",
    muestra: "chave · xirafa",
    lecciones: [
      { titulo: "r e rr", fichas: ["rosa", "roda", "rato", "cara", "pera", "loro", "carro", "ferro", "torre", "burro"] },
      { titulo: "c, qu e z", fichas: ["casa", "cama", "vaca", "boca", "foca", "queixo", "paquete", "taza", "zapato", "zume", "cea", "cine", "cociña", "ceo"] },
      { titulo: "g, gu e x", fichas: ["gato", "gota", "goma", "guiso", "xoguete", "xirafa", "caixa", "pixama", "xema", "xudía"] },
      { titulo: "ñ, ll, ch, h e nh", fichas: ["piña", "araña", "mañá", "galiña", "abella", "ollo", "pallaso", "chave", "choiva", "chupete", "hora", "unha"] }
    ]
  },
  {
    titulo: "Sílabas inversas e mixtas",
    descripcion: "al, en, sol, pan…",
    muestra: "sol · papel",
    lecciones: [
      { titulo: "Inversas con l e n", fichas: ["al", "el", "il", "ol", "ul", "an", "en", "in", "on", "un"] },
      { titulo: "Inversas con s e r", fichas: ["as", "es", "is", "os", "us", "ar", "er", "ir", "or", "ur"] },
      { titulo: "Palabras dunha sílaba", fichas: ["sol", "pan", "mar", "sal", "mil", "luz", "noz", "gol", "col", "mel", "mes", "can", "voz"] },
      { titulo: "Palabras máis longas", fichas: ["árbore", "papel", "camión", "botón", "lapis", "canción", "pantalón", "elefante", "cartel", "martes", "campo", "bombeiro", "insecto", "carpeta"] }
    ]
  },
  {
    titulo: "Sílabas trabadas",
    descripcion: "bl, br, cl, cr, dr, fl, fr, gl, gr, pl, pr, tr",
    muestra: "flor · tren",
    lecciones: [
      { titulo: "Sílabas trabadas 1", fichas: ["bla", "bra", "cla", "cra", "dra", "fla", "fra", "gla", "gra", "pla", "pra", "tra"] },
      { titulo: "Sílabas trabadas 2", aleatorio: true, fichas: ["ble", "bri", "clo", "cru", "dre", "fli", "fro", "glu", "gre", "pli", "pro", "tru"] },
      { titulo: "Palabras trabadas 1", fichas: ["blusa", "brazo", "cravo", "cruz", "dragón", "flor", "froita", "globo", "grande", "prato"] },
      { titulo: "Palabras trabadas 2", fichas: ["primo", "tren", "libro", "cabra", "tigre", "sombreiro", "bicicleta", "crocodilo", "plátano", "trompeta"] }
    ]
  },
  {
    titulo: "Frases moi curtas",
    descripcion: "De 2 a 4 palabras",
    muestra: "O sol sae.",
    lecciones: [
      { titulo: "Frases 1", fichas: ["Papá le.", "O sol sae.", "A ra salta.", "O peixe nada.", "Ana come pan.", "Vexo unha nube.", "Fai sol."] },
      { titulo: "Frases 2", fichas: ["O meu gato dorme.", "A lúa é bonita.", "Teño un can.", "Gústame a sopa.", "A miña casa é azul.", "Pepe pinta.", "O tren asubía."] }
    ]
  },
  {
    titulo: "Frases curtas",
    descripcion: "De 5 a 8 palabras",
    muestra: "O meu gato dorme.",
    lecciones: [
      { titulo: "Frases 1", fichas: ["O can come no seu prato.", "A miña avoa ten un gato negro.", "Onde está a miña pelota vermella?", "Que bonita é a flor!", "Os nenos xogan no parque.", "A tartaruga camiña moi amodo.", "Mañá imos á praia.", "O tren pasa pola ponte."] },
      { titulo: "Frases 2", fichas: ["Gústame ler contos con mamá.", "Queres xogar ás agachadas comigo?", "O paxaro canta na árbore.", "Hoxe fai frío e chove moito.", "O meu irmán ten unha bicicleta azul.", "Que rico está o xeado!", "A lúa brilla pola noite."] }
    ]
  }
];
