/**
 * Sistema RPG ligero sobre "Vive la Historia".
 *
 * No es un juego de acción en tiempo real (no hay motor 3D ni combate aquí):
 * es una capa de progresión con números y coleccionables, sobre la
 * estructura narrativa que ya existe. Completar un relato de "Vive la
 * Historia" otorga puntos de experiencia (XP) y un objeto simbólico ligado
 * a esa historia; completar todos los relatos de una época desbloquea un
 * "rasgo" espiritual asociado a esa época.
 *
 * ERA_GROUPS: agrupa los 72 ids de "Vive la Historia" (js/experiences.js)
 * por época, usando una clave corta y estable en el tiempo (independiente
 * del idioma activo), para poder comprobar cuándo se completó una época
 * entera sin depender del texto traducido.
 */

const ERA_GROUPS = {
  origins: ["adam", "eve", "noah", "cain", "enoch"],
  patriarchs: [
    "abraham-isaac", "lot", "sarah", "hagar", "jacob-wrestling",
    "esau", "rebekah", "judah", "melchizedek", "joseph-forgiveness",
  ],
  exodus: ["moses-red-sea", "miriam", "aaron-calf", "balaam", "caleb", "jethro", "korah", "zelophehads-daughters"],
  conquest: ["joshua-jericho", "deborah", "samson", "ruth", "rahab", "achan", "gideon", "jephthah", "naomi", "boaz"],
  kingdom: ["david-goliath", "hannah", "samuel-call", "saul-disobedience", "jonathan", "nathan-confronts", "queen-of-sheba", "solomon-wisdom"],
  divided: ["elijah-carmel", "elijah-juniper", "widow-zarephath", "elisha-double", "naaman", "gehazi", "naboth", "hezekiah", "josiah", "jehoshaphat", "athaliah"],
  exile: ["daniel-lions", "esther", "isaiah-call", "jeremiah-call", "ezekiel-bones", "fiery-furnace-three", "nebuchadnezzar", "belshazzar", "ezra", "nehemiah-wall", "mordecai", "cyrus", "zerubbabel"],
  wisdom: ["job-whirlwind", "jonah", "hosea", "amos", "micah", "habakkuk", "zephaniah"],
};

const ERA_ORDER = ["origins", "patriarchs", "exodus", "conquest", "kingdom", "divided", "exile", "wisdom"];

function getEraKeyForExperienceId(id) {
  for (const key of ERA_ORDER) {
    if (ERA_GROUPS[key].includes(id)) return key;
  }
  return null;
}

function xpForExperience(def) {
  return def.scenes.length > 1 ? 30 : 10;
}

const RANKS_ES = [
  { minXp: 0, name: "Peregrino" },
  { minXp: 60, name: "Discípulo" },
  { minXp: 140, name: "Buscador de la Verdad" },
  { minXp: 230, name: "Guardián de la Fe" },
  { minXp: 330, name: "Portador de la Promesa" },
  { minXp: 440, name: "Siervo Fiel" },
  { minXp: 550, name: "Vencedor de Gigantes" },
  { minXp: 660, name: "Profeta del Pueblo" },
  { minXp: 760, name: "Guardián del Pacto" },
  { minXp: 860, name: "Sabio de las Escrituras" },
];

const RANKS_EN = [
  { minXp: 0, name: "Pilgrim" },
  { minXp: 60, name: "Disciple" },
  { minXp: 140, name: "Seeker of Truth" },
  { minXp: 230, name: "Keeper of the Faith" },
  { minXp: 330, name: "Bearer of the Promise" },
  { minXp: 440, name: "Faithful Servant" },
  { minXp: 550, name: "Giant-Slayer" },
  { minXp: 660, name: "Prophet of the People" },
  { minXp: 760, name: "Keeper of the Covenant" },
  { minXp: 860, name: "Sage of the Scriptures" },
];

