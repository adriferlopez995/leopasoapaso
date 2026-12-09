/*
 * Leo Paso a Paso — Fitxes en CATALÀ (vàlid també per al valencià i el balear)
 * © 2026 Aula TIC · Llicència CC BY-NC-SA 4.0
 *
 * Regla d'or: cada paraula ha de fer servir només lletres ja treballades en blocs anteriors.
 * Dígrafs que s'il·luminen junts: ny, ll, l·l, rr, ss, qu i gu (davant e/i), ix, tx, tg, tj, ig.
 */
window.CONTENIDO = window.CONTENIDO || {};
CONTENIDO.ca = [
  {
    titulo: "Les vocals",
    descripcion: "a, e, i, o, u",
    muestra: "a · e · i · o · u",
    lecciones: [
      { titulo: "Vocals en ordre", fichas: ["a", "e", "i", "o", "u"] },
      { titulo: "Vocals desordenades", aleatorio: true, fichas: ["a", "e", "i", "o", "u"] }
    ]
  },
  {
    titulo: "Vocals juntes",
    descripcion: "Parelles de vocals",
    muestra: "ai · eu · ou",
    lecciones: [
      { titulo: "Parelles de vocals", fichas: ["ai", "au", "ei", "eu", "iu", "oi", "ou", "ui"] },
      { titulo: "Més parelles", aleatorio: true, fichas: ["ia", "ie", "io", "ua", "ue", "uo", "ea", "oa", "ae", "eo"] }
    ]
  },
  {
    titulo: "Primeres síl·labes",
    descripcion: "p, m, l, s",
    muestra: "pa · me · li",
    lecciones: [
      { titulo: "Amb la p", fichas: ["pa", "pe", "pi", "po", "pu"] },
      { titulo: "Amb la m", fichas: ["ma", "me", "mi", "mo", "mu"] },
      { titulo: "Amb la l", fichas: ["la", "le", "li", "lo", "lu"] },
      { titulo: "Amb la s", fichas: ["sa", "se", "si", "so", "su"] },
      { titulo: "Barreja p, m, l, s", aleatorio: true, fichas: ["mo", "pa", "li", "se", "mu", "pi", "lo", "sa", "me", "pu", "la", "si"] }
    ]
  },
  {
    titulo: "Primeres paraules",
    descripcion: "Paraules amb p, m, l, s",
    muestra: "mama · poma",
    lecciones: [
      { titulo: "Paraules 1", fichas: ["mama", "papa", "mapa", "poma", "pala", "pipa", "pila", "sopa", "sala", "sola"] },
      { titulo: "Paraules 2", fichas: ["lupa", "mula", "suma", "pesa", "posa", "molí", "pupa", "musa"] }
    ]
  },
  {
    titulo: "Més síl·labes",
    descripcion: "t, n, d, f, b, v",
    muestra: "ta · ne · di",
    lecciones: [
      { titulo: "Amb la t", fichas: ["ta", "te", "ti", "to", "tu"] },
      { titulo: "Amb la n", fichas: ["na", "ne", "ni", "no", "nu"] },
      { titulo: "Amb la d", fichas: ["da", "de", "di", "do", "du"] },
      { titulo: "Amb la f", fichas: ["fa", "fe", "fi", "fo", "fu"] },
      { titulo: "Amb la b", fichas: ["ba", "be", "bi", "bo", "bu"] },
      { titulo: "Amb la v", fichas: ["va", "ve", "vi", "vo", "vu"] },
      { titulo: "Barreja", aleatorio: true, fichas: ["te", "no", "di", "fa", "bu", "vo", "ta", "ni", "de", "fo", "be", "vi"] }
    ]
  },
  {
    titulo: "Paraules noves",
    descripcion: "Dues i tres síl·labes",
    muestra: "nena · pilota",
    lecciones: [
      { titulo: "Dues síl·labes", fichas: ["nena", "nina", "dona", "tela", "vela", "bota", "pota", "moto", "foto", "tapa", "nota", "fada", "bata", "dofí", "nata"] },
      { titulo: "Tres síl·labes", fichas: ["pilota", "patata", "moneda", "maleta", "paleta", "sabata", "nevada", "pomada", "fideu"] }
    ]
  },
  {
    titulo: "Lletres amb truc",
    descripcion: "r, c, qu, ç, g, gu, j, ny, ll, x, h, z",
    muestra: "que · ça · nya",
    lecciones: [
      { titulo: "r i rr", fichas: ["ra", "re", "ri", "ro", "ru", "rra", "rre", "rri", "rro", "rru"] },
      { titulo: "ca, co, cu, que, qui", fichas: ["ca", "co", "cu", "que", "qui"] },
      { titulo: "ça, ce, ci, ço, çu", fichas: ["ça", "ce", "ci", "ço", "çu"] },
      { titulo: "ga, go, gu, gue, gui", fichas: ["ga", "go", "gu", "gue", "gui"] },
      { titulo: "j (i ge, gi)", fichas: ["ja", "je", "ji", "jo", "ju", "ge", "gi"] },
      { titulo: "La ny", fichas: ["nya", "nye", "nyi", "nyo", "nyu"] },
      { titulo: "La ll", fichas: ["lla", "lle", "lli", "llo", "llu"] },
      { titulo: "La x", fichas: ["xa", "xe", "xi", "xo", "xu"] },
      { titulo: "La h (no sona)", fichas: ["ha", "he", "hi", "ho", "hu"] },
      { titulo: "La z", fichas: ["za", "ze", "zi", "zo", "zu"] },
      { titulo: "Barreja de truc", aleatorio: true, fichas: ["rre", "qui", "ça", "gue", "jo", "nyu", "lla", "xi", "ha", "ce", "zo", "gi", "ro", "ca"] }
    ]
  },
  {
    titulo: "Paraules amb truc",
    descripcion: "Paraules amb les lletres noves",
    muestra: "ceba · lluna",
    lecciones: [
      { titulo: "r i rr", fichas: ["rosa", "roda", "rata", "ratolí", "cara", "pera", "mira", "lloro", "ferro", "terra", "carro", "torre", "burro"] },
      { titulo: "c, qu i ç", fichas: ["casa", "cama", "vaca", "boca", "foca", "cuca", "ceba", "cine", "màquina", "taça", "caça"] },
      { titulo: "g, gu i j", fichas: ["gota", "goma", "guineu", "aigua", "joguina", "girafa", "pijama", "juga", "gerro"] },
      { titulo: "ny, ll, x, h i z", fichas: ["canya", "pinya", "banya", "tonyina", "lluna", "palla", "galleda", "cullera", "xocolata", "caixa", "peix", "hola", "hora", "zero", "zona"] },
      { titulo: "ss, l·l, tx, tj, tg, ig", fichas: ["tassa", "massa", "cotxe", "platja", "metge", "maig", "faig", "pel·lícula", "il·lusió"] }
    ]
  },
  {
    titulo: "Síl·labes inverses i mixtes",
    descripcion: "al, en, sol, gat…",
    muestra: "sol · camió",
    lecciones: [
      { titulo: "Inverses amb l i n", fichas: ["al", "el", "il", "ol", "ul", "an", "en", "in", "on", "un"] },
      { titulo: "Inverses amb s i r", fichas: ["as", "es", "is", "os", "us", "ar", "er", "ir", "or", "ur"] },
      { titulo: "Paraules d'una síl·laba", fichas: ["sol", "mar", "sal", "mel", "gat", "nas", "dit", "llum", "pot", "gel", "cel", "nen", "pal", "pop"] },
      { titulo: "Paraules més llargues", fichas: ["camió", "botó", "llapis", "cavall", "elefant", "tortuga", "porta", "taronja", "pantalons", "motxilla", "gelat", "conill", "escola", "estel", "ocell"] }
    ]
  },
  {
    titulo: "Síl·labes travades",
    descripcion: "bl, br, cl, cr, dr, fl, fr, gl, gr, pl, pr, tr",
    muestra: "flor · tren",
    lecciones: [
      { titulo: "Síl·labes travades 1", fichas: ["bla", "bra", "cla", "cra", "dra", "fla", "fra", "gla", "gra", "pla", "pra", "tra"] },
      { titulo: "Síl·labes travades 2", aleatorio: true, fichas: ["ble", "bri", "clo", "cru", "dre", "fli", "fro", "glu", "gre", "pli", "pro", "tru"] },
      { titulo: "Paraules travades 1", fichas: ["blau", "braç", "clau", "creu", "drac", "flor", "fruita", "globus", "gran", "plat"] },
      { titulo: "Paraules travades 2", fichas: ["prat", "tren", "llibre", "cabra", "tigre", "pebrot", "bicicleta", "cocodril", "plàtan", "trompeta"] }
    ]
  },
  {
    titulo: "Frases molt curtes",
    descripcion: "De 2 a 4 paraules",
    muestra: "El sol surt.",
    lecciones: [
      { titulo: "Frases 1", fichas: ["La mare em mima.", "El papa llegeix.", "El sol surt.", "La granota salta.", "El peix neda.", "L'Anna menja pa.", "Veig un núvol.", "Fa sol."] },
      { titulo: "Frases 2", fichas: ["El meu gat dorm.", "La lluna és bonica.", "Tinc un gos.", "M'agrada la sopa.", "La meva casa és blava.", "En Pep pinta.", "El tren xiula."] }
    ]
  },
  {
    titulo: "Frases curtes",
    descripcion: "De 5 a 8 paraules",
    muestra: "El meu gat dorm.",
    lecciones: [
      { titulo: "Frases 1", fichas: ["El gos menja al seu plat.", "La meva àvia té un gat negre.", "On és la meva pilota vermella?", "Que bonica que és la flor!", "Els nens juguen al parc.", "La tortuga camina molt a poc a poc.", "Demà anirem a la platja.", "El tren passa pel pont."] },
      { titulo: "Frases 2", fichas: ["M'agrada llegir contes amb la mama.", "Vols jugar a amagar amb mi?", "L'ocell canta a l'arbre.", "Avui fa fred i plou molt.", "El meu germà té una bicicleta blava.", "Que bo que és el gelat!", "La lluna brilla de nit."] }
    ]
  }
];
