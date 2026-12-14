/**
 * "Vive la Historia": experiencias narrativas en primera/segunda persona.
 *
 * Este modo es GRATIS y no forma parte de los 120 niveles de pago. La idea
 * es distinta a la trivia: en vez de responder preguntas SOBRE un
 * personaje, el jugador vive la historia COMO el personaje, tomando
 * decisiones en los momentos clave del relato.
 *
 * Diseño honesto: los relatos bíblicos ya ocurrieron y están fijos; el
 * juego no reescribe la Escritura según lo que el jugador elija. Por eso
 * cada decisión lleva a una reacción/reflexión distinta (el "cómo se
 * sintió" o "qué pensó" en ese momento), pero la historia converge
 * siempre al mismo desenlace bíblico. La libertad está en cómo el
 * jugador habita emocionalmente la decisión, no en cambiar el resultado.
 *
 * Estructura de cada experiencia:
 *   - intro: contexto en segunda persona ("Eres...").
 *   - scenes[]: cada una tiene texto narrativo y 2 opciones, cada una con
 *     su propia reacción/feedback (ambas continúan a la misma siguiente escena).
 *   - ending: qué pasó, fiel al relato bíblico, con su referencia.
 *   - reflection: una línea que conecta la experiencia con la vida de hoy.
 */

const EXPERIENCES_ES = [
  {
    id: "noah",
    era: "Orígenes: Creación y primeros descendientes",
    character: "Noé",
    tierColor: "#4caf7d",
    title: "El diluvio",
    ref: "Génesis 6–9",
    intro: "Eres Noé, un hombre justo en medio de una generación corrupta. Dios te ha dicho que un diluvio va a destruir la tierra, y te ha dado instrucciones precisas para construir un arca inmensa: 300 codos de largo, 50 de ancho, 30 de alto.",
    scenes: [
      {
        text: "Llevas meses construyendo bajo el sol. Tus vecinos pasan cada día y se burlan: '¿Un barco, en medio de la tierra seca?' Nunca ha llovido así antes.",
        choices: [
          { label: "Seguir construyendo exactamente como Dios te indicó", feedback: "Decides confiar en la palabra de Dios más que en la opinión de la gente. Sigues clavando tabla tras tabla, codo a codo, sin atajos.", path: "confidence" },
          { label: "Sentir la tentación de simplificar el diseño para terminar antes", feedback: "Dudas un momento... pero recuerdas que Dios fue específico por una razón. Vuelves a las medidas exactas, aunque tome más tiempo.", path: "struggle" },
        ],
      },
      {
        text: "El arca está terminada. De pronto, animales de toda clase comienzan a llegar por su cuenta, en parejas —y siete de los limpios—, como si algo los guiara. Entras con tu familia, y Dios mismo cierra la puerta detrás de ti.",
        choices: [
          { label: "Sentir paz, confiando en que Dios cerró la puerta por tu protección", feedback: "Un silencio extraño llena el arca. No fuiste tú quien cerró la puerta: fue Dios. Eso te da una calma que no depende de lo que veas afuera.", path: "confidence" },
          { label: "Sentir miedo al escuchar la puerta sellarse, sin poder salir", feedback: "El miedo es humano y real. Pero mientras escuchas la lluvia empezar a caer, entiendes que esa misma puerta cerrada es lo que los mantiene a salvo.", path: "struggle" },
        ],
      },
      {
        text: "Llueve 40 días y 40 noches. El agua cubre hasta las montañas más altas. Durante meses no ves nada más que agua desde la única ventana del arca.",
        choices: [
          { label: "Esperar con paciencia, confiando en la promesa de Dios", feedback: "Envías una paloma, y después de días, regresa con una rama de olivo en el pico: la señal de que el agua está bajando.", path: "confidence" },
          { label: "Desesperar por no ver tierra durante tanto tiempo", feedback: "Es agotador esperar sin ver el final. Pero sigues confiando, y finalmente sientes que el arca deja de moverse: ha tocado tierra, en las montañas de Ararat.", path: "struggle" },
        ],
      },
    ],
    ending: "Cuando la tierra se seca, sales del arca con tu familia y todos los animales. Dios pone un arcoíris en el cielo como señal de su pacto: nunca más destruirá la tierra con un diluvio.",
    reflection: "Como Noé, a veces obedecer instrucciones específicas de Dios parece exagerado ante los ojos de los demás — pero la fidelidad en lo pequeño y preciso es lo que sostiene cuando llega la tormenta.",
    endings: {
      confidence: {
        ending: "Cuando la tierra se seca, sales del arca con tu familia y todos los animales. No dudaste del plan de Dios ni una vez: construiste, entraste y esperaste con una confianza firme. Dios pone un arcoíris en el cielo como señal de su pacto: nunca más destruirá la tierra con un diluvio.",
        reflection: "Tu versión de Noé confió sin titubear. Eso no te hace mejor que quien duda — te recuerda que la fe firme también es un camino real, y que Dios honra la obediencia sostenida incluso cuando nadie más la entiende.",
      },
      struggle: {
        ending: "Cuando la tierra se seca, sales del arca con tu familia y todos los animales. No todo el camino fue fácil: hubo tentación de simplificar, miedo al sellarse la puerta, desesperación por no ver tierra. Aun así, seguiste obedeciendo paso a paso. Dios pone un arcoíris en el cielo como señal de su pacto: nunca más destruirá la tierra con un diluvio.",
        reflection: "Tu versión de Noé no tuvo una fe sin grietas — tuvo miedo, dudas, cansancio. Y aun así terminó el arca. La Biblia no exige una fe perfecta: exige una fe que sigue caminando incluso con miedo.",
      },
    },
  },
  {
    id: "abraham-isaac",
    era: "Los Patriarcas y sus familias",
    character: "Abraham",
    tierColor: "#5aa9e6",
    title: "La prueba más difícil",
    ref: "Génesis 22",
    intro: "Eres Abraham. Esperaste 25 años la promesa de un hijo, y por fin llegó Isaac, el niño que tanto amas. Ahora Dios te pide algo que no puedes comprender: llevarlo al monte Moriah y ofrecerlo en sacrificio.",
    scenes: [
      {
        text: "Te levantas de madrugada, preparas la leña, y emprendes un viaje de tres días junto a Isaac, sin decirle a nadie el verdadero propósito.",
        choices: [
          { label: "Confiar en que Dios cumplirá su promesa de algún modo, aunque no entiendas cómo", feedback: "Recuerdas que Dios prometió que de Isaac vendría una gran nación. No sabes cómo se resolverá esto, pero decides obedecer confiando en el carácter de Dios.", path: "confidence" },
          { label: "Cargar en silencio con la angustia de no entender la orden", feedback: "El camino es largo y pesado. No tienes todas las respuestas, pero sigues caminando, un paso a la vez, hacia el monte.", path: "struggle" },
        ],
      },
      {
        text: "Isaac te pregunta: 'Padre, aquí está el fuego y la leña, pero ¿dónde está el cordero para el sacrificio?'",
        choices: [
          { label: "Responder con fe: 'Dios proveerá el cordero, hijo mío'", feedback: "No es una evasiva: es una convicción. Aunque no ves todavía cómo, declaras en voz alta tu confianza en que Dios proveerá.", path: "confidence" },
          { label: "Sentir el peso de la pregunta sin saber bien qué responder", feedback: "Tragas saliva antes de responder. Aun con el nudo en la garganta, le dices a Isaac que Dios proveerá — y sigues caminando.", path: "struggle" },
        ],
      },
      {
        text: "Llegas al lugar, construyes el altar, atas a Isaac sobre la leña, y levantas el cuchillo.",
        choices: [
          { label: "Obedecer hasta el último instante, confiando en Dios por completo", feedback: "En el momento exacto, un ángel del Señor te llama desde el cielo: '¡Abraham, Abraham! No pongas tu mano sobre el muchacho'.", path: "confidence" },
          { label: "Dudar en ese último segundo, con el corazón destrozado", feedback: "Tu mano tiembla. Justo entonces, la voz del ángel del Señor detiene todo: 'No pongas tu mano sobre el muchacho'.", path: "struggle" },
        ],
      },
    ],
    ending: "Levantas la vista y ves un carnero atrapado por los cuernos en un matorral. Lo ofreces en lugar de Isaac. Llamas a ese lugar 'el Señor proveerá'. Dios confirma su pacto contigo: tu descendencia será tan numerosa como las estrellas.",
    reflection: "La obediencia de Abraham no fue ciega: fue confianza construida a lo largo de años de conocer el carácter de Dios. La prueba más difícil reveló que Dios provee incluso cuando el camino parece no tener salida.",
    endings: {
      confidence: {
        ending: "Levantas la vista y ves un carnero atrapado por los cuernos en un matorral. Nunca soltaste la confianza en que Dios proveería, ni siquiera con el cuchillo en la mano. Lo ofreces en lugar de Isaac. Llamas a ese lugar 'el Señor proveerá'. Dios confirma su pacto contigo: tu descendencia será tan numerosa como las estrellas.",
        reflection: "Tu versión de Abraham sostuvo la confianza de principio a fin. Esa clase de fe no nace de la nada: se construye durante años de conocer el carácter de Dios antes de que llegue la prueba más difícil.",
      },
      struggle: {
        ending: "Levantas la vista y ves un carnero atrapado por los cuernos en un matorral. El camino estuvo lleno de angustia silenciosa y un último segundo de duda con el corazón destrozado — pero obedeciste hasta el final. Lo ofreces en lugar de Isaac. Llamas a ese lugar 'el Señor proveerá'. Dios confirma su pacto contigo: tu descendencia será tan numerosa como las estrellas.",
        reflection: "Tu versión de Abraham obedeció con el corazón temblando, no sin él. La obediencia que más cuesta no es la que se siente fácil, sino la que se sostiene aunque todo en ti quiera detenerse.",
      },
    },
  },
  {
    id: "moses-red-sea",
    era: "Éxodo y el desierto",
    character: "Moisés",
    tierColor: "#f2b134",
    title: "El Mar Rojo",
    ref: "Éxodo 14",
    intro: "Eres Moisés. Acabas de sacar al pueblo de Israel de Egipto tras las diez plagas. Pero el Faraón cambió de opinión: su ejército, con 600 carros de guerra, viene detrás de ustedes. Frente a ti está el Mar Rojo. Detrás, el ejército más poderoso de la tierra.",
    scenes: [
      {
        text: "El pueblo te grita, aterrado: '¿No había sepulcros en Egipto, que nos trajiste a morir al desierto?' El pánico se extiende rápidamente entre miles de personas.",
        choices: [
          { label: "Responder con calma: 'No temáis; el Señor peleará por vosotros'", feedback: "Alzas la voz sobre el caos: 'Estad quietos, y ved la salvación que el Señor os dará hoy.' No tienes un plan humano, pero tienes una promesa.", path: "confidence" },
          { label: "Sentir tú mismo el peso del miedo del pueblo antes de responder", feedback: "Por un instante, el miedo también te toca a ti. Pero clamas a Dios, y una certeza mayor que el miedo se abre paso en tu pecho.", path: "struggle" },
        ],
      },
      {
        text: "Dios te dice: 'Extiende tu mano sobre el mar'. Una columna de nube y fuego se mueve para ponerse entre Israel y el ejército egipcio.",
        choices: [
          { label: "Extender la vara con obediencia inmediata", feedback: "Levantas tu vara sobre el mar. Un fuerte viento del oriente sopla toda la noche, y las aguas comienzan a dividirse ante tus ojos.", path: "confidence" },
          { label: "Dudar un instante ante lo imposible del acto", feedback: "Es un gesto que no tiene lógica humana: levantar una vara ante un mar. Aun así, obedeces, y el mar mismo responde.", path: "struggle" },
        ],
      },
      {
        text: "El pueblo camina por tierra seca, con muros de agua a ambos lados. El ejército egipcio los sigue dentro del mar abierto.",
        choices: [
          { label: "Extender tu mano de nuevo cuando Dios te lo indica, para que el mar regrese", feedback: "Cuando el último israelita cruza, extiendes tu mano una vez más. El mar vuelve a su lugar sobre el ejército que los perseguía.", path: "confidence" },
          { label: "Mirar atrás con asombro mientras cruzan, sin saber aún cómo terminará", feedback: "Miras el agua sostenida como paredes invisibles y no puedes evitar el asombro. Cuando todos han cruzado, obedeces la última instrucción de Dios.", path: "struggle" },
        ],
      },
    ],
    ending: "El mar regresa a su cauce y cubre a todo el ejército egipcio. Israel ve la salvación de Dios ese día. Miriam toma un pandero y todas las mujeres cantan y bailan de alegría en la orilla.",
    reflection: "Entre el miedo del pueblo y el ejército que se acercaba, Moisés no tenía una salida humana — solo la obediencia de extender la mano cuando Dios lo pidió. A veces la liberación llega justo en el punto donde ya no hay más opciones propias.",
    endings: {
      confidence: {
        ending: "El mar regresa a su cauce y cubre a todo el ejército egipcio. Hablaste con calma al pueblo aterrado y extendiste la vara sin vacilar cuando Dios te lo pidió. Israel ve la salvación de Dios ese día. Miriam toma un pandero y todas las mujeres cantan y bailan de alegría en la orilla.",
        reflection: "Tu versión de Moisés lideró con una calma que no era indiferencia, sino certeza en la promesa de Dios en medio del caos de miles de personas aterradas.",
      },
      struggle: {
        ending: "El mar regresa a su cauce y cubre a todo el ejército egipcio. El miedo del pueblo te tocó a ti también, y dudaste frente a lo imposible de levantar una vara ante un mar — pero obedeciste de todas formas. Israel ve la salvación de Dios ese día. Miriam toma un pandero y todas las mujeres cantan y bailan de alegría en la orilla.",
        reflection: "Tu versión de Moisés no fue inmune al miedo del pueblo que lideraba. Liderar con fe no significa no sentir el peso de la situación — significa obedecer incluso sintiéndolo.",
      },
    },
  },
  {
    id: "david-goliath",
    era: "Reino unido: Samuel, Saúl, David y Salomón",
    character: "David",
    tierColor: "#e07a5f",
    title: "David y Goliat",
    ref: "1 Samuel 17",
    intro: "Eres David, un joven pastor que ha venido a llevarle comida a tus hermanos en el campo de batalla. Los ejércitos de Israel y de los filisteos están frente a frente, paralizados, porque cada mañana el gigante Goliat —de casi 3 metros— sale a desafiar a cualquiera que se atreva a enfrentarlo.",
    scenes: [
      {
        text: "Escuchas a Goliat gritar sus insultos contra el Dios de Israel por cuadragésima vez. Nadie en el ejército se atreve a responder. Sientes algo que los soldados experimentados no sienten.",
        choices: [
          { label: "Indignarte: '¿Quién es este filisteo incircunciso para desafiar al Dios viviente?'", feedback: "No es arrogancia: es que ves el problema desde otro ángulo. No es Israel contra Goliat; es Goliat contra el Dios viviente.", path: "confidence" },
          { label: "Sentir miedo al ver al gigante, pero decidir hablar de todas formas", feedback: "El miedo es real —Goliat impone—, pero decides que el temor no tendrá la última palabra. Vas a hablar con el rey Saúl.", path: "struggle" },
        ],
      },
      {
        text: "El rey Saúl te ofrece su propia armadura: casco de bronce, cota de malla, espada. Te la pones, das unos pasos... y casi no puedes moverte.",
        choices: [
          { label: "Quitarte la armadura y confiar en lo que ya conoces: tu honda", feedback: "'No puedo andar con esto, porque nunca lo practiqué', le dices al rey. Te quitas la armadura ajena y tomas tu cayado, tu honda y cinco piedras lisas del arroyo.", path: "confidence" },
          { label: "Dudar si rechazar la armadura del rey es una falta de respeto", feedback: "Por un momento te preocupa lo que pensará Saúl. Pero sabes que pelear con herramientas ajenas, que no conoces, sería más peligroso que confiar en lo tuyo.", path: "struggle" },
        ],
      },
      {
        text: "Goliat te ve acercarte y se burla: eres solo un muchacho con un cayado. Avanza hacia ti armado con espada, lanza y jabalina.",
        choices: [
          { label: "Correr hacia él con confianza: 'Tú vienes con espada, yo vengo en el nombre del Señor'", feedback: "Corres hacia la línea de batalla, sacas una piedra de tu bolsa, la pones en la honda, y la lanzas con toda tu fuerza y precisión.", path: "confidence" },
          { label: "Sentir el peso del momento pero avanzar de todas formas", feedback: "El corazón te late fuerte, pero tus manos ya conocen este movimiento de mil tardes pastoreando. Lanzas la piedra sin dudar.", path: "struggle" },
        ],
      },
    ],
    ending: "La piedra golpea a Goliat justo en la frente, y el gigante cae al suelo. Corres, tomas su propia espada, y el ejército filisteo huye al ver caído a su campeón. Israel obtiene una gran victoria ese día.",
    reflection: "David no venció con una armadura prestada ni fingiendo ser alguien más grande: venció con lo que ya conocía, puesto al servicio de una confianza que iba más allá de su propio tamaño.",
    endings: {
      confidence: {
        ending: "La piedra golpea a Goliat justo en la frente, y el gigante cae al suelo. Nunca sentiste que el tamaño del gigante fuera mayor que tu confianza en Dios. Corres, tomas su propia espada, y el ejército filisteo huye al ver caído a su campeón. Israel obtiene una gran victoria ese día.",
        reflection: "Tu versión de David vio el problema desde la perspectiva correcta desde el primer momento: no era tu tamaño contra el de Goliat, era Dios contra un hombre que lo había desafiado.",
      },
      struggle: {
        ending: "La piedra golpea a Goliat justo en la frente, y el gigante cae al suelo. Sentiste el miedo real frente a un gigante de casi tres metros, y avanzaste con el corazón latiendo con fuerza de todos modos. Corres, tomas su propia espada, y el ejército filisteo huye al ver caído a su campeón. Israel obtiene una gran victoria ese día.",
        reflection: "Tu versión de David sintió miedo y avanzó igual. El valor no es la ausencia de miedo: es decidir que el miedo no tendrá la última palabra sobre lo que haces.",
      },
    },
  },
  {
    id: "daniel-lions",
    era: "Exilio y regreso",
    character: "Daniel",
    tierColor: "#9b5de5",
    title: "El foso de los leones",
    ref: "Daniel 6",
    intro: "Eres Daniel, un alto funcionario del rey Darío, tan íntegro que tus rivales no logran encontrar ninguna falta en tu trabajo para acusarte. Así que deciden atacar tu fe: convencen al rey de firmar un decreto que prohíbe orar a cualquier dios excepto al rey mismo, durante 30 días. Quien lo desobedezca será arrojado al foso de los leones.",
    scenes: [
      {
        text: "Te enteras del decreto recién firmado. Sabes exactamente lo que implica seguir orando junto a tu ventana abierta hacia Jerusalén, como haces tres veces al día desde hace años.",
        choices: [
          { label: "Seguir orando exactamente como siempre, con la ventana abierta, sin esconderte", feedback: "No cambias nada de tu rutina de oración. No es un acto de provocación: es sencillamente quién eres, decreto o no decreto.", path: "confidence" },
          { label: "Considerar por un momento orar en privado para evitar el riesgo", feedback: "Por un instante piensas en lo razonable que sería orar en secreto. Pero decides que ocultar tu fe por miedo sería entregarle al decreto algo que no le corresponde.", path: "struggle" },
        ],
      },
      {
        text: "Tus rivales te sorprenden orando y corren a acusarte ante el rey Darío. El rey, angustiado, se da cuenta de que fue manipulado, pero la ley del reino no puede revocarse.",
        choices: [
          { label: "Mantener la calma y la confianza mientras te llevan al foso", feedback: "No hay pánico en ti. Sabes en quién has confiado durante toda tu vida, y esa confianza no depende de lo que pase esa noche.", path: "confidence" },
          { label: "Sentir la gravedad del momento mientras sellan la piedra sobre el foso", feedback: "Escuchas la piedra sellarse sobre el foso y el peso de la situación es real. Aun así, tu confianza no se basa en escapar del peligro, sino en Dios mismo.", path: "struggle" },
        ],
      },
      {
        text: "Pasas la noche entera en el foso, rodeado de leones hambrientos.",
        choices: [
          { label: "Confiar en que Dios puede cerrar la boca de los leones, como ya lo ha hecho antes con otros", feedback: "Los leones están ahí, pero no se acercan a ti. Pasas la noche en una calma que no tiene explicación humana.", path: "confidence" },
          { label: "Vivir esa noche como la más larga de tu vida, sosteniéndote en la oración", feedback: "Cada hora se siente eterna. Pero sigues orando, igual que siempre lo has hecho, y amaneces con vida.", path: "struggle" },
        ],
      },
    ],
    ending: "Al amanecer, el rey corre al foso y grita angustiado preguntando si tu Dios te ha librado. Respondes: 'Mi Dios envió su ángel, y cerró la boca de los leones.' No tienes ni un rasguño. El rey Darío ordena que todos en el reino teman al Dios de Daniel.",
    reflection: "Daniel no cambió su rutina de fe por miedo a un decreto humano — y esa constancia silenciosa, sostenida durante años antes de esa noche, fue lo que lo sostuvo cuando llegó la prueba más grande.",
    endings: {
      confidence: {
        ending: "Al amanecer, el rey corre al foso y grita angustiado preguntando si tu Dios te ha librado. Nunca dejaste tu rutina de oración ni sentiste que el decreto mereciera ese poder sobre ti. Respondes: 'Mi Dios envió su ángel, y cerró la boca de los leones.' No tienes ni un rasguño.",
        reflection: "Tu versión de Daniel no vaciló ni un instante frente al decreto. Esa clase de integridad firme se construye antes de la crisis, no durante ella.",
      },
      struggle: {
        ending: "Al amanecer, el rey corre al foso y grita angustiado preguntando si tu Dios te ha librado. Consideraste por un momento orar en secreto, y la noche en el foso se sintió interminable — pero tu fe, aunque puesta a prueba, no se quebró. Respondes: 'Mi Dios envió su ángel, y cerró la boca de los leones.' No tienes ni un rasguño.",
        reflection: "Tu versión de Daniel sintió la tentación de esconder su fe y el peso real del peligro. Y aun así no cedió. La fidelidad que más vale no es la que nunca es tentada, sino la que elige lo correcto estando tentada.",
      },
    },
  },
  {
    id: "jonah",
    era: "Sabiduría, Salmos y profetas menores",
    character: "Jonás",
    tierColor: "#00bbf9",
    title: "El gran pez",
    ref: "Jonás 1–4",
    intro: "Eres Jonás, profeta de Israel. Dios te ha dado una orden clara: ve a Nínive, la gran ciudad enemiga, y anuncia su juicio. Pero Nínive es la capital de Asiria, el pueblo que más odias, y no quieres que se arrepientan y sean perdonados.",
    scenes: [
      {
        text: "En lugar de ir a Nínive, compras un pasaje en un barco hacia Tarsis, en la dirección exactamente opuesta.",
        choices: [
          { label: "Huir de todas formas, aunque sabes que no puedes escapar de Dios", feedback: "Sabes, en el fondo, que esto no tiene sentido — pero el resentimiento habla más fuerte que la razón en este momento, y subes al barco.", path: "confidence" },
          { label: "Sentir el peso de la desobediencia mientras te alejas del puerto", feedback: "Mientras el barco se aleja, sientes que algo no está bien. Pero decides seguir de todos modos, tratando de acallar esa inquietud.", path: "struggle" },
        ],
      },
      {
        text: "Una tormenta violenta golpea el barco. Los marineros, aterrados, echan suertes para saber quién causó esta desgracia — y caen sobre ti.",
        choices: [
          { label: "Confesar la verdad: 'Soy yo quien huye del Dios que hizo el mar y la tierra seca'", feedback: "Les dices toda la verdad, sin excusas. Y les pides que te arrojen al mar para que la tormenta se calme, para no arriesgar sus vidas.", path: "confidence" },
          { label: "Dudar antes de confesar, sabiendo lo que probablemente pedirán que hagan contigo", feedback: "Te cuesta admitirlo, pero terminas contando la verdad completa. Sabes lo que viene después, y aun así lo aceptas.", path: "struggle" },
        ],
      },
      {
        text: "Te arrojan al mar. La tormenta se calma al instante. Pero en vez de ahogarte, un gran pez te traga, y pasas tres días y tres noches en su interior.",
        choices: [
          { label: "Orar desde el fondo del mar, reconociendo la misericordia de Dios incluso en el castigo", feedback: "Desde el vientre del pez, oras. Reconoces que huiste, pero también que la salvación pertenece al Señor.", path: "confidence" },
          { label: "Pasar esos tres días reflexionando en silencio antes de poder orar", feedback: "Al principio el shock es total. Pero con el paso de las horas en la oscuridad, terminas clamando a Dios desde ese lugar imposible.", path: "struggle" },
        ],
      },
    ],
    ending: "El pez te vomita en tierra firme. Esta vez vas a Nínive y predicas el mensaje. Toda la ciudad se arrepiente, desde el rey hasta el último ciudadano, y Dios decide no destruirla. Te enojas por la misericordia de Dios hacia tus enemigos, y Dios te pregunta con paciencia: '¿Haces bien en enojarte tanto?'",
    reflection: "Jonás obedeció al final, pero seguía luchando por dentro con la idea de que Dios pudiera tener misericordia de quienes él consideraba indignos de ella — un recordatorio de que la obediencia externa no siempre resuelve de inmediato las luchas del corazón.",
    endings: {
      confidence: {
        ending: "El pez te vomita en tierra firme. Esta vez vas a Nínive sin más rodeos y predicas el mensaje completo. Toda la ciudad se arrepiente, desde el rey hasta el último ciudadano, y Dios decide no destruirla. Aun así te enojas por la misericordia de Dios hacia tus enemigos, y Dios te pregunta con paciencia: '¿Haces bien en enojarte tanto?'",
        reflection: "Tu versión de Jonás actuó rápido cuando por fin decidió obedecer — pero ni la obediencia más directa resolvió de inmediato la lucha de su corazón contra la misericordia de Dios hacia quienes odiaba.",
      },
      struggle: {
        ending: "El pez te vomita en tierra firme. Esta vez vas a Nínive, aunque cada paso te cuesta, y predicas el mensaje. Toda la ciudad se arrepiente, desde el rey hasta el último ciudadano, y Dios decide no destruirla. Te enojas por la misericordia de Dios hacia tus enemigos, y Dios te pregunta con paciencia: '¿Haces bien en enojarte tanto?'",
        reflection: "Tu versión de Jonás llegó a la obediencia dando rodeos, con resistencia en cada paso. Dios no esperó una obediencia perfecta de él — esperó que, tarde o con lucha, terminara yendo.",
      },
    },
  },
  {
    id: "esther",
    era: "Exilio y regreso",
    character: "Ester",
    tierColor: "#845ec2",
    title: "Para un momento como este",
    ref: "Ester 4–7",
    intro: "Eres Ester, reina de Persia, pero nadie en el palacio sabe que eres judía. Amán, el segundo hombre más poderoso del imperio, ha logrado que el rey firme un decreto para exterminar a todos los judíos del reino en un solo día. Tu primo Mardoqueo te suplica que hables con el rey.",
    scenes: [
      {
        text: "Mardoqueo te dice: 'Quizás para un momento como este has llegado al reino.' Pero presentarte ante el rey sin ser llamada puede costarte la vida — es la ley del palacio, incluso para la reina.",
        choices: [
          { label: "Decidir hablar, aunque el riesgo sea real: 'Si perezco, que perezca'", feedback: "Pides que todos ayunen contigo tres días antes de actuar. Decides que el riesgo de callar es mayor que el riesgo de hablar.", path: "confidence" },
          { label: "Sentir miedo genuino ante la posibilidad de perder la vida", feedback: "El miedo es honesto y real —no es un capricho arriesgar la vida—, pero decides que proteger a tu pueblo pesa más que tu propia seguridad.", path: "struggle" },
        ],
      },
      {
        text: "Te presentas ante el rey sin haber sido llamada. Él extiende su cetro de oro hacia ti — señal de que no serás castigada — y te pregunta qué deseas.",
        choices: [
          { label: "Actuar con paciencia y estrategia, invitando al rey y a Amán a un banquete primero", feedback: "En lugar de acusar de inmediato, invitas al rey y a Amán a un banquete. Sabes que el momento y la manera de decir la verdad importan tanto como la verdad misma.", path: "confidence" },
          { label: "Sentir el impulso de decirlo todo de inmediato, pero elegir esperar", feedback: "Todo en ti quiere decirlo ya, pero eliges la paciencia. Preparas un segundo banquete antes de revelar lo que está en juego.", path: "struggle" },
        ],
      },
      {
        text: "En el segundo banquete, con el rey y Amán presentes, llega el momento de hablar.",
        choices: [
          { label: "Revelar la verdad con valentía: 'Se ha vendido a mi pueblo para ser destruido, y yo soy judía'", feedback: "Hablas con claridad, sin rodeos. El rey se enfurece al descubrir el plan de Amán contra tu pueblo — y contra ti.", path: "confidence" },
          { label: "Reunir el valor en el momento mismo de hablar, sintiendo el peso de cada palabra", feedback: "El corazón te late con fuerza, pero las palabras salen firmes: le cuentas al rey exactamente lo que Amán ha planeado.", path: "struggle" },
        ],
      },
    ],
    ending: "El rey ordena ejecutar a Amán en la misma horca que él había preparado para Mardoqueo. Se emite un nuevo decreto que permite a los judíos defenderse. Tu pueblo es salvado, y hasta hoy se celebra la fiesta de Purim en memoria de esta liberación.",
    reflection: "Ester no actuó por impulso ni por miedo paralizante: actuó con valentía y con paciencia estratégica a la vez, entendiendo que a veces el momento de hablar importa tanto como el coraje de hacerlo.",
    endings: {
      confidence: {
        ending: "El rey ordena ejecutar a Amán en la misma horca que él había preparado para Mardoqueo. Actuaste con una resolución firme desde que decidiste hablar: 'si perezco, que perezca'. Se emite un nuevo decreto que permite a los judíos defenderse. Tu pueblo es salvado, y hasta hoy se celebra la fiesta de Purim en memoria de esta liberación.",
        reflection: "Tu versión de Ester decidió el riesgo de una sola vez y no volvió a dudarlo. Hay momentos donde la claridad llega rápido, y el coraje está en sostenerla.",
      },
      struggle: {
        ending: "El rey ordena ejecutar a Amán en la misma horca que él había preparado para Mardoqueo. El miedo te acompañó en cada paso —antes de hablar, antes de revelar la verdad— pero actuaste de todas formas. Se emite un nuevo decreto que permite a los judíos defenderse. Tu pueblo es salvado, y hasta hoy se celebra la fiesta de Purim en memoria de esta liberación.",
        reflection: "Tu versión de Ester sintió miedo genuino en cada etapa y actuó con valentía de todas formas. El coraje real casi nunca es ausencia de miedo: es actuar a pesar de él, una y otra vez.",
      },
    },
  },

  // ---- Era: Orígenes (nuevos) ----
  {
    id: "adam",
    era: "Orígenes: Creación y primeros descendientes",
    character: "Adán",
    tierColor: "#4caf7d",
    title: "Nombrar y cuidar el Edén",
    ref: "Génesis 2–3",
    intro: "Eres Adán, el primer hombre, puesto por Dios en el Jardín del Edén para cultivarlo y cuidarlo. Dios te trae cada animal para que le pongas nombre.",
    scenes: [{
      text: "Dios te advierte: puedes comer de todos los árboles del jardín, menos de uno, el del conocimiento del bien y del mal. 'El día que comas de él, ciertamente morirás', te dice.",
      choices: [
        { label: "Grabar esa instrucción con toda seriedad", feedback: "Entiendes que es la única restricción en medio de una abundancia total, y decides guardarla con cuidado.", path: "confidence" },
        { label: "Preguntarte por qué existe ese árbol si no debes comerlo", feedback: "La pregunta te ronda, pero confías en que Dios, que te ha dado todo lo demás, tiene una razón buena para ese límite.", path: "struggle" },
      ],
    }],
    ending: "Cuando Eva te ofrece el fruto de ese árbol, tú también comes. Dios los confronta y ambos son expulsados del Edén, pero ya promete que la descendencia de la mujer aplastará la cabeza de la serpiente.",
    reflection: "La única regla en medio de tanta abundancia terminó siendo la más difícil de guardar: la confianza se prueba, sobre todo, en lo pequeño.",
    endings: {
      confidence: {
        ending: "Tomaste la instrucción de Dios con toda seriedad, y aun así, cuando llegó el momento, también comiste del fruto que Eva te ofreció. Dios los confronta y ambos son expulsados del Edén, pero ya promete que la descendencia de la mujer aplastará la cabeza de la serpiente.",
        reflection: "Tu versión de Adán conocía la instrucción al derecho y al revés — y aun así cedió en el momento decisivo. Conocer la regla nunca ha sido lo mismo que resistir la tentación cuando llega.",
      },
      struggle: {
        ending: "Te quedaste con la pregunta de por qué existía ese árbol, y esa duda abrió una grieta: cuando Eva te ofrece el fruto, también comes. Dios los confronta y ambos son expulsados del Edén, pero ya promete que la descendencia de la mujer aplastará la cabeza de la serpiente.",
        reflection: "Tu versión de Adán empezó a dudar de la bondad del límite antes incluso de que llegara la tentación directa. Cuestionar por qué Dios pone un límite es, muchas veces, el primer paso hacia romperlo.",
      },
    },
  },
  {
    id: "eve",
    era: "Orígenes: Creación y primeros descendientes",
    character: "Eva",
    tierColor: "#4caf7d",
    title: "La conversación con la serpiente",
    ref: "Génesis 3",
    intro: "Eres Eva, la primera mujer. Un día, la serpiente, la más astuta de los animales, se acerca a ti junto al árbol prohibido.",
    scenes: [{
      text: "La serpiente te pregunta: '¿Conque Dios os ha dicho que no comáis de ningún árbol del jardín?', y te asegura que no morirás, sino que se te abrirán los ojos.",
      choices: [
        { label: "Responder repitiendo lo que Dios había dicho", feedback: "Recuerdas la instrucción de Dios con precisión, aunque el fruto ya empieza a parecerte codiciable a la vista.", path: "confidence" },
        { label: "Dejar que crezca la curiosidad por 'ser como Dios'", feedback: "La promesa de la serpiente resuena en ti: sabiduría, ojos abiertos, ser como Dios. La curiosidad empieza a pesar más que la advertencia.", path: "struggle" },
      ],
    }],
    ending: "Comes del fruto y le das también a Adán, que come contigo. De inmediato reconocen su desnudez y sienten vergüenza por primera vez. Esa tarde, Dios los busca en el jardín, como siempre.",
    reflection: "La tentación no llegó como amenaza, sino como una promesa atractiva a medias verdadera, un patrón que se repite mucho después de Eva.",
    endings: {
      confidence: {
        ending: "Recordaste con precisión la instrucción de Dios, pero aun así comes del fruto y le das también a Adán. De inmediato reconocen su desnudez y sienten vergüenza por primera vez. Esa tarde, Dios los busca en el jardín, como siempre.",
        reflection: "Tu versión de Eva conocía la respuesta correcta de memoria. Saber exactamente qué dijo Dios no bastó para resistir cuando el fruto empezó a verse codiciable.",
      },
      struggle: {
        ending: "Dejaste que la curiosidad por 'ser como Dios' creciera, y termina pesando más que la advertencia: comes del fruto y le das también a Adán. De inmediato reconocen su desnudez y sienten vergüenza por primera vez. Esa tarde, Dios los busca en el jardín, como siempre.",
        reflection: "Tu versión de Eva fue honesta sobre su propia curiosidad creciente, en vez de negarla — y aun así no bastó para detenerla a tiempo. Reconocer el deseo no es lo mismo que resistirlo.",
      },
    },
  },
  {
    id: "cain",
    era: "Orígenes: Creación y primeros descendientes",
    character: "Caín",
    tierColor: "#4caf7d",
    title: "La ofrenda y la ira",
    ref: "Génesis 4",
    intro: "Eres Caín, hijo mayor de Adán y Eva, agricultor de la tierra. Tú y tu hermano Abel traen ofrendas al Señor.",
    scenes: [{
      text: "Dios mira con agrado la ofrenda de Abel, pero no la tuya. Sientes que el rostro se te enciende de ira y decepción.",
      choices: [
        { label: "Escuchar la advertencia de Dios: 'el pecado está a la puerta; domínalo'", feedback: "Dios mismo te da la oportunidad de detenerte antes de actuar, señalando que el dominio propio todavía está a tu alcance.", path: "confidence" },
        { label: "Dejar que el resentimiento crezca en silencio", feedback: "En vez de procesar el enojo, lo dejas fermentar, e invitas a tu hermano al campo.", path: "struggle" },
      ],
    }],
    ending: "En el campo te levantas contra Abel y lo matas. Dios te pregunta: '¿Dónde está tu hermano?'. Eres condenado a errar por la tierra, pero Dios te pone una marca de protección.",
    reflection: "Dios advirtió a Caín antes de que actuara: el pecado no se resiste solo con buena voluntad, sino con decisiones concretas tomadas a tiempo.",
    endings: {
      confidence: {
        ending: "Escuchaste la advertencia de Dios de dominar el pecado que estaba a la puerta — y aun así, en el campo, te levantas contra Abel y lo matas. Dios te pregunta: '¿Dónde está tu hermano?'. Eres condenado a errar por la tierra, pero Dios te pone una marca de protección.",
        reflection: "Tu versión de Caín oyó la advertencia más clara que cualquiera podría pedir, directamente de Dios, y aun así no la obedeció. Saber lo que hay que hacer nunca ha sido suficiente sin la decisión de hacerlo.",
      },
      struggle: {
        ending: "Dejaste que el resentimiento creciera en silencio, sin procesarlo, hasta que en el campo te levantas contra Abel y lo matas. Dios te pregunta: '¿Dónde está tu hermano?'. Eres condenado a errar por la tierra, pero Dios te pone una marca de protección.",
        reflection: "Tu versión de Caín dejó que la decepción no resuelta se pudriera hasta convertirse en violencia. Lo que no se nombra ni se procesa a tiempo no desaparece: se acumula.",
      },
    },
  },
  {
    id: "enoch",
    era: "Orígenes: Creación y primeros descendientes",
    character: "Enoc",
    tierColor: "#4caf7d",
    title: "Caminar con Dios",
    ref: "Génesis 5:21-24",
    intro: "Eres Enoc, descendiente de Adán, viviendo en un mundo que se aleja cada vez más de Dios.",
    scenes: [{
      text: "Año tras año decides vivir de forma distinta a tus contemporáneos: caminando en comunión constante con Dios, en medio de una generación que no lo hace.",
      choices: [
        { label: "Mantener esa cercanía con Dios como prioridad diaria", feedback: "No es un momento aislado de fe, sino una forma de vivir sostenida durante 300 años, mientras engendras hijos e hijas.", path: "confidence" },
        { label: "Notar cómo esa forma de vivir te distingue de los demás", feedback: "Vives distinto a tu generación, no por aislarte, sino por mantener esa comunión constante en medio de la vida diaria.", path: "struggle" },
      ],
    }],
    ending: "Un día, sencillamente, 'ya no estaba, porque Dios se lo llevó'. Enoc no experimenta la muerte como los demás.",
    reflection: "Enoc no es recordado por un acto heroico puntual, sino por una constancia sostenida toda una vida: la fidelidad diaria que nadie ve es, muchas veces, la más significativa.",
    endings: {
      confidence: {
        ending: "Mantuviste esa cercanía con Dios como prioridad diaria durante 300 años, mientras engendrabas hijos e hijas. Un día, sencillamente, 'ya no estaba, porque Dios se lo llevó'. Enoc no experimenta la muerte como los demás.",
        reflection: "Tu versión de Enoc vivió esa comunión con Dios como una disciplina diaria y privada, sostenida sin que nadie más la viera. A veces la fidelidad más real es la que nadie aplaude.",
      },
      struggle: {
        ending: "Notaste cómo esa forma de vivir te distinguía de los demás, sin aislarte de ellos, y sostuviste esa comunión constante en medio de la vida diaria. Un día, sencillamente, 'ya no estaba, porque Dios se lo llevó'. Enoc no experimenta la muerte como los demás.",
        reflection: "Tu versión de Enoc vivió su fe de un modo visible para quienes lo rodeaban, sin buscar llamar la atención por ello. A veces caminar con Dios también significa ser notablemente distinto, aunque no sea esa la intención.",
      },
    },
  },

  // ---- Era: Los Patriarcas (nuevos) ----
  {
    id: "lot",
    era: "Los Patriarcas y sus familias",
    character: "Lot",
    tierColor: "#5aa9e6",
    title: "Huir de Sodoma",
    ref: "Génesis 19",
    intro: "Eres Lot, sobrino de Abraham, viviendo en Sodoma, ciudad que Dios está a punto de destruir. Dos ángeles llegan a tu casa para sacarte antes del juicio.",
    scenes: [{
      text: "Los ángeles te toman de la mano al amanecer, urgiéndote a huir sin mirar atrás, hacia las montañas, mientras el fuego cae sobre Sodoma y Gomorra.",
      choices: [
        { label: "Obedecer sin mirar atrás, aunque dejes tu mundo conocido", feedback: "Corres hacia adelante, dejando atrás la ciudad en llamas, confiando en la instrucción del ángel más que en la nostalgia.", path: "confidence" },
        { label: "Sentir la tentación de mirar lo que dejas atrás", feedback: "El impulso de mirar atrás es fuerte, toda tu vida quedó ahí, pero sigues avanzando hacia las montañas.", path: "struggle" },
      ],
    }],
    ending: "Escapas con vida, pero tu esposa mira atrás y se convierte en estatua de sal. La ciudad queda reducida a cenizas, tal como Dios había advertido.",
    reflection: "A veces la salvación exige no aferrarse a lo que se deja atrás, por doloroso que sea soltarlo.",
    endings: {
      confidence: {
        ending: "Obedeces sin mirar atrás, dejando por completo tu vida en Sodoma. Escapas con vida, pero tu esposa mira atrás y se convierte en estatua de sal. La ciudad queda reducida a cenizas, tal como Dios había advertido.",
        reflection: "Tu versión de Lot no se permitió ni un instante de nostalgia por lo que dejaba. A veces obedecer por completo, sin condiciones, es lo que separa la salvación de la pérdida.",
      },
      struggle: {
        ending: "Sientes con fuerza la tentación de mirar lo que dejas atrás, pero sigues avanzando hacia las montañas sin detenerte. Escapas con vida, pero tu esposa mira atrás y se convierte en estatua de sal. La ciudad queda reducida a cenizas, tal como Dios había advertido.",
        reflection: "Tu versión de Lot sintió el tirón de lo que dejaba atrás y, aun así, siguió caminando. No hace falta no sentir el apego para soltarlo: hace falta seguir avanzando de todas formas.",
      },
    },
  },
  {
    id: "sarah",
    era: "Los Patriarcas y sus familias",
    character: "Sara",
    tierColor: "#5aa9e6",
    title: "Reír ante lo imposible",
    ref: "Génesis 18; 21",
    intro: "Eres Sara, esposa de Abraham, ya anciana y sin hijos. Tres visitantes le anuncian a tu esposo, frente a la tienda, que tendrás un hijo dentro de un año.",
    scenes: [{
      text: "Escuchas la conversación desde la entrada de la tienda y te ríes para tus adentros: '¿después de vieja tendré deleite, siendo también mi señor ya viejo?'.",
      choices: [
        { label: "Reconocer tu risa cuando Dios te pregunta al respecto", feedback: "Cuando Dios pregunta '¿por qué se rió Sara?', tienes miedo y lo niegas al principio, pero su pregunta —'¿hay algo difícil para el Señor?'— se queda contigo.", path: "confidence" },
        { label: "Dejar que la incredulidad compita con una esperanza casi abandonada", feedback: "Años de espera te enseñaron a no esperar demasiado, pero algo en la promesa se niega a apagarse del todo.", path: "struggle" },
      ],
    }],
    ending: "Al año siguiente, tal como se prometió, das a luz a Isaac, cuyo nombre significa 'él ríe'. La risa de incredulidad se convierte en risa de alegría.",
    reflection: "La promesa de Dios no dependía de la capacidad de Sara para creerla del todo, sino de la fidelidad de quien la hizo.",
    endings: {
      confidence: {
        ending: "Cuando Dios te pregunta por tu risa, al principio tienes miedo y lo niegas, pero su pregunta —'¿hay algo difícil para el Señor?'— se queda contigo. Al año siguiente, tal como se prometió, das a luz a Isaac, cuyo nombre significa 'él ríe'. La risa de incredulidad se convierte en risa de alegría.",
        reflection: "Tu versión de Sara fue confrontada con su propia duda y no pudo escapar de la pregunta de Dios. A veces la fe empieza precisamente ahí: en el momento en que ya no podemos seguir negando lo que dudamos.",
      },
      struggle: {
        ending: "Dejas que la incredulidad compita con una esperanza casi abandonada, sin resolver del todo esa lucha interior. Al año siguiente, tal como se prometió, das a luz a Isaac, cuyo nombre significa 'él ríe'. La risa de incredulidad se convierte en risa de alegría.",
        reflection: "Tu versión de Sara cargó durante años una esperanza que se negaba a morir del todo, incluso sin saber si valía la pena sostenerla. Dios cumplió la promesa sin exigirle que la creyera perfectamente primero.",
      },
    },
  },
  {
    id: "hagar",
    era: "Los Patriarcas y sus familias",
    character: "Agar",
    tierColor: "#5aa9e6",
    title: "Vista en el desierto",
    ref: "Génesis 21",
    intro: "Eres Agar, sierva egipcia de Sara, expulsada al desierto con tu hijo Ismael. El agua se ha acabado.",
    scenes: [{
      text: "Pones a tu hijo bajo un arbusto, te alejas para no verlo morir, y lloras en voz alta, sintiéndote completamente invisible y abandonada.",
      choices: [
        { label: "Clamar a Dios en medio de la desesperación total", feedback: "Un ángel te llama por nombre desde el cielo: 'Agar, ¿qué tienes? Dios ha oído la voz del muchacho.'", path: "confidence" },
        { label: "Sentir que nadie podría verte en ese lugar", feedback: "En tu dolor más profundo descubres que no estabas tan sola como creías: Dios abre tus ojos y ves un pozo que no habías notado.", path: "struggle" },
      ],
    }],
    ending: "Dios provee agua y promete hacer de Ismael una gran nación también. Le das a Dios un nombre nuevo: 'El Dios que me ve'.",
    reflection: "Agar fue quizás la primera persona en la Biblia en llamar a Dios por un nombre propio, y lo hizo en su momento de mayor invisibilidad.",
    endings: {
      confidence: {
        ending: "Clamas a Dios en medio de la desesperación total, y un ángel te llama por nombre desde el cielo: 'Agar, ¿qué tienes? Dios ha oído la voz del muchacho.' Dios provee agua y promete hacer de Ismael una gran nación también. Le das a Dios un nombre nuevo: 'El Dios que me ve'.",
        reflection: "Tu versión de Agar gritó su dolor directamente a Dios en vez de guardarlo en silencio. A veces el clamor más desesperado es también el más honesto — y el que Dios responde.",
      },
      struggle: {
        ending: "Sientes que nadie podría verte en ese lugar, completamente invisible y abandonada — y aun en esa sensación, Dios abre tus ojos y ves un pozo que no habías notado. Dios provee agua y promete hacer de Ismael una gran nación también. Le das a Dios un nombre nuevo: 'El Dios que me ve'.",
        reflection: "Tu versión de Agar se sintió invisible hasta el final, y fue precisamente ahí donde descubrió que no lo era. Sentirse abandonado no siempre significa estarlo.",
      },
    },
  },
  {
    id: "jacob-wrestling",
    era: "Los Patriarcas y sus familias",
    character: "Jacob",
    tierColor: "#5aa9e6",
    title: "Lucha en el vado de Jaboc",
    ref: "Génesis 32",
    intro: "Eres Jacob, camino a reencontrarte con tu hermano Esaú tras veinte años, temiendo que venga a matarte. Esa noche te quedas solo junto al río Jaboc.",
    scenes: [{
      text: "Un hombre lucha contigo hasta el amanecer. Al ver que no puede vencerte, te toca la cadera y te la disloca, pero tú sigues sujetándolo.",
      choices: [
        { label: "Aferrarte con todo: 'No te dejaré si no me bendices'", feedback: "A pesar del dolor y el cansancio, decides no soltar, porque necesitas esa bendición más que tu propia comodidad.", path: "confidence" },
        { label: "Sentir el impulso de rendirte ante alguien más que un hombre", feedback: "Reconoces que esto es más grande que una pelea física, y aun cojeando, decides seguir aferrado hasta el amanecer.", path: "struggle" },
      ],
    }],
    ending: "El hombre te bendice y te cambia el nombre a Israel, 'el que lucha con Dios'. Al amanecer te reencuentras con Esaú, quien corre a abrazarte en lugar de atacarte.",
    reflection: "Jacob salió cojeando de esa noche, pero también transformado: a veces la bendición más profunda llega después de la lucha más honesta.",
    endings: {
      confidence: {
        ending: "Te aferras con todo, decidido a no soltar hasta recibir la bendición, a pesar del dolor y el cansancio. El hombre te bendice y te cambia el nombre a Israel, 'el que lucha con Dios'. Al amanecer te reencuentras con Esaú, quien corre a abrazarte en lugar de atacarte.",
        reflection: "Tu versión de Jacob no dudó en aferrarse con toda su fuerza. A veces la persistencia descarada, sin matices, es exactamente lo que la bendición requiere.",
      },
      struggle: {
        ending: "Sientes el impulso de rendirte ante alguien que reconoces como más que un hombre, y aun cojeando, decides seguir aferrado hasta el amanecer. El hombre te bendice y te cambia el nombre a Israel, 'el que lucha con Dios'. Al amanecer te reencuentras con Esaú, quien corre a abrazarte en lugar de atacarte.",
        reflection: "Tu versión de Jacob sintió el impulso de soltar, de rendirse, y aun así no lo hizo. La lucha más honesta no es la que no duele, sino la que se sostiene a pesar de querer parar.",
      },
    },
  },
  {
    id: "esau",
    era: "Los Patriarcas y sus familias",
    character: "Esaú",
    tierColor: "#5aa9e6",
    title: "Vender la primogenitura",
    ref: "Génesis 25",
    intro: "Eres Esaú, hijo mayor de Isaac, cazador experimentado. Regresas del campo agotado y hambriento, y encuentras a tu hermano Jacob cocinando un guiso.",
    scenes: [{
      text: "Jacob te dice: 'Véndeme hoy tu primogenitura.' El hambre del momento parece más urgente que un derecho que no puedes ver ni tocar todavía.",
      choices: [
        { label: "Pensar: '¿de qué me sirve si me muero de hambre?'", feedback: "El hambre inmediata pesa más que un beneficio futuro y abstracto, y aceptas el trato sin pensarlo demasiado.", path: "confidence" },
        { label: "Dudar un instante, sabiendo que es más que un simple guiso", feedback: "Sabes que es una decisión importante, pero el cansancio te empuja a resolverlo rápido, sin pensar en las consecuencias.", path: "struggle" },
      ],
    }],
    ending: "Vendes tu primogenitura por un plato de lentejas. Años después, cuando Isaac bendice a Jacob en tu lugar, lloras amargamente por lo que perdiste ese día.",
    reflection: "Esaú despreció algo valioso por una satisfacción inmediata, una decisión pequeña que le costó mucho más de lo que imaginó.",
    endings: {
      confidence: {
        ending: "Piensas: '¿de qué me sirve esto si me muero de hambre?', y aceptas el trato sin pensarlo demasiado. Vendes tu primogenitura por un plato de lentejas. Años después, cuando Isaac bendice a Jacob en tu lugar, lloras amargamente por lo que perdiste ese día.",
        reflection: "Tu versión de Esaú ni siquiera dudó antes de vender algo invaluable. Cuando el hambre del momento manda sin resistencia, las decisiones más grandes se toman con la ligereza de las más pequeñas.",
      },
      struggle: {
        ending: "Dudas un instante, sabiendo que es más que un simple guiso, pero el cansancio te empuja a resolverlo rápido de todas formas. Vendes tu primogenitura por un plato de lentejas. Años después, cuando Isaac bendice a Jacob en tu lugar, lloras amargamente por lo que perdiste ese día.",
        reflection: "Tu versión de Esaú sí notó que la decisión pesaba más de lo normal — y la tomó de todos modos. Saber que algo importa no basta si se actúa igual que si no importara.",
      },
    },
  },
  {
    id: "rebekah",
    era: "Los Patriarcas y sus familias",
    character: "Rebeca",
    tierColor: "#5aa9e6",
    title: "El engaño por la bendición",
    ref: "Génesis 27",
    intro: "Eres Rebeca, esposa de Isaac, madre de Esaú y Jacob. Isaac, anciano y casi ciego, está por dar su bendición final a Esaú.",
    scenes: [{
      text: "Escuchas el plan de Isaac y decides ayudar a Jacob, tu hijo preferido, a recibir la bendición en su lugar, disfrazándolo para engañar a su padre.",
      choices: [
        { label: "Actuar con determinación para asegurar la promesa que Dios dio sobre Jacob", feedback: "Recuerdas la palabra que Dios te dio antes de que nacieran: 'el mayor servirá al menor'. Decides tomar el asunto en tus manos.", path: "confidence" },
        { label: "Sentir la tensión entre confiar en la promesa y tomar el atajo del engaño", feedback: "Sabes que Dios ya había hablado sobre esto, pero decides ayudar con tus propias manos en vez de esperar.", path: "struggle" },
      ],
    }],
    ending: "El engaño funciona: Jacob recibe la bendición. Pero la familia queda fracturada por años, con Esaú jurando venganza y Jacob huyendo de su hogar.",
    reflection: "Rebeca creyó en una promesa verdadera de Dios, pero trató de forzarla por medios torcidos: el cómo importa tanto como el qué.",
    endings: {
      confidence: {
        ending: "Recuerdas la palabra que Dios te dio antes de que nacieran —'el mayor servirá al menor'— y decides tomar el asunto en tus manos con determinación. El engaño funciona: Jacob recibe la bendición. Pero la familia queda fracturada por años, con Esaú jurando venganza y Jacob huyendo de su hogar.",
        reflection: "Tu versión de Rebeca actuó con una convicción total de que tenía razón, porque Dios ya lo había dicho. Pero tener razón sobre el resultado no hace correcto el método para llegar a él.",
      },
      struggle: {
        ending: "Sabes que Dios ya había hablado sobre esto, y sientes la tensión entre confiar en su promesa y tomar el atajo del engaño — pero decides ayudar con tus propias manos de todas formas. El engaño funciona: Jacob recibe la bendición. Pero la familia queda fracturada por años, con Esaú jurando venganza y Jacob huyendo de su hogar.",
        reflection: "Tu versión de Rebeca sintió el conflicto moral con claridad y actuó igual. Reconocer la tensión no es lo mismo que resolverla bien.",
      },
    },
  },
  {
    id: "joseph-forgiveness",
    era: "Los Patriarcas y sus familias",
    character: "José",
    tierColor: "#5aa9e6",
    title: "Perdonar a quienes te vendieron",
    ref: "Génesis 45",
    intro: "Eres José, ahora gobernador de Egipto. Frente a ti están tus hermanos, los mismos que te vendieron como esclavo hace más de veinte años, sin saber quién eres.",
    scenes: [{
      text: "Tus hermanos, muertos de miedo, esperan tu decisión, sabiendo que tienes en tus manos el poder de vengarte de todo lo que te hicieron.",
      choices: [
        { label: "Elegir el perdón, viendo un propósito de Dios incluso en el mal que te hicieron", feedback: "Les dices, llorando: 'Vosotros pensasteis mal contra mí, pero Dios lo encaminó a bien, para salvar la vida de mucho pueblo.'", path: "confidence" },
        { label: "Sentir la tentación de hacerlos pagar por lo que hicieron", feedback: "Tienes en tus manos el poder de vengarte por completo, pero decides que la reconciliación importa más que el desquite.", path: "struggle" },
      ],
    }],
    ending: "Abrazas y besas a cada uno de tus hermanos, llorando de tal manera que todo Egipto lo escucha, e instalas a tu familia en la mejor tierra de Egipto.",
    reflection: "José tuvo el poder absoluto de vengarse y eligió ver el propósito de Dios incluso en la traición que sufrió.",
    endings: {
      confidence: {
        ending: "Eliges el perdón de inmediato, viendo un propósito de Dios incluso en el mal que te hicieron: 'Vosotros pensasteis mal contra mí, pero Dios lo encaminó a bien, para salvar la vida de mucho pueblo.' Abrazas y besas a cada uno de tus hermanos, llorando de tal manera que todo Egipto lo escucha, e instalas a tu familia en la mejor tierra de Egipto.",
        reflection: "Tu versión de José perdonó desde una convicción teológica clara, no desde la simple superación del dolor. Ver el propósito de Dios en lo que otros planearon para mal puede ser lo que hace posible perdonar sin minimizar el daño.",
      },
      struggle: {
        ending: "Sientes con fuerza la tentación de hacerlos pagar por lo que hicieron, teniendo en tus manos el poder absoluto para vengarte — y aun así decides que la reconciliación importa más que el desquite. Abrazas y besas a cada uno de tus hermanos, llorando de tal manera que todo Egipto lo escucha, e instalas a tu familia en la mejor tierra de Egipto.",
        reflection: "Tu versión de José sintió genuinamente el deseo de venganza, con el poder real para ejecutarla, y eligió otra cosa de todas formas. El perdón más significativo no es el que no cuesta nada, sino el que renuncia a algo que sí se podía cobrar.",
      },
    },
  },
  {
    id: "judah",
    era: "Los Patriarcas y sus familias",
    character: "Judá",
    tierColor: "#5aa9e6",
    title: "Ofrecerse en lugar de Benjamín",
    ref: "Génesis 44",
    intro: "Eres Judá, uno de los hijos de Jacob. Años después de haber propuesto vender a José, estás ante el gobernador de Egipto, quien amenaza con quedarse con Benjamín.",
    scenes: [{
      text: "Recuerdas el dolor que la pérdida de José le causó a tu padre Jacob, y ves que perder también a Benjamín podría matarlo de tristeza.",
      choices: [
        { label: "Ofrecerte tú mismo como esclavo en lugar de Benjamín", feedback: "Te presentas ante el gobernador y ruegas: 'te ruego que quede yo como siervo, y que el joven vaya con sus hermanos.'", path: "confidence" },
        { label: "Sentir el peso de tu culpa pasada al decidir qué hacer ahora", feedback: "Recuerdas tu papel en la venta de José años atrás, y decides que esta vez actuarás distinto, cueste lo que cueste.", path: "struggle" },
      ],
    }],
    ending: "Tu ofrecimiento conmueve tanto a José que ya no puede contenerse, y se da a conocer ante todos sus hermanos entre lágrimas.",
    reflection: "El mismo Judá que una vez propuso vender a un hermano fue quien, años después, se ofreció para salvar a otro: el cambio genuino de corazón es posible incluso después de un gran error.",
    endings: {
      confidence: {
        ending: "Te ofreces tú mismo como esclavo en lugar de Benjamín, sin más vacilación: 'te ruego que quede yo como siervo, y que el joven vaya con sus hermanos.' Tu ofrecimiento conmueve tanto a José que ya no puede contenerse, y se da a conocer ante todos sus hermanos entre lágrimas.",
        reflection: "Tu versión de Judá actuó con una resolución inmediata para proteger a su padre y a su hermano. El cambio de corazón, cuando es real, a veces se nota precisamente en la rapidez con la que elige lo correcto.",
      },
      struggle: {
        ending: "Sientes el peso de tu culpa pasada por haber vendido a José años atrás, y decides que esta vez actuarás distinto, cueste lo que cueste. Tu ofrecimiento conmueve tanto a José que ya no puede contenerse, y se da a conocer ante todos sus hermanos entre lágrimas.",
        reflection: "Tu versión de Judá cargó con el peso de un error pasado y dejó que ese peso lo moviera hacia la redención, no hacia la parálisis. Cargar con la culpa de forma correcta puede convertirse en el combustible de un cambio genuino.",
      },
    },
  },
  {
    id: "melchizedek",
    era: "Los Patriarcas y sus familias",
    character: "Melquisedec",
    tierColor: "#5aa9e6",
    title: "El rey-sacerdote de Salem",
    ref: "Génesis 14",
    intro: "Eres Melquisedec, rey de Salem y sacerdote del Dios Altísimo. Abraham regresa victorioso de rescatar a su sobrino Lot.",
    scenes: [{
      text: "Sales a recibir a Abraham con pan y vino, y lo bendices en nombre del Dios Altísimo, creador de los cielos y la tierra.",
      choices: [
        { label: "Bendecir a Abraham reconociendo que la victoria vino de Dios", feedback: "Declaras: 'Bendito sea el Dios Altísimo, que entregó tus enemigos en tu mano', dirigiendo el crédito hacia Dios.", path: "confidence" },
        { label: "Ofrecer pan y vino como gesto de paz antes de hablar", feedback: "El gesto sencillo de compartir pan y vino antecede tus palabras de bendición, en un encuentro de paz entre dos hombres que apenas se conocen.", path: "struggle" },
      ],
    }],
    ending: "Abraham te entrega el diezmo de todo lo recuperado, reconociendo tu autoridad como sacerdote de Dios, un encuentro que siglos después el Nuevo Testamento usaría para describir el sacerdocio eterno de Jesús.",
    reflection: "Melquisedec aparece solo un instante en el relato de Abraham, pero ese instante bastó para convertirse en una de las figuras más significativas de la Biblia.",
    endings: {
      confidence: {
        ending: "Declaras de inmediato: 'Bendito sea el Dios Altísimo, que entregó tus enemigos en tu mano', dirigiendo el crédito hacia Dios desde el primer momento. Abraham te entrega el diezmo de todo lo recuperado, reconociendo tu autoridad como sacerdote de Dios, un encuentro que siglos después el Nuevo Testamento usaría para describir el sacerdocio eterno de Jesús.",
        reflection: "Tu versión de Melquisedec puso en palabras, de inmediato, a quién pertenecía la victoria. A veces bendecir empieza por nombrar en voz alta lo que otros podrían atribuirse a sí mismos.",
      },
      struggle: {
        ending: "Ofreces pan y vino como gesto de paz antes de decir una sola palabra, dejando que la hospitalidad hable primero. Abraham te entrega el diezmo de todo lo recuperado, reconociendo tu autoridad como sacerdote de Dios, un encuentro que siglos después el Nuevo Testamento usaría para describir el sacerdocio eterno de Jesús.",
        reflection: "Tu versión de Melquisedec bendijo primero con un gesto concreto y después con palabras. No toda bendición necesita empezar hablando: a veces empieza sirviendo.",
      },
    },
  },

  // ---- Era: Éxodo y el desierto (nuevos) ----
  {
    id: "miriam",
    era: "Éxodo y el desierto",
    character: "Miriam",
    tierColor: "#f2b134",
    title: "Vigilar la cesta en el Nilo",
    ref: "Éxodo 2; 15",
    intro: "Eres Miriam, hermana mayor de Moisés. Tu madre ha escondido a tu hermanito bebé en una cesta entre los juncos del Nilo, para salvarlo del decreto que ordena matar a los niños hebreos.",
    scenes: [{
      text: "Te quedas a lo lejos, vigilando, cuando ves a la hija del Faraón acercarse a bañarse y descubrir la cesta.",
      choices: [
        { label: "Acercarte con valentía y ofrecer conseguir una nodriza hebrea", feedback: "Te acercas a la princesa y le preguntas si quiere que busques una nodriza. Ella acepta, y corres a traer a tu propia madre.", path: "confidence" },
        { label: "Dudar un instante antes de acercarte a la hija del Faraón", feedback: "El riesgo de hablarle a la realeza egipcia es real, pero decides intervenir de todas formas por el bien de tu hermano.", path: "struggle" },
      ],
    }],
    ending: "Gracias a tu iniciativa, tu propia madre cría a Moisés en sus primeros años, dentro del palacio egipcio. Años después, Miriam dirige a las mujeres de Israel en un canto de victoria tras cruzar el Mar Rojo.",
    reflection: "Un acto rápido de valentía de una niña cambió el curso de la historia de todo un pueblo.",
    endings: {
      confidence: {
        ending: "Te acercas con valentía a la hija del Faraón y le ofreces conseguir una nodriza hebrea, sin titubear. Gracias a tu iniciativa, tu propia madre cría a Moisés en sus primeros años, dentro del palacio egipcio. Años después, Miriam dirige a las mujeres de Israel en un canto de victoria tras cruzar el Mar Rojo.",
        reflection: "Tu versión de Miriam actuó sin dudar en el momento decisivo. A veces la ventana para actuar es tan breve que solo la valentía inmediata la aprovecha.",
      },
      struggle: {
        ending: "Dudas un instante antes de acercarte a la hija del Faraón, consciente del riesgo real de hablarle a la realeza egipcia, pero decides intervenir de todas formas. Gracias a tu iniciativa, tu propia madre cría a Moisés en sus primeros años, dentro del palacio egipcio. Años después, Miriam dirige a las mujeres de Israel en un canto de victoria tras cruzar el Mar Rojo.",
        reflection: "Tu versión de Miriam sintió el miedo real del riesgo y actuó de todas formas. El valor no necesita llegar sin duda para ser real.",
      },
    },
  },
  {
    id: "aaron-calf",
    era: "Éxodo y el desierto",
    character: "Aarón",
    tierColor: "#f2b134",
    title: "El becerro de oro",
    ref: "Éxodo 32",
    intro: "Eres Aarón, hermano de Moisés y sumo sacerdote de Israel. Moisés lleva 40 días en el monte Sinaí, y el pueblo, ansioso, te rodea exigiendo un dios que puedan ver.",
    scenes: [{
      text: "El pueblo te presiona: 'Levántanos dioses que vayan delante de nosotros, porque a este Moisés... no sabemos qué le haya acontecido.'",
      choices: [
        { label: "Ceder a la presión y fabricar un becerro de oro para calmarlos", feedback: "Recoges el oro del pueblo y moldeas un becerro, diciendo: 'Israel, este es tu dios que te sacó de Egipto.'", path: "confidence" },
        { label: "Sentir la presión pero dudar de si esto está bien", feedback: "Sabes que esto no está bien, pero el miedo a la multitud pesa más que la firmeza que deberías tener como líder.", path: "struggle" },
      ],
    }],
    ending: "Moisés baja del monte, ve la idolatría, y quiebra las tablas de la Ley. Aarón intenta justificarse, pero el pecado le cuesta caro a todo el pueblo. Aun así, Dios le permite continuar como sumo sacerdote.",
    reflection: "Aarón cedió a la presión del grupo en el peor momento posible, un recordatorio de que el liderazgo a veces exige resistir a la multitud, no complacerla.",
    endings: {
      confidence: {
        ending: "Cedes a la presión sin más resistencia y fabricas el becerro de oro para calmar al pueblo: 'Israel, este es tu dios que te sacó de Egipto.' Moisés baja del monte, ve la idolatría, y quiebra las tablas de la Ley. Aarón intenta justificarse, pero el pecado le cuesta caro a todo el pueblo. Aun así, Dios le permite continuar como sumo sacerdote.",
        reflection: "Tu versión de Aarón ni siquiera se detuvo a cuestionar si estaba bien ceder. Un líder que no examina lo que le piden termina dándole al grupo lo que pide, no lo que necesita.",
      },
      struggle: {
        ending: "Sientes la presión y sabes que esto no está bien, pero el miedo a la multitud pesa más que la firmeza que deberías tener como líder, y terminas fabricando el becerro de todas formas. Moisés baja del monte, ve la idolatría, y quiebra las tablas de la Ley. Aarón intenta justificarse, pero el pecado le cuesta caro a todo el pueblo. Aun así, Dios le permite continuar como sumo sacerdote.",
        reflection: "Tu versión de Aarón supo que estaba mal y cedió igual. Reconocer el error en el momento no sirve de nada si no cambia la decisión que se toma a continuación.",
      },
    },
  },
  {
    id: "joshua-jericho",
    era: "Éxodo y el desierto",
    character: "Josué",
    tierColor: "#f2b134",
    title: "Los muros de Jericó",
    ref: "Josué 6",
    intro: "Eres Josué, sucesor de Moisés, al mando del ejército de Israel frente a la ciudad amurallada de Jericó. Dios te ha dado una estrategia militar que no tiene ningún sentido convencional.",
    scenes: [{
      text: "Dios te ordena marchar alrededor de la ciudad una vez al día durante seis días, y siete veces el séptimo día, y luego tocar las trompetas y gritar.",
      choices: [
        { label: "Obedecer la instrucción exactamente, aunque no parezca una táctica de guerra real", feedback: "Ordenas al ejército marchar en silencio, día tras día, confiando en que la victoria vendrá de Dios y no de un ataque convencional.", path: "confidence" },
        { label: "Sentir la presión de tus soldados, que esperan una batalla de verdad", feedback: "Algunos soldados dudan de esta extraña estrategia, pero decides mantener el curso que Dios estableció.", path: "struggle" },
      ],
    }],
    ending: "El séptimo día, al séptimo giro, el pueblo grita y las murallas de Jericó se derrumban por completo. Israel toma la ciudad sin necesidad de asalto convencional.",
    reflection: "La victoria de Jericó no vino de la fuerza militar de Israel, sino de la obediencia exacta a una instrucción que no tenía sentido humano hasta que funcionó.",
    endings: {
      confidence: {
        ending: "Obedeces la instrucción exactamente, sin que te importe que no parezca una táctica de guerra real. El séptimo día, al séptimo giro, el pueblo grita y las murallas de Jericó se derrumban por completo. Israel toma la ciudad sin necesidad de asalto convencional.",
        reflection: "Tu versión de Josué no necesitó que la estrategia tuviera sentido militar para obedecerla al pie de la letra. A veces la fe consiste exactamente en eso: hacer lo que no tiene lógica humana, solo porque Dios lo pidió.",
      },
      struggle: {
        ending: "Sientes la presión de tus soldados, que esperan una batalla de verdad y dudan de esta extraña estrategia, pero decides mantener el curso que Dios estableció de todas formas. El séptimo día, al séptimo giro, el pueblo grita y las murallas de Jericó se derrumban por completo. Israel toma la ciudad sin necesidad de asalto convencional.",
        reflection: "Tu versión de Josué sintió la presión de los que dudaban a su alrededor y sostuvo el rumbo de todos modos. Liderar a veces significa no necesitar el acuerdo unánime del grupo para seguir obedeciendo lo que se sabe correcto.",
      },
    },
  },
  {
    id: "balaam",
    era: "Éxodo y el desierto",
    character: "Balaam",
    tierColor: "#f2b134",
    title: "La burra que habló",
    ref: "Números 22",
    intro: "Eres Balaam, un profeta contratado por el rey Balac para maldecir al pueblo de Israel a cambio de una gran recompensa. Vas de camino, montado en tu burra.",
    scenes: [{
      text: "Tu burra se detiene de pronto en el camino, se aparta, y luego se echa al suelo, sin que tú puedas ver al ángel de Dios que le bloquea el paso con una espada.",
      choices: [
        { label: "Golpear a la burra con enojo por su comportamiento extraño", feedback: "Golpeas al animal tres veces, frustrado, sin entender lo que ella sí puede ver: un ángel del Señor bloqueando tu camino.", path: "confidence" },
        { label: "Detenerte a pensar por qué la burra actúa así, en vez de reaccionar de inmediato", feedback: "Por un momento consideras que algo extraño está pasando, aunque la costumbre de exigir obediencia inmediata pesa más.", path: "struggle" },
      ],
    }],
    ending: "Dios abre la boca de la burra, que te reclama por los golpes, y luego abre tus propios ojos para ver al ángel. Terminas por bendecir a Israel en lugar de maldecirlo, tal como Dios te había ordenado.",
    reflection: "A veces la advertencia de Dios llega por los canales más inesperados, y la verdadera pregunta es si estamos dispuestos a verla.",
    endings: {
      confidence: {
        ending: "Golpeas a la burra con enojo tres veces, sin entender lo que ella sí puede ver. Dios abre la boca de la burra, que te reclama por los golpes, y luego abre tus propios ojos para ver al ángel. Terminas por bendecir a Israel en lugar de maldecirlo, tal como Dios te había ordenado.",
        reflection: "Tu versión de Balaam reaccionó con enojo antes de preguntarse por qué. A veces lo que llamamos instinto de líder es solo la costumbre de exigir obediencia sin detenerse a mirar lo que el otro ve.",
      },
      struggle: {
        ending: "Te detienes a pensar por qué la burra actúa así, aunque la costumbre de exigir obediencia inmediata pesa más en el momento. Dios abre la boca de la burra, que te reclama por los golpes, y luego abre tus propios ojos para ver al ángel. Terminas por bendecir a Israel en lugar de maldecirlo, tal como Dios te había ordenado.",
        reflection: "Tu versión de Balaam al menos se detuvo a considerar que algo extraño pasaba, antes de que Dios mismo se lo mostrara sin rodeos. Esa pausa, aunque breve, fue el primer paso hacia ver lo que antes no veía.",
      },
    },
  },
  {
    id: "caleb",
    era: "Éxodo y el desierto",
    character: "Caleb",
    tierColor: "#f2b134",
    title: "Un informe distinto",
    ref: "Números 13-14",
    intro: "Eres Caleb, uno de los doce espías enviados a explorar la tierra de Canaán. Has visto ciudades fortificadas y hombres de gran estatura, igual que los otros diez espías.",
    scenes: [{
      text: "De vuelta con el pueblo, los otros diez espías difunden miedo: 'la tierra nos devora, y todo el pueblo que vimos es de gran estatura.' El pueblo empieza a llorar y a rebelarse.",
      choices: [
        { label: "Hablar con confianza: 'subamos luego y poseámosla, porque más podremos nosotros que ellos'", feedback: "Te paras frente al pueblo asustado y hablas con una confianza que no viene de ignorar el peligro, sino de conocer a Dios.", path: "confidence" },
        { label: "Sentir la tentación de sumarte al miedo generalizado del campamento", feedback: "El miedo colectivo es contagioso, pero decides que lo que viste de la promesa de Dios pesa más que lo que viste de los gigantes.", path: "struggle" },
      ],
    }],
    ending: "El pueblo no te escucha, y esa generación entera vaga 40 años en el desierto por su incredulidad. Pero Caleb y Josué son los únicos de esa generación que finalmente entran a la Tierra Prometida.",
    reflection: "Caleb vio los mismos gigantes que los demás, pero eligió interpretarlos a la luz de la promesa de Dios en lugar del miedo.",
    endings: {
      confidence: {
        ending: "Hablas con una confianza inquebrantable: 'subamos luego y poseámosla, porque más podremos nosotros que ellos', sin que el miedo del campamento te mueva ni un poco. El pueblo no te escucha, y esa generación entera vaga 40 años en el desierto por su incredulidad. Pero Caleb y Josué son los únicos de esa generación que finalmente entran a la Tierra Prometida.",
        reflection: "Tu versión de Caleb no necesitó resistir la tentación del miedo colectivo porque sencillamente no lo dejó entrar. Hay una fe que ni siquiera negocia con el temor.",
      },
      struggle: {
        ending: "Sientes la tentación real de sumarte al miedo generalizado del campamento, pero decides que lo que viste de la promesa de Dios pesa más que lo que viste de los gigantes. El pueblo no te escucha, y esa generación entera vaga 40 años en el desierto por su incredulidad. Pero Caleb y Josué son los únicos de esa generación que finalmente entran a la Tierra Prometida.",
        reflection: "Tu versión de Caleb sintió el tirón del miedo colectivo y decidió no seguirlo. La fe no siempre es ausencia de tentación: a veces es la decisión consciente de no sumarse a ella.",
      },
    },
  },
  {
    id: "jethro",
    era: "Éxodo y el desierto",
    character: "Jetro",
    tierColor: "#f2b134",
    title: "El consejo del suegro",
    ref: "Éxodo 18",
    intro: "Eres Jetro, sacerdote de Madián y suegro de Moisés. Lo visitas en el desierto y ves cómo pasa el día entero juzgando disputas del pueblo, uno por uno, de la mañana a la noche.",
    scenes: [{
      text: "Ves a Moisés agotado, con una fila interminable de gente esperando su turno. Reconoces que este ritmo no es sostenible para nadie.",
      choices: [
        { label: "Aconsejar a Moisés con honestidad: 'no está bien lo que haces; desfallecerás'", feedback: "Le hablas con franqueza, a pesar de ser su suegro y no su superior, porque ves un problema que él, en medio del agotamiento, no alcanza a ver.", path: "confidence" },
        { label: "Sugerir con cuidado un sistema de jueces menores para repartir la carga", feedback: "Le propones nombrar hombres capaces sobre grupos de mil, cien, cincuenta y diez, para que solo los casos difíciles lleguen hasta él.", path: "struggle" },
      ],
    }],
    ending: "Moisés escucha tu consejo y lo pone en práctica de inmediato, aliviando su carga y sirviendo mejor al pueblo entero.",
    reflection: "A veces el consejo más valioso viene de alguien fuera de la situación, que puede ver con claridad lo que el cansancio nos impide notar.",
    endings: {
      confidence: {
        ending: "Le hablas a Moisés con total franqueza: 'no está bien lo que haces; desfallecerás', sin suavizar el mensaje a pesar de ser su suegro y no su superior. Moisés escucha tu consejo y lo pone en práctica de inmediato, aliviando su carga y sirviendo mejor al pueblo entero.",
        reflection: "Tu versión de Jetro dijo la verdad sin rodeos, aun arriesgando la relación. A veces amar a alguien significa decirle justo lo que no quiere pero necesita oír.",
      },
      struggle: {
        ending: "Le sugieres con cuidado un sistema de jueces menores, proponiendo nombrar hombres capaces sobre grupos de mil, cien, cincuenta y diez, para que solo los casos difíciles lleguen hasta él. Moisés escucha tu consejo y lo pone en práctica de inmediato, aliviando su carga y sirviendo mejor al pueblo entero.",
        reflection: "Tu versión de Jetro no solo señaló el problema: ofreció una solución concreta y medida. A veces el consejo más útil no es el más directo, sino el más práctico.",
      },
    },
  },
  {
    id: "korah",
    era: "Éxodo y el desierto",
    character: "Coré",
    tierColor: "#f2b134",
    title: "La rebelión contra Moisés",
    ref: "Números 16",
    intro: "Eres Coré, un levita, junto a Datán y Abiram, líderes de doscientos cincuenta hombres influyentes que cuestionan la autoridad de Moisés y Aarón en el desierto.",
    scenes: [{
      text: "Te presentas ante Moisés con tu grupo y reclamas: 'toda la congregación, todos ellos, son santos... ¿por qué, pues, os levantáis vosotros sobre la congregación del Señor?'",
      choices: [
        { label: "Insistir en tu reclamo, convencido de que mereces el mismo lugar que Moisés y Aarón", feedback: "Sostienes tu posición con firmeza, seguro de que el liderazgo de Moisés no es más legítimo que el tuyo.", path: "confidence" },
        { label: "Sentir una punzada de duda por desafiar a quien Dios mismo había llamado", feedback: "Por un instante te preguntas si esto es en realidad sobre igualdad o sobre tu propio deseo de poder, pero sigues adelante con el reclamo.", path: "struggle" },
      ],
    }],
    ending: "Dios hace que la tierra se abra y trague a Coré, Datán, Abiram y sus familias, como una señal clara para todo el pueblo sobre el liderazgo que Dios mismo había establecido.",
    reflection: "La historia de Coré es una advertencia sobre confundir el deseo personal de poder con un reclamo genuino de justicia.",
    endings: {
      confidence: {
        ending: "Insistes en tu reclamo con total seguridad, convencido de que mereces el mismo lugar que Moisés y Aarón. Dios hace que la tierra se abra y trague a Coré, Datán, Abiram y sus familias, como una señal clara para todo el pueblo sobre el liderazgo que Dios mismo había establecido.",
        reflection: "Tu versión de Coré nunca dudó de que tenía razón. La convicción total de estar en lo correcto no es garantía de estarlo — a veces es la señal de que no se ha examinado lo suficiente.",
      },
      struggle: {
        ending: "Sientes una punzada de duda por desafiar a quien Dios mismo había llamado, preguntándote si esto es en realidad sobre igualdad o sobre tu propio deseo de poder — pero sigues adelante con el reclamo de todas formas. Dios hace que la tierra se abra y trague a Coré, Datán, Abiram y sus familias, como una señal clara para todo el pueblo sobre el liderazgo que Dios mismo había establecido.",
        reflection: "Tu versión de Coré sí sintió la duda honesta, y la ignoró. Reconocer una pregunta incómoda sobre nuestros propios motivos no sirve de nada si decidimos no responderla.",
      },
    },
  },
  {
    id: "zelophehads-daughters",
    era: "Éxodo y el desierto",
    character: "Las hijas de Zelofehad",
    tierColor: "#f2b134",
    title: "Pedir lo que parecía imposible",
    ref: "Números 27",
    intro: "Eres una de las cinco hijas de Zelofehad. Tu padre murió en el desierto sin dejar hijos varones, y según la costumbre, tu familia se quedaría sin herencia en la Tierra Prometida.",
    scenes: [{
      text: "Junto a tus hermanas, decides presentarte ante Moisés, el sacerdote Eleazar y todos los líderes de Israel, en la puerta del tabernáculo, para plantear tu caso.",
      choices: [
        { label: "Hablar con claridad: 'no se elimine el nombre de nuestro padre... danos heredad'", feedback: "Presentas tu caso ante los líderes más importantes del pueblo, pidiendo algo que ninguna mujer había pedido antes de esa manera.", path: "confidence" },
        { label: "Sentir el peso de pedir algo que la costumbre no contemplaba", feedback: "Saben que están pidiendo un cambio a una norma establecida, pero deciden que vale la pena intentarlo por el nombre de su padre.", path: "struggle" },
      ],
    }],
    ending: "Moisés lleva el caso ante Dios, quien responde: 'bien dicen las hijas de Zelofehad... dales la posesión de una heredad.' Se establece una nueva ley de herencia para todo Israel.",
    reflection: "Cinco mujeres presentaron una petición justa ante la autoridad más alta disponible, y esa valentía cambió la ley para siempre.",
    endings: {
      confidence: {
        ending: "Hablas con total claridad ante los líderes de Israel: 'no se elimine el nombre de nuestro padre... danos heredad', presentando tu caso sin titubear. Moisés lleva el caso ante Dios, quien responde: 'bien dicen las hijas de Zelofehad... dales la posesión de una heredad.' Se establece una nueva ley de herencia para todo Israel.",
        reflection: "Tu versión de las hijas de Zelofehad no dejó que lo inusual de su petición las detuviera. A veces cambiar una norma empieza simplemente con pedirlo en voz alta y clara.",
      },
      struggle: {
        ending: "Sienten el peso real de pedir algo que la costumbre no contemplaba, sabiendo que están pidiendo un cambio a una norma establecida, pero deciden que vale la pena intentarlo por el nombre de su padre. Moisés lleva el caso ante Dios, quien responde: 'bien dicen las hijas de Zelofehad... dales la posesión de una heredad.' Se establece una nueva ley de herencia para todo Israel.",
        reflection: "Tu versión de las hijas de Zelofehad sintió el peso de ir contra la costumbre y decidió pedir de todas formas. El cambio casi nunca se siente cómodo mientras se está pidiendo — se siente justo después.",
      },
    },
  },

  // ---- Era: Conquista y Jueces (nuevos) ----
  {
    id: "rahab",
    era: "Conquista y Jueces",
    character: "Rahab",
    tierColor: "#00bbf9",
    title: "Esconder a los espías",
    ref: "Josué 2",
    intro: "Eres Rahab, habitante de Jericó. Dos espías israelitas llegan a tu casa, construida sobre el muro de la ciudad, justo antes de que el rey de Jericó envíe soldados a buscarlos.",
    scenes: [{
      text: "Los soldados del rey llegan a tu puerta preguntando por los espías. Tienes que decidir en segundos qué hacer con los hombres que escondiste en tu techo.",
      choices: [
        { label: "Mentir a los soldados y proteger a los espías, confiando en el Dios de Israel", feedback: "Les dices a los soldados que los hombres ya se fueron, y los envías en la dirección equivocada, mientras los espías siguen escondidos bajo manojos de lino.", path: "confidence" },
        { label: "Sentir el riesgo enorme de traicionar a tu propia ciudad", feedback: "Sabes que esto podría costarte la vida si te descubren, pero decides que has visto suficiente del poder de ese Dios como para apostar por él.", path: "struggle" },
      ],
    }],
    ending: "Los espías prometen salvar tu vida y la de tu familia cuando Israel conquiste la ciudad, a cambio de un cordón rojo en tu ventana. Cuando Jericó cae, solo tu familia es salvada — y siglos después apareces en la genealogía de Jesús.",
    reflection: "Rahab arriesgó todo por una convicción recién descubierta, y esa decisión la conectó para siempre con la historia de la salvación.",
    endings: {
      confidence: {
        ending: "Mientes a los soldados y proteges a los espías sin vacilar, confiando en el Dios de Israel del que ya has oído hablar. Los espías prometen salvar tu vida y la de tu familia cuando Israel conquiste la ciudad, a cambio de un cordón rojo en tu ventana. Cuando Jericó cae, solo tu familia es salvada — y siglos después apareces en la genealogía de Jesús.",
        reflection: "Tu versión de Rahab actuó con una convicción inmediata sobre en quién confiar. A veces la fe recién descubierta se mueve más rápido que el miedo.",
      },
      struggle: {
        ending: "Sientes el riesgo enorme de traicionar a tu propia ciudad, sabiendo que esto podría costarte la vida si te descubren, pero decides que has visto suficiente del poder de ese Dios como para apostar por él. Los espías prometen salvar tu vida y la de tu familia cuando Israel conquiste la ciudad, a cambio de un cordón rojo en tu ventana. Cuando Jericó cae, solo tu familia es salvada — y siglos después apareces en la genealogía de Jesús.",
        reflection: "Tu versión de Rahab sintió el peso real del riesgo antes de apostar por él. La fe que calcula el costo y aun así avanza no es menos valiente que la que actúa sin pensarlo.",
      },
    },
  },
  {
    id: "achan",
    era: "Conquista y Jueces",
    character: "Acán",
    tierColor: "#00bbf9",
    title: "El botín escondido",
    ref: "Josué 7",
    intro: "Eres Acán, un israelita presente en la conquista de Jericó, donde Dios ordenó que todo el botín fuera destinado a él, sin que nadie tomara nada para sí.",
    scenes: [{
      text: "Entre las ruinas de Jericó, ves un manto babilónico hermoso, plata y una barra de oro. Nadie te está mirando en ese momento.",
      choices: [
        { label: "Tomar los objetos y esconderlos bajo tu tienda, pensando que nadie lo notará", feedback: "Escondes el manto, la plata y el oro bajo tierra, dentro de tu propia tienda, convencido de que ese pecado en privado no tendrá consecuencias públicas.", path: "confidence" },
        { label: "Dudar un instante, sabiendo que Dios había sido claro sobre ese botín", feedback: "Recuerdas la orden clara de no tomar nada para uso personal, pero la tentación de esos objetos termina pesando más que la advertencia.", path: "struggle" },
      ],
    }],
    ending: "Israel es derrotado en la siguiente batalla, en Hai, por este pecado oculto. Cuando se descubre la verdad, Acán y su familia enfrentan las consecuencias más severas por lo que parecía un secreto bien guardado.",
    reflection: "Un pecado escondido por una sola persona afectó a toda una nación, un recordatorio de que nada permanece verdaderamente oculto para Dios.",
    endings: {
      confidence: {
        ending: "Tomas los objetos y los escondes bajo tu tienda sin pensarlo dos veces, convencido de que nadie lo notará. Israel es derrotado en la siguiente batalla, en Hai, por este pecado oculto. Cuando se descubre la verdad, Acán y su familia enfrentan las consecuencias más severas por lo que parecía un secreto bien guardado.",
        reflection: "Tu versión de Acán ni siquiera dudó antes de desobedecer una orden clara de Dios. La certeza de que 'nadie lo notará' es, muchas veces, la antesala del pecado más costoso.",
      },
      struggle: {
        ending: "Dudas un instante, recordando la orden clara de Dios sobre ese botín, pero la tentación de esos objetos termina pesando más que la advertencia. Israel es derrotado en la siguiente batalla, en Hai, por este pecado oculto. Cuando se descubre la verdad, Acán y su familia enfrentan las consecuencias más severas por lo que parecía un secreto bien guardado.",
        reflection: "Tu versión de Acán sí reconoció la advertencia antes de desobedecerla. Saber que algo está mal no detiene la tentación por sí solo: hace falta una decisión activa para resistirla.",
      },
    },
  },
  {
    id: "deborah",
    era: "Conquista y Jueces",
    character: "Débora",
    tierColor: "#00bbf9",
    title: "Levantarse a liderar",
    ref: "Jueces 4",
    intro: "Eres Débora, jueza y profetisa de Israel, en una época en que el pueblo ha sido oprimido veinte años por el rey cananeo Jabín y su general Sísara.",
    scenes: [{
      text: "Llamas al general Barac y le dices que Dios le ha ordenado ir a la batalla. Barac responde: 'si tú fueres conmigo, iré; y si no fueres conmigo, no iré.'",
      choices: [
        { label: "Aceptar ir con Barac a la batalla, sin dudarlo", feedback: "Le dices: 'iré contigo; mas no será tuya la gloria... porque en mano de mujer venderá el Señor a Sísara.' Vas al frente sin vacilar.", path: "confidence" },
        { label: "Notar la falta de valentía de Barac antes de responder", feedback: "Percibes que Barac necesita tu presencia para tener el valor de actuar, y decides acompañarlo de todas formas por el bien de Israel.", path: "struggle" },
      ],
    }],
    ending: "Israel derrota al ejército de Sísara, y el general enemigo termina muerto en la tienda de otra mujer valiente, Jael. Débora y Barac cantan juntos un himno de victoria.",
    reflection: "Débora lideró en un momento donde nadie más se atrevía, mostrando que el liderazgo a veces significa simplemente estar dispuesto cuando otros dudan.",
    endings: {
      confidence: {
        ending: "Aceptas ir con Barac a la batalla sin dudarlo: 'iré contigo; mas no será tuya la gloria... porque en mano de mujer venderá el Señor a Sísara.' Israel derrota al ejército de Sísara, y el general enemigo termina muerto en la tienda de otra mujer valiente, Jael. Débora y Barac cantan juntos un himno de victoria.",
        reflection: "Tu versión de Débora no titubeó ni un instante ante el pedido de Barac. A veces liderar significa decir que sí de inmediato cuando otros todavía están decidiendo si atreverse.",
      },
      struggle: {
        ending: "Notas la falta de valentía de Barac antes de responder, y decides acompañarlo de todas formas por el bien de Israel, sabiendo que necesita tu presencia para atreverse a actuar. Israel derrota al ejército de Sísara, y el general enemigo termina muerto en la tienda de otra mujer valiente, Jael. Débora y Barac cantan juntos un himno de victoria.",
        reflection: "Tu versión de Débora vio con claridad la debilidad ajena y decidió suplirla con su propia presencia. Liderar a veces significa llenar el espacio que el miedo de otro deja vacío.",
      },
    },
  },
  {
    id: "gideon",
    era: "Conquista y Jueces",
    character: "Gedeón",
    tierColor: "#00bbf9",
    title: "300 hombres contra un ejército",
    ref: "Jueces 6-7",
    intro: "Eres Gedeón, un hombre común escondido trillando trigo en un lagar para que los madianitas no te lo roben. Un ángel te llama 'varón esforzado y valiente'.",
    scenes: [{
      text: "Dios reduce tu ejército de 32,000 a solo 300 hombres, para que quede claro que la victoria vendrá de él y no de la fuerza militar de Israel.",
      choices: [
        { label: "Confiar en la extraña estrategia de Dios a pesar de la lógica militar", feedback: "Aceptas los 300 hombres, con antorchas escondidas en cántaros y trompetas, en lugar de espadas, confiando en el plan de Dios más que en los números.", path: "confidence" },
        { label: "Pedir una señal más antes de avanzar con tan pocos hombres", feedback: "Bajas al campamento enemigo de noche y escuchas a un soldado madianita contar un sueño que predice tu victoria, lo cual fortalece tu confianza.", path: "struggle" },
      ],
    }],
    ending: "Con solo trompetas, cántaros rotos y antorchas, tus 300 hombres provocan pánico y confusión en todo el campamento madianita, que termina peleando entre sí mismo. Israel obtiene una victoria imposible de explicar sin Dios.",
    reflection: "Gedeón pasó de esconderse por miedo a liderar una victoria imposible, cuando decidió confiar en un plan que no dependía de su propia fuerza.",
    endings: {
      confidence: {
        ending: "Confías en la extraña estrategia de Dios a pesar de la lógica militar, aceptando los 300 hombres sin pedir más confirmación. Con solo trompetas, cántaros rotos y antorchas, tus 300 hombres provocan pánico y confusión en todo el campamento madianita, que termina peleando entre sí mismo. Israel obtiene una victoria imposible de explicar sin Dios.",
        reflection: "Tu versión de Gedeón confió en el plan de Dios sin necesitar una confirmación adicional. Hay un punto en la fe donde seguir pidiendo señales deja de ser prudencia y empieza a ser otra forma de duda.",
      },
      struggle: {
        ending: "Pides una señal más antes de avanzar con tan pocos hombres, bajando de noche al campamento enemigo para escuchar un sueño que fortalece tu confianza. Con solo trompetas, cántaros rotos y antorchas, tus 300 hombres provocan pánico y confusión en todo el campamento madianita, que termina peleando entre sí mismo. Israel obtiene una victoria imposible de explicar sin Dios.",
        reflection: "Tu versión de Gedeón necesitó una confirmación más antes de dar el paso final, y Dios se la dio sin reprocharle la duda. Pedir una señal honesta, en vez de fingir una confianza que no se tiene, también es una forma de fe.",
      },
    },
  },
  {
    id: "jephthah",
    era: "Conquista y Jueces",
    character: "Jefté",
    tierColor: "#00bbf9",
    title: "Un voto precipitado",
    ref: "Jueces 11",
    intro: "Eres Jefté, un guerrero rechazado por tu propia familia, ahora llamado a liderar a Israel contra los amonitas.",
    scenes: [{
      text: "Antes de ir a la batalla, haces un voto apresurado a Dios: si te da la victoria, ofrecerás en sacrificio lo primero que salga de tu casa a recibirte.",
      choices: [
        { label: "Hacer el voto con la esperanza de asegurar la victoria a cualquier precio", feedback: "Pronuncias el voto sin pensar en las consecuencias específicas, confiando en que Dios te dará la victoria que necesitas.", path: "confidence" },
        { label: "Sentir, incluso mientras lo dices, que este voto es demasiado abierto y arriesgado", feedback: "Una parte de ti nota que prometer algo sin condiciones claras es peligroso, pero la urgencia de la batalla apaga esa duda.", path: "struggle" },
      ],
    }],
    ending: "Israel gana la batalla, pero quien sale primero a recibirte es tu propia hija, tu única hija. El voto precipitado te trae un dolor que pudo haberse evitado con más reflexión antes de hablar.",
    reflection: "Las palabras pronunciadas con apuro, incluso hacia Dios, pueden tener consecuencias que no imaginamos en el momento de decirlas.",
    endings: {
      confidence: {
        ending: "Haces el voto con la esperanza de asegurar la victoria a cualquier precio, sin detenerte a pensar en sus consecuencias específicas. Israel gana la batalla, pero quien sale primero a recibirte es tu propia hija, tu única hija. El voto precipitado te trae un dolor que pudo haberse evitado con más reflexión antes de hablar.",
        reflection: "Tu versión de Jefté prometió sin medir el alcance real de sus palabras. Las promesas hechas con urgencia, sin pensar en lo que realmente implican, pueden costar lo que más amamos.",
      },
      struggle: {
        ending: "Sientes, incluso mientras lo dices, que este voto es demasiado abierto y arriesgado — pero la urgencia de la batalla apaga esa duda. Israel gana la batalla, pero quien sale primero a recibirte es tu propia hija, tu única hija. El voto precipitado te trae un dolor que pudo haberse evitado con más reflexión antes de hablar.",
        reflection: "Tu versión de Jefté sí sintió la alarma interna antes de hablar, y la ignoró de todas formas. Notar el riesgo no sirve de nada si se calla esa voz en el momento en que más importa escucharla.",
      },
    },
  },
  {
    id: "samson",
    era: "Conquista y Jueces",
    character: "Sansón",
    tierColor: "#00bbf9",
    title: "La fuerza final",
    ref: "Jueces 16",
    intro: "Eres Sansón, juez de Israel dotado de una fuerza sobrenatural ligada a un voto: nunca cortar tu cabello. Dalila, con quien te has involucrado, te presiona para que reveles el secreto de tu fuerza.",
    scenes: [{
      text: "Después de resistir varias veces, finalmente le cuentas la verdad a Dalila. Mientras duermes en su regazo, alguien te corta el cabello, y los filisteos te capturan, te sacan los ojos y te ponen a moler grano encadenado.",
      choices: [
        { label: "Reconocer que perdiste tu fuerza por ceder algo que debiste proteger", feedback: "En la oscuridad de la prisión, reflexionas sobre cómo revelaste, poco a poco, algo sagrado que no debía negociarse por presión ni por amor mal dirigido.", path: "confidence" },
        { label: "Aferrarte a lo poco que queda de tu fe mientras tu cabello vuelve a crecer", feedback: "En cautiverio, algo en ti no se rinde del todo; sigues siendo, en el fondo, alguien apartado para un propósito.", path: "struggle" },
      ],
    }],
    ending: "En una celebración filistea, te llevan al templo de su dios para burlarse de ti. Pides a Dios fuerza una última vez, empujas las columnas centrales del templo, y este se derrumba, derrotando a más enemigos en tu muerte que en toda tu vida.",
    reflection: "La historia de Sansón muestra que un don extraordinario no protege de las malas decisiones, pero también que la gracia de Dios puede dar una última oportunidad incluso después de fallar repetidamente.",
    endings: {
      confidence: {
        ending: "Reconoces con claridad cómo perdiste tu fuerza por ceder, poco a poco, algo que debiste proteger. En una celebración filistea, te llevan al templo de su dios para burlarse de ti. Pides a Dios fuerza una última vez, empujas las columnas centrales del templo, y este se derrumba, derrotando a más enemigos en tu muerte que en toda tu vida.",
        reflection: "Tu versión de Sansón no se escondió de su propia responsabilidad en la caída. Reconocer con honestidad cómo llegamos a un lugar roto puede ser, paradójicamente, el primer paso hacia una última oportunidad.",
      },
      struggle: {
        ending: "Te aferras a lo poco que queda de tu fe mientras tu cabello vuelve a crecer, sin rendirte del todo a pesar del cautiverio. En una celebración filistea, te llevan al templo de su dios para burlarse de ti. Pides a Dios fuerza una última vez, empujas las columnas centrales del templo, y este se derrumba, derrotando a más enemigos en tu muerte que en toda tu vida.",
        reflection: "Tu versión de Sansón no dejó que la derrota total apagara el propósito para el que había sido apartado. A veces queda una brasa de fe incluso después de perderlo casi todo — y esa brasa puede bastar para un último acto significativo.",
      },
    },
  },
  {
    id: "ruth",
    era: "Conquista y Jueces",
    character: "Rut",
    tierColor: "#00bbf9",
    title: "A donde tú vayas, iré yo",
    ref: "Rut 1",
    intro: "Eres Rut, una joven moabita, viuda como tu suegra Noemí. Ella ha decidido regresar sola a Belén y te pide que vuelvas con tu propia familia, a tu propio pueblo y tus propios dioses.",
    scenes: [{
      text: "Tu cuñada Orfa se despide con lágrimas y regresa a su hogar. Noemí te insiste: 'vuélvete tú también en pos de tu cuñada.'",
      choices: [
        { label: "Declarar tu lealtad completa: 'a donde tú fueres, iré yo... tu pueblo será mi pueblo, y tu Dios mi Dios'", feedback: "Te aferras a Noemí y rechazas la opción más fácil de volver a tu tierra conocida, eligiendo un futuro incierto junto a ella.", path: "confidence" },
        { label: "Sopesar la seguridad de tu tierra natal frente a lo desconocido de Belén", feedback: "Sabes que en tu tierra tendrías más seguridad, pero el vínculo con Noemí y lo que has llegado a creer sobre su Dios pesa más que la comodidad.", path: "struggle" },
      ],
    }],
    ending: "Llegas a Belén con Noemí, trabajas espigando en los campos, y terminas casándote con Booz, un pariente redentor. De tu descendencia nacerá el rey David, y siglos después, Jesús mismo.",
    reflection: "Rut eligió la lealtad y lo incierto por sobre la comodidad de lo conocido, y esa decisión la conectó con la historia más grande de todas.",
    endings: {
      confidence: {
        ending: "Declaras tu lealtad completa sin titubear: 'a donde tú fueres, iré yo... tu pueblo será mi pueblo, y tu Dios mi Dios', rechazando de inmediato la opción más fácil de volver a casa. Llegas a Belén con Noemí, trabajas espigando en los campos, y terminas casándote con Booz, un pariente redentor. De tu descendencia nacerá el rey David, y siglos después, Jesús mismo.",
        reflection: "Tu versión de Rut no necesitó sopesar las opciones durante mucho tiempo: decidió de una vez y con todo. Algunas lealtades se declaran mejor de golpe que a medias.",
      },
      struggle: {
        ending: "Sopesas la seguridad de tu tierra natal frente a lo desconocido de Belén, sabiendo que en tu tierra tendrías más seguridad — pero el vínculo con Noemí pesa más que la comodidad. Llegas a Belén con Noemí, trabajas espigando en los campos, y terminas casándote con Booz, un pariente redentor. De tu descendencia nacerá el rey David, y siglos después, Jesús mismo.",
        reflection: "Tu versión de Rut consideró con honestidad lo que perdía antes de decidir quedarse. Una lealtad que ha sido sopesada y elegida a conciencia no es menos real que una declarada sin dudar.",
      },
    },
  },
  {
    id: "naomi",
    era: "Conquista y Jueces",
    character: "Noemí",
    tierColor: "#00bbf9",
    title: "De la amargura a la esperanza",
    ref: "Rut 1; 4",
    intro: "Eres Noemí. Has perdido a tu esposo y a tus dos hijos en tierra extranjera, y regresas a Belén sintiéndote vacía, solo con tu nuera Rut a tu lado.",
    scenes: [{
      text: "Al llegar a Belén, las mujeres del pueblo apenas te reconocen. Les dices: 'no me llaméis Noemí (que significa dulce), llamadme Mara (amarga), porque el Todopoderoso me ha llenado de amargura.'",
      choices: [
        { label: "Permitir que Rut te acompañe y te ayude, aunque tu corazón esté quebrantado", feedback: "Dejas que Rut trabaje por ambas, sin apartarla, incluso en medio de tu propio dolor y desesperanza.", path: "confidence" },
        { label: "Guiar a Rut con la sabiduría que aún te queda, a pesar de tu propia amargura", feedback: "Aunque te sientes vacía, aconsejas a Rut sobre cómo acercarse a Booz, usando lo que sabes de tu pueblo y sus costumbres.", path: "struggle" },
      ],
    }],
    ending: "Rut se casa con Booz y tienen un hijo, Obed. Las mujeres del pueblo te dicen: 'Noemí tiene un hijo', porque lo cuidas como propio. Tu historia de vacío termina en una familia restaurada — la que llevaría al linaje de David.",
    reflection: "La amargura de Noemí no fue el final de su historia: la lealtad de otra persona ayudó a convertir su vacío en una nueva plenitud.",
    endings: {
      confidence: {
        ending: "Dejas que Rut te acompañe y trabaje por ambas, sin apartarla, incluso en medio de tu propio dolor y desesperanza. Rut se casa con Booz y tienen un hijo, Obed. Las mujeres del pueblo te dicen: 'Noemí tiene un hijo', porque lo cuidas como propio. Tu historia de vacío termina en una familia restaurada — la que llevaría al linaje de David.",
        reflection: "Tu versión de Noemí permitió que otra persona la acompañara en el dolor, en vez de cerrarse por completo. A veces sanar empieza simplemente por dejarse ayudar.",
      },
      struggle: {
        ending: "Aconsejas a Rut con la sabiduría que aún te queda sobre cómo acercarse a Booz, aun sintiéndote vacía por dentro. Rut se casa con Booz y tienen un hijo, Obed. Las mujeres del pueblo te dicen: 'Noemí tiene un hijo', porque lo cuidas como propio. Tu historia de vacío termina en una familia restaurada — la que llevaría al linaje de David.",
        reflection: "Tu versión de Noemí siguió dando de lo poco que le quedaba, incluso en medio de su propia amargura. A veces servir a otro en medio del dolor propio es lo que abre la puerta a la sanidad.",
      },
    },
  },
  {
    id: "boaz",
    era: "Conquista y Jueces",
    character: "Booz",
    tierColor: "#00bbf9",
    title: "El pariente redentor",
    ref: "Rut 2-4",
    intro: "Eres Booz, un hombre próspero de Belén, pariente de Noemí. Un día ves a una joven moabita extranjera espigando en tus campos.",
    scenes: [{
      text: "Preguntas por ella y descubres que es Rut, la que ha cuidado fielmente de Noemí. Tienes la oportunidad de tratarla como cualquier otra recolectora extranjera, o de algo más.",
      choices: [
        { label: "Ordenar a tus trabajadores que dejen caso a propósito espigas extra para ella", feedback: "Le dices a Rut que puede quedarse en tus campos, y en secreto instruyes a tus segadores para que dejen más grano del habitual a su paso.", path: "confidence" },
        { label: "Honrar públicamente su lealtad hacia Noemí frente a los demás trabajadores", feedback: "Le dices delante de todos: 'me ha sido dado a conocer todo lo que has hecho con tu suegra.' La honras abiertamente por su carácter.", path: "struggle" },
      ],
    }],
    ending: "Booz cumple el papel de pariente redentor, se casa con Rut, y juntos tienen a Obed, abuelo del rey David — uniendo a una extranjera moabita para siempre con la línea real de Israel.",
    reflection: "Booz usó su posición e influencia no para su propio beneficio, sino para proteger y honrar a alguien vulnerable.",
    endings: {
      confidence: {
        ending: "Ordenas a tus trabajadores que dejen caer a propósito espigas extra para ella, en secreto, sin que ella ni los demás lo noten de inmediato. Booz cumple el papel de pariente redentor, se casa con Rut, y juntos tienen a Obed, abuelo del rey David — uniendo a una extranjera moabita para siempre con la línea real de Israel.",
        reflection: "Tu versión de Booz eligió bendecir a Rut sin necesidad de que nadie lo supiera. La generosidad que no busca ser vista suele ser la más genuina.",
      },
      struggle: {
        ending: "Honras públicamente su lealtad hacia Noemí frente a los demás trabajadores: 'me ha sido dado a conocer todo lo que has hecho con tu suegra.' Booz cumple el papel de pariente redentor, se casa con Rut, y juntos tienen a Obed, abuelo del rey David — uniendo a una extranjera moabita para siempre con la línea real de Israel.",
        reflection: "Tu versión de Booz decidió honrar en público a alguien que el resto quizás miraba con desconfianza por ser extranjera. A veces proteger a alguien vulnerable significa nombrar su valor delante de todos, no solo en privado.",
      },
    },
  },

  // ---- Era: Reino unido (nuevos) ----
  {
    id: "hannah",
    era: "Reino unido: Samuel, Saúl, David y Salomón",
    character: "Ana",
    tierColor: "#e07a5f",
    title: "La oración silenciosa",
    ref: "1 Samuel 1",
    intro: "Eres Ana, una mujer estéril, profundamente angustiada por no poder tener hijos, mientras la otra esposa de tu marido se burla de ti sin cesar.",
    scenes: [{
      text: "En el santuario de Silo, oras con tanta intensidad, moviendo los labios sin emitir sonido, que el sacerdote Elí piensa que estás ebria.",
      choices: [
        { label: "Explicarle a Elí con honestidad tu angustia y tu voto a Dios", feedback: "Le dices: 'no he bebido vino ni sidra, sino que he derramado mi alma delante del Señor.' Prometes dedicar a tu hijo al servicio de Dios si te lo concede.", path: "confidence" },
        { label: "Sentir vergüenza por ser malinterpretada en tu momento de mayor vulnerabilidad", feedback: "El malentendido duele, pero decides explicar tu corazón de todas formas, en lugar de guardar silencio por orgullo.", path: "struggle" },
      ],
    }],
    ending: "Dios te concede un hijo, Samuel, a quien llevas al templo siendo apenas un niño para cumplir tu voto. Samuel se convierte en uno de los profetas y jueces más importantes de la historia de Israel.",
    reflection: "La oración más silenciosa y desesperada de Ana terminó dándole a Israel a uno de sus líderes más significativos.",
    endings: {
      confidence: {
        ending: "Le explicas a Elí con total honestidad tu angustia y tu voto a Dios, sin dejar que el malentendido te detenga: 'no he bebido vino ni sidra, sino que he derramado mi alma delante del Señor.' Dios te concede un hijo, Samuel, a quien llevas al templo siendo apenas un niño para cumplir tu voto. Samuel se convierte en uno de los profetas y jueces más importantes de la historia de Israel.",
        reflection: "Tu versión de Ana no dejó que el malentendido de Elí la silenciara. A veces hace falta explicar el propio dolor en voz alta, incluso ante quien nos malinterpretó primero.",
      },
      struggle: {
        ending: "Sientes vergüenza real por ser malinterpretada en tu momento de mayor vulnerabilidad, pero decides explicar tu corazón de todas formas, en lugar de guardar silencio por orgullo. Dios te concede un hijo, Samuel, a quien llevas al templo siendo apenas un niño para cumplir tu voto. Samuel se convierte en uno de los profetas y jueces más importantes de la historia de Israel.",
        reflection: "Tu versión de Ana sintió la vergüenza del malentendido y habló de todas formas. La vulnerabilidad honesta, aunque incómoda, suele abrir puertas que el silencio orgulloso mantiene cerradas.",
      },
    },
  },
  {
    id: "samuel-call",
    era: "Reino unido: Samuel, Saúl, David y Salomón",
    character: "Samuel",
    tierColor: "#e07a5f",
    title: "Habla, que tu siervo oye",
    ref: "1 Samuel 3",
    intro: "Eres Samuel, un niño que sirve en el templo bajo el sacerdote Elí. Una noche, mientras duermes, escuchas una voz que te llama por nombre.",
    scenes: [{
      text: "Corres hacia Elí pensando que te ha llamado, pero él te dice que no fue él, y te manda a dormir. Esto se repite dos veces más.",
      choices: [
        { label: "Seguir respondiendo cada vez que escuchas la voz, aunque no entiendas qué pasa", feedback: "Vuelves a levantarte una tercera vez, dispuesto a obedecer incluso sin comprender del todo la situación.", path: "confidence" },
        { label: "Confiar en el consejo de Elí de responder 'habla, Señor, que tu siervo oye'", feedback: "Cuando la voz te llama una cuarta vez, respondes exactamente como Elí te aconsejó, abriendo la puerta a un mensaje que no esperabas.", path: "struggle" },
      ],
    }],
    ending: "Dios te da un mensaje difícil sobre la casa de Elí, y con el tiempo te conviertes en profeta y juez de Israel, la voz de Dios para toda una nación durante décadas.",
    reflection: "El llamado de Dios a Samuel llegó de noche, en susurros repetidos, y requirió que un niño aprendiera a reconocer una voz que aún no conocía.",
    endings: {
      confidence: {
        ending: "Sigues respondiendo cada vez que escuchas la voz, dispuesto a obedecer incluso sin entender del todo lo que está pasando. Dios te da un mensaje difícil sobre la casa de Elí, y con el tiempo te conviertes en profeta y juez de Israel, la voz de Dios para toda una nación durante décadas.",
        reflection: "Tu versión de Samuel no esperó a entenderlo todo antes de seguir respondiendo. A veces la obediencia llega antes que la comprensión completa, y eso está bien.",
      },
      struggle: {
        ending: "Confías en el consejo de Elí de responder 'habla, Señor, que tu siervo oye', apoyándote en la sabiduría de alguien con más experiencia que tú. Dios te da un mensaje difícil sobre la casa de Elí, y con el tiempo te conviertes en profeta y juez de Israel, la voz de Dios para toda una nación durante décadas.",
        reflection: "Tu versión de Samuel supo apoyarse en el consejo de otro cuando no sabía bien qué hacer. Reconocer que no tenemos todas las respuestas, y pedir ayuda, también es una forma de sabiduría temprana.",
      },
    },
  },
  {
    id: "saul-disobedience",
    era: "Reino unido: Samuel, Saúl, David y Salomón",
    character: "Saúl",
    tierColor: "#e07a5f",
    title: "La orden que no cumpliste",
    ref: "1 Samuel 15",
    intro: "Eres Saúl, primer rey de Israel. Dios te ha dado una orden clara a través del profeta Samuel: destruir por completo todo lo que pertenece a los amalecitas, sin excepción.",
    scenes: [{
      text: "Después de la batalla, decides perdonar al rey Agag y quedarte con lo mejor del ganado, diciéndote a ti mismo que es para ofrecer sacrificios a Dios.",
      choices: [
        { label: "Justificar tu decisión como una forma aceptable de adorar a Dios", feedback: "Te convences de que guardar lo mejor del ganado 'para sacrificarlo al Señor' es una excusa razonable para desviarte de la orden exacta.", path: "confidence" },
        { label: "Sentir una punzada de duda sobre si esto realmente cumple lo que Dios pidió", feedback: "Una parte de ti sabe que esto no es exactamente lo que se te ordenó, pero decides seguir adelante de todas formas.", path: "struggle" },
      ],
    }],
    ending: "Samuel te confronta: 'el obedecer es mejor que los sacrificios.' Por esta desobediencia parcial, Dios rechaza tu reinado, y el trono pasará a otra familia.",
    reflection: "Saúl no desobedeció por completo; desobedeció solo en parte, y descubrió que la obediencia a medias sigue siendo desobediencia.",
    endings: {
      confidence: {
        ending: "Te convences por completo de que guardar lo mejor del ganado 'para sacrificarlo al Señor' es una excusa razonable, sin que te quede ninguna duda al respecto. Samuel te confronta: 'el obedecer es mejor que los sacrificios.' Por esta desobediencia parcial, Dios rechaza tu reinado, y el trono pasará a otra familia.",
        reflection: "Tu versión de Saúl se convenció tan bien a sí mismo que ni siquiera sintió el conflicto de estar desviándose de la orden. La justificación que no deja espacio para la duda es, a veces, la más peligrosa.",
      },
      struggle: {
        ending: "Sientes una punzada de duda real sobre si esto cumple lo que Dios pidió, sabiendo en el fondo que no es exactamente lo que se te ordenó — pero decides seguir adelante de todas formas. Samuel te confronta: 'el obedecer es mejor que los sacrificios.' Por esta desobediencia parcial, Dios rechaza tu reinado, y el trono pasará a otra familia.",
        reflection: "Tu versión de Saúl sí sintió la duda antes de desobedecer, y la ignoró igual. Sentir que algo no está del todo bien y actuar de todas formas no es inocencia: es una elección.",
      },
    },
  },
  {
    id: "jonathan",
    era: "Reino unido: Samuel, Saúl, David y Salomón",
    character: "Jonatán",
    tierColor: "#e07a5f",
    title: "Amistad por encima del trono",
    ref: "1 Samuel 18-20",
    intro: "Eres Jonatán, hijo del rey Saúl y heredero legítimo al trono de Israel. Tu padre ha comenzado a ver a tu amigo David, ese joven pastor que venció a Goliat, como una amenaza mortal.",
    scenes: [{
      text: "Tu padre te ordena directamente que hagan matar a David. Tienes que elegir entre la lealtad a tu padre el rey, o la lealtad a tu amigo, quien sabes que Dios ha escogido para ser el próximo rey en tu lugar.",
      choices: [
        { label: "Advertir a David del peligro y ayudarlo a escapar, arriesgando la ira de tu padre", feedback: "Le avisas a David en secreto, en el campo, con un pacto de amistad que pones por encima de tu propio derecho al trono.", path: "confidence" },
        { label: "Sentir el conflicto entre la lealtad familiar y hacer lo correcto", feedback: "Amas a tu padre, pero reconoces que lo que está haciendo es injusto, y decides actuar según lo que sabes que es correcto.", path: "struggle" },
      ],
    }],
    ending: "Jonatán protege a David en más de una ocasión, renunciando en el proceso a su propio reclamo al trono, con las palabras: 'tú reinarás sobre Israel, y yo seré segundo después de ti.'",
    reflection: "Jonatán renunció voluntariamente a lo que por derecho le correspondía, por amistad genuina y por reconocer el propósito de Dios en otra persona.",
    endings: {
      confidence: {
        ending: "Adviertes a David del peligro y lo ayudas a escapar sin dudarlo, arriesgando abiertamente la ira de tu padre. Jonatán protege a David en más de una ocasión, renunciando en el proceso a su propio reclamo al trono, con las palabras: 'tú reinarás sobre Israel, y yo seré segundo después de ti.'",
        reflection: "Tu versión de Jonatán actuó con una claridad inmediata sobre qué era lo correcto, sin dejar que el conflicto lo paralizara. A veces la lealtad más genuina se nota en la rapidez con la que elige lo justo.",
      },
      struggle: {
        ending: "Sientes con fuerza el conflicto entre la lealtad familiar y hacer lo correcto, amando a tu padre pero reconociendo que lo que hace es injusto — y decides actuar según lo que sabes correcto de todas formas. Jonatán protege a David en más de una ocasión, renunciando en el proceso a su propio reclamo al trono, con las palabras: 'tú reinarás sobre Israel, y yo seré segundo después de ti.'",
        reflection: "Tu versión de Jonatán no dejó de amar a su padre para hacer lo correcto — sintió el conflicto con toda su fuerza y aun así actuó con integridad.",
      },
    },
  },
  {
    id: "nathan-confronts",
    era: "Reino unido: Samuel, Saúl, David y Salomón",
    character: "Natán",
    tierColor: "#e07a5f",
    title: "Tú eres aquel hombre",
    ref: "2 Samuel 12",
    intro: "Eres Natán, profeta de la corte del rey David. Sabes que David ha tomado a la esposa de Urías y ha ordenado la muerte de este para encubrir su pecado. Nadie se atreve a confrontar al rey.",
    scenes: [{
      text: "Te presentas ante David y le cuentas una historia: un hombre rico con muchas ovejas le roba la única ovejita a un hombre pobre para servírsela a un invitado. David se enfurece contra ese hombre imaginario.",
      choices: [
        { label: "Decirle directamente al rey: 'tú eres aquel hombre'", feedback: "Miras al rey más poderoso del reino a los ojos y le dices la verdad sin rodeos, arriesgando tu propia seguridad.", path: "confidence" },
        { label: "Elegir la parábola para que el propio David reconozca su pecado", feedback: "Usas una historia para que sea el mismo rey quien, sin darse cuenta, pronuncie su propia sentencia antes de que le reveles la verdad.", path: "struggle" },
      ],
    }],
    ending: "David reconoce su pecado y se arrepiente profundamente, escribiendo después el Salmo 51. La confrontación de Natán, aunque dolorosa, lleva a una restauración genuina.",
    reflection: "Natán arriesgó su posición para decirle la verdad al hombre más poderoso del reino, mostrando que la fidelidad a Dios a veces exige valentía frente a la autoridad.",
    endings: {
      confidence: {
        ending: "Le dices directamente al rey: 'tú eres aquel hombre', mirándolo a los ojos sin rodeos desde el principio. David reconoce su pecado y se arrepiente profundamente, escribiendo después el Salmo 51. La confrontación de Natán, aunque dolorosa, lleva a una restauración genuina.",
        reflection: "Tu versión de Natán fue directo desde el primer momento, confiando en que la verdad dicha sin rodeos podía alcanzar incluso al rey más poderoso.",
      },
      struggle: {
        ending: "Eliges contar una parábola para que sea el propio David quien, sin darse cuenta, reconozca su pecado antes de revelarle la verdad de frente. David reconoce su pecado y se arrepiente profundamente, escribiendo después el Salmo 51. La confrontación de Natán, aunque dolorosa, lleva a una restauración genuina.",
        reflection: "Tu versión de Natán usó la estrategia y la paciencia para llegar al mismo lugar que la confrontación directa. A veces decir la verdad con sabiduría requiere un camino más largo, pero igual de valiente.",
      },
    },
  },
  {
    id: "solomon-wisdom",
    era: "Reino unido: Samuel, Saúl, David y Salomón",
    character: "Salomón",
    tierColor: "#e07a5f",
    title: "Pedir sabiduría",
    ref: "1 Reyes 3",
    intro: "Eres Salomón, joven rey recién coronado tras la muerte de tu padre David. Dios se te aparece en un sueño en Gabaón y te dice: 'pide lo que quieras que yo te dé.'",
    scenes: [{
      text: "Tienes ante ti la oportunidad de pedir cualquier cosa: riqueza ilimitada, larga vida, la muerte de tus enemigos, o algo completamente distinto.",
      choices: [
        { label: "Pedir un corazón entendido para gobernar y discernir entre el bien y el mal", feedback: "Le dices a Dios: 'da a tu siervo corazón entendido para juzgar a tu pueblo, y para discernir entre lo bueno y lo malo.'", path: "confidence" },
        { label: "Reconocer primero tu propia inexperiencia antes de pedir algo", feedback: "Admites ante Dios: 'yo soy joven, y no sé cómo entrar ni salir', una honestidad que precede a tu petición.", path: "struggle" },
      ],
    }],
    ending: "Dios se agrada tanto de tu petición que te concede no solo sabiduría, sino también riquezas y honra como ningún otro rey ha tenido ni tendrá.",
    reflection: "Salomón pidió lo que necesitaba para servir bien a otros, no lo que quería para sí mismo, y eso marcó la diferencia.",
    endings: {
      confidence: {
        ending: "Le pides a Dios directamente un corazón entendido para gobernar y discernir entre el bien y el mal, sin rodeos: 'da a tu siervo corazón entendido para juzgar a tu pueblo.' Dios se agrada tanto de tu petición que te concede no solo sabiduría, sino también riquezas y honra como ningún otro rey ha tenido ni tendrá.",
        reflection: "Tu versión de Salomón supo exactamente qué pedir y lo pidió sin rodeos. A veces la madurez se nota en saber con claridad qué es lo que realmente se necesita.",
      },
      struggle: {
        ending: "Reconoces primero tu propia inexperiencia ante Dios —'yo soy joven, y no sé cómo entrar ni salir'— antes de hacer tu petición. Dios se agrada tanto de tu petición que te concede no solo sabiduría, sino también riquezas y honra como ningún otro rey ha tenido ni tendrá.",
        reflection: "Tu versión de Salomón empezó por admitir lo que no sabía, y esa honestidad precedió a una petición sabia. Reconocer la propia limitación no es debilidad: a veces es el primer paso hacia pedir lo correcto.",
      },
    },
  },
  {
    id: "queen-of-sheba",
    era: "Reino unido: Samuel, Saúl, David y Salomón",
    character: "La reina de Sabá",
    tierColor: "#e07a5f",
    title: "Venir a comprobarlo con tus propios ojos",
    ref: "1 Reyes 10",
    intro: "Eres la reina de Sabá, gobernante de un reino lejano. Has escuchado historias asombrosas sobre la sabiduría del rey Salomón de Israel, tan extraordinarias que cuesta creerlas.",
    scenes: [{
      text: "Decides emprender un largo y costoso viaje para comprobar con tus propios ojos si los rumores sobre Salomón son ciertos, llevando contigo preguntas difíciles para probarlo.",
      choices: [
        { label: "Hacerle a Salomón todas las preguntas difíciles que traías preparadas", feedback: "Le planteas cada pregunta y acertijo que se te ocurrió, y descubres que no hay ni una sola cosa que él no pueda explicarte.", path: "confidence" },
        { label: "Observar con atención todo lo que lo rodea, no solo escuchar sus palabras", feedback: "Te fijas en su casa, su mesa, sus sirvientes y sus ofrendas, y todo confirma lo que las palabras por sí solas no podían probar del todo.", path: "struggle" },
      ],
    }],
    ending: "Quedas sin aliento y declaras: 'ni aun se me dijo la mitad; tu sabiduría y bienes son mayores que la fama que yo había oído.' Le entregas regalos generosos antes de regresar a tu tierra.",
    reflection: "La reina de Sabá no se conformó con el rumor: viajó para comprobarlo ella misma, y descubrió que la realidad superaba lo que le habían contado.",
    endings: {
      confidence: {
        ending: "Le haces a Salomón todas las preguntas difíciles que traías preparadas, poniéndolo a prueba sin rodeos. Quedas sin aliento y declaras: 'ni aun se me dijo la mitad; tu sabiduría y bienes son mayores que la fama que yo había oído.' Le entregas regalos generosos antes de regresar a tu tierra.",
        reflection: "Tu versión de la reina de Sabá puso a prueba directamente lo que había escuchado, sin conformarse con la reputación. A veces comprobar la verdad exige hacer las preguntas incómodas en voz alta.",
      },
      struggle: {
        ending: "Observas con atención todo lo que rodea a Salomón, no solo sus palabras, fijándote en su casa, su mesa, sus sirvientes y sus ofrendas. Quedas sin aliento y declaras: 'ni aun se me dijo la mitad; tu sabiduría y bienes son mayores que la fama que yo había oído.' Le entregas regalos generosos antes de regresar a tu tierra.",
        reflection: "Tu versión de la reina de Sabá prestó atención a los detalles que las palabras por sí solas no podían probar. A veces la evidencia más convincente no está en lo que se dice, sino en cómo se vive.",
      },
    },
  },

  // ---- Era: Reinos divididos (nuevos) ----
  {
    id: "elijah-carmel",
    era: "Reinos divididos y sus profetas",
    character: "Elías",
    tierColor: "#ff6b6b",
    title: "El fuego en el Carmelo",
    ref: "1 Reyes 18",
    intro: "Eres Elías, el único profeta de Dios que se atreve a enfrentar públicamente a los 450 profetas de Baal, frente a todo Israel, en el monte Carmelo.",
    scenes: [{
      text: "Propones una prueba: cada bando prepara un altar con un sacrificio, sin encender el fuego, y el Dios que responda con fuego del cielo será reconocido como el verdadero.",
      choices: [
        { label: "Burlarte con humor de los profetas de Baal mientras gritan sin respuesta", feedback: "Les dices que griten más fuerte, que tal vez su dios está meditando, o de viaje, o dormido — mientras ellos claman en vano toda la mañana.", path: "confidence" },
        { label: "Empapar tu propio altar con agua tres veces antes de orar, para que no haya duda del milagro", feedback: "Haces que llenen de agua las zanjas alrededor de tu altar, eliminando cualquier posibilidad de trampa antes de clamar a Dios.", path: "struggle" },
      ],
    }],
    ending: "Oras una sola vez, con calma, y el fuego de Dios cae del cielo, consumiendo el sacrificio, la leña, las piedras y hasta el agua. Todo el pueblo cae rostro en tierra, exclamando: '¡el Señor es Dios!'",
    reflection: "Elías no ganó ese día por gritar más fuerte, sino por la certeza tranquila de a quién servía.",
    endings: {
      confidence: {
        ending: "Te burlas con humor de los profetas de Baal mientras gritan sin respuesta, sin dudar un segundo de cuál es el verdadero Dios. Oras una sola vez, con calma, y el fuego de Dios cae del cielo, consumiendo el sacrificio, la leña, las piedras y hasta el agua. Todo el pueblo cae rostro en tierra, exclamando: '¡el Señor es Dios!'",
        reflection: "Tu versión de Elías se burló sin miedo de los falsos dioses, con una seguridad que no necesitaba fingir. La fe verdadera a veces se atreve incluso a reírse de lo que otros temen.",
      },
      struggle: {
        ending: "Empapas tu propio altar con agua tres veces antes de orar, eliminando toda duda posible sobre el milagro, incluso a costa de hacer la prueba más difícil para ti mismo. Oras una sola vez, con calma, y el fuego de Dios cae del cielo, consumiendo el sacrificio, la leña, las piedras y hasta el agua. Todo el pueblo cae rostro en tierra, exclamando: '¡el Señor es Dios!'",
        reflection: "Tu versión de Elías quiso que no quedara ni la más mínima sombra de duda, dificultándose la prueba a propósito. A veces la fe más fuerte no teme hacer el desafío más difícil para sí misma.",
      },
    },
  },
  {
    id: "elijah-juniper",
    era: "Reinos divididos y sus profetas",
    character: "Elías",
    tierColor: "#ff6b6b",
    title: "El susurro después de la tormenta",
    ref: "1 Reyes 19",
    intro: "Eres Elías, justo después de tu gran victoria sobre los profetas de Baal en el Carmelo. La reina Jezabel jura matarte, y huyes al desierto, agotado y profundamente desanimado.",
    scenes: [{
      text: "Te sientas bajo un enebro y le pides a Dios que te quite la vida: 'basta ya, Señor, quítame la vida.' Un ángel te toca y te da de comer, y luego caminas 40 días hasta el monte Horeb.",
      choices: [
        { label: "Descansar y comer lo que el ángel provee, sin exigirte seguir de inmediato", feedback: "Aceptas el descanso y la comida que Dios provee antes de exigirte a ti mismo continuar, reconociendo tu propio agotamiento.", path: "confidence" },
        { label: "Esperar la presencia de Dios, no en el viento fuerte ni en el terremoto, sino en otra parte", feedback: "En la cueva del monte, sientes pasar un viento huracanado, un terremoto y un fuego, pero Dios no está en ninguno de ellos, sino en un silbo apacible y delicado.", path: "struggle" },
      ],
    }],
    ending: "En ese silencio, Dios te pregunta: '¿qué haces aquí, Elías?', y te da una nueva misión, además de asegurarte que no estás tan solo como creías: hay siete mil que no han doblado la rodilla ante Baal.",
    reflection: "Incluso después de una gran victoria espiritual, el agotamiento y el desánimo pueden llegar — y Dios respondió primero con descanso, y luego con un susurro, no con más espectáculo.",
    endings: {
      confidence: {
        ending: "Aceptas el descanso y la comida que el ángel provee, sin exigirte seguir de inmediato, reconociendo tu propio agotamiento sin culpa. En ese silencio, Dios te pregunta: '¿qué haces aquí, Elías?', y te da una nueva misión, además de asegurarte que no estás tan solo como creías: hay siete mil que no han doblado la rodilla ante Baal.",
        reflection: "Tu versión de Elías se permitió descansar sin sentir que eso era una falla espiritual. A veces la obediencia empieza por aceptar lo que el cuerpo necesita antes de seguir caminando.",
      },
      struggle: {
        ending: "Esperas la presencia de Dios con atención, notando que no está en el viento huracanado, ni en el terremoto, ni en el fuego, sino en un silbo apacible y delicado. En ese silencio, Dios te pregunta: '¿qué haces aquí, Elías?', y te da una nueva misión, además de asegurarte que no estás tan solo como creías: hay siete mil que no han doblado la rodilla ante Baal.",
        reflection: "Tu versión de Elías aprendió a reconocer a Dios no en lo espectacular, sino en lo silencioso. A veces buscamos una señal grande cuando la respuesta llega en un susurro.",
      },
    },
  },
  {
    id: "widow-zarephath",
    era: "Reinos divididos y sus profetas",
    character: "La viuda de Sarepta",
    tierColor: "#ff6b6b",
    title: "La última harina",
    ref: "1 Reyes 17",
    intro: "Eres una viuda extranjera en Sarepta, en medio de una sequía devastadora, a punto de preparar la última comida para ti y tu hijo antes de esperar la muerte por hambre.",
    scenes: [{
      text: "Un extraño profeta israelita, Elías, te pide que primero le prepares un pan a él, antes de cocinar para ti y tu hijo, prometiendo que la harina y el aceite no se acabarán.",
      choices: [
        { label: "Confiar en la palabra de un extranjero y compartir lo último que tienes", feedback: "Decides darle a Elías lo poco que te queda, confiando en una promesa que no tenías ninguna razón lógica para creer.", path: "confidence" },
        { label: "Sentir el temor de quedarte sin nada si la promesa no se cumple", feedback: "El miedo de arriesgar la última comida de tu hijo es real, pero algo en las palabras del profeta te convence de intentarlo.", path: "struggle" },
      ],
    }],
    ending: "La harina y el aceite no se acaban durante toda la sequía, tal como se prometió. Más tarde, cuando tu hijo muere, Elías ora y Dios lo resucita, confirmando aún más que este es un verdadero profeta de Dios.",
    reflection: "La viuda dio lo último que tenía antes de asegurarse de tener más, y descubrió que la provisión de Dios no se acaba cuando se comparte con fe.",
    endings: {
      confidence: {
        ending: "Confías en la palabra de un extranjero y compartes lo último que tienes sin más vacilación, creyendo una promesa que no tenías ninguna razón lógica para creer. La harina y el aceite no se acaban durante toda la sequía, tal como se prometió. Más tarde, cuando tu hijo muere, Elías ora y Dios lo resucita, confirmando aún más que este es un verdadero profeta de Dios.",
        reflection: "Tu versión de la viuda de Sarepta confió de inmediato en una promesa imposible de comprobar. A veces la fe más radical no tiene tiempo de dudar antes de actuar.",
      },
      struggle: {
        ending: "Sientes el miedo real de quedarte sin nada si la promesa no se cumple, pero algo en las palabras del profeta te convence de intentarlo de todas formas. La harina y el aceite no se acaban durante toda la sequía, tal como se prometió. Más tarde, cuando tu hijo muere, Elías ora y Dios lo resucita, confirmando aún más que este es un verdadero profeta de Dios.",
        reflection: "Tu versión de la viuda de Sarepta sintió el miedo real de arriesgar lo último que tenía, y confió de todas formas. La fe no siempre llega sin miedo: a veces llega con el miedo intacto y un paso adelante de todos modos.",
      },
    },
  },
  {
    id: "elisha-double",
    era: "Reinos divididos y sus profetas",
    character: "Eliseo",
    tierColor: "#ff6b6b",
    title: "Pedir una doble porción",
    ref: "2 Reyes 2",
    intro: "Eres Eliseo, discípulo del profeta Elías, sabiendo que tu maestro está por ser llevado al cielo. Él te pregunta qué quieres que haga por ti antes de partir.",
    scenes: [{
      text: "Tienes la oportunidad de pedir cualquier cosa a tu maestro antes de que desaparezca para siempre de tu vista.",
      choices: [
        { label: "Pedir una doble porción de su espíritu, como corresponde al heredero principal", feedback: "Le dices: 'una doble porción de tu espíritu sea sobre mí', pidiendo no comodidad ni riqueza, sino la capacidad de continuar su misión.", path: "confidence" },
        { label: "Negarte a dejar a tu maestro, siguiéndolo de ciudad en ciudad hasta el final", feedback: "Te niegas a separarte de Elías en cada etapa del camino, decidido a estar presente hasta el último momento posible.", path: "struggle" },
      ],
    }],
    ending: "Ves a Elías subir al cielo en un carro y caballos de fuego, y su manto cae sobre ti. Tomas el manto y golpeas las aguas del Jordán, que se dividen, confirmando que la doble porción te fue concedida.",
    reflection: "Eliseo pidió no comodidad, sino la capacidad de continuar un llamado más grande que él mismo.",
    endings: {
      confidence: {
        ending: "Le pides directamente una doble porción de su espíritu, como corresponde al heredero principal, sin rodeos sobre lo que realmente necesitas. Ves a Elías subir al cielo en un carro y caballos de fuego, y su manto cae sobre ti. Tomas el manto y golpeas las aguas del Jordán, que se dividen, confirmando que la doble porción te fue concedida.",
        reflection: "Tu versión de Eliseo supo pedir exactamente lo que necesitaba para continuar el llamado, sin conformarse con menos. A veces la claridad en lo que se pide revela la seriedad de lo que se busca.",
      },
      struggle: {
        ending: "Te niegas a dejar a tu maestro, siguiéndolo de ciudad en ciudad hasta el final, decidido a estar presente pase lo que pase. Ves a Elías subir al cielo en un carro y caballos de fuego, y su manto cae sobre ti. Tomas el manto y golpeas las aguas del Jordán, que se dividen, confirmando que la doble porción te fue concedida.",
        reflection: "Tu versión de Eliseo mostró su compromiso quedándose presente hasta el último instante posible. A veces la fidelidad se demuestra simplemente por no irse cuando sería más fácil hacerlo.",
      },
    },
  },
  {
    id: "naaman",
    era: "Reinos divididos y sus profetas",
    character: "Naamán",
    tierColor: "#ff6b6b",
    title: "Sumergirse siete veces",
    ref: "2 Reyes 5",
    intro: "Eres Naamán, general del ejército sirio, un hombre poderoso y respetado, pero que padece de lepra. Una joven esclava israelita en tu casa menciona a un profeta en Samaria que podría sanarte.",
    scenes: [{
      text: "Llegas hasta la casa de Eliseo esperando un ritual impresionante, pero el profeta ni siquiera sale a recibirte: solo te manda un mensaje para que te sumerjas siete veces en el río Jordán.",
      choices: [
        { label: "Enfurecerte al principio por lo poco impresionante de la instrucción", feedback: "Te sientes insultado: '¿no son mejores los ríos de Damasco?', y estás a punto de irte furioso sin obedecer.", path: "confidence" },
        { label: "Escuchar a tus siervos, que te convencen de intentarlo de todas formas", feedback: "Tus propios sirvientes te razonan: 'si el profeta te mandara alguna gran cosa... ¿no lo harías?' y decides intentarlo, aunque parezca demasiado simple.", path: "struggle" },
      ],
    }],
    ending: "Te sumerges siete veces en el Jordán, y tu piel queda limpia 'como la de un niño'. Regresas a agradecer a Eliseo, declarando: 'no hay Dios en toda la tierra, sino en Israel.'",
    reflection: "Naamán casi pierde su sanidad por esperar algo más impresionante que una instrucción simple y humilde.",
    endings: {
      confidence: {
        ending: "Te enfureces al principio por lo poco impresionante de la instrucción, a punto de irte furioso sin obedecer — pero terminas sumergiéndote las siete veces de todos modos. Te sumerges siete veces en el Jordán, y tu piel queda limpia 'como la de un niño'. Regresas a agradecer a Eliseo, declarando: 'no hay Dios en toda la tierra, sino en Israel.'",
        reflection: "Tu versión de Naamán casi dejó que el orgullo le costara la sanidad. La instrucción más simple a veces es la más difícil de aceptar para quien está acostumbrado a lo impresionante.",
      },
      struggle: {
        ending: "Escuchas a tus siervos, que te convencen de intentarlo de todas formas aunque la instrucción te pareciera demasiado simple. Te sumerges siete veces en el Jordán, y tu piel queda limpia 'como la de un niño'. Regresas a agradecer a Eliseo, declarando: 'no hay Dios en toda la tierra, sino en Israel.'",
        reflection: "Tu versión de Naamán tuvo la humildad de escuchar a quienes tenían menos poder que él. A veces la sabiduría que más necesitamos viene de alguien que no esperábamos que nos corrigiera.",
      },
    },
  },
  {
    id: "gehazi",
    era: "Reinos divididos y sus profetas",
    character: "Giezi",
    tierColor: "#ff6b6b",
    title: "La codicia secreta",
    ref: "2 Reyes 5",
    intro: "Eres Giezi, siervo del profeta Eliseo. Acabas de ver cómo tu maestro rechazó todos los regalos que Naamán, el general sanado, le ofrecía en agradecimiento.",
    scenes: [{
      text: "Piensas que Eliseo fue demasiado generoso al no aceptar nada de Naamán, y decides correr tras él en secreto para pedir algo para ti mismo, sin que tu maestro se entere.",
      choices: [
        { label: "Correr tras Naamán e inventar una mentira para conseguir plata y ropa", feedback: "Le mientes a Naamán, diciendo que Eliseo cambió de opinión y necesita recursos para unos jóvenes profetas, y guardas todo en secreto.", path: "confidence" },
        { label: "Sentir que esto podría no estar bien, pero seguir adelante de todas formas", feedback: "Una parte de ti sabe que actuar a espaldas de tu maestro no es correcto, pero la codicia por lo que rechazaste ver desperdiciado pesa más.", path: "struggle" },
      ],
    }],
    ending: "Eliseo, que conoce lo sucedido incluso sin haber estado presente, te confronta. Por tu codicia y tu engaño, la lepra que dejó a Naamán se pega a ti y a tu descendencia para siempre.",
    reflection: "Giezi quiso quedarse en secreto con lo que su maestro había rechazado por principio, descubriendo que nada permanece verdaderamente oculto.",
    endings: {
      confidence: {
        ending: "Corres tras Naamán e inventas una mentira sin dudarlo, diciendo que Eliseo cambió de opinión y necesita recursos, guardando todo en secreto. Eliseo, que conoce lo sucedido incluso sin haber estado presente, te confronta. Por tu codicia y tu engaño, la lepra que dejó a Naamán se pega a ti y a tu descendencia para siempre.",
        reflection: "Tu versión de Giezi mintió sin que la conciencia lo detuviera un instante. Cuando la codicia actúa sin resistencia, no deja espacio para la reflexión que podría haberla detenido.",
      },
      struggle: {
        ending: "Sientes que esto podría no estar bien, pero sigues adelante de todas formas, dejando que la codicia por lo que viste rechazar pese más que la duda. Eliseo, que conoce lo sucedido incluso sin haber estado presente, te confronta. Por tu codicia y tu engaño, la lepra que dejó a Naamán se pega a ti y a tu descendencia para siempre.",
        reflection: "Tu versión de Giezi sí sintió que algo estaba mal, y lo hizo de todas formas. La conciencia que advierte y es ignorada dos veces no hace el pecado, pero sí lo hace más consciente.",
      },
    },
  },
  {
    id: "naboth",
    era: "Reinos divididos y sus profetas",
    character: "Nabot",
    tierColor: "#ff6b6b",
    title: "La viña que no se vende",
    ref: "1 Reyes 21",
    intro: "Eres Nabot, dueño de una viña junto al palacio del rey Acab en Jezreel, una viña que perteneció a tu familia por generaciones.",
    scenes: [{
      text: "El rey Acab te ofrece comprarla o cambiarla por otra mejor, pero para ti esa tierra no es solo un negocio: es la heredad de tus padres, algo que la ley de Israel protege de generación en generación.",
      choices: [
        { label: "Negarte con firmeza: 'guárdeme el Señor de darte a ti la heredad de mis padres'", feedback: "Rechazas la oferta del rey, sabiendo que aceptar significaría renunciar a algo que no te corresponde vender, aunque el rey mismo lo pida.", path: "confidence" },
        { label: "Sentir la presión de negarle algo directamente al rey de Israel", feedback: "Sabes que negarle algo al rey conlleva riesgo, pero tu convicción sobre la heredad familiar pesa más que el temor a su reacción.", path: "struggle" },
      ],
    }],
    ending: "La reina Jezabel, al ver a su esposo Acab deprimido por la negativa, orquesta falsos testigos que te acusan injustamente, y terminas siendo ejecutado. Dios, sin embargo, envía a Elías a confrontar a Acab por esta gran injusticia.",
    reflection: "Nabot pagó con su vida por sostener un principio sobre la herencia que la ley de Dios protegía, y esa injusticia no pasó inadvertida para Dios.",
    endings: {
      confidence: {
        ending: "Te niegas con total firmeza: 'guárdeme el Señor de darte a ti la heredad de mis padres', sin que la autoridad del rey te haga titubear. La reina Jezabel, al ver a su esposo Acab deprimido por la negativa, orquesta falsos testigos que te acusan injustamente, y terminas siendo ejecutado. Dios, sin embargo, envía a Elías a confrontar a Acab por esta gran injusticia.",
        reflection: "Tu versión de Nabot no tembló ante la autoridad real al defender lo que era justo. A veces la convicción más firme es también la más costosa.",
      },
      struggle: {
        ending: "Sientes la presión real de negarle algo directamente al rey de Israel, sabiendo el riesgo que conlleva, pero tu convicción sobre la heredad familiar pesa más que el temor. La reina Jezabel, al ver a su esposo Acab deprimido por la negativa, orquesta falsos testigos que te acusan injustamente, y terminas siendo ejecutado. Dios, sin embargo, envía a Elías a confrontar a Acab por esta gran injusticia.",
        reflection: "Tu versión de Nabot sintió el peso real del riesgo y sostuvo su convicción de todas formas. El coraje de principios no siempre llega sin miedo — a veces llega con el miedo plenamente sentido.",
      },
    },
  },
  {
    id: "hezekiah",
    era: "Reinos divididos y sus profetas",
    character: "Ezequías",
    tierColor: "#ff6b6b",
    title: "Extender la carta ante Dios",
    ref: "2 Reyes 19",
    intro: "Eres Ezequías, rey de Judá. El poderoso ejército asirio, bajo el rey Senaquerib, rodea Jerusalén, y has recibido una carta llena de amenazas e insultos contra tu Dios.",
    scenes: [{
      text: "Tienes la carta de amenaza en tus manos, con la ciudad completamente rodeada y sin ayuda humana visible en el horizonte.",
      choices: [
        { label: "Subir al templo y extender la carta literalmente delante de Dios en oración", feedback: "Llevas la carta al templo, la extiendes ante el Señor, y oras: 'inclina, Señor, tu oído, y oye; abre, Señor, tus ojos, y mira.'", path: "confidence" },
        { label: "Consultar al profeta Isaías antes de tomar cualquier decisión militar", feedback: "Envías mensajeros a Isaías, buscando una palabra profética antes de actuar solo con tu propio juicio ante la amenaza.", path: "struggle" },
      ],
    }],
    ending: "Esa misma noche, un ángel del Señor hiere al ejército asirio, y Senaquerib se retira derrotado sin haber tocado Jerusalén. La oración de un rey asustado se convirtió en una liberación histórica.",
    reflection: "Ezequías llevó su problema más grande literalmente ante Dios, en lugar de enfrentarlo solo con sus propios recursos.",
    endings: {
      confidence: {
        ending: "Subes al templo y extiendes la carta literalmente delante de Dios en oración, llevando tu problema más grande directamente a él sin intermediarios. Esa misma noche, un ángel del Señor hiere al ejército asirio, y Senaquerib se retira derrotado sin haber tocado Jerusalén. La oración de un rey asustado se convirtió en una liberación histórica.",
        reflection: "Tu versión de Ezequías fue directo a Dios con el problema exacto que lo amenazaba. A veces la oración más efectiva es la más literal y concreta.",
      },
      struggle: {
        ending: "Consultas al profeta Isaías antes de tomar cualquier decisión militar, buscando una palabra profética antes de confiar solo en tu propio juicio. Esa misma noche, un ángel del Señor hiere al ejército asirio, y Senaquerib se retira derrotado sin haber tocado Jerusalén. La oración de un rey asustado se convirtió en una liberación histórica.",
        reflection: "Tu versión de Ezequías buscó confirmación profética antes de actuar en medio de la crisis. Pedir una palabra de alguien más sabio no es debilidad de liderazgo: es prudencia.",
      },
    },
  },
  {
    id: "josiah",
    era: "Reinos divididos y sus profetas",
    character: "Josías",
    tierColor: "#ff6b6b",
    title: "El libro olvidado",
    ref: "2 Reyes 22-23",
    intro: "Eres Josías, quien se convirtió en rey de Judá a los ocho años, en medio de generaciones de idolatría. Durante una reparación del Templo, tus trabajadores encuentran un rollo antiguo casi olvidado.",
    scenes: [{
      text: "Te leen el contenido del rollo, el libro de la Ley, y descubres cuánto se ha alejado tu pueblo de lo que Dios había mandado generaciones atrás. Rasgas tus vestidos en angustia.",
      choices: [
        { label: "Actuar de inmediato para reformar la adoración de todo el reino según lo que leíste", feedback: "Ordenas destruir los altares idólatras, restaurar la celebración de la Pascua, y renovar el pacto del pueblo con Dios frente a todos.", path: "confidence" },
        { label: "Buscar primero una palabra profética antes de actuar sobre lo que encontraste", feedback: "Envías a consultar a la profetisa Hulda antes de actuar, buscando confirmación de que este hallazgo realmente viene de Dios.", path: "struggle" },
      ],
    }],
    ending: "Josías lidera la mayor reforma religiosa en la historia de Judá, restaurando la adoración a Dios que se había perdido durante generaciones, aunque el reino ya estaba encaminado hacia el exilio por los pecados de reyes anteriores.",
    reflection: "Un libro olvidado y redescubierto llevó a un rey joven a liderar el mayor regreso a Dios que su nación había visto en años.",
    endings: {
      confidence: {
        ending: "Actúas de inmediato para reformar la adoración de todo el reino según lo que leíste, ordenando destruir los altares idólatras sin esperar más confirmación. Josías lidera la mayor reforma religiosa en la historia de Judá, restaurando la adoración a Dios que se había perdido durante generaciones, aunque el reino ya estaba encaminado hacia el exilio por los pecados de reyes anteriores.",
        reflection: "Tu versión de Josías actuó con urgencia inmediata frente a lo que descubrió. A veces la respuesta correcta a la verdad recién descubierta es actuar ya, sin esperar más.",
      },
      struggle: {
        ending: "Buscas primero una palabra profética antes de actuar sobre lo que encontraste, enviando a consultar a la profetisa Hulda para confirmar que el hallazgo venía de Dios. Josías lidera la mayor reforma religiosa en la historia de Judá, restaurando la adoración a Dios que se había perdido durante generaciones, aunque el reino ya estaba encaminado hacia el exilio por los pecados de reyes anteriores.",
        reflection: "Tu versión de Josías quiso confirmación antes de actuar sobre algo tan grande. Buscar consejo antes de una reforma masiva no retrasa la obediencia: la hace más firme.",
      },
    },
  },
  {
    id: "jehoshaphat",
    era: "Reinos divididos y sus profetas",
    character: "Josafat",
    tierColor: "#ff6b6b",
    title: "No sabemos qué hacer, pero a ti volvemos los ojos",
    ref: "2 Crónicas 20",
    intro: "Eres Josafat, rey de Judá. Un ejército de varias naciones enemigas se une contra ti, y te informan que ya vienen en camino, mucho más numerosos que tus propias tropas.",
    scenes: [{
      text: "Sientes miedo genuino ante la noticia, y decides convocar a todo el pueblo de Judá a ayunar y buscar a Dios juntos, en lugar de reaccionar solo con estrategia militar.",
      choices: [
        { label: "Orar públicamente: 'no sabemos qué hacer, pero a ti volvemos nuestros ojos'", feedback: "Delante de todo el pueblo reunido, admites tu propia falta de respuestas y diriges la mirada de todos hacia Dios.", path: "confidence" },
        { label: "Poner cantores al frente del ejército para alabar antes de la batalla", feedback: "Sigues la extraña instrucción profética de poner adoradores al frente, cantando alabanzas, en lugar de soldados armados al frente.", path: "struggle" },
      ],
    }],
    ending: "Mientras el pueblo canta y alaba, Dios provoca confusión entre los ejércitos enemigos, que terminan luchando entre sí mismos. Judá ni siquiera tiene que pelear: solo recoger el botín.",
    reflection: "Josafat enfrentó un peligro real admitiendo abiertamente que no tenía la respuesta, y encontró la victoria en la adoración antes que en la estrategia.",
    endings: {
      confidence: {
        ending: "Oras públicamente delante de todo el pueblo: 'no sabemos qué hacer, pero a ti volvemos nuestros ojos', admitiendo tu propia falta de respuestas sin avergonzarte. Mientras el pueblo canta y alaba, Dios provoca confusión entre los ejércitos enemigos, que terminan luchando entre sí mismos. Judá ni siquiera tiene que pelear: solo recoger el botín.",
        reflection: "Tu versión de Josafat admitió en público que no tenía la respuesta, y esa honestidad dirigió a todo un pueblo hacia Dios. A veces liderar bien significa reconocer en voz alta los propios límites.",
      },
      struggle: {
        ending: "Pones cantores al frente del ejército para alabar antes de la batalla, siguiendo una instrucción profética que no tiene ninguna lógica militar convencional. Mientras el pueblo canta y alaba, Dios provoca confusión entre los ejércitos enemigos, que terminan luchando entre sí mismos. Judá ni siquiera tiene que pelear: solo recoger el botín.",
        reflection: "Tu versión de Josafat obedeció una estrategia que no tenía sentido humano, confiando más en la adoración que en la táctica. A veces la obediencia más extraña es la que Dios más usa.",
      },
    },
  },
  {
    id: "athaliah",
    era: "Reinos divididos y sus profetas",
    character: "Joás",
    tierColor: "#ff6b6b",
    title: "El rey niño escondido",
    ref: "2 Reyes 11",
    intro: "Eres Joás. Cuando tenías solo un año, tu abuela, la reina Atalía, mandó matar a toda la familia real para tomar el trono. Tu tía te escondió en el Templo, donde has crecido en secreto durante seis años.",
    scenes: [{
      text: "El sacerdote Joiada ha decidido que es momento de revelarte como el legítimo rey de Judá, organizando en secreto a los guardias del Templo para tu protección.",
      choices: [
        { label: "Confiar en el plan de Joiada, aunque signifique un riesgo enorme para tu vida", feedback: "A los siete años, confías en los adultos que te han protegido en secreto todo este tiempo, y te presentas ante el pueblo como rey.", path: "confidence" },
        { label: "Sentir el peso de una historia que no elegiste, pero que ahora es tuya", feedback: "No pediste nacer en medio de esta lucha por el poder, pero aceptas el papel que te corresponde en el momento en que se te presenta.", path: "struggle" },
      ],
    }],
    ending: "Coronan a Joás como rey, Atalía es depuesta y ejecutada, y el pueblo renueva su pacto con Dios. Joás, guiado por Joiada durante su juventud, restaura el Templo que había caído en abandono.",
    reflection: "Joás sobrevivió y llegó al trono no por su propia fuerza, sino porque otros arriesgaron todo para protegerlo hasta que fue su momento.",
    endings: {
      confidence: {
        ending: "Confías en el plan de Joiada sin que el riesgo enorme para tu vida te haga dudar, presentándote ante el pueblo como rey a los siete años. Coronan a Joás como rey, Atalía es depuesta y ejecutada, y el pueblo renueva su pacto con Dios. Joás, guiado por Joiada durante su juventud, restaura el Templo que había caído en abandono.",
        reflection: "Tu versión de Joás confió en quienes lo habían protegido sin cuestionar el plan en ese momento decisivo. A veces la confianza construida en silencio durante años es la que sostiene el momento más expuesto.",
      },
      struggle: {
        ending: "Sientes el peso real de una historia que no elegiste, pero aceptas el papel que te corresponde en el momento en que se te presenta, sin haberlo pedido. Coronan a Joás como rey, Atalía es depuesta y ejecutada, y el pueblo renueva su pacto con Dios. Joás, guiado por Joiada durante su juventud, restaura el Templo que había caído en abandono.",
        reflection: "Tu versión de Joás no eligió nacer en medio de esa lucha por el poder, pero aceptó el papel de todas formas cuando llegó el momento. No siempre elegimos la historia que nos toca vivir — pero sí podemos elegir cómo la habitamos.",
      },
    },
  },

  // ---- Era: Exilio y regreso (nuevos) ----
  {
    id: "isaiah-call",
    era: "Exilio y regreso",
    character: "Isaías",
    tierColor: "#9b5de5",
    title: "Aquí estoy, envíame a mí",
    ref: "Isaías 6",
    intro: "Eres Isaías. En el año en que murió el rey Uzías, tienes una visión sobrecogedora: el Señor sentado en un trono altísimo, con serafines que claman 'santo, santo, santo'.",
    scenes: [{
      text: "Te sientes profundamente indigno ante esa santidad: '¡Ay de mí! que soy muerto; porque siendo hombre inmundo de labios... han visto mis ojos al Rey.' Un serafín toca tus labios con un carbón encendido del altar.",
      choices: [
        { label: "Responder de inmediato cuando escuchas a Dios preguntar: '¿a quién enviaré?'", feedback: "Sin que nadie te lo pida directamente a ti, respondes: 'heme aquí, envíame a mí', ofreciéndote voluntariamente para una misión que ni siquiera conoces todavía." },
        { label: "Permitir que la purificación del carbón encendido cambie algo en ti primero", feedback: "Sientes que tu culpa es quitada y tu pecado es perdonado antes de sentirte capaz de ofrecerte para cualquier misión." },
      ],
    }],
    ending: "Dios te envía con un mensaje difícil para un pueblo que no querrá escuchar, pero aceptas la misión de todas formas, convirtiéndote en uno de los profetas más citados de toda la Biblia.",
    reflection: "Isaías se ofreció como voluntario antes de conocer los detalles de la misión, confiando en que valía la pena responder al llamado de Dios sin condiciones previas.",
  },
  {
    id: "jeremiah-call",
    era: "Exilio y regreso",
    character: "Jeremías",
    tierColor: "#9b5de5",
    title: "Antes que te formase, te conocí",
    ref: "Jeremías 1",
    intro: "Eres Jeremías, un joven al que Dios llama a ser profeta a las naciones. Tu primera reacción es de duda profunda sobre tu propia capacidad.",
    scenes: [{
      text: "Le dices a Dios: '¡Ah, ah, Señor! ¡He aquí, no sé hablar, porque soy niño!' Sientes que la tarea es demasiado grande para alguien tan joven e inexperto como tú.",
      choices: [
        { label: "Confiar en la respuesta de Dios: 'no digas: soy un niño; porque a todo lo que te envíe irás'", feedback: "Aceptas que la validez del llamado no depende de tu edad ni de tu experiencia, sino de quién te envía." },
        { label: "Sentir que Dios toca tu boca y pone sus palabras en ella, como una confirmación física", feedback: "Sientes la mano de Dios tocar tu boca, y sus palabras: 'he puesto mis palabras en tu boca', te dan una confianza que no tenías antes." },
      ],
    }],
    ending: "Te conviertes en el profeta que anuncia, entre lágrimas, el juicio venidero sobre Jerusalén, ganándote el título de 'el profeta llorón' por su compasión ante un mensaje tan doloroso de entregar.",
    reflection: "Jeremías fue llamado antes de sentirse preparado, y descubrió que el llamado de Dios no espera a que nos sintamos completamente listos.",
  },
  {
    id: "ezekiel-bones",
    era: "Exilio y regreso",
    character: "Ezequiel",
    tierColor: "#9b5de5",
    title: "El valle de los huesos secos",
    ref: "Ezequiel 37",
    intro: "Eres Ezequiel, profeta exiliado en Babilonia junto con tu pueblo. Dios te lleva en una visión a un valle lleno de huesos completamente secos, símbolo de la esperanza perdida de Israel.",
    scenes: [{
      text: "Dios te pregunta: '¿vivirán estos huesos?' Tú respondes: 'Señor Dios, tú lo sabes.' Entonces te ordena profetizar a esos huesos, algo que parece absurdo hacer.",
      choices: [
        { label: "Profetizar a los huesos exactamente como Dios lo indica, sin cuestionarlo", feedback: "Hablas a huesos secos como si pudieran escucharte, y comienzas a oír un ruido: los huesos se juntan, hueso con hueso, ante tus propios ojos." },
        { label: "Sentir el peso simbólico de hablarle esperanza a algo que parece completamente muerto", feedback: "Entiendes que no le hablas solo a huesos literales, sino a la esperanza casi extinta de todo un pueblo exiliado." },
      ],
    }],
    ending: "Los huesos se cubren de tendones, carne y piel, y finalmente el aliento de Dios entra en ellos, formando un ejército inmenso de personas vivas. La visión anuncia la restauración futura de Israel.",
    reflection: "Ezequiel profetizó vida a lo que parecía completamente muerto, un recordatorio de que ninguna situación está más allá de la capacidad restauradora de Dios.",
  },
  {
    id: "fiery-furnace-three",
    era: "Exilio y regreso",
    character: "Sadrac, Mesac y Abed-nego",
    tierColor: "#9b5de5",
    title: "El horno de fuego",
    ref: "Daniel 3",
    intro: "Son ustedes tres, jóvenes judíos exiliados en Babilonia, con altos cargos administrativos. El rey Nabucodonosor ha ordenado que todos se inclinen ante una gigantesca estatua de oro, bajo pena de morir quemados.",
    scenes: [{
      text: "Se niegan a inclinarse, y son llevados ante el rey furioso, quien les da una última oportunidad antes de arrojarlos al horno ardiente.",
      choices: [
        { label: "Declarar: 'nuestro Dios puede librarnos, pero aunque no lo haga, no adoraremos tu estatua'", feedback: "Responden con una fe que no depende del resultado: confían en Dios incluso sin garantía de ser rescatados de las llamas." },
        { label: "Mantenerse firmes juntos, sabiendo que la decisión podría costarles la vida", feedback: "Se sostienen mutuamente en la decisión, sabiendo que enfrentar esto juntos es más fácil que hacerlo solos." },
      ],
    }],
    ending: "Son arrojados al horno calentado siete veces más de lo normal, pero caminan dentro de las llamas junto a una cuarta figura, sin que ni siquiera su ropa huela a humo al salir. Nabucodonosor reconoce el poder del Dios de ellos.",
    reflection: "Su fe no dependía de ser rescatados: estaban dispuestos a confiar en Dios incluso si el fuego los consumía.",
  },
  {
    id: "nebuchadnezzar",
    era: "Exilio y regreso",
    character: "Nabucodonosor",
    tierColor: "#9b5de5",
    title: "Del orgullo a la humildad",
    ref: "Daniel 4",
    intro: "Eres Nabucodonosor, el rey más poderoso de la tierra, mirando desde tu palacio la grandeza de Babilonia que tú mismo construiste.",
    scenes: [{
      text: "Te dices a ti mismo: '¿No es esta la gran Babilonia que yo edifiqué... con la fuerza de mi poder, y para gloria de mi majestad?' En ese instante, una voz del cielo anuncia tu juicio por el orgullo.",
      choices: [
        { label: "Reconocer, después de perder la razón por un tiempo, que el poder viene de Dios", feedback: "Tras vivir como una bestia del campo durante siete años, finalmente levantas los ojos al cielo, y tu entendimiento te es devuelto." },
        { label: "Aprender a atribuir la gloria a Dios en lugar de a ti mismo", feedback: "Declaras: 'ahora yo... alabo, engrandezco y glorifico al Rey del cielo, porque... él puede humillar a los que andan con soberbia.'" },
      ],
    }],
    ending: "Tu razón y tu reino te son restaurados, y terminas reconociendo públicamente que el Dios de Israel es quien verdaderamente gobierna sobre los reinos de los hombres.",
    reflection: "Incluso el rey más poderoso de su época necesitó aprender, de la forma más difícil, que toda grandeza humana depende de Dios.",
  },
  {
    id: "belshazzar",
    era: "Exilio y regreso",
    character: "Belsasar",
    tierColor: "#9b5de5",
    title: "La escritura en la pared",
    ref: "Daniel 5",
    intro: "Eres Belsasar, rey de Babilonia, dando un gran banquete para mil de tus nobles. Para impresionarlos, ordenas traer los vasos sagrados que tu predecesor tomó del Templo de Jerusalén, para beber en ellos.",
    scenes: [{
      text: "En medio de la fiesta, una mano aparece de la nada y escribe palabras misteriosas en la pared del salón. El terror se apodera de ti al instante.",
      choices: [
        { label: "Llamar de inmediato a todos tus sabios, aunque ninguno pueda interpretar la escritura", feedback: "Convocas a astrólogos y adivinos de todo el reino, pero ninguno logra leer ni explicar el mensaje en la pared." },
        { label: "Aceptar finalmente llamar a Daniel, recomendado por la reina madre", feedback: "Mandas llamar a Daniel, un anciano ya retirado de la corte, cuya sabiduría había sido legendaria desde tiempos de Nabucodonosor." },
      ],
    }],
    ending: "Daniel interpreta el mensaje: 'Mene, Mene, Tekel, Uparsin' — tu reino ha sido pesado y hallado falto, y será entregado a los medos y persas. Esa misma noche, Belsasar muere y el reino cae.",
    reflection: "Belsasar usó objetos sagrados para su propia gloria en una fiesta, sin imaginar que esa misma noche sería la última de su reinado.",
  },
  {
    id: "ezra",
    era: "Exilio y regreso",
    character: "Esdras",
    tierColor: "#9b5de5",
    title: "Leer la Ley al pueblo",
    ref: "Nehemías 8",
    intro: "Eres Esdras, sacerdote y escriba, de regreso en Jerusalén después del exilio. El pueblo, reunido como un solo hombre en la plaza, te pide que les leas el libro de la Ley de Moisés.",
    scenes: [{
      text: "Subes a una plataforma de madera construida especialmente para esto, y lees el libro en voz alta desde el amanecer hasta el mediodía, ante hombres, mujeres y todos los que podían entender.",
      choices: [
        { label: "Leer con claridad y explicar el sentido para que el pueblo realmente comprenda", feedback: "Te aseguras de que la lectura no sea solo un ritual vacío, sino algo que el pueblo realmente entienda y pueda aplicar a su vida." },
        { label: "Permitir que el pueblo llore al escuchar cuánto se había alejado de la Ley", feedback: "El pueblo llora al escuchar la Palabra, pero les recuerdas: 'no os entristezcáis, porque el gozo del Señor es vuestra fuerza.'" },
      ],
    }],
    ending: "El pueblo celebra la fiesta de los Tabernáculos con una alegría que no habían experimentado 'desde los días de Josué', renovando su relación con la Palabra de Dios después de generaciones de exilio.",
    reflection: "Esdras entendió que el regreso del exilio no bastaba: el pueblo necesitaba reconectar de verdad con la Palabra de Dios para que ese regreso tuviera sentido.",
  },
  {
    id: "nehemiah-wall",
    era: "Exilio y regreso",
    character: "Nehemías",
    tierColor: "#9b5de5",
    title: "Reconstruir en medio de la oposición",
    ref: "Nehemías 2-6",
    intro: "Eres Nehemías, copero del rey persa, viviendo cómodamente en el palacio, cuando te enteras de que las murallas de Jerusalén siguen en ruinas, décadas después del regreso del exilio.",
    scenes: [{
      text: "Consigues permiso del rey para ir a reconstruir el muro, pero apenas comienzas, Sanbalat y Tobías se burlan de ti y luego amenazan con atacar a los trabajadores.",
      choices: [
        { label: "Organizar a los trabajadores para construir con una mano y sostener un arma con la otra", feedback: "Divides al pueblo en turnos: la mitad trabaja mientras la otra mitad vigila armada, sin detener el trabajo por las amenazas." },
        { label: "Responder a las burlas con una frase simple y sin dejarte distraer del trabajo", feedback: "Cuando te invitan a una reunión sospechosa fuera de la ciudad, respondes: 'yo hago una gran obra, y no puedo ir. ¿Por qué ha de cesar la obra?'" },
      ],
    }],
    ending: "A pesar de la oposición constante, el muro se completa en solo 52 días, un logro tan rápido que hasta los enemigos de Israel reconocen que 'esta obra ha sido hecha por nuestro Dios'.",
    reflection: "Nehemías no dejó que las burlas ni las amenazas lo distrajeran de la tarea que sabía que debía terminar.",
  },
  {
    id: "mordecai",
    era: "Exilio y regreso",
    character: "Mardoqueo",
    tierColor: "#9b5de5",
    title: "Negarse a inclinarse",
    ref: "Ester 3",
    intro: "Eres Mardoqueo, un judío que sirve en la puerta del palacio persa, y primo adoptivo de la reina Ester, aunque nadie en la corte conoce ese parentesco.",
    scenes: [{
      text: "El rey ha ascendido a Amán a la posición más alta del reino, y ha ordenado que todos se inclinen ante él al pasar. Tú te niegas a hacerlo.",
      choices: [
        { label: "Mantenerte firme en tu negativa, aun sabiendo que esto podría traerte consecuencias", feedback: "Día tras día te niegas a inclinarte, mientras los demás oficiales te preguntan por qué desobedeces una orden tan simple." },
        { label: "Confiar en que tus convicciones importan más que evitar un conflicto", feedback: "Sabes que inclinarte ante Amán significaría algo que tu fe no te permite hacer, y decides sostener esa línea a pesar del riesgo." },
      ],
    }],
    ending: "Tu negativa enfurece tanto a Amán que decide no solo vengarse de ti, sino exterminar a todo tu pueblo. Pero esa misma cadena de eventos lleva, más adelante, a la valentía de Ester y a la caída del propio Amán.",
    reflection: "La firmeza de Mardoqueo en un gesto aparentemente pequeño desencadenó una serie de eventos que terminarían salvando a todo su pueblo.",
  },
  {
    id: "cyrus",
    era: "Exilio y regreso",
    character: "Ciro",
    tierColor: "#9b5de5",
    title: "El decreto de libertad",
    ref: "Esdras 1",
    intro: "Eres Ciro, rey de Persia, que acaba de conquistar el imperio babilónico. Entre tus nuevos súbditos hay miles de judíos exiliados que sueñan con regresar a su tierra.",
    scenes: [{
      text: "Sientes, como rey extranjero que ni siquiera conoce plenamente al Dios de Israel, una convicción inusual de permitir que este pueblo cautivo regrese a reconstruir su templo.",
      choices: [
        { label: "Emitir el decreto permitiendo el regreso y la reconstrucción del Templo de Jerusalén", feedback: "Declaras: 'el Señor Dios de los cielos... me ha encargado que le edifique casa en Jerusalén.' Permites que el pueblo regrese con libertad." },
        { label: "Devolver los objetos sagrados del Templo que Babilonia había tomado como botín", feedback: "Ordenas que se devuelvan miles de vasos de oro y plata que habían sido saqueados del Templo generaciones atrás." },
      ],
    }],
    ending: "Miles de judíos regresan a Jerusalén bajo tu decreto, comenzando la reconstrucción del Templo después de setenta años de exilio, cumpliendo una profecía pronunciada mucho antes de que tú nacieras.",
    reflection: "Ciro, un rey de otra nación y otra fe, terminó cumpliendo un propósito de Dios anunciado siglos antes, sin saber que era parte de un plan mucho más grande.",
  },
  {
    id: "zerubbabel",
    era: "Exilio y regreso",
    character: "Zorobabel",
    tierColor: "#9b5de5",
    title: "No con ejército, sino con mi Espíritu",
    ref: "Esdras 3; Zacarías 4",
    intro: "Eres Zorobabel, líder de los judíos que regresaron del exilio, encargado de reconstruir el Templo de Jerusalén sobre las ruinas dejadas por los babilonios.",
    scenes: [{
      text: "Los recursos son escasos, la oposición de los pueblos vecinos es constante, y muchos ancianos que recuerdan el Templo original lloran al ver lo modesto de los nuevos cimientos.",
      choices: [
        { label: "Recibir con esperanza la palabra de Dios a través de Zacarías: 'no con ejército, ni con fuerza, sino con mi Espíritu'", feedback: "Entiendes que la reconstrucción no dependerá de tus propios recursos limitados, sino de la fuerza que Dios provee." },
        { label: "Perseverar poniendo la primera piedra a pesar de las lágrimas de los que recuerdan el pasado", feedback: "Continúas con la obra incluso cuando el contraste con el Templo anterior de Salomón resulta doloroso para muchos que lo vieron." },
      ],
    }],
    ending: "A pesar de retrasos y oposición durante años, el Templo finalmente se completa, y el pueblo celebra su dedicación con alegría, marcando un nuevo comienzo para la adoración en Jerusalén.",
    reflection: "Zorobabel aprendió que los inicios pequeños y modestos no deben despreciarse cuando están sostenidos por el propósito de Dios.",
  },

  // ---- Era: Sabiduría y profetas menores (nuevos) ----
  {
    id: "job-whirlwind",
    era: "Sabiduría, Salmos y profetas menores",
    character: "Job",
    tierColor: "#00f5d4",
    title: "La respuesta desde la tormenta",
    ref: "Job 38-42",
    intro: "Eres Job. Has perdido todo: tus hijos, tu riqueza, tu salud. Tus amigos han pasado capítulos enteros tratando de explicar tu sufrimiento, y tú mismo has exigido una respuesta directa de Dios.",
    scenes: [{
      text: "Finalmente, Dios te responde, no con una explicación de por qué sufriste, sino con una serie de preguntas abrumadoras: '¿Dónde estabas tú cuando yo fundaba la tierra?'",
      choices: [
        { label: "Reconocer los límites de tu propio entendimiento frente a la grandeza de Dios", feedback: "Respondes: 'yo hablaba de lo que no entendía, cosas demasiado maravillosas para mí, que no comprendía.'" },
        { label: "Encontrar paz no en respuestas, sino en la presencia misma de Dios", feedback: "Dices: 'de oídas te había oído; mas ahora mis ojos te ven.' No recibiste explicaciones, pero recibiste un encuentro real." },
      ],
    }],
    ending: "Dios restaura la fortuna de Job al doble de lo que tenía antes, y le da nuevos hijos. Job nunca recibe una explicación completa de su sufrimiento, pero encuentra algo distinto: un encuentro genuino con Dios.",
    reflection: "A veces la respuesta a nuestro sufrimiento no es una explicación clara, sino un encuentro más profundo con quien está por encima de todas nuestras preguntas.",
  },
  {
    id: "hosea",
    era: "Sabiduría, Salmos y profetas menores",
    character: "Oseas",
    tierColor: "#00f5d4",
    title: "Amar a quien te fue infiel",
    ref: "Oseas 1-3",
    intro: "Eres Oseas, profeta de Israel. Dios te ha dado una orden extraña y dolorosa: casarte con Gomer, una mujer que sabes que te será infiel, como un símbolo viviente del amor de Dios por un Israel infiel.",
    scenes: [{
      text: "Después de años de matrimonio, Gomer te abandona y termina siendo vendida como esclava. Dios te pide algo todavía más difícil: ir a buscarla y comprarla de vuelta.",
      choices: [
        { label: "Ir a buscarla y pagar por su libertad, a pesar de todo lo que hizo", feedback: "Pagas quince piezas de plata y cebada por ella, tomándola de vuelta como esposa, en lugar de dejarla en la esclavitud que había elegido." },
        { label: "Sentir el dolor de amar a alguien que te ha traicionado tan profundamente", feedback: "El dolor de la traición es real y profundo, pero decides que el amor de Dios que representas no se rinde ante la infidelidad." },
      ],
    }],
    ending: "Restauras a Gomer como esposa, viviendo un cuadro viviente del amor persistente de Dios por Israel, a pesar de toda su infidelidad hacia él.",
    reflection: "Oseas vivió en carne propia lo que predicaba: un amor que sigue buscando incluso después de la traición más profunda.",
  },
  {
    id: "amos",
    era: "Sabiduría, Salmos y profetas menores",
    character: "Amós",
    tierColor: "#00f5d4",
    title: "Un pastor que confronta a un sacerdote",
    ref: "Amós 7",
    intro: "Eres Amós, un simple pastor de ovejas y cultivador de higos en Tecoa, sin ninguna formación religiosa formal, pero Dios te ha llamado a profetizar contra la injusticia en el próspero reino del norte, Israel.",
    scenes: [{
      text: "El sacerdote oficial Amasías te ordena que dejes de profetizar en Betel y regreses a tu tierra, diciéndote: 'vete... y no profetices más en Betel, porque es santuario del rey.'",
      choices: [
        { label: "Responder con humildad sobre tu origen, pero sin retractarte del mensaje", feedback: "Le explicas: 'no soy profeta, ni soy hijo de profeta, sino que soy boyero... y el Señor me tomó de detrás del ganado.' Pero sigues hablando la palabra que Dios te dio." },
        { label: "Sostener el mensaje de justicia social a pesar de la presión de la autoridad religiosa", feedback: "No retiras tu denuncia sobre cómo se oprime a los pobres y se corrompe la justicia, sin importar quién intente silenciarte." },
      ],
    }],
    ending: "A pesar del intento de Amasías de silenciarte, tu mensaje sobre la justicia y la verdadera adoración a Dios queda registrado para siempre en las Escrituras, superando en permanencia a quienes intentaron callarte.",
    reflection: "Amós no tenía credenciales religiosas formales, pero eso no le impidió hablar la verdad que Dios le había confiado.",
  },
  {
    id: "micah",
    era: "Sabiduría, Salmos y profetas menores",
    character: "Miqueas",
    tierColor: "#00f5d4",
    title: "Lo que el Señor pide de ti",
    ref: "Miqueas 6",
    intro: "Eres Miqueas, profeta de Judá, viendo cómo el pueblo multiplica sacrificios religiosos mientras descuida por completo la justicia hacia los demás.",
    scenes: [{
      text: "El pueblo se pregunta qué más podría ofrecer a Dios: '¿pediré primogénito por mi rebelión, o el fruto de mis entrañas?' Tienes la oportunidad de responder esa pregunta con claridad.",
      choices: [
        { label: "Declarar la respuesta central: 'hacer justicia, amar misericordia, y humillarte ante tu Dios'", feedback: "Resumes en una sola frase lo que generaciones de sacrificios rituales no habían logrado comunicar: la verdadera adoración se vive en la justicia diaria." },
        { label: "Anunciar también la esperanza de un futuro gobernante que vendría de Belén", feedback: "Profetizas que de Belén Efrata, una ciudad pequeña, saldría el que sería 'Señor en Israel', una promesa que apuntaba mucho más allá de tu propio tiempo." },
      ],
    }],
    ending: "Tu mensaje sobre la justicia práctica, más que el ritual vacío, queda como uno de los resúmenes más citados de lo que Dios realmente pide de su pueblo.",
    reflection: "Miqueas redujo la religión compleja de su época a algo increíblemente concreto: justicia, misericordia y humildad, vividas todos los días.",
  },
  {
    id: "habakkuk",
    era: "Sabiduría, Salmos y profetas menores",
    character: "Habacuc",
    tierColor: "#00f5d4",
    title: "Esperar en la atalaya",
    ref: "Habacuc 1-3",
    intro: "Eres Habacuc, profeta angustiado por la violencia e injusticia que ves a tu alrededor, sin entender por qué Dios parece guardar silencio ante tanto mal.",
    scenes: [{
      text: "Después de cuestionar a Dios directamente sobre la injusticia, decides subir a tu torre de vigilancia: 'sobre mi guarda estaré... y velaré para ver lo que se me dirá.'",
      choices: [
        { label: "Esperar pacientemente una respuesta, en lugar de exigirla de inmediato", feedback: "Te posicionas deliberadamente en un lugar de espera activa, decidido a escuchar en lugar de solo reclamar." },
        { label: "Aceptar la respuesta de Dios aunque no sea la que esperabas", feedback: "Dios te responde que el justo vivirá por su fe, y que el juicio llegará a su tiempo, aunque no en el momento que tú hubieras elegido." },
      ],
    }],
    ending: "Terminas tu libro con uno de los himnos de confianza más profundos de la Biblia: 'aunque la higuera no florezca... con todo, yo me alegraré en el Señor.'",
    reflection: "Habacuc no recibió todas las respuestas que buscaba, pero aprendió a confiar incluso antes de ver el resultado final.",
  },
  {
    id: "zephaniah",
    era: "Sabiduría, Salmos y profetas menores",
    character: "Sofonías",
    tierColor: "#00f5d4",
    title: "El día del Señor se acerca",
    ref: "Sofonías 1-3",
    intro: "Eres Sofonías, descendiente de la realeza de Judá, profetizando en una época de idolatría generalizada, advirtiendo sobre un juicio venidero que llamas 'el día del Señor'.",
    scenes: [{
      text: "Tu mensaje inicial es duro y directo, anunciando juicio sobre la complacencia espiritual de tu pueblo, que se ha acomodado sin buscar realmente a Dios.",
      choices: [
        { label: "Anunciar el juicio con toda claridad, sin suavizar el mensaje por popularidad", feedback: "No temes advertir sobre las consecuencias de la indiferencia espiritual, aunque el mensaje no sea bienvenido por nadie." },
        { label: "Terminar tu profecía con una nota de esperanza y restauración, no solo de juicio", feedback: "A pesar de la dureza del mensaje inicial, cierras anunciando que Dios se gozará por su pueblo 'con cantares', prometiendo restauración después del juicio." },
      ],
    }],
    ending: "Tu libro corto concluye con una de las promesas más tiernas de los profetas menores: Dios mismo se regocijará sobre su pueblo con alegría, después de haber tratado con toda seriedad la necesidad de un cambio real.",
    reflection: "Sofonías mostró que la advertencia más seria y la esperanza más tierna pueden venir del mismo corazón de Dios.",
  },];

const EXPERIENCES_EN = [
  {
    id: "noah",
    era: "Origins: Creation and the first descendants",
    character: "Noah",
    tierColor: "#4caf7d",
    title: "The Flood",
    ref: "Genesis 6–9",
    intro: "You are Noah, a righteous man in the middle of a corrupt generation. God has told you a flood is going to destroy the earth, and has given you precise instructions to build an enormous ark: 300 cubits long, 50 wide, 30 high.",
    scenes: [
      {
        text: "You've spent months building under the sun. Your neighbors pass by every day and mock you: 'A boat, in the middle of dry land?' It has never rained like that before.",
        choices: [
          { label: "Keep building exactly as God instructed", feedback: "You decide to trust God's word more than people's opinions. You keep nailing board after board, cubit by cubit, with no shortcuts.", path: "confidence" },
          { label: "Feel the temptation to simplify the design to finish sooner", feedback: "You hesitate for a moment... but remember God was specific for a reason. You go back to the exact measurements, even if it takes longer.", path: "struggle" },
        ],
      },
      {
        text: "The ark is finished. Suddenly, animals of every kind begin arriving on their own, in pairs — and seven of the clean ones — as if something were guiding them. You go in with your family, and God himself shuts the door behind you.",
        choices: [
          { label: "Feel peace, trusting that God shut the door for your protection", feedback: "A strange silence fills the ark. You weren't the one who closed the door: God was. That gives you a calm that doesn't depend on what you see outside.", path: "confidence" },
          { label: "Feel fear hearing the door seal shut, unable to leave", feedback: "The fear is human and real. But as you listen to the rain begin to fall, you understand that same closed door is what's keeping you safe.", path: "struggle" },
        ],
      },
      {
        text: "It rains 40 days and 40 nights. The water covers even the highest mountains. For months you see nothing but water through the ark's only window.",
        choices: [
          { label: "Wait patiently, trusting God's promise", feedback: "You send out a dove, and after some days, it returns with an olive leaf in its beak: the sign that the water is going down.", path: "confidence" },
          { label: "Despair at not seeing land for so long", feedback: "It's exhausting to wait without seeing the end. But you keep trusting, and finally you feel the ark stop moving: it has touched ground, on the mountains of Ararat.", path: "struggle" },
        ],
      },
    ],
    ending: "When the earth dries, you come out of the ark with your family and all the animals. God places a rainbow in the sky as a sign of his covenant: he will never again destroy the earth with a flood.",
    reflection: "Like Noah, sometimes obeying God's specific instructions looks excessive in other people's eyes — but faithfulness in the small, precise details is what holds you up when the storm arrives.",
    endings: {
      confidence: {
        ending: "When the earth dries, you come out of the ark with your family and all the animals. You never doubted the plan for a moment: you built, entered, and waited with unwavering confidence. God places a rainbow in the sky as a sign of his covenant: he will never again destroy the earth with a flood.",
        reflection: "Your version of Noah trusted without wavering. That doesn't make you better than someone who doubts — it's a reminder that steady faith is a real path too, and that God honors sustained obedience even when no one else understands it.",
      },
      struggle: {
        ending: "When the earth dries, you come out of the ark with your family and all the animals. Not every step was easy: there was the temptation to cut corners, fear as the door sealed shut, despair at not seeing land. Even so, you kept obeying, one step at a time. God places a rainbow in the sky as a sign of his covenant: he will never again destroy the earth with a flood.",
        reflection: "Your version of Noah didn't have a flawless faith — it had fear, doubt, exhaustion. And still he finished the ark. Scripture doesn't demand a perfect faith; it asks for a faith that keeps walking even while afraid.",
      },
    },
  },
  {
    id: "abraham-isaac",
    era: "The Patriarchs and their families",
    character: "Abraham",
    tierColor: "#5aa9e6",
    title: "The Hardest Test",
    ref: "Genesis 22",
    intro: "You are Abraham. You waited 25 years for the promised son, and Isaac finally arrived — the boy you love so much. Now God asks you something you cannot understand: take him to Mount Moriah and offer him as a sacrifice.",
    scenes: [
      {
        text: "You get up before dawn, prepare the wood, and set out on a three-day journey with Isaac, without telling anyone the real purpose.",
        choices: [
          { label: "Trust that God will fulfill his promise somehow, even if you don't understand how", feedback: "You remember God promised that a great nation would come from Isaac. You don't know how this will be resolved, but you decide to obey, trusting God's character.", path: "confidence" },
          { label: "Carry the anguish of not understanding the order in silence", feedback: "The road is long and heavy. You don't have all the answers, but you keep walking, one step at a time, toward the mountain.", path: "struggle" },
        ],
      },
      {
        text: "Isaac asks you: 'Father, here is the fire and the wood, but where is the lamb for the sacrifice?'",
        choices: [
          { label: "Answer with faith: 'God will provide the lamb, my son'", feedback: "It's not a dodge: it's a conviction. Even though you don't yet see how, you declare out loud your trust that God will provide.", path: "confidence" },
          { label: "Feel the weight of the question without quite knowing how to answer", feedback: "You swallow hard before answering. Even with a lump in your throat, you tell Isaac that God will provide — and keep walking.", path: "struggle" },
        ],
      },
      {
        text: "You reach the place, build the altar, bind Isaac on the wood, and raise the knife.",
        choices: [
          { label: "Obey to the very last instant, trusting God completely", feedback: "At the exact moment, an angel of the Lord calls out from heaven: 'Abraham, Abraham! Do not lay your hand on the boy.'", path: "confidence" },
          { label: "Waver in that last second, with your heart breaking", feedback: "Your hand trembles. Right then, the angel's voice stops everything: 'Do not lay your hand on the boy.'", path: "struggle" },
        ],
      },
    ],
    ending: "You look up and see a ram caught by its horns in a thicket. You offer it in Isaac's place. You call that place 'the Lord will provide.' God confirms his covenant with you: your descendants will be as numerous as the stars.",
    reflection: "Abraham's obedience wasn't blind: it was trust built over years of knowing God's character. The hardest test revealed that God provides even when the road seems to have no way out.",
    endings: {
      confidence: {
        ending: "You look up and see a ram caught by its horns in a thicket. You never let go of your trust that God would provide, not even with the knife in hand. You offer it in Isaac's place. You call that place 'the Lord will provide.' God confirms his covenant with you: your descendants will be as numerous as the stars.",
        reflection: "Your version of Abraham held onto trust from start to finish. That kind of faith isn't built overnight — it's shaped over years of knowing God's character before the hardest test arrives.",
      },
      struggle: {
        ending: "You look up and see a ram caught by its horns in a thicket. The road was full of silent anguish and a final second of wavering with your heart breaking — but you obeyed to the end. You offer it in Isaac's place. You call that place 'the Lord will provide.' God confirms his covenant with you: your descendants will be as numerous as the stars.",
        reflection: "Your version of Abraham obeyed with a trembling heart, not without one. The obedience that costs the most isn't the kind that feels easy — it's the kind that holds even when everything in you wants to stop.",
      },
    },
  },
  {
    id: "moses-red-sea",
    era: "Exodus and the wilderness",
    character: "Moses",
    tierColor: "#f2b134",
    title: "The Red Sea",
    ref: "Exodus 14",
    intro: "You are Moses. You've just led the people of Israel out of Egypt after the ten plagues. But Pharaoh changed his mind: his army, with 600 war chariots, is coming after you. Ahead of you is the Red Sea. Behind you, the most powerful army on earth.",
    scenes: [
      {
        text: "The people scream at you, terrified: 'Were there no graves in Egypt, that you brought us to die in the desert?' Panic spreads quickly among thousands of people.",
        choices: [
          { label: "Answer calmly: 'Do not be afraid; the Lord will fight for you'", feedback: "You raise your voice over the chaos: 'Stand firm, and see the salvation the Lord will give you today.' You have no human plan, but you have a promise.", path: "confidence" },
          { label: "Feel the weight of the people's fear yourself before responding", feedback: "For a moment, the fear touches you too. But you cry out to God, and a certainty greater than the fear breaks through in your chest.", path: "struggle" },
        ],
      },
      {
        text: "God tells you: 'Stretch out your hand over the sea.' A pillar of cloud and fire moves to stand between Israel and the Egyptian army.",
        choices: [
          { label: "Stretch out your staff with immediate obedience", feedback: "You raise your staff over the sea. A strong east wind blows all night, and the waters begin to part before your eyes.", path: "confidence" },
          { label: "Hesitate for a moment at how impossible the act seems", feedback: "It's a gesture with no human logic: raising a staff at a sea. Even so, you obey, and the sea itself responds.", path: "struggle" },
        ],
      },
      {
        text: "The people walk on dry ground, with walls of water on both sides. The Egyptian army follows them into the open sea.",
        choices: [
          { label: "Stretch out your hand again when God tells you to, so the sea returns", feedback: "When the last Israelite crosses, you stretch out your hand once more. The sea returns to its place over the army that was chasing them.", path: "confidence" },
          { label: "Watch in awe as they cross, not yet knowing how it will end", feedback: "You watch the water held up like invisible walls and can't help the awe you feel. When everyone has crossed, you obey God's final instruction.", path: "struggle" },
        ],
      },
    ],
    ending: "The sea returns to its place and covers the entire Egyptian army. Israel sees God's salvation that day. Miriam takes a tambourine and all the women sing and dance for joy on the shore.",
    reflection: "Caught between the people's fear and the approaching army, Moses had no human way out — only the obedience of stretching out his hand when God asked. Sometimes deliverance comes at the exact point where you've run out of your own options.",
    endings: {
      confidence: {
        ending: "The sea returns to its place and covers the entire Egyptian army. You spoke calmly to the terrified people and stretched out the staff without hesitating when God told you to. Israel sees God's salvation that day. Miriam takes a tambourine and all the women sing and dance for joy on the shore.",
        reflection: "Your version of Moses led with a calm that wasn't indifference, but certainty in God's promise in the middle of the panic of thousands of terrified people.",
      },
      struggle: {
        ending: "The sea returns to its place and covers the entire Egyptian army. The people's fear touched you too, and you hesitated at the impossibility of raising a staff at a sea — but you obeyed anyway. Israel sees God's salvation that day. Miriam takes a tambourine and all the women sing and dance for joy on the shore.",
        reflection: "Your version of Moses wasn't immune to the fear of the people he led. Leading in faith doesn't mean not feeling the weight of the moment — it means obeying even while feeling it.",
      },
    },
  },
  {
    id: "david-goliath",
    era: "The united kingdom: Samuel, Saul, David, and Solomon",
    character: "David",
    tierColor: "#e07a5f",
    title: "David and Goliath",
    ref: "1 Samuel 17",
    intro: "You are David, a young shepherd who has come to bring food to your brothers on the battlefield. The armies of Israel and the Philistines stand facing each other, frozen, because every morning the giant Goliath — nearly 9 feet tall — comes out to challenge anyone who dares face him.",
    scenes: [
      {
        text: "You hear Goliath shout his insults against the God of Israel for the fortieth time. No one in the army dares respond. You feel something the seasoned soldiers don't seem to feel.",
        choices: [
          { label: "Feel indignant: 'Who is this uncircumcised Philistine to defy the living God?'", feedback: "It's not arrogance: you're seeing the problem from a different angle. It isn't Israel against Goliath; it's Goliath against the living God.", path: "confidence" },
          { label: "Feel afraid seeing the giant, but decide to speak up anyway", feedback: "The fear is real — Goliath is imposing — but you decide fear won't have the final word. You go to speak with King Saul.", path: "struggle" },
        ],
      },
      {
        text: "King Saul offers you his own armor: a bronze helmet, chain mail, a sword. You put it on, take a few steps... and can barely move.",
        choices: [
          { label: "Take off the armor and trust what you already know: your sling", feedback: "'I cannot walk in this, for I have not tested it,' you tell the king. You take off the borrowed armor and pick up your staff, your sling, and five smooth stones from the stream.", path: "confidence" },
          { label: "Worry whether refusing the king's armor is disrespectful", feedback: "For a moment you worry about what Saul will think. But you know fighting with tools you don't know how to use would be more dangerous than trusting what's yours.", path: "struggle" },
        ],
      },
      {
        text: "Goliath sees you approaching and mocks you: you're just a boy with a staff. He advances toward you armed with a sword, a spear, and a javelin.",
        choices: [
          { label: "Run toward him with confidence: 'You come with a sword, I come in the name of the Lord'", feedback: "You run toward the battle line, take a stone from your bag, put it in your sling, and hurl it with all your strength and precision.", path: "confidence" },
          { label: "Feel the weight of the moment but move forward anyway", feedback: "Your heart pounds hard, but your hands already know this motion from a thousand afternoons of shepherding. You throw the stone without hesitation.", path: "struggle" },
        ],
      },
    ],
    ending: "The stone strikes Goliath right in the forehead, and the giant falls to the ground. You run, take his own sword, and the Philistine army flees at the sight of their fallen champion. Israel wins a great victory that day.",
    reflection: "David didn't win with borrowed armor or by pretending to be someone bigger: he won with what he already knew, put in service of a trust that went beyond his own size.",
    endings: {
      confidence: {
        ending: "The stone strikes Goliath right in the forehead, and the giant falls to the ground. You never felt the giant's size as bigger than your trust in God. You run, take his own sword, and the Philistine army flees at the sight of their fallen champion. Israel wins a great victory that day.",
        reflection: "Your version of David saw the problem from the right angle from the very first moment: it was never your size against Goliath's — it was God against a man who had defied him.",
      },
      struggle: {
        ending: "The stone strikes Goliath right in the forehead, and the giant falls to the ground. You felt real fear facing a giant nearly nine feet tall, and you moved forward with your heart pounding anyway. You run, take his own sword, and the Philistine army flees at the sight of their fallen champion. Israel wins a great victory that day.",
        reflection: "Your version of David felt afraid and moved forward anyway. Courage isn't the absence of fear — it's deciding fear doesn't get the final word over what you do.",
      },
    },
  },
  {
    id: "daniel-lions",
    era: "Exile and return",
    character: "Daniel",
    tierColor: "#9b5de5",
    title: "The Lions' Den",
    ref: "Daniel 6",
    intro: "You are Daniel, a high official of King Darius, so honest that your rivals can't find any fault in your work to accuse you of. So they decide to attack your faith instead: they convince the king to sign a decree banning prayer to any god except the king himself, for 30 days. Whoever disobeys will be thrown into the lions' den.",
    scenes: [
      {
        text: "You learn of the freshly signed decree. You know exactly what it means to keep praying by your window facing Jerusalem, as you've done three times a day for years.",
        choices: [
          { label: "Keep praying exactly as always, with the window open, without hiding", feedback: "You change nothing about your prayer routine. It isn't an act of provocation: it's simply who you are, decree or no decree.", path: "confidence" },
          { label: "Consider, just for a moment, praying privately to avoid the risk", feedback: "For an instant you think about how reasonable it would be to pray in secret. But you decide that hiding your faith out of fear would be giving the decree something it doesn't deserve.", path: "struggle" },
        ],
      },
      {
        text: "Your rivals catch you praying and rush to accuse you before King Darius. The king, distressed, realizes he was manipulated, but the law of the kingdom cannot be revoked.",
        choices: [
          { label: "Stay calm and trusting as they take you to the den", feedback: "There's no panic in you. You know whom you have trusted your whole life, and that trust doesn't depend on what happens tonight.", path: "confidence" },
          { label: "Feel the weight of the moment as they seal the stone over the den", feedback: "You hear the stone seal over the den and the weight of the situation is real. Even so, your trust isn't based on escaping danger, but on God himself.", path: "struggle" },
        ],
      },
      {
        text: "You spend the whole night in the den, surrounded by hungry lions.",
        choices: [
          { label: "Trust that God can shut the lions' mouths, as he has done before for others", feedback: "The lions are there, but they don't come near you. You spend the night in a calm that has no human explanation.", path: "confidence" },
          { label: "Live that night as the longest of your life, holding on to prayer", feedback: "Every hour feels endless. But you keep praying, just as you always have, and you wake up alive.", path: "struggle" },
        ],
      },
    ],
    ending: "At dawn, the king runs to the den and cries out anxiously, asking whether your God has rescued you. You answer: 'My God sent his angel, and shut the lions' mouths.' You don't have a single scratch. King Darius orders that everyone in the kingdom fear the God of Daniel.",
    reflection: "Daniel didn't change his routine of faith out of fear of a human decree — and that quiet consistency, kept up for years before that night, is what held him up when the greatest test came.",
    endings: {
      confidence: {
        ending: "At dawn, the king runs to the den and cries out anxiously, asking whether your God has rescued you. You never left your prayer routine nor let the decree have that kind of power over you. You answer: 'My God sent his angel, and shut the lions' mouths.' You don't have a single scratch.",
        reflection: "Your version of Daniel didn't waver for a moment in the face of the decree. That kind of steady integrity is built before the crisis, not during it.",
      },
      struggle: {
        ending: "At dawn, the king runs to the den and cries out anxiously, asking whether your God has rescued you. You considered praying in secret for a moment, and the night in the den felt endless — but your faith, though tested, didn't break. You answer: 'My God sent his angel, and shut the lions' mouths.' You don't have a single scratch.",
        reflection: "Your version of Daniel felt the pull to hide his faith and the real weight of danger. And still he didn't give in. The faithfulness that matters most isn't the kind that's never tempted — it's the kind that chooses right while being tempted.",
      },
    },
  },
  {
    id: "jonah",
    era: "Wisdom, Psalms, and the minor prophets",
    character: "Jonah",
    tierColor: "#00bbf9",
    title: "The Great Fish",
    ref: "Jonah 1–4",
    intro: "You are Jonah, a prophet of Israel. God has given you a clear order: go to Nineveh, the great enemy city, and announce its judgment. But Nineveh is the capital of Assyria, the people you hate most, and you don't want them to repent and be forgiven.",
    scenes: [
      {
        text: "Instead of going to Nineveh, you buy passage on a ship to Tarshish, in the exact opposite direction.",
        choices: [
          { label: "Flee anyway, even though you know you can't escape God", feedback: "Deep down you know this makes no sense — but resentment speaks louder than reason right now, and you board the ship.", path: "confidence" },
          { label: "Feel the weight of disobedience as you leave the harbor", feedback: "As the ship pulls away, you feel something isn't right. But you decide to go on anyway, trying to quiet that unease.", path: "struggle" },
        ],
      },
      {
        text: "A violent storm hits the ship. The terrified sailors cast lots to find out who caused this disaster — and it falls on you.",
        choices: [
          { label: "Confess the truth: 'I am fleeing the God who made the sea and the dry land'", feedback: "You tell them the whole truth, no excuses. And you ask them to throw you into the sea so the storm will calm, so as not to risk their lives.", path: "confidence" },
          { label: "Hesitate before confessing, knowing what they'll probably ask to do with you", feedback: "It's hard to admit, but you end up telling the whole truth. You know what comes next, and you accept it anyway.", path: "struggle" },
        ],
      },
      {
        text: "They throw you into the sea. The storm calms instantly. But instead of drowning, a great fish swallows you, and you spend three days and three nights inside it.",
        choices: [
          { label: "Pray from the bottom of the sea, recognizing God's mercy even in the punishment", feedback: "From the belly of the fish, you pray. You recognize that you fled, but also that salvation belongs to the Lord.", path: "confidence" },
          { label: "Spend those three days reflecting in silence before you can pray", feedback: "At first the shock is total. But as the hours pass in the dark, you end up crying out to God from that impossible place.", path: "struggle" },
        ],
      },
    ],
    ending: "The fish vomits you out onto dry land. This time you go to Nineveh and preach the message. The whole city repents, from the king to the last citizen, and God decides not to destroy it. You get angry at God's mercy toward your enemies, and God asks you patiently: 'Is it right for you to be so angry?'",
    reflection: "Jonah obeyed in the end, but he was still wrestling inside with the idea that God could show mercy to people he considered unworthy of it — a reminder that outward obedience doesn't always resolve the heart's struggles right away.",
    endings: {
      confidence: {
        ending: "The fish vomits you out onto dry land. This time you go to Nineveh without hesitation and preach the full message. The whole city repents, from the king to the last citizen, and God decides not to destroy it. You still get angry at God's mercy toward your enemies, and God asks you patiently: 'Is it right for you to be so angry?'",
        reflection: "Your version of Jonah acted quickly once he finally decided to obey — but not even the most direct obedience immediately settled his heart's struggle against God's mercy toward people he hated.",
      },
      struggle: {
        ending: "The fish vomits you out onto dry land. This time you go to Nineveh, even though every step costs you, and preach the message. The whole city repents, from the king to the last citizen, and God decides not to destroy it. You get angry at God's mercy toward your enemies, and God asks you patiently: 'Is it right for you to be so angry?'",
        reflection: "Your version of Jonah arrived at obedience by a long way around, resisting every step. God didn't wait for a perfect obedience from him — he waited for him to go, even late or still struggling.",
      },
    },
  },
  {
    id: "esther",
    era: "Exile and return",
    character: "Esther",
    tierColor: "#845ec2",
    title: "For Such a Time as This",
    ref: "Esther 4–7",
    intro: "You are Esther, queen of Persia, but no one in the palace knows you are Jewish. Haman, the second most powerful man in the empire, has gotten the king to sign a decree to exterminate all the Jews in the kingdom in a single day. Your cousin Mordecai begs you to speak to the king.",
    scenes: [
      {
        text: "Mordecai tells you: 'Perhaps you have come to the kingdom for such a time as this.' But approaching the king unsummoned could cost you your life — it's the law of the palace, even for the queen.",
        choices: [
          { label: "Decide to speak up, even though the risk is real: 'If I perish, I perish'", feedback: "You ask everyone to fast with you for three days before acting. You decide the risk of staying silent is greater than the risk of speaking.", path: "confidence" },
          { label: "Feel genuine fear at the possibility of losing your life", feedback: "The fear is honest and real — risking your life isn't a whim — but you decide protecting your people outweighs your own safety.", path: "struggle" },
        ],
      },
      {
        text: "You appear before the king without being summoned. He extends his golden scepter toward you — a sign you won't be punished — and asks what you wish.",
        choices: [
          { label: "Act with patience and strategy, inviting the king and Haman to a banquet first", feedback: "Instead of accusing right away, you invite the king and Haman to a banquet. You know the timing and manner of telling the truth matter as much as the truth itself.", path: "confidence" },
          { label: "Feel the urge to say everything at once, but choose to wait", feedback: "Everything in you wants to say it now, but you choose patience. You prepare a second banquet before revealing what's at stake.", path: "struggle" },
        ],
      },
      {
        text: "At the second banquet, with the king and Haman present, the moment to speak arrives.",
        choices: [
          { label: "Reveal the truth courageously: 'My people have been sold for destruction, and I am a Jew'", feedback: "You speak clearly, with no hedging. The king is furious to discover Haman's plot against your people — and against you.", path: "confidence" },
          { label: "Gather your courage in the very moment of speaking, feeling the weight of each word", feedback: "Your heart pounds, but the words come out firm: you tell the king exactly what Haman has planned.", path: "struggle" },
        ],
      },
    ],
    ending: "The king orders Haman executed on the very gallows he had prepared for Mordecai. A new decree is issued allowing the Jews to defend themselves. Your people are saved, and to this day the feast of Purim is celebrated in memory of this deliverance.",
    reflection: "Esther didn't act out of impulse or paralyzing fear: she acted with courage and strategic patience at the same time, understanding that the timing of speaking up can matter as much as the courage to do it.",
    endings: {
      confidence: {
        ending: "The king orders Haman executed on the very gallows he had prepared for Mordecai. You acted with firm resolve from the moment you decided to speak: 'if I perish, I perish.' A new decree is issued allowing the Jews to defend themselves. Your people are saved, and to this day the feast of Purim is celebrated in memory of this deliverance.",
        reflection: "Your version of Esther decided the risk once and never doubted it again. Some moments bring clarity fast, and courage is holding onto it.",
      },
      struggle: {
        ending: "The king orders Haman executed on the very gallows he had prepared for Mordecai. Fear stayed with you at every step — before speaking, before revealing the truth — but you acted anyway. A new decree is issued allowing the Jews to defend themselves. Your people are saved, and to this day the feast of Purim is celebrated in memory of this deliverance.",
        reflection: "Your version of Esther felt genuine fear at every stage and acted courageously anyway. Real courage is almost never the absence of fear — it's acting in spite of it, again and again.",
      },
    },
  },

  // ---- Era: Origins (new) ----
  {
    id: "adam",
    era: "Origins: Creation and the first descendants",
    character: "Adam",
    tierColor: "#4caf7d",
    title: "Naming and Tending Eden",
    ref: "Genesis 2–3",
    intro: "You are Adam, the first man, placed by God in the Garden of Eden to work it and take care of it. God brings you every animal for you to name.",
    scenes: [{
      text: "God warns you: you may eat from every tree in the garden except one, the tree of the knowledge of good and evil. 'The day you eat of it, you will surely die,' he tells you.",
      choices: [
        { label: "Take that instruction very seriously", feedback: "You understand it's the only restriction amid total abundance, and decide to guard it carefully.", path: "confidence" },
        { label: "Wonder why that tree exists if you're not to eat from it", feedback: "The question lingers, but you trust that God, who gave you everything else, has a good reason for that limit.", path: "struggle" },
      ],
    }],
    ending: "When Eve offers you the fruit of that tree, you eat too. God confronts them and both are cast out of Eden, but he already promises that the woman's offspring will crush the serpent's head.",
    reflection: "The one rule amid such abundance turned out to be the hardest to keep: trust is tested, above all, in the small things.",
    endings: {
      confidence: {
        ending: "You took God's instruction very seriously, and yet, when the moment came, you ate the fruit Eve offered you too. God confronts them and both are cast out of Eden, but he already promises that the woman's offspring will crush the serpent's head.",
        reflection: "Your version of Adam knew the instruction inside and out — and still gave in at the decisive moment. Knowing the rule has never been the same as resisting the temptation when it comes.",
      },
      struggle: {
        ending: "You were left wondering why that tree even existed, and that doubt opened a crack: when Eve offers you the fruit, you eat too. God confronts them and both are cast out of Eden, but he already promises that the woman's offspring will crush the serpent's head.",
        reflection: "Your version of Adam started questioning the goodness of the limit even before the direct temptation arrived. Questioning why God sets a boundary is often the first step toward breaking it.",
      },
    },
  },
  {
    id: "eve",
    era: "Origins: Creation and the first descendants",
    character: "Eve",
    tierColor: "#4caf7d",
    title: "The Conversation with the Serpent",
    ref: "Genesis 3",
    intro: "You are Eve, the first woman. One day, the serpent, the craftiest of the animals, approaches you by the forbidden tree.",
    scenes: [{
      text: "The serpent asks you, 'Did God really say you must not eat from any tree in the garden?' and assures you that you won't die, but that your eyes will be opened.",
      choices: [
        { label: "Answer by repeating what God had said", feedback: "You recall God's instruction with precision, though the fruit already starts to look desirable to your eyes.", path: "confidence" },
        { label: "Let your curiosity about 'being like God' grow", feedback: "The serpent's promise echoes in you: wisdom, opened eyes, being like God. Curiosity starts to outweigh the warning.", path: "struggle" },
      ],
    }],
    ending: "You eat from the fruit and give some to Adam too, who eats with you. At once they recognize their nakedness and feel shame for the first time. That evening, God comes looking for them in the garden, as always.",
    reflection: "The temptation didn't arrive as a threat, but as an appealing, half-true promise — a pattern that repeats long after Eve.",
    endings: {
      confidence: {
        ending: "You recalled God's instruction with precision, but you still eat from the fruit and give some to Adam too. At once they recognize their nakedness and feel shame for the first time. That evening, God comes looking for them in the garden, as always.",
        reflection: "Your version of Eve knew the right answer by heart. Knowing exactly what God said wasn't enough to resist once the fruit started to look desirable.",
      },
      struggle: {
        ending: "You let your curiosity about 'being like God' grow, and it ends up outweighing the warning: you eat from the fruit and give some to Adam too. At once they recognize their nakedness and feel shame for the first time. That evening, God comes looking for them in the garden, as always.",
        reflection: "Your version of Eve was honest about her own growing curiosity instead of denying it — and still it wasn't enough to stop her in time. Recognizing a desire isn't the same as resisting it.",
      },
    },
  },
  {
    id: "cain",
    era: "Origins: Creation and the first descendants",
    character: "Cain",
    tierColor: "#4caf7d",
    title: "The Offering and the Anger",
    ref: "Genesis 4",
    intro: "You are Cain, the elder son of Adam and Eve, a tiller of the ground. You and your brother Abel bring offerings to the Lord.",
    scenes: [{
      text: "God looks with favor on Abel's offering, but not on yours. You feel your face burn with anger and disappointment.",
      choices: [
        { label: "Listen to God's warning: 'sin is crouching at the door; master it'", feedback: "God himself gives you a chance to stop before acting, pointing out that self-control is still within your reach.", path: "confidence" },
        { label: "Let the resentment build quietly", feedback: "Instead of processing the anger, you let it ferment, and invite your brother out to the field.", path: "struggle" },
      ],
    }],
    ending: "In the field you rise up against Abel and kill him. God asks you, 'Where is your brother?' You are condemned to wander the earth, but God places a mark of protection on you.",
    reflection: "God warned Cain before he acted: sin isn't resisted by good will alone, but by concrete decisions made in time.",
    endings: {
      confidence: {
        ending: "You listened to God's warning to master the sin crouching at the door — and still, in the field, you rise up against Abel and kill him. God asks you, 'Where is your brother?' You are condemned to wander the earth, but God places a mark of protection on you.",
        reflection: "Your version of Cain heard as clear a warning as anyone could ask for, straight from God, and still didn't obey it. Knowing what to do has never been enough without the decision to do it.",
      },
      struggle: {
        ending: "You let the resentment build quietly, without working through it, until in the field you rise up against Abel and kill him. God asks you, 'Where is your brother?' You are condemned to wander the earth, but God places a mark of protection on you.",
        reflection: "Your version of Cain let unresolved disappointment fester until it became violence. What isn't named or processed in time doesn't disappear — it builds up.",
      },
    },
  },
  {
    id: "enoch",
    era: "Origins: Creation and the first descendants",
    character: "Enoch",
    tierColor: "#4caf7d",
    title: "Walking with God",
    ref: "Genesis 5:21-24",
    intro: "You are Enoch, a descendant of Adam, living in a world drifting ever further from God.",
    scenes: [{
      text: "Year after year you decide to live differently from your contemporaries: walking in constant communion with God, in the midst of a generation that doesn't.",
      choices: [
        { label: "Keep that closeness with God as your daily priority", feedback: "It isn't an isolated moment of faith, but a sustained way of living for 300 years, while you father sons and daughters.", path: "confidence" },
        { label: "Notice how that way of living sets you apart from everyone else", feedback: "You live differently from your generation, not by isolating yourself, but by keeping that constant communion in the middle of ordinary life.", path: "struggle" },
      ],
    }],
    ending: "One day, simply, 'he was no more, because God took him away.' Enoch doesn't experience death like everyone else.",
    reflection: "Enoch isn't remembered for one heroic act, but for a consistency sustained over a whole lifetime: the daily faithfulness no one sees is often the most significant.",
    endings: {
      confidence: {
        ending: "You kept that closeness with God as your daily priority for 300 years, while you fathered sons and daughters. One day, simply, 'he was no more, because God took him away.' Enoch doesn't experience death like everyone else.",
        reflection: "Your version of Enoch lived that communion with God as a private, daily discipline, sustained without anyone else seeing it. Sometimes the most real faithfulness is the kind no one applauds.",
      },
      struggle: {
        ending: "You noticed how that way of living set you apart from everyone else, without isolating yourself from them, and kept that constant communion in the middle of ordinary life. One day, simply, 'he was no more, because God took him away.' Enoch doesn't experience death like everyone else.",
        reflection: "Your version of Enoch lived his faith visibly to those around him, without seeking attention for it. Sometimes walking with God also means standing out noticeably, even when that isn't the intent.",
      },
    },
  },

  // ---- Era: The Patriarchs (new) ----
  {
    id: "lot",
    era: "The Patriarchs and their families",
    character: "Lot",
    tierColor: "#5aa9e6",
    title: "Fleeing Sodom",
    ref: "Genesis 19",
    intro: "You are Lot, Abraham's nephew, living in Sodom, a city God is about to destroy. Two angels arrive at your house to get you out before the judgment.",
    scenes: [{
      text: "The angels take you by the hand at dawn, urging you to flee without looking back, toward the mountains, while fire falls on Sodom and Gomorrah.",
      choices: [
        { label: "Obey without looking back, even leaving your whole known world behind", feedback: "You run forward, leaving the burning city behind, trusting the angel's instruction more than nostalgia.", path: "confidence" },
        { label: "Feel the temptation to look at what you're leaving behind", feedback: "The urge to look back is strong — your whole life was there — but you keep moving toward the mountains.", path: "struggle" },
      ],
    }],
    ending: "You escape alive, but your wife looks back and turns into a pillar of salt. The city is reduced to ashes, exactly as God had warned.",
    reflection: "Sometimes salvation requires not clinging to what you leave behind, however painful it is to let go.",
    endings: {
      confidence: {
        ending: "You obey without looking back, leaving your whole life in Sodom completely behind. You escape alive, but your wife looks back and turns into a pillar of salt. The city is reduced to ashes, exactly as God had warned.",
        reflection: "Your version of Lot didn't allow himself a single moment of nostalgia for what he was leaving. Sometimes obeying fully, with no conditions, is what separates rescue from loss.",
      },
      struggle: {
        ending: "You feel the strong pull to look at what you're leaving behind, but keep moving toward the mountains without stopping. You escape alive, but your wife looks back and turns into a pillar of salt. The city is reduced to ashes, exactly as God had warned.",
        reflection: "Your version of Lot felt the tug of what he was leaving behind and kept walking anyway. You don't need to feel no attachment to let go of it — you need to keep moving regardless.",
      },
    },
  },
  {
    id: "sarah",
    era: "The Patriarchs and their families",
    character: "Sarah",
    tierColor: "#5aa9e6",
    title: "Laughing at the Impossible",
    ref: "Genesis 18; 21",
    intro: "You are Sarah, Abraham's wife, already old and childless. Three visitors announce to your husband, in front of the tent, that you will have a son within a year.",
    scenes: [{
      text: "You listen to the conversation from the tent entrance and laugh to yourself: 'After I am worn out, and my lord is old, shall I have this pleasure?'",
      choices: [
        { label: "Admit your laughter when God asks you about it", feedback: "When God asks, 'Why did Sarah laugh?', you're afraid and deny it at first, but his question — 'Is anything too hard for the Lord?' — stays with you.", path: "confidence" },
        { label: "Let disbelief compete with a hope you'd almost given up on", feedback: "Years of waiting taught you not to expect too much, but something in the promise refuses to fully die out.", path: "struggle" },
      ],
    }],
    ending: "The following year, just as promised, you give birth to Isaac, whose name means 'he laughs.' The laughter of disbelief becomes laughter of joy.",
    reflection: "God's promise didn't depend on Sarah's ability to fully believe it, but on the faithfulness of the one who made it.",
    endings: {
      confidence: {
        ending: "When God asks about your laughter, you're afraid and deny it at first, but his question — 'Is anything too hard for the Lord?' — stays with you. The following year, just as promised, you give birth to Isaac, whose name means 'he laughs.' The laughter of disbelief becomes laughter of joy.",
        reflection: "Your version of Sarah was confronted with her own doubt and couldn't escape God's question. Faith sometimes begins exactly there — the moment we can no longer keep denying what we doubt.",
      },
      struggle: {
        ending: "You let disbelief compete with a hope you'd almost given up on, without fully resolving that inner struggle. The following year, just as promised, you give birth to Isaac, whose name means 'he laughs.' The laughter of disbelief becomes laughter of joy.",
        reflection: "Your version of Sarah carried, for years, a hope that refused to fully die, even without knowing if it was worth holding onto. God kept the promise without requiring her to believe it perfectly first.",
      },
    },
  },
  {
    id: "hagar",
    era: "The Patriarchs and their families",
    character: "Hagar",
    tierColor: "#5aa9e6",
    title: "Seen in the Desert",
    ref: "Genesis 21",
    intro: "You are Hagar, Sarah's Egyptian servant, sent away into the desert with your son Ishmael. The water has run out.",
    scenes: [{
      text: "You put your son under a bush, walk away so you won't see him die, and cry out loud, feeling completely invisible and abandoned.",
      choices: [
        { label: "Cry out to God in the middle of total desperation", feedback: "An angel calls you by name from heaven: 'Hagar, what's wrong? God has heard the boy crying.'", path: "confidence" },
        { label: "Feel that no one could see you in that place", feedback: "In your deepest pain you discover you weren't as alone as you thought: God opens your eyes and you see a well of water you hadn't noticed.", path: "struggle" },
      ],
    }],
    ending: "God provides water and promises to make Ishmael into a great nation too. You give God a new name: 'The God who sees me.'",
    reflection: "Hagar was perhaps the first person in the Bible to call God by a name of her own — and she did it in her moment of greatest invisibility.",
    endings: {
      confidence: {
        ending: "You cry out to God in the middle of total desperation, and an angel calls you by name from heaven: 'Hagar, what's wrong? God has heard the boy crying.' God provides water and promises to make Ishmael into a great nation too. You give God a new name: 'The God who sees me.'",
        reflection: "Your version of Hagar shouted her pain directly to God instead of keeping it silent. Sometimes the most desperate cry is also the most honest — and the one God answers.",
      },
      struggle: {
        ending: "You feel that no one could see you in that place, completely invisible and abandoned — and it's in that very feeling that God opens your eyes and you see a well of water you hadn't noticed. God provides water and promises to make Ishmael into a great nation too. You give God a new name: 'The God who sees me.'",
        reflection: "Your version of Hagar felt invisible right up to the end, and that's exactly where she discovered she wasn't. Feeling abandoned doesn't always mean you are.",
      },
    },
  },
  {
    id: "jacob-wrestling",
    era: "The Patriarchs and their families",
    character: "Jacob",
    tierColor: "#5aa9e6",
    title: "Wrestling at the Jabbok Ford",
    ref: "Genesis 32",
    intro: "You are Jacob, on your way to meet your brother Esau again after twenty years, afraid he's coming to kill you. That night you're left alone by the Jabbok river.",
    scenes: [{
      text: "A man wrestles with you until daybreak. Seeing he cannot overpower you, he touches your hip and puts it out of joint, but you keep holding on.",
      choices: [
        { label: "Hold on with everything you have: 'I will not let you go unless you bless me'", feedback: "Despite the pain and exhaustion, you decide not to let go, even injured, because you need that blessing more than your own comfort.", path: "confidence" },
        { label: "Feel the urge to give up before someone clearly more than a man", feedback: "You realize this is bigger than a physical fight, and even limping, you decide to keep holding on until dawn.", path: "struggle" },
      ],
    }],
    ending: "The man blesses you and changes your name to Israel, 'he who struggles with God.' At daybreak you meet Esau, who runs to embrace you instead of attacking you.",
    reflection: "Jacob left that night limping, but also transformed — sometimes the deepest blessing comes after the most honest struggle.",
    endings: {
      confidence: {
        ending: "You hold on with everything you have, determined not to let go until you're blessed, despite the pain and exhaustion. The man blesses you and changes your name to Israel, 'he who struggles with God.' At daybreak you meet Esau, who runs to embrace you instead of attacking you.",
        reflection: "Your version of Jacob didn't hesitate to hold on with full strength. Sometimes unqualified persistence is exactly what the blessing requires.",
      },
      struggle: {
        ending: "You feel the urge to give up before someone you recognize as more than a man, and even limping, you decide to keep holding on until dawn. The man blesses you and changes your name to Israel, 'he who struggles with God.' At daybreak you meet Esau, who runs to embrace you instead of attacking you.",
        reflection: "Your version of Jacob felt the urge to let go, to give up, and still didn't. The most honest struggle isn't the one that doesn't hurt — it's the one that holds on despite wanting to stop.",
      },
    },
  },
  {
    id: "esau",
    era: "The Patriarchs and their families",
    character: "Esau",
    tierColor: "#5aa9e6",
    title: "Selling the Birthright",
    ref: "Genesis 25",
    intro: "You are Esau, Isaac's eldest son, an experienced hunter. You come back from the field exhausted and hungry, and find your brother Jacob cooking a stew.",
    scenes: [{
      text: "Jacob tells you, 'Sell me your birthright today.' The hunger of the moment feels more urgent than a right you can't yet see or touch.",
      choices: [
        { label: "Think, 'What good is the birthright to me if I'm dying of hunger?'", feedback: "Immediate hunger weighs more in your mind than a future, abstract benefit, and you accept the deal without thinking it through.", path: "confidence" },
        { label: "Hesitate for a moment, knowing it's more than just a simple stew", feedback: "You know it's an important decision, but exhaustion and hunger push you to settle it quickly, without pausing to think it through.", path: "struggle" },
      ],
    }],
    ending: "You sell your birthright for a bowl of stew. Years later, when Isaac, now old, blesses Jacob in your place, you weep bitterly over what you lost that day.",
    reflection: "Esau despised something valuable for immediate satisfaction — a small decision in the moment that cost him far more than he imagined.",
    endings: {
      confidence: {
        ending: "You think, 'What good is this to me if I'm dying of hunger?' and accept the deal without thinking it through. You sell your birthright for a bowl of stew. Years later, when Isaac blesses Jacob in your place, you weep bitterly over what you lost that day.",
        reflection: "Your version of Esau didn't even hesitate before selling something invaluable. When the hunger of the moment rules unchecked, the biggest decisions get made with the weight of the smallest ones.",
      },
      struggle: {
        ending: "You hesitate for a moment, knowing it's more than just a simple stew, but exhaustion pushes you to settle it quickly anyway. You sell your birthright for a bowl of stew. Years later, when Isaac blesses Jacob in your place, you weep bitterly over what you lost that day.",
        reflection: "Your version of Esau did notice the decision carried more weight than usual — and made it anyway. Knowing something matters isn't enough if you act as though it doesn't.",
      },
    },
  },
  {
    id: "rebekah",
    era: "The Patriarchs and their families",
    character: "Rebekah",
    tierColor: "#5aa9e6",
    title: "The Deception for the Blessing",
    ref: "Genesis 27",
    intro: "You are Rebekah, Isaac's wife, mother of Esau and Jacob. Isaac, old and nearly blind, is about to give his final blessing to Esau.",
    scenes: [{
      text: "You hear Isaac's plan and decide to help Jacob, your favorite son, receive the blessing instead, disguising him to deceive his father.",
      choices: [
        { label: "Act with determination to secure the promise God gave about Jacob", feedback: "You remember the word God gave you before they were born: 'the older will serve the younger.' You decide to take matters into your own hands to fulfill it.", path: "confidence" },
        { label: "Feel the tension between trusting the promise and taking the shortcut of deceit", feedback: "You know God had already spoken about this, but you decide to help the plan along with your own hands instead of waiting for it to happen on its own.", path: "struggle" },
      ],
    }],
    ending: "The deception works: Jacob receives the blessing. But the family is fractured for years, with Esau vowing revenge and Jacob fleeing his home for a long time.",
    reflection: "Rebekah believed a true promise from God, but tried to force it through crooked means — a reminder that how matters as much as what.",
    endings: {
      confidence: {
        ending: "You remember the word God gave you before they were born — 'the older will serve the younger' — and decide to take matters into your own hands with full determination. The deception works: Jacob receives the blessing. But the family is fractured for years, with Esau vowing revenge and Jacob fleeing his home for a long time.",
        reflection: "Your version of Rebekah acted with total conviction that she was right, because God had already said so. But being right about the outcome doesn't make the method of getting there right too.",
      },
      struggle: {
        ending: "You know God had already spoken about this, and you feel the tension between trusting his promise and taking the shortcut of deceit — but you decide to help it along with your own hands anyway. The deception works: Jacob receives the blessing. But the family is fractured for years, with Esau vowing revenge and Jacob fleeing his home for a long time.",
        reflection: "Your version of Rebekah felt the moral conflict clearly and acted the same way regardless. Recognizing the tension isn't the same as resolving it well.",
      },
    },
  },
  {
    id: "joseph-forgiveness",
    era: "The Patriarchs and their families",
    character: "Joseph",
    tierColor: "#5aa9e6",
    title: "Forgiving Those Who Sold You",
    ref: "Genesis 45",
    intro: "You are Joseph, now governor of Egypt. Standing before you are your brothers, the same ones who sold you into slavery more than twenty years ago, without knowing who you are.",
    scenes: [{
      text: "Your brothers, terrified, await your decision, knowing you hold in your hands the power to take revenge for everything they did to you.",
      choices: [
        { label: "Choose forgiveness, seeing God's purpose even in the harm they caused you", feedback: "You tell them, weeping: 'You intended to harm me, but God intended it for good, to save many lives.'", path: "confidence" },
        { label: "Feel the temptation to make them pay for what they did", feedback: "You hold in your hands the power for complete revenge, but decide reconciliation matters more than getting even.", path: "struggle" },
      ],
    }],
    ending: "You embrace and kiss each of your brothers, weeping so loudly that all of Egypt hears it, and you settle your whole family in the best land of Egypt.",
    reflection: "Joseph had absolute power to take revenge and chose instead to see God's purpose even in the betrayal he suffered.",
    endings: {
      confidence: {
        ending: "You choose forgiveness right away, seeing God's purpose even in the harm they caused you: 'You intended to harm me, but God intended it for good, to save many lives.' You embrace and kiss each of your brothers, weeping so loudly that all of Egypt hears it, and you settle your whole family in the best land of Egypt.",
        reflection: "Your version of Joseph forgave out of a clear theological conviction, not just from moving past the pain. Seeing God's purpose in what others planned for evil can be what makes forgiveness possible without minimizing the harm.",
      },
      struggle: {
        ending: "You strongly feel the temptation to make them pay for what they did, holding in your hands the absolute power to take revenge — and still decide reconciliation matters more than getting even. You embrace and kiss each of your brothers, weeping so loudly that all of Egypt hears it, and you settle your whole family in the best land of Egypt.",
        reflection: "Your version of Joseph genuinely felt the desire for revenge, with the real power to carry it out, and chose something else anyway. The forgiveness that matters most isn't the kind that costs nothing — it's the kind that gives up something it really could have collected.",
      },
    },
  },
  {
    id: "judah",
    era: "The Patriarchs and their families",
    character: "Judah",
    tierColor: "#5aa9e6",
    title: "Offering Yourself in Benjamin's Place",
    ref: "Genesis 44",
    intro: "You are Judah, one of Jacob's sons. Years after proposing to sell Joseph, you stand before Egypt's governor, who threatens to keep Benjamin.",
    scenes: [{
      text: "You remember the pain that losing Joseph caused your father Jacob, and now you see that losing Benjamin too could break his heart completely.",
      choices: [
        { label: "Offer yourself as a slave in Benjamin's place", feedback: "You come before the governor and plead, 'please let me remain as a slave... and let the boy go back with his brothers.'", path: "confidence" },
        { label: "Feel the weight of your own past guilt as you decide what to do now", feedback: "You remember your role in selling Joseph years ago, and decide that this time you will act differently, whatever it costs.", path: "struggle" },
      ],
    }],
    ending: "Your offer moves Joseph so deeply that he can no longer contain himself, and he reveals himself to all his brothers in tears.",
    reflection: "The same Judah who once proposed selling a brother was the one who, years later, offered himself to save another — genuine change of heart is possible even after a great failure.",
    endings: {
      confidence: {
        ending: "You offer yourself as a slave in Benjamin's place without further hesitation: 'please let me remain as a slave... and let the boy go back with his brothers.' Your offer moves Joseph so deeply that he can no longer contain himself, and he reveals himself to all his brothers in tears.",
        reflection: "Your version of Judah acted with immediate resolve to protect his father and his brother. Real change of heart sometimes shows precisely in how quickly it chooses what's right.",
      },
      struggle: {
        ending: "You feel the weight of your past guilt over selling Joseph years ago, and decide that this time you'll act differently, whatever it costs. Your offer moves Joseph so deeply that he can no longer contain himself, and he reveals himself to all his brothers in tears.",
        reflection: "Your version of Judah carried the weight of a past failure and let that weight push him toward redemption instead of paralysis. Carrying guilt the right way can become the fuel for real change.",
      },
    },
  },
  {
    id: "melchizedek",
    era: "The Patriarchs and their families",
    character: "Melchizedek",
    tierColor: "#5aa9e6",
    title: "The Priest-King of Salem",
    ref: "Genesis 14",
    intro: "You are Melchizedek, king of Salem and priest of God Most High. Abraham returns victorious from rescuing his nephew Lot.",
    scenes: [{
      text: "You go out to meet Abraham with bread and wine, and bless him in the name of God Most High, creator of heaven and earth.",
      choices: [
        { label: "Bless Abraham, recognizing the victory came from God, not just his army", feedback: "You declare, 'Blessed be God Most High, who delivered your enemies into your hand,' directing the credit for the victory toward God.", path: "confidence" },
        { label: "Offer bread and wine as a gesture of peace before speaking", feedback: "The simple gesture of sharing bread and wine precedes your words of blessing, establishing a peaceful encounter between two men who barely know each other.", path: "struggle" },
      ],
    }],
    ending: "Abraham gives you a tenth of everything he recovered, recognizing your authority as a priest of God — a brief encounter that centuries later New Testament writers would use to describe Jesus' eternal priesthood.",
    reflection: "Melchizedek appears only for an instant in Abraham's story, but that instant was enough to make him one of the most significant figures in the whole Bible.",
    endings: {
      confidence: {
        ending: "You immediately declare, 'Blessed be God Most High, who delivered your enemies into your hand,' directing the credit for the victory toward God from the very first moment. Abraham gives you a tenth of everything he recovered, recognizing your authority as a priest of God — a brief encounter that centuries later New Testament writers would use to describe Jesus' eternal priesthood.",
        reflection: "Your version of Melchizedek put into words, right away, whom the victory belonged to. Sometimes blessing begins by naming out loud what others might claim for themselves.",
      },
      struggle: {
        ending: "You offer bread and wine as a gesture of peace before saying a single word, letting hospitality speak first. Abraham gives you a tenth of everything he recovered, recognizing your authority as a priest of God — a brief encounter that centuries later New Testament writers would use to describe Jesus' eternal priesthood.",
        reflection: "Your version of Melchizedek blessed first with a concrete gesture and only then with words. Not every blessing needs to start with speech — sometimes it starts by serving.",
      },
    },
  },

  // ---- Era: Exodus and the wilderness (new) ----
  {
    id: "miriam",
    era: "Exodus and the wilderness",
    character: "Miriam",
    tierColor: "#f2b134",
    title: "Watching the Basket on the Nile",
    ref: "Exodus 2; 15",
    intro: "You are Miriam, Moses' older sister. Your mother has hidden your baby brother in a basket among the reeds of the Nile, to save him from the decree ordering Hebrew boys killed.",
    scenes: [{
      text: "You stay in the distance, watching, when you see Pharaoh's daughter approach to bathe and discover the basket.",
      choices: [
        { label: "Approach boldly and offer to find a Hebrew nurse", feedback: "You approach the princess and ask if she'd like you to find a nurse. She agrees, and you run to bring your own mother.", path: "confidence" },
        { label: "Hesitate for a moment before approaching Pharaoh's daughter", feedback: "The risk of speaking to Egyptian royalty is real, but you decide to step in anyway for your brother's sake.", path: "struggle" },
      ],
    }],
    ending: "Thanks to your initiative, your own mother raises Moses in his early years, inside the Egyptian palace. Years later, Miriam leads the women of Israel in a victory song after crossing the Red Sea.",
    reflection: "A quick act of courage from a young girl changed the course of an entire people's history.",
    endings: {
      confidence: {
        ending: "You approach Pharaoh's daughter boldly and offer to find a Hebrew nurse, without hesitating. Thanks to your initiative, your own mother raises Moses in his early years, inside the Egyptian palace. Years later, Miriam leads the women of Israel in a victory song after crossing the Red Sea.",
        reflection: "Your version of Miriam acted without hesitation at the decisive moment. Sometimes the window to act is so brief that only immediate courage can seize it.",
      },
      struggle: {
        ending: "You hesitate for a moment before approaching Pharaoh's daughter, aware of the real risk of speaking to Egyptian royalty, but decide to step in anyway. Thanks to your initiative, your own mother raises Moses in his early years, inside the Egyptian palace. Years later, Miriam leads the women of Israel in a victory song after crossing the Red Sea.",
        reflection: "Your version of Miriam felt the real fear of the risk and acted anyway. Courage doesn't need to arrive without doubt to be real.",
      },
    },
  },
  {
    id: "aaron-calf",
    era: "Exodus and the wilderness",
    character: "Aaron",
    tierColor: "#f2b134",
    title: "The Golden Calf",
    ref: "Exodus 32",
    intro: "You are Aaron, Moses' brother and high priest of Israel. Moses has been on Mount Sinai for 40 days, and the anxious people surround you demanding a god they can see.",
    scenes: [{
      text: "The people pressure you: 'Make us gods who will go before us, because we don't know what has happened to this Moses.'",
      choices: [
        { label: "Give in to the pressure and make a golden calf to calm them", feedback: "You collect the people's gold and shape a calf, saying, 'Israel, this is your god who brought you out of Egypt.'", path: "confidence" },
        { label: "Feel the pressure but wonder whether this is right", feedback: "You know this isn't right, but fear of the crowd outweighs the firmness you should have as a leader.", path: "struggle" },
      ],
    }],
    ending: "Moses comes down the mountain, sees the idolatry, and shatters the tablets of the Law. Aaron tries to justify himself, but the sin costs the whole people dearly. Even so, God lets him continue as high priest.",
    reflection: "Aaron gave in to group pressure at the worst possible moment — a reminder that leadership sometimes requires resisting the crowd, not pleasing it.",
    endings: {
      confidence: {
        ending: "You give in to the pressure without further resistance and make the golden calf to calm the people: 'Israel, this is your god who brought you out of Egypt.' Moses comes down the mountain, sees the idolatry, and shatters the tablets of the Law. Aaron tries to justify himself, but the sin costs the whole people dearly. Even so, God lets him continue as high priest.",
        reflection: "Your version of Aaron didn't even pause to question whether giving in was right. A leader who doesn't examine what's being demanded ends up giving the crowd what it wants, not what it needs.",
      },
      struggle: {
        ending: "You feel the pressure and know this isn't right, but fear of the crowd outweighs the firmness you should have as a leader, and you end up making the calf anyway. Moses comes down the mountain, sees the idolatry, and shatters the tablets of the Law. Aaron tries to justify himself, but the sin costs the whole people dearly. Even so, God lets him continue as high priest.",
        reflection: "Your version of Aaron knew it was wrong and gave in anyway. Recognizing the mistake in the moment is worthless if it doesn't change the decision that follows.",
      },
    },
  },
  {
    id: "joshua-jericho",
    era: "Exodus and the wilderness",
    character: "Joshua",
    tierColor: "#f2b134",
    title: "The Walls of Jericho",
    ref: "Joshua 6",
    intro: "You are Joshua, Moses' successor, commanding Israel's army before the walled city of Jericho. God has given you a military strategy that makes no conventional sense.",
    scenes: [{
      text: "God commands you to march around the city once a day for six days, and seven times on the seventh day, then blow the trumpets and shout.",
      choices: [
        { label: "Obey the instruction exactly, even though it doesn't look like a real war tactic", feedback: "You order the army to march in silence, day after day, trusting that victory will come from God, not a conventional assault.", path: "confidence" },
        { label: "Feel the pressure of your soldiers, who expect a real battle", feedback: "Some soldiers doubt this strange strategy, but you decide to stay the course God set.", path: "struggle" },
      ],
    }],
    ending: "On the seventh day, at the seventh circling, the people shout and Jericho's walls collapse completely. Israel takes the city without any conventional assault.",
    reflection: "Jericho's victory didn't come from Israel's military strength, but from exact obedience to an instruction that made no human sense until it worked.",
    endings: {
      confidence: {
        ending: "You obey the instruction exactly, not caring that it doesn't look like a real war tactic. On the seventh day, at the seventh circling, the people shout and Jericho's walls collapse completely. Israel takes the city without any conventional assault.",
        reflection: "Your version of Joshua didn't need the strategy to make military sense to obey it to the letter. Sometimes faith is exactly that: doing what makes no human sense, simply because God asked for it.",
      },
      struggle: {
        ending: "You feel the pressure of your soldiers, who expect a real battle and doubt this strange strategy, but decide to stay the course God set anyway. On the seventh day, at the seventh circling, the people shout and Jericho's walls collapse completely. Israel takes the city without any conventional assault.",
        reflection: "Your version of Joshua felt the pressure of those doubting around him and held the course anyway. Leading sometimes means not needing the group's unanimous agreement to keep obeying what you know is right.",
      },
    },
  },
  {
    id: "balaam",
    era: "Exodus and the wilderness",
    character: "Balaam",
    tierColor: "#f2b134",
    title: "The Donkey That Spoke",
    ref: "Numbers 22",
    intro: "You are Balaam, a prophet hired by King Balak to curse the people of Israel in exchange for a great reward. You're on your way, riding your donkey.",
    scenes: [{
      text: "Your donkey suddenly stops on the road, veers off, and then lies down, without you being able to see the angel of God blocking her path with a sword.",
      choices: [
        { label: "Strike the donkey in anger for her strange behavior", feedback: "You beat the animal three times, frustrated, not understanding what she can see: an angel of the Lord blocking your way.", path: "confidence" },
        { label: "Stop to think about why the donkey is acting this way, instead of reacting immediately", feedback: "For a moment you consider that something strange is happening, though the habit of demanding instant obedience weighs more.", path: "struggle" },
      ],
    }],
    ending: "God opens the donkey's mouth, and she rebukes you for the beating, and then opens your own eyes to see the angel. You end up blessing Israel instead of cursing it, exactly as God had ordered.",
    reflection: "Sometimes God's warning comes through the most unexpected channels, and the real question is whether we're willing to see it.",
    endings: {
      confidence: {
        ending: "You strike the donkey in anger three times, not understanding what she alone can see. God opens the donkey's mouth, and she rebukes you for the beating, and then opens your own eyes to see the angel. You end up blessing Israel instead of cursing it, exactly as God had ordered.",
        reflection: "Your version of Balaam reacted with anger before asking why. Sometimes what we call a leader's instinct is just the habit of demanding obedience without stopping to look at what someone else sees.",
      },
      struggle: {
        ending: "You stop to think about why the donkey is acting this way, even though the habit of demanding instant obedience weighs more in the moment. God opens the donkey's mouth, and she rebukes you for the beating, and then opens your own eyes to see the angel. You end up blessing Israel instead of cursing it, exactly as God had ordered.",
        reflection: "Your version of Balaam at least paused to consider that something strange was happening, before God showed him plainly. That pause, brief as it was, was the first step toward seeing what he couldn't before.",
      },
    },
  },
  {
    id: "caleb",
    era: "Exodus and the wilderness",
    character: "Caleb",
    tierColor: "#f2b134",
    title: "A Different Report",
    ref: "Numbers 13-14",
    intro: "You are Caleb, one of the twelve spies sent to explore the land of Canaan. You've seen fortified cities and men of great size, just like the other ten spies.",
    scenes: [{
      text: "Back with the people, the other ten spies spread fear: 'the land devours us, and all the people we saw are of great size.' The people begin to weep and rebel.",
      choices: [
        { label: "Speak with confidence: 'let us go up and take possession, for we can certainly do it'", feedback: "You stand before the frightened people and speak with a confidence that comes not from ignoring the danger, but from knowing God.", path: "confidence" },
        { label: "Feel the temptation to join the camp's general fear", feedback: "Collective fear is contagious, but you decide that what you saw of God's promise outweighs what you saw of the giants.", path: "struggle" },
      ],
    }],
    ending: "The people don't listen to you, and that entire generation wanders 40 years in the desert for their unbelief. But Caleb and Joshua are the only ones of that generation who finally enter the Promised Land.",
    reflection: "Caleb saw the same giants as everyone else, but chose to interpret them in light of God's promise instead of fear.",
    endings: {
      confidence: {
        ending: "You speak with unshakable confidence: 'let us go up and take possession, for we can certainly do it,' without the camp's fear moving you even slightly. The people don't listen to you, and that entire generation wanders 40 years in the desert for their unbelief. But Caleb and Joshua are the only ones of that generation who finally enter the Promised Land.",
        reflection: "Your version of Caleb didn't need to resist the temptation of collective fear because he simply never let it in. There's a kind of faith that doesn't even negotiate with fear.",
      },
      struggle: {
        ending: "You feel the real temptation to join the camp's general fear, but decide that what you saw of God's promise outweighs what you saw of the giants. The people don't listen to you, and that entire generation wanders 40 years in the desert for their unbelief. But Caleb and Joshua are the only ones of that generation who finally enter the Promised Land.",
        reflection: "Your version of Caleb felt the pull of collective fear and decided not to follow it. Faith isn't always the absence of temptation — sometimes it's the conscious decision not to join it.",
      },
    },
  },
  {
    id: "jethro",
    era: "Exodus and the wilderness",
    character: "Jethro",
    tierColor: "#f2b134",
    title: "The Father-in-Law's Advice",
    ref: "Exodus 18",
    intro: "You are Jethro, priest of Midian and Moses' father-in-law. You visit him in the desert and watch him spend the whole day judging the people's disputes, one by one, from morning to night.",
    scenes: [{
      text: "You see Moses exhausted, with an endless line of people waiting their turn. You recognize this pace isn't sustainable for anyone.",
      choices: [
        { label: "Advise Moses honestly: 'what you are doing is not good; you will surely wear yourself out'", feedback: "You speak frankly, despite being his father-in-law and not his superior, because you see a problem that he, in the middle of exhaustion, can't see.", path: "confidence" },
        { label: "Carefully suggest a system of lesser judges to share the load", feedback: "You propose appointing capable men over groups of thousands, hundreds, fifties and tens, so only the hard cases reach him.", path: "struggle" },
      ],
    }],
    ending: "Moses listens to your advice and puts it into practice right away, easing his burden and serving the whole people better.",
    reflection: "Sometimes the most valuable advice comes from someone outside the situation, who can clearly see what exhaustion keeps us from noticing.",
    endings: {
      confidence: {
        ending: "You speak to Moses with total frankness: 'what you are doing is not good; you will surely wear yourself out,' without softening the message despite being his father-in-law and not his superior. Moses listens to your advice and puts it into practice right away, easing his burden and serving the whole people better.",
        reflection: "Your version of Jethro told the truth without hedging, even risking the relationship. Sometimes loving someone means telling them exactly what they don't want but need to hear.",
      },
      struggle: {
        ending: "You carefully suggest a system of lesser judges, proposing to appoint capable men over groups of thousands, hundreds, fifties and tens, so only the hard cases reach him. Moses listens to your advice and puts it into practice right away, easing his burden and serving the whole people better.",
        reflection: "Your version of Jethro didn't just name the problem — he offered a concrete, measured solution. Sometimes the most useful advice isn't the most direct, but the most practical.",
      },
    },
  },
  {
    id: "korah",
    era: "Exodus and the wilderness",
    character: "Korah",
    tierColor: "#f2b134",
    title: "The Rebellion Against Moses",
    ref: "Numbers 16",
    intro: "You are Korah, a Levite, along with Dathan and Abiram, leaders of two hundred fifty influential men who question the authority of Moses and Aaron in the desert.",
    scenes: [{
      text: "You come before Moses with your group and claim: 'the whole congregation is holy... why then do you set yourselves above the Lord's assembly?'",
      choices: [
        { label: "Insist on your claim, convinced you deserve the same place as Moses and Aaron", feedback: "You hold your position firmly, sure that Moses' leadership is no more legitimate than yours.", path: "confidence" },
        { label: "Feel a pang of doubt about challenging the one God himself had called", feedback: "For an instant you wonder if this is really about equality or about your own desire for power, but you press the claim anyway.", path: "struggle" },
      ],
    }],
    ending: "God causes the earth to open and swallow Korah, Dathan, Abiram, and their families, as a clear sign to the whole people about the leadership God himself had established.",
    reflection: "Korah's story is a warning about confusing a personal desire for power with a genuine claim of justice.",
    endings: {
      confidence: {
        ending: "You insist on your claim with total certainty, convinced you deserve the same place as Moses and Aaron. God causes the earth to open and swallow Korah, Dathan, Abiram, and their families, as a clear sign to the whole people about the leadership God himself had established.",
        reflection: "Your version of Korah never doubted he was right. Total conviction of being right is no guarantee that you are — sometimes it's a sign you haven't examined it closely enough.",
      },
      struggle: {
        ending: "You feel a genuine pang of doubt about challenging the one God himself had called, wondering if this is really about equality or about your own desire for power — but you press the claim anyway. God causes the earth to open and swallow Korah, Dathan, Abiram, and their families, as a clear sign to the whole people about the leadership God himself had established.",
        reflection: "Your version of Korah did feel that honest doubt, and ignored it. Noticing an uncomfortable question about our own motives is worthless if we decide not to answer it.",
      },
    },
  },
  {
    id: "zelophehads-daughters",
    era: "Exodus and the wilderness",
    character: "The daughters of Zelophehad",
    tierColor: "#f2b134",
    title: "Asking for What Seemed Impossible",
    ref: "Numbers 27",
    intro: "You are one of the five daughters of Zelophehad. Your father died in the desert with no sons, and by custom, your family would be left without an inheritance in the Promised Land.",
    scenes: [{
      text: "Along with your sisters, you decide to appear before Moses, the priest Eleazar, and all the leaders of Israel, at the entrance of the tabernacle, to make your case.",
      choices: [
        { label: "Speak clearly: 'do not let our father's name disappear... give us property'", feedback: "You present your case before the highest leaders of the people, asking for something no woman had asked for quite that way before.", path: "confidence" },
        { label: "Feel the weight of asking for something custom didn't allow", feedback: "You know you're asking for a change to an established norm, but decide it's worth trying for your father's name.", path: "struggle" },
      ],
    }],
    ending: "Moses brings the case before God, who answers: 'the daughters of Zelophehad are right... give them property as an inheritance.' A new inheritance law is established for all of Israel.",
    reflection: "Five women brought a just petition before the highest authority available, and that courage changed the law forever.",
    endings: {
      confidence: {
        ending: "You speak with total clarity before the leaders of Israel: 'do not let our father's name disappear... give us property,' presenting your case without hesitation. Moses brings the case before God, who answers: 'the daughters of Zelophehad are right... give them property as an inheritance.' A new inheritance law is established for all of Israel.",
        reflection: "Your version of the daughters of Zelophehad didn't let how unusual their request was stop them. Sometimes changing a norm starts simply by asking for it out loud and clearly.",
      },
      struggle: {
        ending: "You feel the real weight of asking for something custom didn't allow, knowing you're asking for a change to an established norm, but decide it's worth trying for your father's name. Moses brings the case before God, who answers: 'the daughters of Zelophehad are right... give them property as an inheritance.' A new inheritance law is established for all of Israel.",
        reflection: "Your version of the daughters of Zelophehad felt the weight of going against custom and asked anyway. Change almost never feels comfortable while you're asking for it — it feels right only afterward.",
      },
    },
  },

  // ---- Era: Conquest and Judges (new) ----
  {
    id: "rahab",
    era: "Conquest and Judges",
    character: "Rahab",
    tierColor: "#00bbf9",
    title: "Hiding the Spies",
    ref: "Joshua 2",
    intro: "You are Rahab, a resident of Jericho. Two Israelite spies arrive at your house, built into the city wall, right before the king of Jericho sends soldiers to find them.",
    scenes: [{
      text: "The king's soldiers reach your door asking about the spies. You have seconds to decide what to do with the men you hid on your roof.",
      choices: [
        { label: "Lie to the soldiers and protect the spies, trusting Israel's God", feedback: "You tell the soldiers the men already left, and send them in the wrong direction, while the spies stay hidden under stalks of flax.", path: "confidence" },
        { label: "Feel the enormous risk of betraying your own city", feedback: "You know this could cost you your life if you're found out, but decide you've seen enough of that God's power to bet on him.", path: "struggle" },
      ],
    }],
    ending: "The spies promise to save your life and your family's when Israel conquers the city, in exchange for a red cord in your window. When Jericho falls, only your family is saved — and centuries later you appear in Jesus' genealogy.",
    reflection: "Rahab risked everything on a newly discovered conviction, and that decision connected her forever with the story of salvation.",
    endings: {
      confidence: {
        ending: "You lie to the soldiers and protect the spies without wavering, trusting the God of Israel you'd already heard about. The spies promise to save your life and your family's when Israel conquers the city, in exchange for a red cord in your window. When Jericho falls, only your family is saved — and centuries later you appear in Jesus' genealogy.",
        reflection: "Your version of Rahab acted with immediate conviction about whom to trust. Sometimes newly found faith moves faster than fear.",
      },
      struggle: {
        ending: "You feel the enormous risk of betraying your own city, knowing this could cost you your life if you're found out, but decide you've seen enough of that God's power to bet on him. The spies promise to save your life and your family's when Israel conquers the city, in exchange for a red cord in your window. When Jericho falls, only your family is saved — and centuries later you appear in Jesus' genealogy.",
        reflection: "Your version of Rahab felt the real weight of the risk before betting on it anyway. Faith that counts the cost and still moves forward is no less courageous than faith that acts without thinking.",
      },
    },
  },
  {
    id: "achan",
    era: "Conquest and Judges",
    character: "Achan",
    tierColor: "#00bbf9",
    title: "The Hidden Plunder",
    ref: "Joshua 7",
    intro: "You are Achan, an Israelite present at the conquest of Jericho, where God ordered that all the plunder be devoted to him, with no one taking anything for themselves.",
    scenes: [{
      text: "Among Jericho's ruins, you see a beautiful Babylonian robe, silver, and a bar of gold. No one is watching you at that moment.",
      choices: [
        { label: "Take the objects and hide them under your tent, thinking no one will notice", feedback: "You bury the robe, silver, and gold under the ground inside your own tent, convinced this private sin won't have public consequences.", path: "confidence" },
        { label: "Hesitate for a moment, knowing God had been clear about that plunder", feedback: "You remember the clear order not to take anything for personal use, but the temptation of those objects ends up outweighing the warning.", path: "struggle" },
      ],
    }],
    ending: "Israel is defeated in the next battle, at Ai, because of this hidden sin. When the truth is discovered, Achan and his family face the severest consequences for what seemed like a well-kept secret.",
    reflection: "One person's hidden sin affected an entire nation, a reminder that nothing truly stays hidden from God.",
    endings: {
      confidence: {
        ending: "You take the objects and hide them under your tent without a second thought, convinced no one will notice. Israel is defeated in the next battle, at Ai, because of this hidden sin. When the truth is discovered, Achan and his family face the severest consequences for what seemed like a well-kept secret.",
        reflection: "Your version of Achan didn't even hesitate before disobeying a clear order from God. The certainty that 'no one will notice' is often the doorway to the costliest sin.",
      },
      struggle: {
        ending: "You hesitate for a moment, remembering God's clear order about that plunder, but the temptation of those objects ends up outweighing the warning. Israel is defeated in the next battle, at Ai, because of this hidden sin. When the truth is discovered, Achan and his family face the severest consequences for what seemed like a well-kept secret.",
        reflection: "Your version of Achan did recognize the warning before disobeying it. Knowing something is wrong doesn't stop the temptation by itself — resisting it takes an active decision.",
      },
    },
  },
  {
    id: "deborah",
    era: "Conquest and Judges",
    character: "Deborah",
    tierColor: "#00bbf9",
    title: "Rising Up to Lead",
    ref: "Judges 4",
    intro: "You are Deborah, judge and prophetess of Israel, at a time when the people have been oppressed twenty years by the Canaanite king Jabin and his general Sisera.",
    scenes: [{
      text: "You call the general Barak and tell him God has commanded him to go to battle. Barak answers, 'If you go with me, I will go; but if not, I will not go.'",
      choices: [
        { label: "Agree to go with Barak into battle, without hesitation", feedback: "You tell him, 'I will go with you; but the road you are taking will not lead to your honor, for the Lord will deliver Sisera into the hands of a woman.' You go to the front without wavering.", path: "confidence" },
        { label: "Notice Barak's lack of courage before answering", feedback: "You sense that Barak needs your presence to have the courage to act, and decide to accompany him anyway for Israel's sake.", path: "struggle" },
      ],
    }],
    ending: "Israel defeats Sisera's army, and the enemy general ends up dead in the tent of another brave woman, Jael. Deborah and Barak sing a victory hymn together.",
    reflection: "Deborah led at a moment when no one else dared to, showing that leadership sometimes simply means being willing when others hesitate.",
    endings: {
      confidence: {
        ending: "You agree to go with Barak into battle without hesitation: 'I will go with you; but the road you are taking will not lead to your honor, for the Lord will deliver Sisera into the hands of a woman.' Israel defeats Sisera's army, and the enemy general ends up dead in the tent of another brave woman, Jael. Deborah and Barak sing a victory hymn together.",
        reflection: "Your version of Deborah didn't hesitate for a moment at Barak's request. Sometimes leading means saying yes right away when others are still deciding whether to dare.",
      },
      struggle: {
        ending: "You notice Barak's lack of courage before answering, and decide to accompany him anyway for Israel's sake, knowing he needs your presence to act. Israel defeats Sisera's army, and the enemy general ends up dead in the tent of another brave woman, Jael. Deborah and Barak sing a victory hymn together.",
        reflection: "Your version of Deborah saw someone else's weakness clearly and decided to fill the gap with her own presence. Leading sometimes means filling the space that another's fear leaves empty.",
      },
    },
  },
  {
    id: "gideon",
    era: "Conquest and Judges",
    character: "Gideon",
    tierColor: "#00bbf9",
    title: "300 Men Against an Army",
    ref: "Judges 6-7",
    intro: "You are Gideon, an ordinary man hiding while threshing wheat in a winepress so the Midianites won't steal it. An angel calls you a 'mighty warrior.'",
    scenes: [{
      text: "God reduces your army from 32,000 to just 300 men, so it will be clear the victory comes from him, not Israel's military strength.",
      choices: [
        { label: "Trust God's strange strategy despite military logic", feedback: "You accept the 300 men, with torches hidden in jars and trumpets instead of swords, trusting God's plan more than the numbers.", path: "confidence" },
        { label: "Ask for one more sign before advancing with so few men", feedback: "You sneak into the enemy camp at night and overhear a Midianite soldier recounting a dream that predicts your victory, which strengthens your confidence.", path: "struggle" },
      ],
    }],
    ending: "With only trumpets, broken jars, and torches, your 300 men cause panic and confusion throughout the entire Midianite camp, which ends up fighting itself. Israel wins a victory impossible to explain without God.",
    reflection: "Gideon went from hiding out of fear to leading an impossible victory, once he decided to trust a plan that didn't depend on his own strength.",
    endings: {
      confidence: {
        ending: "You trust God's strange strategy despite military logic, accepting the 300 men without asking for further confirmation. With only trumpets, broken jars, and torches, your 300 men cause panic and confusion throughout the entire Midianite camp, which ends up fighting itself. Israel wins a victory impossible to explain without God.",
        reflection: "Your version of Gideon trusted God's plan without needing additional confirmation. There's a point in faith where asking for more signs stops being prudence and starts being another form of doubt.",
      },
      struggle: {
        ending: "You ask for one more sign before advancing with so few men, sneaking into the enemy camp at night to overhear a dream that strengthens your confidence. With only trumpets, broken jars, and torches, your 300 men cause panic and confusion throughout the entire Midianite camp, which ends up fighting itself. Israel wins a victory impossible to explain without God.",
        reflection: "Your version of Gideon needed one more confirmation before taking the final step, and God gave it without reproaching the doubt. Asking for an honest sign, instead of faking a confidence you don't have, is also a form of faith.",
      },
    },
  },
  {
    id: "jephthah",
    era: "Conquest and Judges",
    character: "Jephthah",
    tierColor: "#00bbf9",
    title: "A Hasty Vow",
    ref: "Judges 11",
    intro: "You are Jephthah, a warrior rejected by your own family, now called to lead Israel against the Ammonites.",
    scenes: [{
      text: "Before going to battle, you make a hasty vow to God: if he gives you victory, you will sacrifice whatever comes out of your house first to greet you.",
      choices: [
        { label: "Make the vow hoping to secure victory at any cost", feedback: "You pronounce the vow without thinking through its specific consequences, trusting God will give you the victory you need.", path: "confidence" },
        { label: "Feel, even as you say it, that this vow is too open-ended and risky", feedback: "Part of you notices that promising something with no clear conditions is dangerous, but the urgency of battle silences that doubt.", path: "struggle" },
      ],
    }],
    ending: "Israel wins the battle, but the first to come out and greet you is your own daughter, your only child. The hasty vow brings you a grief that could have been avoided with more reflection before speaking.",
    reflection: "Words spoken in haste, even to God, can have consequences we don't imagine at the moment of saying them.",
    endings: {
      confidence: {
        ending: "You make the vow hoping to secure victory at any cost, without stopping to think through its specific consequences. Israel wins the battle, but the first to come out and greet you is your own daughter, your only child. The hasty vow brings you a grief that could have been avoided with more reflection before speaking.",
        reflection: "Your version of Jephthah promised without measuring the real scope of his words. Promises made in urgency, without thinking through what they actually mean, can cost what we love most.",
      },
      struggle: {
        ending: "You feel, even as you say it, that this vow is too open-ended and risky — but the urgency of battle silences that doubt. Israel wins the battle, but the first to come out and greet you is your own daughter, your only child. The hasty vow brings you a grief that could have been avoided with more reflection before speaking.",
        reflection: "Your version of Jephthah did feel the inner alarm before speaking, and ignored it anyway. Noticing the risk is worthless if you silence that voice right when it matters most to listen.",
      },
    },
  },
  {
    id: "samson",
    era: "Conquest and Judges",
    character: "Samson",
    tierColor: "#00bbf9",
    title: "The Final Strength",
    ref: "Judges 16",
    intro: "You are Samson, judge of Israel gifted with supernatural strength tied to a vow: never cut your hair. Delilah, whom you've become involved with, pressures you to reveal the secret of your strength.",
    scenes: [{
      text: "After resisting several times, you finally tell Delilah the truth. While you sleep in her lap, someone cuts your hair, and the Philistines capture you, gouge out your eyes, and set you to grinding grain in chains.",
      choices: [
        { label: "Recognize that you lost your strength by giving up something you should have protected", feedback: "In the darkness of prison, you reflect on how you revealed, bit by bit, something sacred that shouldn't have been bargained away by pressure or misplaced love.", path: "confidence" },
        { label: "Hold on to what little faith remains as your hair begins to grow back", feedback: "In captivity, something in you doesn't fully give up; deep down, you're still someone set apart for a purpose.", path: "struggle" },
      ],
    }],
    ending: "At a Philistine celebration, they bring you to their god's temple to mock you. You ask God for strength one last time, push the central pillars, and the temple collapses, defeating more enemies in your death than in your entire life.",
    reflection: "Samson's story shows that an extraordinary gift doesn't protect from bad decisions, but also that God's grace can offer one last chance even after repeated failure.",
    endings: {
      confidence: {
        ending: "You clearly recognize how you lost your strength by giving up, bit by bit, something you should have protected. At a Philistine celebration, they bring you to their god's temple to mock you. You ask God for strength one last time, push the central pillars, and the temple collapses, defeating more enemies in your death than in your entire life.",
        reflection: "Your version of Samson didn't hide from his own responsibility in the fall. Honestly recognizing how we got to a broken place can, paradoxically, be the first step toward one last chance.",
      },
      struggle: {
        ending: "You hold on to what little faith remains as your hair begins to grow back, not fully giving up despite your captivity. At a Philistine celebration, they bring you to their god's temple to mock you. You ask God for strength one last time, push the central pillars, and the temple collapses, defeating more enemies in your death than in your entire life.",
        reflection: "Your version of Samson didn't let total defeat extinguish the purpose he'd been set apart for. Sometimes an ember of faith remains even after losing almost everything — and that ember can be enough for one last meaningful act.",
      },
    },
  },
  {
    id: "ruth",
    era: "Conquest and Judges",
    character: "Ruth",
    tierColor: "#00bbf9",
    title: "Where You Go, I Will Go",
    ref: "Ruth 1",
    intro: "You are Ruth, a young Moabite woman, widowed like your mother-in-law Naomi. She has decided to return alone to Bethlehem and asks you to go back to your own family, your own people, your own gods.",
    scenes: [{
      text: "Your sister-in-law Orpah says goodbye in tears and returns home. Naomi insists, 'go back with your sister-in-law.'",
      choices: [
        { label: "Declare your complete loyalty: 'where you go I will go... your people will be my people and your God my God'", feedback: "You cling to Naomi and reject the easier option of returning to your familiar land, choosing an uncertain future by her side instead.", path: "confidence" },
        { label: "Weigh the safety of your homeland against the unknown of Bethlehem", feedback: "You know you'd have more security in your own land, but the bond with Naomi and what you've come to believe about her God outweighs the comfort.", path: "struggle" },
      ],
    }],
    ending: "You arrive in Bethlehem with Naomi, work gleaning in the fields, and end up marrying Boaz, a kinsman-redeemer. From your descendants will come King David, and centuries later, Jesus himself.",
    reflection: "Ruth chose loyalty and uncertainty over the comfort of the familiar, and that decision connected her to the greatest story of all.",
    endings: {
      confidence: {
        ending: "You declare your complete loyalty without hesitation: 'where you go I will go... your people will be my people and your God my God,' immediately rejecting the easier option of going home. You arrive in Bethlehem with Naomi, work gleaning in the fields, and end up marrying Boaz, a kinsman-redeemer. From your descendants will come King David, and centuries later, Jesus himself.",
        reflection: "Your version of Ruth didn't need to weigh the options for long: she decided once, and completely. Some loyalties are better declared all at once than halfway.",
      },
      struggle: {
        ending: "You weigh the safety of your homeland against the unknown of Bethlehem, knowing you'd have more security in your own land — but the bond with Naomi outweighs the comfort. You arrive in Bethlehem with Naomi, work gleaning in the fields, and end up marrying Boaz, a kinsman-redeemer. From your descendants will come King David, and centuries later, Jesus himself.",
        reflection: "Your version of Ruth honestly weighed what she was giving up before deciding to stay. A loyalty that's been weighed and consciously chosen is no less real than one declared without a second thought.",
      },
    },
  },
  {
    id: "naomi",
    era: "Conquest and Judges",
    character: "Naomi",
    tierColor: "#00bbf9",
    title: "From Bitterness to Hope",
    ref: "Ruth 1; 4",
    intro: "You are Naomi. You've lost your husband and your two sons in a foreign land, and return to Bethlehem feeling empty, with only your daughter-in-law Ruth at your side.",
    scenes: [{
      text: "Arriving in Bethlehem, the women of the town barely recognize you. You tell them, 'don't call me Naomi (meaning pleasant); call me Mara (bitter), because the Almighty has made my life very bitter.'",
      choices: [
        { label: "Let Ruth stay with you and help you, even though your heart is broken", feedback: "You let Ruth work for both of you, without pushing her away, even in the middle of your own grief and hopelessness.", path: "confidence" },
        { label: "Guide Ruth with the wisdom you still have, despite your own bitterness", feedback: "Though you feel empty, you advise Ruth on how to approach Boaz, using what you know of your people and their customs.", path: "struggle" },
      ],
    }],
    ending: "Ruth marries Boaz and they have a son, Obed. The women of the town tell you, 'Naomi has a son,' because you care for him as your own. Your story of emptiness ends in a restored family — the one that would lead to David's line.",
    reflection: "Naomi's bitterness wasn't the end of her story: another person's loyalty helped turn her emptiness into a new fullness.",
    endings: {
      confidence: {
        ending: "You let Ruth stay with you and help you, without pushing her away, even in the middle of your own grief and hopelessness. Ruth marries Boaz and they have a son, Obed. The women of the town tell you, 'Naomi has a son,' because you care for him as your own. Your story of emptiness ends in a restored family — the one that would lead to David's line.",
        reflection: "Your version of Naomi let someone else accompany her in the pain, instead of shutting down completely. Sometimes healing begins simply by letting yourself be helped.",
      },
      struggle: {
        ending: "You advise Ruth with the wisdom you still have on how to approach Boaz, even while feeling empty inside. Ruth marries Boaz and they have a son, Obed. The women of the town tell you, 'Naomi has a son,' because you care for him as your own. Your story of emptiness ends in a restored family — the one that would lead to David's line.",
        reflection: "Your version of Naomi kept giving from the little she had left, even in the middle of her own bitterness. Sometimes serving someone else amid your own pain is what opens the door to healing.",
      },
    },
  },
  {
    id: "boaz",
    era: "Conquest and Judges",
    character: "Boaz",
    tierColor: "#00bbf9",
    title: "The Kinsman-Redeemer",
    ref: "Ruth 2-4",
    intro: "You are Boaz, a prosperous man of Bethlehem, related to Naomi. One day you see a foreign Moabite young woman gleaning in your fields.",
    scenes: [{
      text: "You ask about her and learn she is Ruth, the one who has faithfully cared for Naomi. You have the chance to treat her like any other foreign gleaner, or as something more.",
      choices: [
        { label: "Order your workers to deliberately drop extra grain for her", feedback: "You tell Ruth she can stay in your fields, and secretly instruct your reapers to leave more grain than usual in her path.", path: "confidence" },
        { label: "Publicly honor her loyalty to Naomi in front of the other workers", feedback: "You tell her in front of everyone, 'I've been told all about what you have done for your mother-in-law.' You honor her openly for her character.", path: "struggle" },
      ],
    }],
    ending: "Boaz fulfills the role of kinsman-redeemer, marries Ruth, and together they have Obed, King David's grandfather — forever joining a Moabite foreigner to Israel's royal line.",
    reflection: "Boaz used his position and influence not for his own benefit, but to protect and honor someone vulnerable.",
    endings: {
      confidence: {
        ending: "You order your workers to deliberately drop extra grain for her, in secret, without her or anyone else noticing right away. Boaz fulfills the role of kinsman-redeemer, marries Ruth, and together they have Obed, King David's grandfather — forever joining a Moabite foreigner to Israel's royal line.",
        reflection: "Your version of Boaz chose to bless Ruth without needing anyone to know. Generosity that doesn't seek to be seen is often the most genuine kind.",
      },
      struggle: {
        ending: "You publicly honor her loyalty to Naomi in front of the other workers: 'I've been told all about what you have done for your mother-in-law.' Boaz fulfills the role of kinsman-redeemer, marries Ruth, and together they have Obed, King David's grandfather — forever joining a Moabite foreigner to Israel's royal line.",
        reflection: "Your version of Boaz chose to publicly honor someone others may have viewed with suspicion for being a foreigner. Sometimes protecting someone vulnerable means naming their worth in front of everyone, not only in private.",
      },
    },
  },

  // ---- Era: The united kingdom (new) ----
  {
    id: "hannah",
    era: "The united kingdom: Samuel, Saul, David, and Solomon",
    character: "Hannah",
    tierColor: "#e07a5f",
    title: "The Silent Prayer",
    ref: "1 Samuel 1",
    intro: "You are Hannah, a barren woman, deeply distressed at not being able to have children, while your husband's other wife mocks you constantly.",
    scenes: [{
      text: "At the shrine in Shiloh, you pray so intensely, moving your lips without making a sound, that the priest Eli thinks you're drunk.",
      choices: [
        { label: "Honestly explain your anguish and your vow to God to Eli", feedback: "You tell him, 'I have not been drinking wine or beer; I was pouring out my soul to the Lord.' You promise to dedicate your son to God's service if he grants him.", path: "confidence" },
        { label: "Feel shame at being misunderstood in your most vulnerable moment", feedback: "The misunderstanding hurts, but you decide to explain your heart anyway, instead of staying silent out of pride.", path: "struggle" },
      ],
    }],
    ending: "God grants you a son, Samuel, whom you bring to the temple as just a small boy to fulfill your vow. Samuel becomes one of the most important prophets and judges in Israel's history.",
    reflection: "Hannah's most silent, desperate prayer ended up giving Israel one of its most significant leaders.",
    endings: {
      confidence: {
        ending: "You honestly explain your anguish and your vow to God to Eli, without letting the misunderstanding silence you: 'I have not been drinking wine or beer; I was pouring out my soul to the Lord.' God grants you a son, Samuel, whom you bring to the temple as just a small boy to fulfill your vow. Samuel becomes one of the most important prophets and judges in Israel's history.",
        reflection: "Your version of Hannah didn't let Eli's misunderstanding silence her. Sometimes you need to explain your own pain out loud, even to the person who misread it first.",
      },
      struggle: {
        ending: "You feel real shame at being misunderstood in your most vulnerable moment, but decide to explain your heart anyway, instead of staying silent out of pride. God grants you a son, Samuel, whom you bring to the temple as just a small boy to fulfill your vow. Samuel becomes one of the most important prophets and judges in Israel's history.",
        reflection: "Your version of Hannah felt the shame of the misunderstanding and spoke up anyway. Honest vulnerability, uncomfortable as it is, often opens doors that proud silence keeps shut.",
      },
    },
  },
  {
    id: "samuel-call",
    era: "The united kingdom: Samuel, Saul, David, and Solomon",
    character: "Samuel",
    tierColor: "#e07a5f",
    title: "Speak, for Your Servant Is Listening",
    ref: "1 Samuel 3",
    intro: "You are Samuel, a boy serving in the temple under the priest Eli. One night, while you sleep, you hear a voice calling your name.",
    scenes: [{
      text: "You run to Eli thinking he called you, but he says he didn't, and sends you back to sleep. This happens two more times.",
      choices: [
        { label: "Keep responding each time you hear the voice, even without understanding what's happening", feedback: "You get up a third time, willing to obey even without fully understanding the situation.", path: "confidence" },
        { label: "Trust Eli's advice to answer, 'speak, Lord, for your servant is listening'", feedback: "When the voice calls you a fourth time, you answer exactly as Eli advised, opening the door to a message you weren't expecting.", path: "struggle" },
      ],
    }],
    ending: "God gives you a hard message about Eli's household, and over time you become a prophet and judge of Israel, God's voice for an entire nation for decades.",
    reflection: "Samuel's calling came at night, in repeated whispers, and required a boy to learn to recognize a voice he didn't yet know.",
    endings: {
      confidence: {
        ending: "You keep responding each time you hear the voice, willing to obey even without fully understanding what's happening. God gives you a hard message about Eli's household, and over time you become a prophet and judge of Israel, God's voice for an entire nation for decades.",
        reflection: "Your version of Samuel didn't wait to understand everything before continuing to respond. Sometimes obedience arrives before full understanding does, and that's fine.",
      },
      struggle: {
        ending: "You trust Eli's advice to answer, 'speak, Lord, for your servant is listening,' leaning on the wisdom of someone with more experience than you. God gives you a hard message about Eli's household, and over time you become a prophet and judge of Israel, God's voice for an entire nation for decades.",
        reflection: "Your version of Samuel knew how to lean on someone else's counsel when he wasn't sure what to do. Recognizing we don't have all the answers, and asking for help, is also a form of early wisdom.",
      },
    },
  },
  {
    id: "saul-disobedience",
    era: "The united kingdom: Samuel, Saul, David, and Solomon",
    character: "Saul",
    tierColor: "#e07a5f",
    title: "The Order You Didn't Keep",
    ref: "1 Samuel 15",
    intro: "You are Saul, Israel's first king. God has given you a clear order through the prophet Samuel: completely destroy everything belonging to the Amalekites, no exceptions.",
    scenes: [{
      text: "After the battle, you decide to spare King Agag and keep the best of the livestock, telling yourself it's to offer sacrifices to God.",
      choices: [
        { label: "Justify your decision as an acceptable way to worship God", feedback: "You convince yourself that keeping the best livestock 'to sacrifice to the Lord' is a reasonable excuse to deviate from the exact order.", path: "confidence" },
        { label: "Feel a pang of doubt about whether this really fulfills what God asked", feedback: "Part of you knows this isn't exactly what was commanded, but you go ahead anyway.", path: "struggle" },
      ],
    }],
    ending: "Samuel confronts you: 'to obey is better than sacrifice.' Because of this partial disobedience, God rejects your reign, and the throne will pass to another family.",
    reflection: "Saul didn't disobey completely; he disobeyed only in part, and discovered that half-obedience is still disobedience.",
    endings: {
      confidence: {
        ending: "You fully convince yourself that keeping the best livestock 'to sacrifice to the Lord' is a reasonable excuse, without any doubt left in your mind. Samuel confronts you: 'to obey is better than sacrifice.' Because of this partial disobedience, God rejects your reign, and the throne will pass to another family.",
        reflection: "Your version of Saul convinced himself so thoroughly that he didn't even feel the conflict of straying from the order. Justification that leaves no room for doubt is sometimes the most dangerous kind.",
      },
      struggle: {
        ending: "You feel a real pang of doubt about whether this fulfills what God asked, knowing deep down it isn't exactly what was commanded — but you go ahead anyway. Samuel confronts you: 'to obey is better than sacrifice.' Because of this partial disobedience, God rejects your reign, and the throne will pass to another family.",
        reflection: "Your version of Saul did feel the doubt before disobeying, and ignored it just the same. Sensing that something isn't quite right and acting anyway isn't innocence — it's a choice.",
      },
    },
  },
  {
    id: "jonathan",
    era: "The united kingdom: Samuel, Saul, David, and Solomon",
    character: "Jonathan",
    tierColor: "#e07a5f",
    title: "Friendship Above the Throne",
    ref: "1 Samuel 18-20",
    intro: "You are Jonathan, son of King Saul and rightful heir to Israel's throne. Your father has begun to see your friend David, that young shepherd who defeated Goliath, as a mortal threat.",
    scenes: [{
      text: "Your father directly orders that David be killed. You have to choose between loyalty to your father the king, or loyalty to your friend, whom you know God has chosen to be the next king in your place.",
      choices: [
        { label: "Warn David of the danger and help him escape, risking your father's fury", feedback: "You warn David in secret, in the field, with a covenant of friendship you place above your own claim to the throne.", path: "confidence" },
        { label: "Feel the conflict between family loyalty and doing what's right", feedback: "You love your father, but recognize what he's doing is unjust, and decide to act on what you know is right.", path: "struggle" },
      ],
    }],
    ending: "Jonathan protects David more than once, giving up his own claim to the throne in the process, with the words: 'you will be king over Israel, and I will be second to you.'",
    reflection: "Jonathan willingly gave up what was rightfully his, out of genuine friendship and recognizing God's purpose in someone else.",
    endings: {
      confidence: {
        ending: "You warn David of the danger and help him escape without hesitation, openly risking your father's fury. Jonathan protects David more than once, giving up his own claim to the throne in the process, with the words: 'you will be king over Israel, and I will be second to you.'",
        reflection: "Your version of Jonathan acted with immediate clarity about what was right, without letting the conflict paralyze him. Sometimes the most genuine loyalty shows in how quickly it chooses what's just.",
      },
      struggle: {
        ending: "You strongly feel the conflict between family loyalty and doing what's right, loving your father but recognizing what he's doing is unjust — and decide to act on what you know is right anyway. Jonathan protects David more than once, giving up his own claim to the throne in the process, with the words: 'you will be king over Israel, and I will be second to you.'",
        reflection: "Your version of Jonathan didn't stop loving his father in order to do what was right — he felt the conflict fully and still acted with integrity.",
      },
    },
  },
  {
    id: "nathan-confronts",
    era: "The united kingdom: Samuel, Saul, David, and Solomon",
    character: "Nathan",
    tierColor: "#e07a5f",
    title: "You Are That Man",
    ref: "2 Samuel 12",
    intro: "You are Nathan, prophet at King David's court. You know David has taken Uriah's wife and ordered his death to cover up his sin. No one dares confront the king.",
    scenes: [{
      text: "You come before David and tell him a story: a rich man with many sheep steals the only little lamb from a poor man to serve a guest. David becomes furious at that imaginary man.",
      choices: [
        { label: "Tell the king directly: 'you are that man'", feedback: "You look the most powerful king in the land in the eyes and tell him the truth without holding back, risking your own safety.", path: "confidence" },
        { label: "Choose the parable so David himself recognizes his sin", feedback: "You use a story so the king himself, without realizing it, pronounces his own sentence before you reveal the truth.", path: "struggle" },
      ],
    }],
    ending: "David recognizes his sin and repents deeply, later writing Psalm 51. Nathan's confrontation, though painful, leads to genuine restoration.",
    reflection: "Nathan risked his position to tell the truth to the most powerful man in the kingdom, showing that faithfulness to God sometimes demands courage before authority.",
    endings: {
      confidence: {
        ending: "You tell the king directly: 'you are that man,' looking him in the eyes without holding back from the start. David recognizes his sin and repents deeply, later writing Psalm 51. Nathan's confrontation, though painful, leads to genuine restoration.",
        reflection: "Your version of Nathan was direct from the very first moment, trusting that truth spoken plainly could reach even the most powerful king.",
      },
      struggle: {
        ending: "You choose to tell a parable so David himself, without realizing it, recognizes his sin before you reveal the truth head-on. David recognizes his sin and repents deeply, later writing Psalm 51. Nathan's confrontation, though painful, leads to genuine restoration.",
        reflection: "Your version of Nathan used strategy and patience to reach the same place direct confrontation would. Sometimes speaking truth wisely takes a longer road, but one that's just as courageous.",
      },
    },
  },
  {
    id: "solomon-wisdom",
    era: "The united kingdom: Samuel, Saul, David, and Solomon",
    character: "Solomon",
    tierColor: "#e07a5f",
    title: "Asking for Wisdom",
    ref: "1 Kings 3",
    intro: "You are Solomon, a young king freshly crowned after your father David's death. God appears to you in a dream at Gibeon and says, 'ask for whatever you want me to give you.'",
    scenes: [{
      text: "You have the chance to ask for anything: unlimited wealth, a long life, the death of your enemies, or something else entirely.",
      choices: [
        { label: "Ask for a discerning heart to govern and tell right from wrong", feedback: "You tell God, 'give your servant a discerning heart to govern your people and to distinguish between right and wrong.'", path: "confidence" },
        { label: "First acknowledge your own inexperience before asking for anything", feedback: "You admit before God, 'I am but a young man and do not know how to carry out my duties,' an honesty that precedes your request.", path: "struggle" },
      ],
    }],
    ending: "God is so pleased with your request that he grants you not only wisdom, but also riches and honor like no other king has had or will have.",
    reflection: "Solomon asked for what he needed to serve others well, not what he wanted for himself, and that made all the difference.",
    endings: {
      confidence: {
        ending: "You ask God directly for a discerning heart to govern and tell right from wrong, without hesitation: 'give your servant a discerning heart to govern your people.' God is so pleased with your request that he grants you not only wisdom, but also riches and honor like no other king has had or will have.",
        reflection: "Your version of Solomon knew exactly what to ask for and asked without hesitation. Sometimes maturity shows in knowing clearly what's actually needed.",
      },
      struggle: {
        ending: "You first acknowledge your own inexperience before God — 'I am but a young man and do not know how to carry out my duties' — before making your request. God is so pleased with your request that he grants you not only wisdom, but also riches and honor like no other king has had or will have.",
        reflection: "Your version of Solomon started by admitting what he didn't know, and that honesty preceded a wise request. Recognizing your own limits isn't weakness — sometimes it's the first step toward asking for the right thing.",
      },
    },
  },
  {
    id: "queen-of-sheba",
    era: "The united kingdom: Samuel, Saul, David, and Solomon",
    character: "The Queen of Sheba",
    tierColor: "#e07a5f",
    title: "Coming to See for Yourself",
    ref: "1 Kings 10",
    intro: "You are the Queen of Sheba, ruler of a distant kingdom. You've heard astonishing stories about King Solomon of Israel's wisdom, so extraordinary they're hard to believe.",
    scenes: [{
      text: "You decide to undertake a long, costly journey to see with your own eyes whether the rumors about Solomon are true, bringing hard questions to test him.",
      choices: [
        { label: "Ask Solomon every hard question and riddle you had prepared", feedback: "You put every question and riddle you could think of to him, and discover there's not a single thing he can't explain to you.", path: "confidence" },
        { label: "Pay close attention to everything around him, not just his words", feedback: "You notice his house, his table, his servants, and his offerings, and it all confirms what words alone couldn't fully prove.", path: "struggle" },
      ],
    }],
    ending: "You're left breathless and declare, 'not even half was told me; your wisdom and wealth are far greater than the report I heard.' You give him generous gifts before returning to your land.",
    reflection: "The Queen of Sheba didn't settle for rumor: she traveled to see for herself, and discovered reality surpassed what she'd been told.",
    endings: {
      confidence: {
        ending: "You ask Solomon every hard question and riddle you had prepared, testing him without holding back. You're left breathless and declare, 'not even half was told me; your wisdom and wealth are far greater than the report I heard.' You give him generous gifts before returning to your land.",
        reflection: "Your version of the Queen of Sheba directly tested what she had heard, instead of settling for reputation. Sometimes verifying the truth means asking the uncomfortable questions out loud.",
      },
      struggle: {
        ending: "You pay close attention to everything around Solomon, not just his words, noticing his house, his table, his servants, and his offerings. You're left breathless and declare, 'not even half was told me; your wisdom and wealth are far greater than the report I heard.' You give him generous gifts before returning to your land.",
        reflection: "Your version of the Queen of Sheba paid attention to details that words alone couldn't fully prove. Sometimes the most convincing evidence isn't in what's said, but in how it's lived.",
      },
    },
  },

  // ---- Era: The divided kingdoms (new) ----
  {
    id: "elijah-carmel",
    era: "The divided kingdoms and their prophets",
    character: "Elijah",
    tierColor: "#ff6b6b",
    title: "Fire on Mount Carmel",
    ref: "1 Kings 18",
    intro: "You are Elijah, the only prophet of God bold enough to publicly confront the 450 prophets of Baal, before all Israel, on Mount Carmel.",
    scenes: [{
      text: "You propose a test: each side prepares an altar with a sacrifice, without lighting the fire, and whichever God answers with fire from heaven will be recognized as the true one.",
      choices: [
        { label: "Mock the prophets of Baal with humor as they shout with no response", feedback: "You tell them to shout louder, that maybe their god is meditating, or traveling, or asleep — while they cry out in vain all morning.", path: "confidence" },
        { label: "Soak your own altar with water three times before praying, so there's no doubt about the miracle", feedback: "You have them fill the trenches around your altar with water, removing any possibility of trickery before crying out to God.", path: "struggle" },
      ],
    }],
    ending: "You pray just once, calmly, and God's fire falls from heaven, consuming the sacrifice, the wood, the stones, and even the water. All the people fall face down, crying, 'The Lord, he is God!'",
    reflection: "Elijah didn't win that day by shouting louder, but by the quiet certainty of whom he served.",
    endings: {
      confidence: {
        ending: "You mock the prophets of Baal with humor as they shout with no response, without doubting for a second who the true God is. You pray just once, calmly, and God's fire falls from heaven, consuming the sacrifice, the wood, the stones, and even the water. All the people fall face down, crying, 'The Lord, he is God!'",
        reflection: "Your version of Elijah mocked the false gods without fear, with a confidence that didn't need to be faked. True faith sometimes dares even to laugh at what others fear.",
      },
      struggle: {
        ending: "You soak your own altar with water three times before praying, removing every possible doubt about the miracle, even making the test harder on yourself. You pray just once, calmly, and God's fire falls from heaven, consuming the sacrifice, the wood, the stones, and even the water. All the people fall face down, crying, 'The Lord, he is God!'",
        reflection: "Your version of Elijah wanted to leave not even the smallest shadow of doubt, making the test harder on purpose. Sometimes the strongest faith isn't afraid to make the challenge harder for itself.",
      },
    },
  },
  {
    id: "elijah-juniper",
    era: "The divided kingdoms and their prophets",
    character: "Elijah",
    tierColor: "#ff6b6b",
    title: "The Whisper After the Storm",
    ref: "1 Kings 19",
    intro: "You are Elijah, right after your great victory over the prophets of Baal at Carmel. Queen Jezebel swears to kill you, and you flee into the desert, exhausted and deeply discouraged.",
    scenes: [{
      text: "You sit under a juniper tree and ask God to take your life: 'I have had enough, Lord. Take my life.' An angel touches you and feeds you, and then you walk 40 days to Mount Horeb.",
      choices: [
        { label: "Rest and eat what the angel provides, without demanding you keep going right away", feedback: "You accept the rest and food God provides before pushing yourself to continue, recognizing your own exhaustion.", path: "confidence" },
        { label: "Wait for God's presence, not in the strong wind or the earthquake, but somewhere else", feedback: "In the cave on the mountain, you feel a powerful wind, an earthquake, and a fire pass by, but God isn't in any of them — instead, in a gentle whisper.", path: "struggle" },
      ],
    }],
    ending: "In that silence, God asks you, 'what are you doing here, Elijah?' and gives you a new mission, along with the assurance that you're not as alone as you thought: there are seven thousand who haven't bowed to Baal.",
    reflection: "Even after a great spiritual victory, exhaustion and discouragement can come — and God responded first with rest, and then with a whisper, not more spectacle.",
    endings: {
      confidence: {
        ending: "You accept the rest and food the angel provides, without demanding you keep going right away, recognizing your own exhaustion without guilt. In that silence, God asks you, 'what are you doing here, Elijah?' and gives you a new mission, along with the assurance that you're not as alone as you thought: there are seven thousand who haven't bowed to Baal.",
        reflection: "Your version of Elijah let himself rest without feeling it was a spiritual failure. Sometimes obedience begins by accepting what the body needs before continuing to walk.",
      },
      struggle: {
        ending: "You wait attentively for God's presence, noticing he isn't in the powerful wind, the earthquake, or the fire, but in a gentle, quiet whisper. In that silence, God asks you, 'what are you doing here, Elijah?' and gives you a new mission, along with the assurance that you're not as alone as you thought: there are seven thousand who haven't bowed to Baal.",
        reflection: "Your version of Elijah learned to recognize God not in the spectacular, but in the quiet. Sometimes we look for a big sign when the answer arrives in a whisper.",
      },
    },
  },
  {
    id: "widow-zarephath",
    era: "The divided kingdoms and their prophets",
    character: "The widow of Zarephath",
    tierColor: "#ff6b6b",
    title: "The Last Flour",
    ref: "1 Kings 17",
    intro: "You are a foreign widow in Zarephath, amid a devastating drought, about to prepare the last meal for yourself and your son before expecting to die of hunger.",
    scenes: [{
      text: "A strange Israelite prophet, Elijah, asks you to first make him some bread, before cooking for yourself and your son, promising the flour and oil won't run out.",
      choices: [
        { label: "Trust a stranger's word and share the last of what you have", feedback: "You decide to give Elijah the little you have left, trusting a promise you had no logical reason to believe.", path: "confidence" },
        { label: "Feel the fear of being left with nothing if the promise doesn't come true", feedback: "The fear of risking your son's last meal is real, but something in the prophet's words convinces you to try.", path: "struggle" },
      ],
    }],
    ending: "The flour and oil don't run out through the whole drought, just as promised. Later, when your son dies, Elijah prays and God raises him, confirming further that this is a true prophet of God.",
    reflection: "The widow gave the last of what she had before being sure she'd have more, and discovered God's provision doesn't run out when shared in faith.",
    endings: {
      confidence: {
        ending: "You trust a stranger's word and share the last of what you have without further hesitation, believing a promise you had no logical reason to believe. The flour and oil don't run out through the whole drought, just as promised. Later, when your son dies, Elijah prays and God raises him, confirming further that this is a true prophet of God.",
        reflection: "Your version of the widow of Zarephath trusted an impossible-to-verify promise right away. Sometimes the most radical faith doesn't have time to doubt before acting.",
      },
      struggle: {
        ending: "You feel the real fear of being left with nothing if the promise doesn't come true, but something in the prophet's words convinces you to try anyway. The flour and oil don't run out through the whole drought, just as promised. Later, when your son dies, Elijah prays and God raises him, confirming further that this is a true prophet of God.",
        reflection: "Your version of the widow of Zarephath felt the real fear of risking the last of what she had, and trusted anyway. Faith doesn't always arrive without fear — sometimes it arrives with the fear fully intact and one step forward regardless.",
      },
    },
  },
  {
    id: "elisha-double",
    era: "The divided kingdoms and their prophets",
    character: "Elisha",
    tierColor: "#ff6b6b",
    title: "Asking for a Double Portion",
    ref: "2 Kings 2",
    intro: "You are Elisha, disciple of the prophet Elijah, knowing your mentor is about to be taken up to heaven. He asks you what you want him to do for you before he leaves.",
    scenes: [{
      text: "You have the chance to ask your mentor for anything before he disappears from your sight forever.",
      choices: [
        { label: "Ask for a double portion of his spirit, as befits the primary heir", feedback: "You tell him, 'let me inherit a double portion of your spirit,' asking not for comfort or wealth, but for the ability to continue his mission.", path: "confidence" },
        { label: "Refuse to leave your mentor, following him from town to town until the end", feedback: "You refuse to part from Elijah at every stage of the journey, determined to be present until the last possible moment.", path: "struggle" },
      ],
    }],
    ending: "You see Elijah taken up to heaven in a chariot and horses of fire, and his cloak falls on you. You pick up the cloak and strike the waters of the Jordan, which part, confirming the double portion was granted.",
    reflection: "Elisha asked not for comfort, but for the ability to continue a calling bigger than himself.",
    endings: {
      confidence: {
        ending: "You directly ask for a double portion of his spirit, as befits the primary heir, without hedging about what you truly need. You see Elijah taken up to heaven in a chariot and horses of fire, and his cloak falls on you. You pick up the cloak and strike the waters of the Jordan, which part, confirming the double portion was granted.",
        reflection: "Your version of Elisha knew how to ask for exactly what he needed to continue the calling, without settling for less. Sometimes clarity in what you ask for reveals how serious the pursuit is.",
      },
      struggle: {
        ending: "You refuse to leave your mentor, following him from town to town until the end, determined to be present no matter what. You see Elijah taken up to heaven in a chariot and horses of fire, and his cloak falls on you. You pick up the cloak and strike the waters of the Jordan, which part, confirming the double portion was granted.",
        reflection: "Your version of Elisha showed his commitment by staying present until the last possible moment. Sometimes faithfulness is shown simply by not leaving when it would be easier to.",
      },
    },
  },
  {
    id: "naaman",
    era: "The divided kingdoms and their prophets",
    character: "Naaman",
    tierColor: "#ff6b6b",
    title: "Dipping Seven Times",
    ref: "2 Kings 5",
    intro: "You are Naaman, commander of the Syrian army, a powerful and respected man, but afflicted with leprosy. A young Israelite servant girl in your house mentions a prophet in Samaria who might heal you.",
    scenes: [{
      text: "You arrive at Elisha's house expecting an impressive ritual, but the prophet doesn't even come out to meet you: he just sends a message for you to dip seven times in the Jordan River.",
      choices: [
        { label: "Get furious at first over how unimpressive the instruction is", feedback: "You feel insulted: 'Aren't the rivers of Damascus better?' and you're about to leave furious without obeying.", path: "confidence" },
        { label: "Listen to your servants, who convince you to try it anyway", feedback: "Your own servants reason with you: 'if the prophet had told you to do some great thing, would you not have done it?' and you decide to try, even though it seems too simple.", path: "struggle" },
      ],
    }],
    ending: "You dip seven times in the Jordan, and your skin becomes clean 'like that of a young boy.' You return to thank Elisha, declaring, 'now I know that there is no God in all the world except in Israel.'",
    reflection: "Naaman nearly lost his healing by waiting for something more impressive than a simple, humble instruction.",
    endings: {
      confidence: {
        ending: "You get furious at first over how unimpressive the instruction is, about to leave in anger without obeying — but you end up dipping seven times anyway. You dip seven times in the Jordan, and your skin becomes clean 'like that of a young boy.' You return to thank Elisha, declaring, 'now I know that there is no God in all the world except in Israel.'",
        reflection: "Your version of Naaman nearly let pride cost him his healing. The simplest instruction is sometimes the hardest for someone used to the impressive to accept.",
      },
      struggle: {
        ending: "You listen to your servants, who convince you to try it anyway even though the instruction seemed too simple. You dip seven times in the Jordan, and your skin becomes clean 'like that of a young boy.' You return to thank Elisha, declaring, 'now I know that there is no God in all the world except in Israel.'",
        reflection: "Your version of Naaman had the humility to listen to those with less power than him. Sometimes the wisdom we need most comes from someone we didn't expect to correct us.",
      },
    },
  },
  {
    id: "gehazi",
    era: "The divided kingdoms and their prophets",
    character: "Gehazi",
    tierColor: "#ff6b6b",
    title: "The Secret Greed",
    ref: "2 Kings 5",
    intro: "You are Gehazi, servant of the prophet Elisha. You've just seen your master refuse all the gifts Naaman, the healed general, offered him in gratitude.",
    scenes: [{
      text: "You think Elisha was too generous in refusing anything from Naaman, and decide to run after him in secret to ask for something for yourself, without your master knowing.",
      choices: [
        { label: "Run after Naaman and invent a lie to obtain silver and clothing", feedback: "You lie to Naaman, saying Elisha changed his mind and needs resources for some young prophets, and hide it all in secret.", path: "confidence" },
        { label: "Feel this might not be right, but go through with it anyway", feedback: "Part of you knows acting behind your master's back isn't right, but greed for what you saw refused outweighs it.", path: "struggle" },
      ],
    }],
    ending: "Elisha, who knows what happened even without being present, confronts you. For your greed and deceit, the leprosy that left Naaman clean sticks to you and your descendants forever.",
    reflection: "Gehazi wanted to secretly keep what his master had refused on principle, discovering that nothing truly stays hidden.",
    endings: {
      confidence: {
        ending: "You run after Naaman and invent a lie without hesitating, saying Elisha changed his mind and needs resources, hiding it all in secret. Elisha, who knows what happened even without being present, confronts you. For your greed and deceit, the leprosy that left Naaman clean sticks to you and your descendants forever.",
        reflection: "Your version of Gehazi lied without conscience stopping him for even a moment. When greed acts without resistance, it leaves no room for the reflection that could have stopped it.",
      },
      struggle: {
        ending: "You feel this might not be right, but go through with it anyway, letting the greed for what you saw refused outweigh the doubt. Elisha, who knows what happened even without being present, confronts you. For your greed and deceit, the leprosy that left Naaman clean sticks to you and your descendants forever.",
        reflection: "Your version of Gehazi did feel something was wrong, and did it anyway. A conscience that warns and is ignored twice doesn't cause the sin, but it does make it more deliberate.",
      },
    },
  },
  {
    id: "naboth",
    era: "The divided kingdoms and their prophets",
    character: "Naboth",
    tierColor: "#ff6b6b",
    title: "The Vineyard That Wasn't for Sale",
    ref: "1 Kings 21",
    intro: "You are Naboth, owner of a vineyard next to King Ahab's palace in Jezreel, a vineyard that belonged to your family for generations.",
    scenes: [{
      text: "King Ahab offers to buy it or trade it for a better one, but for you this land isn't just business: it's your ancestors' inheritance, something Israel's law protects across generations.",
      choices: [
        { label: "Firmly refuse: 'the Lord forbid that I should give you the inheritance of my ancestors'", feedback: "You reject the king's offer, knowing that accepting would mean giving up something not yours to sell, even if the king himself asks.", path: "confidence" },
        { label: "Feel the pressure of refusing something directly to the king of Israel", feedback: "You know refusing the king carries risk, but your conviction about the family inheritance outweighs the fear of his reaction.", path: "struggle" },
      ],
    }],
    ending: "Queen Jezebel, seeing her husband Ahab depressed over the refusal, arranges false witnesses who accuse you unjustly, and you're executed. God, however, sends Elijah to confront Ahab over this great injustice.",
    reflection: "Naboth paid with his life for upholding a principle about inheritance that God's law protected, and that injustice didn't go unnoticed by God.",
    endings: {
      confidence: {
        ending: "You firmly refuse: 'the Lord forbid that I should give you the inheritance of my ancestors,' without the king's authority making you waver. Queen Jezebel, seeing her husband Ahab depressed over the refusal, arranges false witnesses who accuse you unjustly, and you're executed. God, however, sends Elijah to confront Ahab over this great injustice.",
        reflection: "Your version of Naboth didn't tremble before royal authority in defending what was right. Sometimes the firmest conviction is also the costliest.",
      },
      struggle: {
        ending: "You feel the real pressure of refusing something directly to the king of Israel, knowing the risk involved, but your conviction about the family inheritance outweighs the fear. Queen Jezebel, seeing her husband Ahab depressed over the refusal, arranges false witnesses who accuse you unjustly, and you're executed. God, however, sends Elijah to confront Ahab over this great injustice.",
        reflection: "Your version of Naboth felt the real weight of the risk and held his conviction anyway. Principled courage doesn't always arrive without fear — sometimes it arrives with the fear fully felt.",
      },
    },
  },
  {
    id: "hezekiah",
    era: "The divided kingdoms and their prophets",
    character: "Hezekiah",
    tierColor: "#ff6b6b",
    title: "Spreading the Letter Before God",
    ref: "2 Kings 19",
    intro: "You are Hezekiah, king of Judah. The powerful Assyrian army, under King Sennacherib, surrounds Jerusalem, and you've received a letter full of threats and insults against your God.",
    scenes: [{
      text: "You hold the threatening letter in your hands, with the city completely surrounded and no visible human help on the horizon.",
      choices: [
        { label: "Go up to the temple and literally spread the letter before God in prayer", feedback: "You take the letter to the temple, spread it out before the Lord, and pray: 'give ear, Lord, and hear; open your eyes, Lord, and see.'", path: "confidence" },
        { label: "Consult the prophet Isaiah before making any military decision", feedback: "You send messengers to Isaiah, seeking a prophetic word before acting only on your own judgment in the face of the threat.", path: "struggle" },
      ],
    }],
    ending: "That very night, an angel of the Lord strikes the Assyrian army, and Sennacherib withdraws defeated without touching Jerusalem. A frightened king's prayer became a historic deliverance.",
    reflection: "Hezekiah brought his biggest problem literally before God, instead of facing it alone with his own resources.",
    endings: {
      confidence: {
        ending: "You go up to the temple and literally spread the letter before God in prayer, taking your biggest problem directly to him with no intermediary. That very night, an angel of the Lord strikes the Assyrian army, and Sennacherib withdraws defeated without touching Jerusalem. A frightened king's prayer became a historic deliverance.",
        reflection: "Your version of Hezekiah went straight to God with the exact problem threatening him. Sometimes the most effective prayer is the most literal and concrete.",
      },
      struggle: {
        ending: "You consult the prophet Isaiah before making any military decision, seeking a prophetic word before trusting only your own judgment. That very night, an angel of the Lord strikes the Assyrian army, and Sennacherib withdraws defeated without touching Jerusalem. A frightened king's prayer became a historic deliverance.",
        reflection: "Your version of Hezekiah sought prophetic confirmation before acting in the middle of the crisis. Asking someone wiser for a word isn't weak leadership — it's prudence.",
      },
    },
  },
  {
    id: "josiah",
    era: "The divided kingdoms and their prophets",
    character: "Josiah",
    tierColor: "#ff6b6b",
    title: "The Forgotten Book",
    ref: "2 Kings 22-23",
    intro: "You are Josiah, who became king of Judah at age eight, amid generations of idolatry. During temple repairs, your workers find an ancient, nearly forgotten scroll.",
    scenes: [{
      text: "They read you the scroll's contents, the Book of the Law, and you discover how far your people had drifted from what God had commanded generations before. You tear your clothes in anguish.",
      choices: [
        { label: "Act immediately to reform worship throughout the kingdom according to what you read", feedback: "You order the destruction of idolatrous altars, restore the celebration of Passover, and renew the people's covenant with God before everyone.", path: "confidence" },
        { label: "First seek a prophetic word before acting on what you found", feedback: "You send to consult the prophetess Huldah before acting, seeking confirmation that this discovery truly comes from God.", path: "struggle" },
      ],
    }],
    ending: "Josiah leads the greatest religious reform in Judah's history, restoring worship to God that had been lost for generations, though the kingdom was already headed toward exile because of earlier kings' sins.",
    reflection: "A forgotten, rediscovered book led a young king to lead the greatest return to God his nation had seen in years.",
    endings: {
      confidence: {
        ending: "You act immediately to reform worship throughout the kingdom according to what you read, ordering the idolatrous altars destroyed without waiting for further confirmation. Josiah leads the greatest religious reform in Judah's history, restoring worship to God that had been lost for generations, though the kingdom was already headed toward exile because of earlier kings' sins.",
        reflection: "Your version of Josiah acted with immediate urgency over what he discovered. Sometimes the right response to newly found truth is to act now, without waiting further.",
      },
      struggle: {
        ending: "You first seek a prophetic word before acting on what you found, sending to consult the prophetess Huldah to confirm the discovery truly came from God. Josiah leads the greatest religious reform in Judah's history, restoring worship to God that had been lost for generations, though the kingdom was already headed toward exile because of earlier kings' sins.",
        reflection: "Your version of Josiah wanted confirmation before acting on something this big. Seeking counsel before a massive reform doesn't delay obedience — it makes it firmer.",
      },
    },
  },
  {
    id: "jehoshaphat",
    era: "The divided kingdoms and their prophets",
    character: "Jehoshaphat",
    tierColor: "#ff6b6b",
    title: "We Don't Know What to Do, But Our Eyes Are on You",
    ref: "2 Chronicles 20",
    intro: "You are Jehoshaphat, king of Judah. An army of several enemy nations unites against you, and you're told they're already on the way, far outnumbering your own troops.",
    scenes: [{
      text: "You feel genuine fear at the news, and decide to call all of Judah to fast and seek God together, instead of reacting only with military strategy.",
      choices: [
        { label: "Pray publicly: 'we don't know what to do, but our eyes are on you'", feedback: "Before the whole assembled people, you admit your own lack of answers and turn everyone's gaze toward God.", path: "confidence" },
        { label: "Put singers at the front of the army to praise before the battle", feedback: "You follow the strange prophetic instruction to put worshipers at the front, singing praises, instead of armed soldiers.", path: "struggle" },
      ],
    }],
    ending: "While the people sing and praise, God causes confusion among the enemy armies, who end up fighting each other. Judah doesn't even have to fight: just gather the plunder.",
    reflection: "Jehoshaphat faced a real danger by openly admitting he had no answer, and found victory in worship before strategy.",
    endings: {
      confidence: {
        ending: "You pray publicly before the whole assembled people: 'we don't know what to do, but our eyes are on you,' admitting your own lack of answers without shame. While the people sing and praise, God causes confusion among the enemy armies, who end up fighting each other. Judah doesn't even have to fight: just gather the plunder.",
        reflection: "Your version of Jehoshaphat admitted publicly that he had no answer, and that honesty turned an entire people toward God. Sometimes leading well means naming your own limits out loud.",
      },
      struggle: {
        ending: "You put singers at the front of the army to praise before the battle, following a prophetic instruction that makes no conventional military sense. While the people sing and praise, God causes confusion among the enemy armies, who end up fighting each other. Judah doesn't even have to fight: just gather the plunder.",
        reflection: "Your version of Jehoshaphat obeyed a strategy that made no human sense, trusting worship more than tactics. Sometimes the strangest obedience is the one God uses most.",
      },
    },
  },
  {
    id: "athaliah",
    era: "The divided kingdoms and their prophets",
    character: "Joash",
    tierColor: "#ff6b6b",
    title: "The Hidden Boy King",
    ref: "2 Kings 11",
    intro: "You are Joash. When you were only a year old, your grandmother, Queen Athaliah, had the whole royal family killed to seize the throne. Your aunt hid you in the Temple, where you've grown up in secret for six years.",
    scenes: [{
      text: "The priest Jehoiada has decided it's time to reveal you as the rightful king of Judah, secretly organizing the Temple guards for your protection.",
      choices: [
        { label: "Trust Jehoiada's plan, even though it means enormous risk to your life", feedback: "At seven years old, you trust the adults who have protected you in secret this whole time, and present yourself to the people as king.", path: "confidence" },
        { label: "Feel the weight of a story you didn't choose, but that is now yours", feedback: "You didn't ask to be born into this power struggle, but you accept the role given to you at the moment it's presented.", path: "struggle" },
      ],
    }],
    ending: "Joash is crowned king, Athaliah is deposed and executed, and the people renew their covenant with God. Joash, guided by Jehoiada through his youth, restores the Temple that had fallen into neglect.",
    reflection: "Joash survived and reached the throne not by his own strength, but because others risked everything to protect him until it was his time.",
    endings: {
      confidence: {
        ending: "You trust Jehoiada's plan without the enormous risk to your life making you hesitate, presenting yourself to the people as king at age seven. Joash is crowned king, Athaliah is deposed and executed, and the people renew their covenant with God. Joash, guided by Jehoiada through his youth, restores the Temple that had fallen into neglect.",
        reflection: "Your version of Joash trusted those who had protected him without questioning the plan at that decisive moment. Sometimes trust built quietly over years is what carries the most exposed moment.",
      },
      struggle: {
        ending: "You feel the real weight of a story you didn't choose, but accept the role given to you at the moment it's presented, without having asked for it. Joash is crowned king, Athaliah is deposed and executed, and the people renew their covenant with God. Joash, guided by Jehoiada through his youth, restores the Temple that had fallen into neglect.",
        reflection: "Your version of Joash didn't choose to be born into that power struggle, but accepted the role anyway when the moment came. We don't always choose the story we're born into — but we can choose how we live it.",
      },
    },
  },

  // ---- Era: Exile and return (new) ----
  {
    id: "isaiah-call",
    era: "Exile and return",
    character: "Isaiah",
    tierColor: "#9b5de5",
    title: "Here Am I, Send Me",
    ref: "Isaiah 6",
    intro: "You are Isaiah. In the year King Uzziah died, you have an overwhelming vision: the Lord seated on a high throne, with seraphim crying, 'holy, holy, holy.'",
    scenes: [{
      text: "You feel deeply unworthy before that holiness: 'Woe to me! I am ruined! For I am a man of unclean lips... and my eyes have seen the King.' A seraph touches your lips with a live coal from the altar.",
      choices: [
        { label: "Answer immediately when you hear God ask, 'Whom shall I send?'", feedback: "Without anyone asking you directly, you answer, 'here am I, send me,' volunteering for a mission you don't even know yet." },
        { label: "Let the purification of the burning coal change something in you first", feedback: "You feel your guilt taken away and your sin atoned for before feeling capable of offering yourself for any mission." },
      ],
    }],
    ending: "God sends you with a hard message for a people who won't want to listen, but you accept the mission anyway, becoming one of the most quoted prophets in the whole Bible.",
    reflection: "Isaiah volunteered before knowing the details of the mission, trusting that answering God's call was worth it with no conditions attached.",
  },
  {
    id: "jeremiah-call",
    era: "Exile and return",
    character: "Jeremiah",
    tierColor: "#9b5de5",
    title: "Before I Formed You, I Knew You",
    ref: "Jeremiah 1",
    intro: "You are Jeremiah, a young man God calls to be a prophet to the nations. Your first reaction is deep doubt about your own ability.",
    scenes: [{
      text: "You tell God, 'Alas, Sovereign Lord, I do not know how to speak; I am too young!' You feel the task is too big for someone as young and inexperienced as you.",
      choices: [
        { label: "Trust God's answer: 'do not say, I am too young; you must go to everyone I send you to'", feedback: "You accept that the validity of the call doesn't depend on your age or experience, but on who sends you." },
        { label: "Feel God touch your mouth and put his words in it, like a physical confirmation", feedback: "You feel God's hand touch your mouth, and his words, 'I have put my words in your mouth,' give you a confidence you didn't have before." },
      ],
    }],
    ending: "You become the prophet who announces, in tears, the coming judgment on Jerusalem, earning the title 'the weeping prophet' for your compassion in delivering such a painful message.",
    reflection: "Jeremiah was called before he felt ready, and discovered that God's call doesn't wait until we feel fully prepared.",
  },
  {
    id: "ezekiel-bones",
    era: "Exile and return",
    character: "Ezekiel",
    tierColor: "#9b5de5",
    title: "The Valley of Dry Bones",
    ref: "Ezekiel 37",
    intro: "You are Ezekiel, a prophet exiled in Babylon along with your people. God takes you in a vision to a valley full of completely dry bones, a symbol of Israel's lost hope.",
    scenes: [{
      text: "God asks you, 'can these bones live?' You answer, 'Sovereign Lord, you alone know.' Then he orders you to prophesy to those bones, something that seems absurd to do.",
      choices: [
        { label: "Prophesy to the bones exactly as God instructs, without questioning it", feedback: "You speak to dry bones as if they could hear you, and start to hear a noise: bones coming together, bone to bone, before your very eyes." },
        { label: "Feel the symbolic weight of speaking hope to something that seems completely dead", feedback: "You understand you're not speaking only to literal bones, but to the nearly extinguished hope of an entire exiled people." },
      ],
    }],
    ending: "The bones become covered with tendons, flesh, and skin, and finally God's breath enters them, forming a vast army of living people. The vision announces Israel's future restoration.",
    reflection: "Ezekiel prophesied life to what seemed completely dead, a reminder that no situation is beyond God's restoring power.",
  },
  {
    id: "fiery-furnace-three",
    era: "Exile and return",
    character: "Shadrach, Meshach, and Abednego",
    tierColor: "#9b5de5",
    title: "The Fiery Furnace",
    ref: "Daniel 3",
    intro: "You are three young Jews exiled in Babylon, holding high administrative positions. King Nebuchadnezzar has ordered everyone to bow before a giant golden statue, on pain of being burned alive.",
    scenes: [{
      text: "You refuse to bow, and are brought before the furious king, who gives you one last chance before throwing you into the blazing furnace.",
      choices: [
        { label: "Declare: 'our God can deliver us, but even if he does not, we will not worship your statue'", feedback: "You respond with a faith that doesn't depend on the outcome: you trust God even without a guarantee of being rescued from the flames." },
        { label: "Stand firm together, knowing the decision could cost your lives", feedback: "You support each other in the decision, knowing facing this together is easier than facing it alone." },
      ],
    }],
    ending: "You're thrown into a furnace heated seven times hotter than usual, but you walk inside the flames alongside a fourth figure, and not even your clothes smell of smoke when you come out. Nebuchadnezzar recognizes the power of your God.",
    reflection: "Their faith didn't depend on being rescued: they were willing to trust God even if the fire consumed them.",
  },
  {
    id: "nebuchadnezzar",
    era: "Exile and return",
    character: "Nebuchadnezzar",
    tierColor: "#9b5de5",
    title: "From Pride to Humility",
    ref: "Daniel 4",
    intro: "You are Nebuchadnezzar, the most powerful king on earth, looking out from your palace at the greatness of Babylon that you yourself built.",
    scenes: [{
      text: "You say to yourself, 'Is this not the great Babylon I have built... by my mighty power and for the glory of my majesty?' At that instant, a voice from heaven announces your judgment for pride.",
      choices: [
        { label: "Recognize, after losing your sanity for a time, that power comes from God", feedback: "After living like a wild animal for seven years, you finally raise your eyes to heaven, and your sanity is restored." },
        { label: "Learn to give glory to God instead of to yourself", feedback: "You declare, 'now I... praise and exalt and glorify the King of heaven, because... he is able to humble those who walk in pride.'" },
      ],
    }],
    ending: "Your reason and your kingdom are restored, and you end up publicly acknowledging that Israel's God truly rules over the kingdoms of men.",
    reflection: "Even the most powerful king of his time needed to learn, the hard way, that all human greatness depends on God.",
  },
  {
    id: "belshazzar",
    era: "Exile and return",
    character: "Belshazzar",
    tierColor: "#9b5de5",
    title: "The Writing on the Wall",
    ref: "Daniel 5",
    intro: "You are Belshazzar, king of Babylon, hosting a great banquet for a thousand of your nobles. To impress them, you order the sacred vessels your predecessor took from Jerusalem's Temple brought out to drink from.",
    scenes: [{
      text: "In the middle of the party, a hand appears out of nowhere and writes mysterious words on the wall of the hall. Terror seizes you instantly.",
      choices: [
        { label: "Immediately call all your wise men, even though none can interpret the writing", feedback: "You summon astrologers and diviners from across the kingdom, but none can read or explain the message on the wall." },
        { label: "Finally agree to call Daniel, recommended by the queen mother", feedback: "You send for Daniel, an elderly man already retired from court, whose wisdom had been legendary since Nebuchadnezzar's time." },
      ],
    }],
    ending: "Daniel interprets the message: 'Mene, Mene, Tekel, Parsin' — your kingdom has been weighed and found wanting, and will be given to the Medes and Persians. That very night, Belshazzar dies and the kingdom falls.",
    reflection: "Belshazzar used sacred objects for his own glory at a party, never imagining that same night would be the last of his reign.",
  },
  {
    id: "ezra",
    era: "Exile and return",
    character: "Ezra",
    tierColor: "#9b5de5",
    title: "Reading the Law to the People",
    ref: "Nehemiah 8",
    intro: "You are Ezra, priest and scribe, back in Jerusalem after the exile. The people, gathered as one, ask you to read them the Book of the Law of Moses.",
    scenes: [{
      text: "You climb onto a wooden platform built specially for this, and read the book aloud from daybreak until noon, before men, women, and all who could understand.",
      choices: [
        { label: "Read clearly and explain the meaning so the people truly understand", feedback: "You make sure the reading isn't just an empty ritual, but something the people can genuinely understand and apply to their lives." },
        { label: "Let the people weep on hearing how far they had drifted from the Law", feedback: "The people weep hearing the Word, but you remind them: 'do not grieve, for the joy of the Lord is your strength.'" },
      ],
    }],
    ending: "The people celebrate the Festival of Tabernacles with a joy they hadn't experienced 'since the days of Joshua,' renewing their relationship with God's Word after generations of exile.",
    reflection: "Ezra understood that returning from exile wasn't enough: the people needed to truly reconnect with God's Word for that return to have meaning.",
  },
  {
    id: "nehemiah-wall",
    era: "Exile and return",
    character: "Nehemiah",
    tierColor: "#9b5de5",
    title: "Rebuilding Amid Opposition",
    ref: "Nehemiah 2-6",
    intro: "You are Nehemiah, cupbearer to the Persian king, living comfortably in the palace, when you learn Jerusalem's walls remain in ruins, decades after the return from exile.",
    scenes: [{
      text: "You get the king's permission to go rebuild the wall, but as soon as you start, Sanballat and Tobiah mock you and then threaten to attack the workers.",
      choices: [
        { label: "Organize the workers to build with one hand and hold a weapon with the other", feedback: "You divide the people into shifts: half work while the other half stands guard armed, without stopping the work over the threats." },
        { label: "Respond to the mockery with a simple line, without letting it distract you from the work", feedback: "When invited to a suspicious meeting outside the city, you answer, 'I am doing a great work and cannot come down. Why should the work stop?'" },
      ],
    }],
    ending: "Despite constant opposition, the wall is completed in just 52 days, an achievement so fast that even Israel's enemies acknowledge 'this work had been done with the help of our God.'",
    reflection: "Nehemiah didn't let mockery or threats distract him from the task he knew he had to finish.",
  },
  {
    id: "mordecai",
    era: "Exile and return",
    character: "Mordecai",
    tierColor: "#9b5de5",
    title: "Refusing to Bow",
    ref: "Esther 3",
    intro: "You are Mordecai, a Jew serving at the gate of the Persian palace, and adoptive cousin of Queen Esther, though no one at court knows that relation.",
    scenes: [{
      text: "The king has promoted Haman to the highest position in the kingdom, and ordered everyone to bow before him as he passes. You refuse to do it.",
      choices: [
        { label: "Stand firm in your refusal, even knowing it could bring consequences", feedback: "Day after day you refuse to bow, while the other officials ask why you're disobeying such a simple order." },
        { label: "Trust that your convictions matter more than avoiding conflict", feedback: "You know bowing to Haman would mean something your faith doesn't allow, and decide to hold that line despite the risk." },
      ],
    }],
    ending: "Your refusal enrages Haman so much that he decides not only to take revenge on you, but to exterminate your entire people. But that same chain of events later leads to Esther's courage and Haman's own downfall.",
    reflection: "Mordecai's firmness in a seemingly small gesture set off a chain of events that would end up saving his entire people.",
  },
  {
    id: "cyrus",
    era: "Exile and return",
    character: "Cyrus",
    tierColor: "#9b5de5",
    title: "The Decree of Freedom",
    ref: "Ezra 1",
    intro: "You are Cyrus, king of Persia, having just conquered the Babylonian empire. Among your new subjects are thousands of exiled Jews who dream of returning to their land.",
    scenes: [{
      text: "As a foreign king who doesn't even fully know Israel's God, you feel an unusual conviction to let this captive people return to rebuild their temple.",
      choices: [
        { label: "Issue the decree allowing the return and rebuilding of Jerusalem's Temple", feedback: "You declare, 'the Lord, the God of heaven... has appointed me to build a temple for him at Jerusalem.' You allow the people to return freely." },
        { label: "Return the sacred Temple objects that Babylon had taken as plunder", feedback: "You order thousands of gold and silver vessels returned, which had been looted from the Temple generations before." },
      ],
    }],
    ending: "Thousands of Jews return to Jerusalem under your decree, beginning the reconstruction of the Temple after seventy years of exile, fulfilling a prophecy spoken long before you were born.",
    reflection: "Cyrus, a king from another nation and another faith, ended up fulfilling a purpose of God announced centuries earlier, without knowing he was part of a much bigger plan.",
  },
  {
    id: "zerubbabel",
    era: "Exile and return",
    character: "Zerubbabel",
    tierColor: "#9b5de5",
    title: "Not by Might, but by My Spirit",
    ref: "Ezra 3; Zechariah 4",
    intro: "You are Zerubbabel, leader of the Jews who returned from exile, tasked with rebuilding Jerusalem's Temple on the ruins left by the Babylonians.",
    scenes: [{
      text: "Resources are scarce, opposition from neighboring peoples is constant, and many elders who remember the original Temple weep seeing how modest the new foundations are.",
      choices: [
        { label: "Receive with hope God's word through Zechariah: 'not by might, nor by power, but by my Spirit'", feedback: "You understand the rebuilding won't depend on your own limited resources, but on the strength God provides." },
        { label: "Persevere, laying the first stone despite the tears of those who remember the past", feedback: "You continue the work even when the contrast with Solomon's earlier Temple is painful for many who saw it." },
      ],
    }],
    ending: "Despite years of delays and opposition, the Temple is finally completed, and the people celebrate its dedication with joy, marking a new beginning for worship in Jerusalem.",
    reflection: "Zerubbabel learned that small, modest beginnings shouldn't be despised when they're sustained by God's purpose.",
  },

  // ---- Era: Wisdom and minor prophets (new) ----
  {
    id: "job-whirlwind",
    era: "Wisdom, Psalms, and the minor prophets",
    character: "Job",
    tierColor: "#00f5d4",
    title: "The Answer from the Storm",
    ref: "Job 38-42",
    intro: "You are Job. You've lost everything: your children, your wealth, your health. Your friends have spent whole chapters trying to explain your suffering, and you yourself have demanded a direct answer from God.",
    scenes: [{
      text: "Finally, God answers you, not with an explanation of why you suffered, but with a series of overwhelming questions: 'Where were you when I laid the earth's foundation?'",
      choices: [
        { label: "Recognize the limits of your own understanding before God's greatness", feedback: "You answer, 'I spoke of things I did not understand, things too wonderful for me to know.'" },
        { label: "Find peace not in answers, but in God's very presence", feedback: "You say, 'my ears had heard of you but now my eyes have seen you.' You didn't receive explanations, but you received a real encounter." },
      ],
    }],
    ending: "God restores Job's fortune to double what he had before, and gives him new children. Job never receives a full explanation for his suffering, but finds something different: a genuine encounter with God.",
    reflection: "Sometimes the answer to our suffering isn't a clear explanation, but a deeper encounter with the one who is above all our questions.",
  },
  {
    id: "hosea",
    era: "Wisdom, Psalms, and the minor prophets",
    character: "Hosea",
    tierColor: "#00f5d4",
    title: "Loving the One Who Was Unfaithful",
    ref: "Hosea 1-3",
    intro: "You are Hosea, prophet of Israel. God has given you a strange, painful command: marry Gomer, a woman you know will be unfaithful to you, as a living symbol of God's love for an unfaithful Israel.",
    scenes: [{
      text: "After years of marriage, Gomer leaves you and ends up being sold as a slave. God asks you something even harder: go find her and buy her back.",
      choices: [
        { label: "Go find her and pay for her freedom, despite everything she did", feedback: "You pay fifteen pieces of silver and some barley for her, taking her back as your wife instead of leaving her in the slavery she had chosen." },
        { label: "Feel the pain of loving someone who betrayed you so deeply", feedback: "The pain of betrayal is real and deep, but you decide that the love of God you represent doesn't give up in the face of unfaithfulness." },
      ],
    }],
    ending: "You restore Gomer as your wife, living out a living picture of God's persistent love for Israel, despite all its unfaithfulness toward him.",
    reflection: "Hosea lived out in his own flesh what he preached: a love that keeps seeking even after the deepest betrayal.",
  },
  {
    id: "amos",
    era: "Wisdom, Psalms, and the minor prophets",
    character: "Amos",
    tierColor: "#00f5d4",
    title: "A Shepherd Confronts a Priest",
    ref: "Amos 7",
    intro: "You are Amos, a simple shepherd and fig-tree farmer from Tekoa, with no formal religious training, but God has called you to prophesy against injustice in the prosperous northern kingdom, Israel.",
    scenes: [{
      text: "The official priest Amaziah orders you to stop prophesying at Bethel and go back to your own land, telling you, 'get out... don't prophesy anymore at Bethel, for this is the king's sanctuary.'",
      choices: [
        { label: "Answer with humility about your background, but without retracting the message", feedback: "You explain, 'I was not a prophet, nor a prophet's son, but I was a shepherd... and the Lord took me from tending the flock.' But you keep speaking the word God gave you." },
        { label: "Hold on to the message of social justice despite pressure from religious authority", feedback: "You don't withdraw your condemnation of how the poor are oppressed and justice corrupted, no matter who tries to silence you." },
      ],
    }],
    ending: "Despite Amaziah's attempt to silence you, your message about justice and true worship of God remains recorded forever in Scripture, outlasting those who tried to quiet you.",
    reflection: "Amos had no formal religious credentials, but that didn't stop him from speaking the truth God had entrusted to him.",
  },
  {
    id: "micah",
    era: "Wisdom, Psalms, and the minor prophets",
    character: "Micah",
    tierColor: "#00f5d4",
    title: "What the Lord Requires of You",
    ref: "Micah 6",
    intro: "You are Micah, prophet of Judah, watching the people multiply religious sacrifices while completely neglecting justice toward others.",
    scenes: [{
      text: "The people wonder what more they could offer God: 'shall I offer my firstborn for my transgression, the fruit of my body for the sin of my soul?' You have the chance to answer that question clearly.",
      choices: [
        { label: "Declare the central answer: 'act justly, love mercy, and walk humbly with your God'", feedback: "You sum up in a single sentence what generations of ritual sacrifices had failed to communicate: true worship is lived out in daily justice." },
        { label: "Also announce the hope of a future ruler who would come from Bethlehem", feedback: "You prophesy that out of Bethlehem Ephrathah, a small town, would come the one who would be 'ruler over Israel,' a promise pointing far beyond your own time." },
      ],
    }],
    ending: "Your message about practical justice, rather than empty ritual, remains one of the most quoted summaries of what God truly asks of his people.",
    reflection: "Micah reduced the complex religion of his time to something incredibly concrete: justice, mercy, and humility, lived out every day.",
  },
  {
    id: "habakkuk",
    era: "Wisdom, Psalms, and the minor prophets",
    character: "Habakkuk",
    tierColor: "#00f5d4",
    title: "Waiting at the Watchtower",
    ref: "Habakkuk 1-3",
    intro: "You are Habakkuk, a prophet troubled by the violence and injustice you see around you, unable to understand why God seems to stay silent in the face of so much evil.",
    scenes: [{
      text: "After questioning God directly about the injustice, you decide to climb your watchtower: 'I will stand at my watch... and station myself... and I will look to see what he will say to me.'",
      choices: [
        { label: "Wait patiently for an answer, instead of demanding one right away", feedback: "You deliberately position yourself in a place of active waiting, determined to listen instead of just complaining." },
        { label: "Accept God's answer even though it isn't the one you expected", feedback: "God answers that the righteous will live by faith, and that judgment will come in its time, though not the moment you would have chosen." },
      ],
    }],
    ending: "You end your book with one of the deepest hymns of trust in the Bible: 'though the fig tree does not bud... yet I will rejoice in the Lord.'",
    reflection: "Habakkuk didn't get all the answers he sought, but learned to trust even before seeing the final outcome.",
  },
  {
    id: "zephaniah",
    era: "Wisdom, Psalms, and the minor prophets",
    character: "Zephaniah",
    tierColor: "#00f5d4",
    title: "The Day of the Lord Is Near",
    ref: "Zephaniah 1-3",
    intro: "You are Zephaniah, descended from Judah's royalty, prophesying in a time of widespread idolatry, warning of a coming judgment you call 'the day of the Lord.'",
    scenes: [{
      text: "Your initial message is harsh and direct, announcing judgment on your people's spiritual complacency, who have settled without truly seeking God.",
      choices: [
        { label: "Announce the judgment with complete clarity, without softening the message for popularity", feedback: "You don't shy away from warning of the consequences of spiritual indifference, even though the message is unwelcome to everyone." },
        { label: "End your prophecy with a note of hope and restoration, not just judgment", feedback: "Despite the harshness of the initial message, you close by announcing that God will rejoice over his people 'with singing,' promising restoration after the judgment." },
      ],
    }],
    ending: "Your short book concludes with one of the tenderest promises among the minor prophets: God himself will rejoice over his people with gladness, after having taken with full seriousness the need for real change.",
    reflection: "Zephaniah showed that the most serious warning and the tenderest hope can come from the same heart of God.",
  },];