const TRAITS_ES = [
  { key: "origins", icon: "🌱", name: "Memoria del Principio", desc: "Recuerdas que cada decisión, desde el principio, tiene un peso real — para bien o para mal." },
  { key: "patriarchs", icon: "⛺", name: "Fe que Camina", desc: "Como los patriarcas, aprendiste a confiar en una promesa antes de ver su cumplimiento." },
  { key: "exodus", icon: "🌊", name: "Libertad con Propósito", desc: "Entiendes que ser liberado de algo es solo la mitad del camino; lo otro es para qué fuiste liberado." },
  { key: "conquest", icon: "🛡️", name: "Valentía en la Incertidumbre", desc: "Aprendiste que la valentía no espera tener todas las garantías para actuar con fe." },
  { key: "kingdom", icon: "👑", name: "Corazón conforme a Dios", desc: "Sabes que el verdadero liderazgo se mide por el corazón, no por la corona." },
  { key: "divided", icon: "🔥", name: "Fuego que no se Apaga", desc: "Viste que la fidelidad de unos pocos puede sostenerse incluso cuando todo un pueblo se aparta." },
  { key: "exile", icon: "🕊️", name: "Esperanza en el Destierro", desc: "Aprendiste que ni el exilio ni la distancia pueden apagar una promesa sostenida por Dios." },
  { key: "wisdom", icon: "📜", name: "Sabiduría que Escucha", desc: "Comprendes que la sabiduría empieza por escuchar, no por tener siempre la respuesta." },
];

const TRAITS_EN = [
  { key: "origins", icon: "🌱", name: "Memory of the Beginning", desc: "You remember that every choice, from the very start, carries real weight — for good or for harm." },
  { key: "patriarchs", icon: "⛺", name: "Walking Faith", desc: "Like the patriarchs, you learned to trust a promise before seeing it fulfilled." },
  { key: "exodus", icon: "🌊", name: "Freedom with Purpose", desc: "You understand that being freed from something is only half the journey; the other half is what you were freed for." },
  { key: "conquest", icon: "🛡️", name: "Courage in Uncertainty", desc: "You learned that courage doesn't wait for every guarantee before acting in faith." },
  { key: "kingdom", icon: "👑", name: "A Heart After God", desc: "You know that true leadership is measured by the heart, not by the crown." },
  { key: "divided", icon: "🔥", name: "Fire that Does Not Go Out", desc: "You saw that the faithfulness of a few can hold steady even when an entire nation turns away." },
  { key: "exile", icon: "🕊️", name: "Hope in Exile", desc: "You learned that neither exile nor distance can put out a promise held by God." },
  { key: "wisdom", icon: "📜", name: "Wisdom that Listens", desc: "You understand that wisdom begins by listening, not by always having the answer." },
];

