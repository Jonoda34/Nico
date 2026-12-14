// El nombre se inserta automáticamente donde aparece {nombre}.
// Usa texto normal y conserva las comillas, comas y corchetes.
const config = {
  name: "Nicol",
  photos: [
    // { src: "assets/images/recuerdo.jpg", alt: "Los dos durante el paseo", caption: "Un día que guardo con cariño" },
  ],
  // El inicio en segundos solo se aplica la primera vez en cada celebración.
  music: {
    generalGain: 1.2, // Melodías y efectos, excepto la canción de la corona.
    dream: "", party: "", game: "", letter: "",
    crown: "assets/audio/tu-falta-de-querer.mp3",
    crownStart: 70
  },

  intro: [
    "Hoy es un día", "muy especial...",
    "Porque un día como hoy nació alguien verdaderamente única.",
    "Alguien que merece todo lo bonito de este mundo.",
    "Preparé algo especialmente para ti, {nombre}. ❤️"
  ],
  birthday: "¡Feliz cumpleaños, {nombre}!",
  reveal: [
    "Espera...",
    "Creo que olvidamos algo importante...",
    "¡Feliz cumpleaños a la reina internacional de las migajas!",
    "Porque algunas personas reciben amor... y otras se especializan en detectar hasta la más mínima migajita. 💀"
  ],
  awards: [
    ["🥇", "Migajera del año", "Por su extraordinaria capacidad de encontrar esperanza donde los demás solo ven una red flag.", "El jurado revisó la evidencia con lupa. Era media miga."],
    ["👑", "Reina de la negación", "Por afirmar con una seguridad impresionante que ya no siente absolutamente nada.", "Se acepta el «me da igual» como declaración juramentada."],
    ["⏳", "Premio a la paciencia legendaria", "Porque hay personas que esperan el transporte público... y otras esperan milagros sentimentales.", "Hasta el reloj pidió un descanso."],
    ["🚩", "Experta en red flags", "Identificarlas: 10/10. Hacerles caso: resultado bajo investigación.", "El jurado confirma que el rojo te queda divino."],
    ["💛", "Corazón de oro", "Porque, entre tanta broma, sigues siendo una persona que merece amor bonito y sincero.", "Este sí va en serio. Qué suerte la mía de ser parte de tu vida, {nombre}."]
  ],

  quizTitle: "Test oficial de migaje emocional",
  institute: "Desarrollado por el Instituto Internacional de Relaciones Cuestionables.",
  // Las opciones del test suman 0, 1 y 2 puntos respectivamente.
  questions: [
    { q: "Tu ex vuelve a escribirte después de mucho tiempo. ¿Qué haces?",
      a: ["Lo ignoro porque conozco mi valor.", "Respondo por educación.", "Primero digo que lo odio, pero reviso el mensaje 38 veces."] },
    { q: "Tu amiga te pregunta si todavía quieres a tu ex.",
      a: ["No, ese capítulo terminó.", "Es complicado.", "¡QUE NOOOO! ¿CUÁNTAS VECES TENGO QUE DECIRLO? 😭"] },
    { q: "Escuchas una canción que te recuerda a alguien.",
      a: ["Cambio de canción.", "La escucho normalmente.", "Activo el modo protagonista de novela dramática."] },
    { q: "Te manda un «jajaja». ¿Qué significa?",
      a: ["Literalmente se rio.", "Creo que quiere seguir hablando.", "Tres «ja». Tres sílabas. TE-A-MO. Las matemáticas no mienten."] },
    { q: "Tu amiga te muestra una red flag gigante. Tú dices...",
      a: ["Tienes razón, amiga.", "Voy a pensarlo.", "¿Y si es rosadita y la luz le pega raro? 😭"] }
  ],
  analysis: ["Analizando respuestas...", "Detectando niveles de negación...", "Buscando amor propio...", "Error: demasiadas migajas detectadas."],
  results: [
    ["😌", "¡Dignidad a salvo!", "El detector no encontró ni una tostada. O ya lo superaste o aprendiste a engañar al polígrafo."],
    ["🥐", "Migajera en entrenamiento", "A ratos dices «yo merezco más» y a ratos «pero mira qué lindo ese punto y coma»."],
    ["💀", "Migajera profesional", "El laboratorio pidió una muestra y llegó una panadería entera. El comité necesita sentarse."]
  ],

  chase: {
    intro: "{nombre}, necesitamos confirmar una última cosa...",
    title: "¿Ya superaste a tu ex?",
    yes: "Sí, obviamente", no: "No estoy segura",
    jokes: ["¡Uy! Se me resbaló.", "El botón tiene dudas. 👀", "Listo, ya se cansó. ¡Dale!"],
    replies: ["JAJAJAJA, bueno {nombre}, te vamos a creer... por ahora. 👀", "¡POR FIN UNA RESPUESTA SINCERA! 😭"]
  },
  missionTitle: "Operación rescate del amor propio",
  // Cada opción de rescate lleva su propio comentario y puntaje.
  missions: [
    { q: "Recibes un mensaje que dice «Hola, perdida».",
      a: ["No responder.", "Preguntar qué necesita.", "Empezar a imaginar nuestra boda."],
      reactions: ["¡Milagro! El comité te concede una medalla. 🥇", "Atención al cliente. ¿En qué podemos ayudarle?", "¡Ni acabó de escribir y ya reservaste la iglesia! 😭"],
      points: [20, 5, -10] },
    { q: "Alguien te dice «No estoy listo para una relación».",
      a: ["Respetar su decisión y seguir adelante.", "Preguntar qué quiere decir.", "Pensar que puedo cambiar su opinión."],
      reactions: ["¡Eso! La agenda queda libre para alguien que sí quiera.", "Traducción simultánea en curso. 🔍", "Señorita, esto no es un proyecto de remodelación."],
      points: [20, 5, -10] },
    { q: "Te llega un «¿estás despierta?» a las 2:43 a. m. ¿Qué haces?",
      a: ["Responder mañana, con un café.", "Poner el celular en silencio y dormir como una reina.", "Contestar «sí» antes de que aparezca el segundo chulito."],
      reactions: ["Horario de oficina. Me gusta.", "Ocho horas de sueño y cero novelas. 👑", "¡Nuevo récord de velocidad! Hasta el wifi quedó en shock."],
      points: [5, 20, -10] }
  ],
  diploma: ["Graduada del Programa Intensivo de Recuperación de Amor Propio.", "Especialidad: Dejar de aceptar migajas."],

  prelude: ["Bueno, {nombre}...", "Después de molestarte tanto...", "Hay algo que sí quiero decirte en serio."],
  // Cada elemento de la lista es un párrafo.
  letter: [
    "{nombre}:",
    "Hoy quiero desearte un cumpleaños muy feliz.",
    "Aunque me encanta molestarte y recordarte tus momentos más migajeros, sabes que todo es con mucho cariño.",
    "Más allá de todas las bromas, eres una persona muy especial y me alegra muchísimo tenerte como amiga.",
    "Espero que este nuevo año de tu vida esté lleno de momentos bonitos, alegrías, nuevas experiencias y personas que sepan valorar el gran corazón que tienes.",
    "Nunca olvides lo mucho que vales ni que mereces un amor bonito, sincero y recíproco.",
    "Gracias por tu amistad, por las risas y por todos los momentos compartidos.",
    "Te deseo lo mejor del mundo.",
    "¡Feliz cumpleaños, {nombre}! ❤️"
  ],
  farewell: ["Con cariño, de alguien que te quiere mucho...", "...pero que jamás dejará de molestarte por migajera. JAJAJA. 💀"]
};
