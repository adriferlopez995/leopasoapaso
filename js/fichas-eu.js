/*
 * Leo Paso a Paso — Fitxak EUSKARAZ
 * © 2026 Aula TIC · CC BY-NC-SA 4.0 lizentzia
 *
 * Urrezko araua: hitz bakoitzak aurreko blokeetan landutako letrak bakarrik erabili behar ditu.
 * Batera argitzen diren digrafoak: tx, ts, tz, rr, ll, dd, tt.
 */
window.CONTENIDO = window.CONTENIDO || {};
CONTENIDO.eu = [
  {
    titulo: "Bokalak",
    descripcion: "a, e, i, o, u",
    muestra: "a · e · i · o · u",
    lecciones: [
      { titulo: "Bokalak ordenan", fichas: ["a", "e", "i", "o", "u"] },
      { titulo: "Bokalak nahastuta", aleatorio: true, fichas: ["a", "e", "i", "o", "u"] }
    ]
  },
  {
    titulo: "Bokalak elkarrekin",
    descripcion: "Bokal bikoteak",
    muestra: "ai · au · eu",
    lecciones: [
      { titulo: "Bokal bikoteak", fichas: ["ai", "au", "ei", "eu", "oi", "ia", "ie", "io", "ua", "ue", "ui"] },
      { titulo: "Bikote gehiago", aleatorio: true, fichas: ["ae", "ao", "ea", "eo", "oa", "oe", "aa", "ee", "oo"] }
    ]
  },
  {
    titulo: "Lehen silabak",
    descripcion: "m, p, l, s",
    muestra: "ma · pe · li",
    lecciones: [
      { titulo: "m letrarekin", fichas: ["ma", "me", "mi", "mo", "mu"] },
      { titulo: "p letrarekin", fichas: ["pa", "pe", "pi", "po", "pu"] },
      { titulo: "l letrarekin", fichas: ["la", "le", "li", "lo", "lu"] },
      { titulo: "s letrarekin", fichas: ["sa", "se", "si", "so", "su"] },
      { titulo: "Nahasketa m, p, l, s", aleatorio: true, fichas: ["mo", "pa", "li", "se", "mu", "pi", "lo", "sa", "me", "pu", "la", "si"] }
    ]
  },
  {
    titulo: "Lehen hitzak",
    descripcion: "Hitzak m, p, l, s letrekin",
    muestra: "ama · ume",
    lecciones: [
      { titulo: "Hitzak 1", fichas: ["ama", "ume", "ile", "mapa", "pala", "lepo"] },
      { titulo: "Hitzak 2", fichas: ["lupa", "mila", "lima", "pipa", "sua", "pupa"] }
    ]
  },
  {
    titulo: "Silaba gehiago",
    descripcion: "t, d, n, b, k, z",
    muestra: "ta · ke · zu",
    lecciones: [
      { titulo: "t letrarekin", fichas: ["ta", "te", "ti", "to", "tu"] },
      { titulo: "d letrarekin", fichas: ["da", "de", "di", "do", "du"] },
      { titulo: "n letrarekin", fichas: ["na", "ne", "ni", "no", "nu"] },
      { titulo: "b letrarekin", fichas: ["ba", "be", "bi", "bo", "bu"] },
      { titulo: "k letrarekin", fichas: ["ka", "ke", "ki", "ko", "ku"] },
      { titulo: "z letrarekin", fichas: ["za", "ze", "zi", "zo", "zu"] },
      { titulo: "Nahasketa", aleatorio: true, fichas: ["te", "do", "ni", "ba", "ku", "zo", "ta", "di", "ne", "ko", "be", "zi"] }
    ]
  },
  {
    titulo: "Hitz berriak",
    descripcion: "Bi eta hiru silabako hitzak",
    muestra: "aita · zapata",
    lecciones: [
      { titulo: "Bi silaba", fichas: ["aita", "katu", "bota", "ate", "aza", "baso", "bide", "kale", "kapa", "toki", "kuku", "moto"] },
      { titulo: "Hiru silaba", fichas: ["aitona", "amona", "zapata", "tomate", "patata", "banana", "pilota", "botila", "makila", "atuna"] }
    ]
  },
  {
    titulo: "Letra bereziak",
    descripcion: "r, g, j, x, tx, ts, tz, ll, h",
    muestra: "txa · tzo · ge",
    lecciones: [
      { titulo: "r eta rr", fichas: ["ra", "re", "ri", "ro", "ru", "rra", "rre", "rri", "rro", "rru"] },
      { titulo: "g (beti gogorra)", fichas: ["ga", "ge", "gi", "go", "gu"] },
      { titulo: "j letra", fichas: ["ja", "je", "ji", "jo", "ju"] },
      { titulo: "x letra", fichas: ["xa", "xe", "xi", "xo", "xu"] },
      { titulo: "tx", fichas: ["txa", "txe", "txi", "txo", "txu"] },
      { titulo: "ts", fichas: ["tsa", "tse", "tsi", "tso", "tsu"] },
      { titulo: "tz", fichas: ["tza", "tze", "tzi", "tzo", "tzu"] },
      { titulo: "ll", fichas: ["lla", "lle", "lli", "llo", "llu"] },
      { titulo: "h (ez da entzuten)", fichas: ["ha", "he", "hi", "ho", "hu"] },
      { titulo: "Nahasketa berezia", aleatorio: true, fichas: ["rre", "gi", "jo", "xa", "txu", "tsi", "tze", "llo", "ha", "ge", "ro", "txa", "tso", "xu"] }
    ]
  },
  {
    titulo: "Hitz bereziak",
    descripcion: "Letra berriak dituzten hitzak",
    muestra: "etxe · txori",
    lecciones: [
      { titulo: "r eta rr", fichas: ["ura", "zuri", "lore", "sare", "bero", "euri", "gorri", "barre", "arrosa"] },
      { titulo: "g eta j", fichas: ["gona", "gela", "gezi", "ogia", "egia", "jaka", "jana", "jolasa"] },
      { titulo: "x, tx, ts eta tz", fichas: ["kaixo", "xagu", "goxoa", "etxe", "txori", "txapela", "otso", "itsaso", "atzo"] },
      { titulo: "ll eta h", fichas: ["ollo", "hiru", "haize", "behi", "ahate", "hodei", "lehoia", "mahaia"] }
    ]
  },
  {
    titulo: "Alderantzizko silabak",
    descripcion: "al, en, ur, sagar…",
    muestra: "ur · sagar",
    lecciones: [
      { titulo: "l eta n amaieran", fichas: ["al", "el", "il", "ol", "ul", "an", "en", "in", "on", "un"] },
      { titulo: "r eta s amaieran", fichas: ["ar", "er", "ir", "or", "ur", "as", "es", "is", "os", "us"] },
      { titulo: "Hitz laburrak", fichas: ["ur", "lur", "zur", "bat", "bost", "gaur", "argi", "sagar", "mendi", "egun", "neska", "mutil"] },
      { titulo: "Hitz luzeagoak", fichas: ["arbola", "eskola", "zaldi", "untxi", "ilargi", "eguzki", "elefante", "txakur", "arrain", "lagun"] }
    ]
  },
  {
    titulo: "Silaba trabatuak",
    descripcion: "bl, br, kl, kr, dr, fl, fr, gl, gr, pl, pr, tr",
    muestra: "trena · zebra",
    lecciones: [
      { titulo: "Silaba trabatuak 1", fichas: ["bla", "bra", "kla", "kra", "dra", "fla", "fra", "gla", "gra", "pla", "pra", "tra"] },
      { titulo: "Silaba trabatuak 2", aleatorio: true, fichas: ["ble", "bri", "klo", "kru", "dre", "fli", "fro", "glu", "gre", "pli", "pro", "tru"] },
      { titulo: "Hitz trabatuak 1", fichas: ["trena", "platera", "globoa", "tigrea", "klasea", "prakak", "zebra"] },
      { titulo: "Hitz trabatuak 2", fichas: ["trikua", "flauta", "fruta", "dragoia", "krokodiloa", "bizikleta"] }
    ]
  },
  {
    titulo: "Esaldi oso laburrak",
    descripcion: "2tik 4ra hitz",
    muestra: "Katua lo dago.",
    lecciones: [
      { titulo: "Esaldiak 1", fichas: ["Kaixo ama!", "Katua lo dago.", "Euria ari du.", "Txakurra handia da.", "Etxea zuria da.", "Ura edan dut.", "Sagarra gorria da."] },
      { titulo: "Esaldiak 2", fichas: ["Nire izena Ane da.", "Arraina igerian dabil.", "Ilargia polita da.", "Aita etxean dago.", "Txoria abesten ari da.", "Ogia jan dut."] }
    ]
  },
  {
    titulo: "Esaldi laburrak",
    descripcion: "5etik 8ra hitz",
    muestra: "Trena zubitik pasatzen da.",
    lecciones: [
      { titulo: "Esaldiak 1", fichas: ["Txakurrak bere platerean jaten du.", "Nire amonak katu beltz bat du.", "Non dago nire baloi gorria?", "Zein polita den lorea!", "Haurrak parkean jolasten dira.", "Dortoka oso poliki ibiltzen da.", "Bihar hondartzara joango gara.", "Trena zubitik pasatzen da."] },
      { titulo: "Esaldiak 2", fichas: ["Amarekin ipuinak irakurtzea gustatzen zait.", "Txoria zuhaitzean abesten ari da.", "Gaur hotz egiten du eta euria ari du.", "Nire anaiak bizikleta urdin bat du.", "Izozkia oso goxoa dago!", "Ilargiak gauez distira egiten du."] }
    ]
  }
];