const ITEMS_ES = {
  adam: { icon: "🌱", name: "Polvo de la tierra", desc: "Recuerda que fuiste formado con propósito, no por accidente." },
  eve: { icon: "🍃", name: "Hoja del Edén", desc: "El primer indicio de que las decisiones tienen consecuencias reales." },
  noah: { icon: "🌈", name: "Arcoíris del pacto", desc: "Señal de una promesa que no depende de ti para cumplirse." },
  cain: { icon: "🌾", name: "Grano de la ofrenda", desc: "La actitud del corazón importa más que la ofrenda misma." },
  enoch: { icon: "🕊️", name: "Pluma del caminante", desc: "Una vida tan cercana a Dios que no conoció un final común." },
  "abraham-isaac": { icon: "🐏", name: "Cuerno del carnero", desc: "La provisión que llega justo en el momento de mayor fe." },
  lot: { icon: "🧂", name: "Grano de sal", desc: "Advertencia de lo que cuesta mirar atrás." },
  sarah: { icon: "😄", name: "Risa de Sara", desc: "La fe que se ríe de lo imposible, hasta que deja de serlo." },
  hagar: { icon: "💧", name: "Cántaro del desierto", desc: "Dios ve incluso a quien nadie más ve." },
  "jacob-wrestling": { icon: "🦵", name: "Cadera tocada", desc: "La marca de haber luchado con Dios y no haberlo soltado." },
  esau: { icon: "🍲", name: "Plato de lentejas", desc: "Lo que se pierde al cambiar lo eterno por lo inmediato." },
  rebekah: { icon: "🐐", name: "Piel de cabrito", desc: "El costo de obtener algo bueno por el camino equivocado." },
  judah: { icon: "👑", name: "Sello del cetro", desc: "Incluso quien falló puede llegar a ofrecerse por otro." },
  melchizedek: { icon: "🍞", name: "Pan y vino del encuentro", desc: "El misterio de una bendición que llega de un lugar inesperado." },
  "joseph-forgiveness": { icon: "🧥", name: "Túnica de colores", desc: "Un dolor que se convirtió en perdón y provisión." },
  "moses-red-sea": { icon: "🌊", name: "Agua partida", desc: "El camino se abre justo cuando parece imposible." },
  miriam: { icon: "🎶", name: "Pandero de la victoria", desc: "El ritmo de la alabanza después de la liberación." },
  "aaron-calf": { icon: "🐂", name: "Fragmento del becerro", desc: "Lo rápido que se puede fabricar un dios falso." },
  balaam: { icon: "🫏", name: "Herradura parlante", desc: "Dios puede hablar incluso a través de lo inesperado." },
  caleb: { icon: "🍇", name: "Racimo de Escol", desc: "La evidencia que un espía trajo con fe en vez de miedo." },
  jethro: { icon: "⚖️", name: "Balanza del consejo", desc: "El valor de un buen consejo para no cargar solo lo que no debes." },
  korah: { icon: "🕳️", name: "Grieta de la tierra", desc: "La consecuencia de cuestionar la autoridad puesta por Dios." },
  "zelophehads-daughters": { icon: "📜", name: "Rollo de la herencia", desc: "La valentía de pedir justicia cuando la costumbre no dejaba espacio." },
  "joshua-jericho": { icon: "🎺", name: "Trompeta de Jericó", desc: "Algunas victorias se ganan obedeciendo, no atacando." },
  deborah: { icon: "🌴", name: "Palmera de Débora", desc: "Liderazgo sabio bajo el cual el pueblo encontró justicia." },
  samson: { icon: "💇", name: "Mechón de cabello", desc: "Una fuerza que dependía más del pacto que del músculo." },
  ruth: { icon: "🌾", name: "Espiga de Belén", desc: "La lealtad que encontró provisión en un campo ajeno." },
  rahab: { icon: "🧵", name: "Cordón escarlata", desc: "La señal que convirtió a una extraña en parte de la historia." },
  achan: { icon: "🪙", name: "Barra de plata escondida", desc: "El peso de lo que se guarda en secreto." },
  gideon: { icon: "🏺", name: "Cántaro y antorcha", desc: "Una victoria que no necesitó un ejército grande, solo obediencia." },
  jephthah: { icon: "🗡️", name: "Espada del voto", desc: "El costo de una promesa dicha sin pensar del todo." },
  naomi: { icon: "🧶", name: "Hilo del regreso", desc: "Volver a casa vacía y encontrar razones para la esperanza." },
  boaz: { icon: "🌾", name: "Gavilla de Booz", desc: "La generosidad que se convirtió en redención familiar." },
  "david-goliath": { icon: "🪨", name: "Piedra de la honda", desc: "Lo pequeño que Dios usa para vencer lo que parece gigante." },
  hannah: { icon: "🙏", name: "Velo de la oración", desc: "La súplica silenciosa que se convirtió en un profeta." },
  "samuel-call": { icon: "🕯️", name: "Lámpara del templo", desc: "Un llamado que llegó en medio de la noche, a un corazón atento." },
  "saul-disobedience": { icon: "👑", name: "Corona manchada", desc: "Lo que se pierde al obedecer solo a medias." },
  jonathan: { icon: "🏹", name: "Flecha de la señal", desc: "Una amistad que puso a otro por encima del propio trono." },
  "nathan-confronts": { icon: "🐑", name: "Cordera de la parábola", desc: "La historia que hizo ver a un rey su propio pecado." },
  "queen-of-sheba": { icon: "💎", name: "Especia de Sabá", desc: "El asombro ante una sabiduría que superó toda expectativa." },
  "solomon-wisdom": { icon: "⚖️", name: "Balanza de Salomón", desc: "El discernimiento que distingue el amor verdadero del interés propio." },
  "elijah-carmel": { icon: "🔥", name: "Fuego del Carmelo", desc: "La prueba pública de quién es realmente Dios." },
  "elijah-juniper": { icon: "🌬️", name: "Brisa apacible", desc: "Dios también habla en el silencio del agotamiento." },
  "widow-zarephath": { icon: "🏺", name: "Tinaja de harina", desc: "Provisión que no se agotó mientras hubo fe para compartir lo poco." },
  "elisha-double": { icon: "🧥", name: "Manto de Elías", desc: "Una doble porción de un espíritu heredado con valentía." },
  naaman: { icon: "💧", name: "Agua del Jordán", desc: "Sanidad que llegó por obediencia simple, no por grandeza." },
  gehazi: { icon: "🪙", name: "Monedas de la codicia", desc: "El precio de desear más de lo que se debía recibir." },
  naboth: { icon: "🍇", name: "Viña heredada", desc: "El valor de no vender lo que pertenece a la memoria familiar." },
  hezekiah: { icon: "📯", name: "Carta desplegada", desc: "Una oración que extendió una amenaza ante Dios en vez de guardarla en silencio." },
  josiah: { icon: "📖", name: "Rollo hallado", desc: "El descubrimiento que reformó a toda una nación." },
  jehoshaphat: { icon: "🎵", name: "Cántico de batalla", desc: "Una victoria que comenzó con alabanza antes que con espada." },
  athaliah: { icon: "🗝️", name: "Llave del escondite", desc: "El rey niño que sobrevivió escondido para cumplir su propósito." },
  "daniel-lions": { icon: "🦁", name: "Diente del león", desc: "La fe que cerró bocas que debían devorar." },
  esther: { icon: "👑", name: "Cetro extendido", desc: "El valor de presentarse 'para esto' en el momento exacto." },
  "isaiah-call": { icon: "🔥", name: "Carbón encendido", desc: "La purificación que precede a todo llamado verdadero." },
  "jeremiah-call": { icon: "📝", name: "Pluma del profeta", desc: "Una voz que habló incluso sintiéndose demasiado joven." },
  "ezekiel-bones": { icon: "🦴", name: "Hueso que revivió", desc: "La imagen de una esperanza que parecía completamente perdida." },
  "fiery-furnace-three": { icon: "🔥", name: "Ceniza que no quemó", desc: "Dios camina incluso dentro del fuego." },
  nebuchadnezzar: { icon: "👑", name: "Corona de hierba", desc: "Todo poder humano depende de Dios." },
  belshazzar: { icon: "✍️", name: "Escritura en la pared", desc: "Una advertencia que llegó cuando menos se esperaba." },
  ezra: { icon: "📚", name: "Rollo de la Ley", desc: "El regreso que comenzó leyendo la Palabra en voz alta." },
  "nehemiah-wall": { icon: "🧱", name: "Piedra de la muralla", desc: "Reconstrucción con una herramienta en una mano y un arma en la otra." },
  mordecai: { icon: "🐴", name: "Capa de honor", desc: "El reconocimiento que llegó tarde pero llegó." },
  cyrus: { icon: "📜", name: "Decreto de libertad", desc: "Libertad que vino de un rey que ni siquiera conocía a Dios." },
  zerubbabel: { icon: "🏗️", name: "Piedra angular", desc: "Un inicio humilde que terminó edificando algo eterno." },
  "job-whirlwind": { icon: "🌪️", name: "Torbellino de la respuesta", desc: "La fe que persiste incluso sin recibir todas las explicaciones." },
  jonah: { icon: "🐳", name: "Vientre del gran pez", desc: "Huir de un llamado no lo cancela, solo lo retrasa." },
  hosea: { icon: "💍", name: "Anillo del amor fiel", desc: "Un amor que persigue incluso en la infidelidad." },
  amos: { icon: "🐑", name: "Cayado del pastor", desc: "La valentía de hablar con verdad sin tener título religioso." },
  micah: { icon: "⚖️", name: "Medida de la justicia", desc: "Lo que Dios realmente pide: justicia, misericordia, humildad." },
  habakkuk: { icon: "📯", name: "Torre de vigilancia", desc: "La fe que espera una respuesta sin dejar de preguntar." },
  zephaniah: { icon: "⏳", name: "Reloj del día venidero", desc: "El llamado a vivir con la eternidad en mente." },
};

