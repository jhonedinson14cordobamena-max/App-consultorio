// Retratos ilustrados (pintura realista clásica, generados por IA) para los
// personajes bíblicos más icónicos del juego. No son fotografías: no existen
// fotos de estas figuras históricas/bíblicas, son interpretaciones artísticas
// respetuosas en estilo de arte religioso clásico.
//
// CHARACTER_FACES: clave = id de "Vive la Historia" (js/experiences.js).
// CHARACTER_FACES_BY_NAME: clave = nombre exacto tal como aparece en la
// Galería de Personajes (js/characters.js), en español o en inglés, para
// los mismos personajes.

const CHARACTER_FACES = {
  "adam": "img/faces/adam.png",
  "eve": "img/faces/eve.png",
  "noah": "img/faces/noah.png",
  "abraham-isaac": "img/faces/abraham-isaac.png",
  "jacob-wrestling": "img/faces/jacob-wrestling.png",
  "joseph-forgiveness": "img/faces/joseph-forgiveness.png",
  "moses-red-sea": "img/faces/moses-red-sea.png",
  "joshua-jericho": "img/faces/joshua-jericho.png",
  "deborah": "img/faces/deborah.png",
  "samson": "img/faces/samson.png",
  "ruth": "img/faces/ruth.png",
  "david-goliath": "img/faces/david-goliath.png",
  "solomon-wisdom": "img/faces/solomon-wisdom.png",
  "elijah-carmel": "img/faces/elijah-carmel.png",
  "isaiah-call": "img/faces/isaiah-call.png",
  "daniel-lions": "img/faces/daniel-lions.png",
  "esther": "img/faces/esther.png",
  "job-whirlwind": "img/faces/job-whirlwind.png",
  "jonah": "img/faces/jonah.png",
  "mary-annunciation": "img/faces/mary-annunciation.png",
  "john-baptist": "img/faces/john-baptist.png",
  "peter-restoration": "img/faces/peter-restoration.png",
  "john-patmos": "img/faces/john-patmos.png",
  "saul-damascus": "img/faces/saul-damascus.png",
  "cain": "img/faces/cain.png",
  "enoch": "img/faces/enoch.png",
  "lot": "img/faces/lot.png",
  "sarah": "img/faces/sarah.png",
  "hagar": "img/faces/hagar.png",
  "esau": "img/faces/esau.png",
  "rebekah": "img/faces/rebekah.png",
  "judah": "img/faces/judah.png",
  "melchizedek": "img/faces/melchizedek.png",
};

const CHARACTER_FACES_BY_NAME = {
  "Adán": "img/faces/adam.png",
  "Adam": "img/faces/adam.png",
  "Eva": "img/faces/eve.png",
  "Eve": "img/faces/eve.png",
  "Noé": "img/faces/noah.png",
  "Noah": "img/faces/noah.png",
  "Abraham": "img/faces/abraham-isaac.png",
  "Jacob (Israel)": "img/faces/jacob-wrestling.png",
  "José": "img/faces/joseph-forgiveness.png",
  "Joseph": "img/faces/joseph-forgiveness.png",
  "Moisés": "img/faces/moses-red-sea.png",
  "Moses": "img/faces/moses-red-sea.png",
  "Josué": "img/faces/joshua-jericho.png",
  "Joshua": "img/faces/joshua-jericho.png",
  "Débora": "img/faces/deborah.png",
  "Deborah": "img/faces/deborah.png",
  "Sansón": "img/faces/samson.png",
  "Samson": "img/faces/samson.png",
  "Rut": "img/faces/ruth.png",
  "Ruth": "img/faces/ruth.png",
  "David": "img/faces/david-goliath.png",
  "Salomón": "img/faces/solomon-wisdom.png",
  "Solomon": "img/faces/solomon-wisdom.png",
  "Elías": "img/faces/elijah-carmel.png",
  "Elijah": "img/faces/elijah-carmel.png",
  "Ester": "img/faces/esther.png",
  "Esther": "img/faces/esther.png",
  "Job": "img/faces/job-whirlwind.png",
  "Jonás": "img/faces/jonah.png",
  "Jonah": "img/faces/jonah.png",
  "María": "img/faces/mary-annunciation.png",
  "Mary": "img/faces/mary-annunciation.png",
  "Juan el Bautista": "img/faces/john-baptist.png",
  "John the Baptist": "img/faces/john-baptist.png",
  "Jesús": "img/faces/jesus.png",
  "Jesus": "img/faces/jesus.png",
  "Pedro": "img/faces/peter-restoration.png",
  "Peter": "img/faces/peter-restoration.png",
  "Juan (apóstol)": "img/faces/john-patmos.png",
  "John (apostle)": "img/faces/john-patmos.png",
  "Pablo (Saulo de Tarso)": "img/faces/saul-damascus.png",
  "Paul (Saul of Tarsus)": "img/faces/saul-damascus.png",
  "Caín": "img/faces/cain.png",
  "Cain": "img/faces/cain.png",
  "Enoc": "img/faces/enoch.png",
  "Enoch": "img/faces/enoch.png",
  "Lot": "img/faces/lot.png",
  "Sara": "img/faces/sarah.png",
  "Sarah": "img/faces/sarah.png",
  "Agar": "img/faces/hagar.png",
  "Hagar": "img/faces/hagar.png",
  "Esaú": "img/faces/esau.png",
  "Esau": "img/faces/esau.png",
  "Rebeca": "img/faces/rebekah.png",
  "Rebekah": "img/faces/rebekah.png",
  "Judá": "img/faces/judah.png",
  "Judah": "img/faces/judah.png",
  "Melquisedec": "img/faces/melchizedek.png",
  "Melchizedek": "img/faces/melchizedek.png",
};

function getCharacterFace(experienceId) {
  return CHARACTER_FACES[experienceId] || null;
}

function getCharacterFaceByName(name) {
  return CHARACTER_FACES_BY_NAME[name] || null;
}
