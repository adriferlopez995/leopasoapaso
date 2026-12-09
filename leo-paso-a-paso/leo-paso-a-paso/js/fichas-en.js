/*
 * Leo Paso a Paso — Cards in ENGLISH (synthetic phonics order)
 * © 2026 Aula TIC · Licence CC BY-NC-SA 4.0
 *
 * English is not a "one letter, one sound" language, so it follows a phonics order
 * (sounds → CVC words → digraphs → vowel teams → blends → tricky words → sentences).
 * Single-letter cards are checked with a word that starts with that sound (s → "sun"),
 * because a speech voice says the letter NAME, not its sound.
 * Graphemes lit up together: sh, ch, th, ng, ck, qu, wh, ph, ee, oo, ai, ay, oa, igh,
 * ar, or, ur, er, ow, ou, oi, oy, ear, air, ll, ss, ff, zz…
 */
window.CONTENIDO = window.CONTENIDO || {};
CONTENIDO.en = [
  {
    titulo: "First sounds",
    descripcion: "s, a, t, p, i, n",
    muestra: "s · a · t · p",
    lecciones: [
      { titulo: "s a t p", fichas: [{ t: "s", voz: "sun" }, { t: "a", voz: "apple" }, { t: "t", voz: "tiger" }, { t: "p", voz: "pig" }] },
      { titulo: "i n", fichas: [{ t: "i", voz: "insect" }, { t: "n", voz: "net" }, { t: "s", voz: "sun" }, { t: "a", voz: "apple" }, { t: "t", voz: "tiger" }, { t: "p", voz: "pig" }], aleatorio: true }
    ]
  },
  {
    titulo: "More sounds",
    descripcion: "m, d, g, o, c, k, e, u, r, h, b, f, l",
    muestra: "m · d · g · o",
    lecciones: [
      { titulo: "m d g o", fichas: [{ t: "m", voz: "mouse" }, { t: "d", voz: "dog" }, { t: "g", voz: "goat" }, { t: "o", voz: "octopus" }] },
      { titulo: "c k e u r", fichas: [{ t: "c", voz: "cat" }, { t: "k", voz: "kite" }, { t: "e", voz: "egg" }, { t: "u", voz: "umbrella" }, { t: "r", voz: "rabbit" }] },
      { titulo: "h b f l", fichas: [{ t: "h", voz: "hat" }, { t: "b", voz: "ball" }, { t: "f", voz: "fish" }, { t: "l", voz: "lion" }] },
      { titulo: "Mixed sounds", aleatorio: true, fichas: [{ t: "a", voz: "apple" }, { t: "e", voz: "egg" }, { t: "i", voz: "insect" }, { t: "o", voz: "octopus" }, { t: "u", voz: "umbrella" }, { t: "m", voz: "mouse" }, { t: "d", voz: "dog" }, { t: "g", voz: "goat" }, { t: "k", voz: "kite" }, { t: "r", voz: "rabbit" }, { t: "h", voz: "hat" }, { t: "b", voz: "ball" }, { t: "f", voz: "fish" }, { t: "l", voz: "lion" }] }
    ]
  },
  {
    titulo: "First words",
    descripcion: "Short words: consonant, vowel, consonant",
    muestra: "sat · pin · tap",
    lecciones: [
      { titulo: "s a t p i n", fichas: ["at", "sat", "pat", "tap", "nap", "pin", "tin", "pit", "sip", "tip", "ant", "pan"] },
      { titulo: "More short words", fichas: ["man", "dog", "cat", "hen", "sun", "bed", "red", "mum", "dad", "bus", "hat", "pig", "log", "cup", "fan", "leg", "rug", "hop"] }
    ]
  },
  {
    titulo: "Double letters",
    descripcion: "ck, ll, ss, ff",
    muestra: "duck · bell",
    lecciones: [
      { titulo: "ck", fichas: ["duck", "sock", "kick", "back", "neck", "rock", "luck", "pick"] },
      { titulo: "ll, ss, ff", fichas: ["bell", "hill", "doll", "fell", "kiss", "miss", "mess", "puff", "off", "huff"] }
    ]
  },
  {
    titulo: "New letters",
    descripcion: "j, v, w, x, y, z, qu",
    muestra: "jam · box · zip",
    lecciones: [
      { titulo: "j v w", fichas: ["jam", "jet", "jug", "van", "vet", "web", "wet", "win"] },
      { titulo: "x y z qu", fichas: ["box", "fox", "six", "yes", "yak", "zip", "buzz", "quiz", "quick"] }
    ]
  },
  {
    titulo: "Two letters, one sound",
    descripcion: "sh, ch, th, ng",
    muestra: "ship · chip",
    lecciones: [
      { titulo: "sh and ch", fichas: ["ship", "shop", "fish", "dish", "chip", "chin", "much", "lunch"] },
      { titulo: "th and ng", fichas: ["thin", "this", "that", "moth", "bath", "ring", "king", "song", "sing", "long"] }
    ]
  },
  {
    titulo: "Vowel teams 1",
    descripcion: "ai, ee, igh, oa, oo",
    muestra: "rain · moon",
    lecciones: [
      { titulo: "ai, ee, igh", fichas: ["rain", "tail", "wait", "feet", "see", "tree", "night", "light", "high"] },
      { titulo: "oa, oo", fichas: ["boat", "goat", "coat", "road", "moon", "food", "zoo", "book", "look", "cook"] }
    ]
  },
  {
    titulo: "Vowel teams 2",
    descripcion: "ar, or, ur, ow, oi, ear, air, er",
    muestra: "car · cow",
    lecciones: [
      { titulo: "ar, or, ur", fichas: ["car", "park", "star", "fork", "horn", "corn", "burn", "turn", "fur"] },
      { titulo: "ow, oi, ear, air, er", fichas: ["cow", "town", "down", "coin", "oil", "ear", "hear", "hair", "fair", "letter", "hammer"] }
    ]
  },
  {
    titulo: "Blends",
    descripcion: "Two consonants together",
    muestra: "frog · jump",
    lecciones: [
      { titulo: "At the start", fichas: ["frog", "stop", "plan", "crab", "flag", "swim", "drum", "glad", "trip", "spot"] },
      { titulo: "At the end", fichas: ["tent", "milk", "jump", "hand", "best", "nest", "lamp", "desk", "help", "gift"] },
      { titulo: "Longer words", fichas: ["sleep", "train", "spoon", "street", "string", "sandwich", "rabbit", "picnic", "sunset", "lunchbox"] }
    ]
  },
  {
    titulo: "Tricky words",
    descripcion: "Words to learn by sight",
    muestra: "the · was · you",
    lecciones: [
      { titulo: "Tricky words 1", fichas: ["the", "to", "I", "no", "go", "he", "she", "we", "me", "be"] },
      { titulo: "Tricky words 2", fichas: ["was", "you", "they", "my", "by", "all", "are", "said", "come", "some", "here", "there"] }
    ]
  },
  {
    titulo: "Very short sentences",
    descripcion: "2 to 4 words",
    muestra: "I can hop.",
    lecciones: [
      { titulo: "Sentences 1", fichas: ["I can hop.", "The cat is sad.", "A big red bus.", "Look at the moon.", "I see a fish.", "She has a hat.", "We can swim."] },
      { titulo: "Sentences 2", fichas: ["The dog is wet.", "My mum is here.", "Go to bed.", "The sun is hot.", "He has a duck.", "Is it a frog?", "I like rain."] }
    ]
  },
  {
    titulo: "Short sentences",
    descripcion: "5 to 8 words",
    muestra: "The frog can jump.",
    lecciones: [
      { titulo: "Sentences 1", fichas: ["The frog can jump in the pond.", "I like to read a book with Mum.", "Is the cat on the mat?", "We had fish and chips for lunch.", "Look at the boat on the sea!", "My dog sleeps in the sun.", "Can you see the moon at night?"] },
      { titulo: "Sentences 2", fichas: ["The children play in the park.", "My granny has a black cat.", "Where is my red ball?", "What a pretty flower!", "Tomorrow we are going to the beach.", "The train goes over the bridge.", "I like ice cream so much!"] }
    ]
  }
];