const ITEMS_EN = {
  adam: { icon: "🌱", name: "Dust of the earth", desc: "A reminder that you were formed with purpose, not by accident." },
  eve: { icon: "🍃", name: "Leaf of Eden", desc: "The first sign that choices carry real consequences." },
  noah: { icon: "🌈", name: "Rainbow of the covenant", desc: "A sign of a promise that doesn't depend on you to be kept." },
  cain: { icon: "🌾", name: "Grain of the offering", desc: "The heart's attitude matters more than the offering itself." },
  enoch: { icon: "🕊️", name: "Feather of the walker", desc: "A life so close to God it never knew a common ending." },
  "abraham-isaac": { icon: "🐏", name: "Horn of the ram", desc: "Provision that arrives right at the moment of greatest faith." },
  lot: { icon: "🧂", name: "Grain of salt", desc: "A warning about the cost of looking back." },
  sarah: { icon: "😄", name: "Sarah's laughter", desc: "Faith that laughs at the impossible, until it no longer is." },
  hagar: { icon: "💧", name: "Jar of the desert", desc: "God sees even the one no one else sees." },
  "jacob-wrestling": { icon: "🦵", name: "Touched hip", desc: "The mark of having wrestled with God and not let go." },
  esau: { icon: "🍲", name: "Bowl of lentils", desc: "What is lost when the eternal is traded for the immediate." },
  rebekah: { icon: "🐐", name: "Goat skin", desc: "The cost of obtaining something good the wrong way." },
  judah: { icon: "👑", name: "Seal of the scepter", desc: "Even one who failed can rise to offer himself for another." },
  melchizedek: { icon: "🍞", name: "Bread and wine of the meeting", desc: "The mystery of a blessing arriving from an unexpected place." },
  "joseph-forgiveness": { icon: "🧥", name: "Coat of many colors", desc: "Pain that turned into forgiveness and provision." },
  "moses-red-sea": { icon: "🌊", name: "Parted water", desc: "The way opens right when it seems impossible." },
  miriam: { icon: "🎶", name: "Tambourine of victory", desc: "The rhythm of praise after liberation." },
  "aaron-calf": { icon: "🐂", name: "Fragment of the calf", desc: "How quickly a false god can be made." },
  balaam: { icon: "🫏", name: "Talking hoof", desc: "God can speak even through the unexpected." },
  caleb: { icon: "🍇", name: "Cluster of Eshcol", desc: "The evidence a spy brought back with faith instead of fear." },
  jethro: { icon: "⚖️", name: "Scale of counsel", desc: "The value of good counsel, so you don't carry alone what you shouldn't." },
  korah: { icon: "🕳️", name: "Crack in the earth", desc: "The consequence of challenging the authority God put in place." },
  "zelophehads-daughters": { icon: "📜", name: "Scroll of inheritance", desc: "The courage to ask for justice when custom left no room." },
  "joshua-jericho": { icon: "🎺", name: "Trumpet of Jericho", desc: "Some victories are won by obeying, not attacking." },
  deborah: { icon: "🌴", name: "Deborah's palm tree", desc: "Wise leadership under which the people found justice." },
  samson: { icon: "💇", name: "Lock of hair", desc: "A strength that depended on the covenant more than on muscle." },
  ruth: { icon: "🌾", name: "Ear of grain from Bethlehem", desc: "Loyalty that found provision in a foreign field." },
  rahab: { icon: "🧵", name: "Scarlet cord", desc: "The sign that turned a stranger into part of the story." },
  achan: { icon: "🪙", name: "Hidden silver bar", desc: "The weight of what is kept in secret." },
  gideon: { icon: "🏺", name: "Jar and torch", desc: "A victory that needed no large army, only obedience." },
  jephthah: { icon: "🗡️", name: "Sword of the vow", desc: "The cost of a promise spoken without full thought." },
  naomi: { icon: "🧶", name: "Thread of the return", desc: "Coming home empty and finding reasons for hope." },
  boaz: { icon: "🌾", name: "Boaz's sheaf", desc: "Generosity that turned into family redemption." },
  "david-goliath": { icon: "🪨", name: "Sling stone", desc: "The small thing God uses to defeat what looks like a giant." },
  hannah: { icon: "🙏", name: "Veil of prayer", desc: "A silent plea that became a prophet." },
  "samuel-call": { icon: "🕯️", name: "Lamp of the temple", desc: "A call that came in the middle of the night, to a listening heart." },
  "saul-disobedience": { icon: "👑", name: "Stained crown", desc: "What is lost by obeying only halfway." },
  jonathan: { icon: "🏹", name: "Arrow of the signal", desc: "A friendship that placed another above the throne itself." },
  "nathan-confronts": { icon: "🐑", name: "Ewe lamb of the parable", desc: "The story that made a king see his own sin." },
  "queen-of-sheba": { icon: "💎", name: "Spice of Sheba", desc: "Amazement before a wisdom beyond all expectation." },
  "solomon-wisdom": { icon: "⚖️", name: "Solomon's scale", desc: "The discernment that tells true love apart from self-interest." },
  "elijah-carmel": { icon: "🔥", name: "Fire of Carmel", desc: "The public proof of who God truly is." },
  "elijah-juniper": { icon: "🌬️", name: "Gentle breeze", desc: "God also speaks in the silence of exhaustion." },
  "widow-zarephath": { icon: "🏺", name: "Jar of flour", desc: "Provision that didn't run out while there was faith to share the little that remained." },
  "elisha-double": { icon: "🧥", name: "Elijah's mantle", desc: "A double portion of a spirit inherited with courage." },
  naaman: { icon: "💧", name: "Water of the Jordan", desc: "Healing that came through simple obedience, not greatness." },
  gehazi: { icon: "🪙", name: "Coins of greed", desc: "The price of wanting more than you were meant to receive." },
  naboth: { icon: "🍇", name: "Inherited vineyard", desc: "The worth of not selling what belongs to family memory." },
  hezekiah: { icon: "📯", name: "Unfolded letter", desc: "A prayer that laid a threat before God instead of keeping it in silence." },
  josiah: { icon: "📖", name: "Found scroll", desc: "The discovery that reformed an entire nation." },
  jehoshaphat: { icon: "🎵", name: "Song of battle", desc: "A victory that began with praise before the sword." },
  athaliah: { icon: "🗝️", name: "Key of the hiding place", desc: "The boy king who survived in hiding to fulfill his purpose." },
  "daniel-lions": { icon: "🦁", name: "Lion's tooth", desc: "Faith that shut mouths meant to devour." },
  esther: { icon: "👑", name: "Extended scepter", desc: "The courage to show up 'for such a time as this'." },
  "isaiah-call": { icon: "🔥", name: "Burning coal", desc: "The purifying that comes before every true calling." },
  "jeremiah-call": { icon: "📝", name: "Prophet's pen", desc: "A voice that spoke up even while feeling too young." },
  "ezekiel-bones": { icon: "🦴", name: "Bone that lived again", desc: "The image of a hope that seemed completely lost." },
  "fiery-furnace-three": { icon: "🔥", name: "Ash that didn't burn", desc: "God walks even inside the fire." },
  nebuchadnezzar: { icon: "👑", name: "Crown of grass", desc: "All human power depends on God." },
  belshazzar: { icon: "✍️", name: "Writing on the wall", desc: "A warning that arrived when least expected." },
  ezra: { icon: "📚", name: "Scroll of the Law", desc: "The return that began by reading the Word aloud." },
  "nehemiah-wall": { icon: "🧱", name: "Stone of the wall", desc: "Rebuilding with a tool in one hand and a weapon in the other." },
  mordecai: { icon: "🐴", name: "Robe of honor", desc: "Recognition that came late, but came." },
  cyrus: { icon: "📜", name: "Decree of freedom", desc: "Freedom that came from a king who didn't even know God." },
  zerubbabel: { icon: "🏗️", name: "Cornerstone", desc: "A humble start that ended up building something eternal." },
  "job-whirlwind": { icon: "🌪️", name: "Whirlwind of the answer", desc: "Faith that endures even without receiving every explanation." },
  jonah: { icon: "🐳", name: "Belly of the great fish", desc: "Running from a calling doesn't cancel it, only delays it." },
  hosea: { icon: "💍", name: "Ring of faithful love", desc: "A love that pursues even through unfaithfulness." },
  amos: { icon: "🐑", name: "Shepherd's staff", desc: "The courage to speak truth without a religious title." },
  micah: { icon: "⚖️", name: "Measure of justice", desc: "What God truly asks: justice, mercy, humility." },
  habakkuk: { icon: "📯", name: "Watchtower", desc: "Faith that waits for an answer without giving up the question." },
  zephaniah: { icon: "⏳", name: "Clock of the coming day", desc: "The call to live with eternity in mind." },
};

function getItemForExperience(id) {
  return pickContent(ITEMS_ES, ITEMS_EN)[id] || null;
}

function getRanks() {
  return pickContent(RANKS_ES, RANKS_EN);
}

function getTraits() {
  return pickContent(TRAITS_ES, TRAITS_EN);
}

function getRankForXp(xp) {
  const ranks = getRanks();
  let current = ranks[0];
  let index = 0;
  for (let i = 0; i < ranks.length; i++) {
    if (xp >= ranks[i].minXp) {
      current = ranks[i];
      index = i;
    }
  }
  const next = ranks[index + 1] || null;
  return {
    name: current.name,
    index,
    total: ranks.length,
    currentMinXp: current.minXp,
    nextMinXp: next ? next.minXp : null,
    isMax: !next,
  };
}
