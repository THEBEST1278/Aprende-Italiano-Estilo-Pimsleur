// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [italiano, pronunciation guide, meaning]
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Letreros en la calle", kind: "Letreros", lines: [
    ["aperto", "a-PER-to", "Abierto"],
    ["oggi chiuso", "OD-dyi KIU-zo", "Cerrado hoy"],
    ["uscita", "u-SHI-ta", "Salida"],
    ["bagno", "BA-ño", "Baño"],
    ["farmacia", "far-ma-CHI-a", "Farmacia"],
  ], questions: [
    ["¿Qué letrero indica por dónde salir?", 2, 0, 4],
    ["Te duele la cabeza. ¿Qué letrero buscas?", 4, 3, 2],
    ["¿Cuál te dice que vuelvas mañana?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Giulia se presenta", kind: "Una presentación", lines: [
    ["ciao! mi chiamo Giulia.", "CHA-o! mi KIA-mo DYU-lia.", "¡Hola! Me llamo Giulia."],
    ["abito a Roma.", "A-bi-to a RO-ma.", "Vivo en Roma."],
    ["ho trent'anni e sono insegnante.", "o tren-TAN-ni e SO-no in-se-ÑAN-te.", "Tengo treinta años y soy maestra."],
    ["sono sposata e ho due figli.", "SO-no spo-ZA-ta e o DU-e FIL-li.", "Estoy casada y tengo dos hijos."],
    ["mi piace la musica.", "mi PIA-che la MU-zi-ka.", "Me gusta la música."],
  ], questions: [
    ["¿Cuántos años tiene Giulia?", "Treinta", "Veinte", "Cincuenta"],
    ["¿En qué trabaja?", "Es maestra", "Es doctora", "Es estudiante"],
    ["¿Cuántos hijos tiene?", "Dos", "Uno", "Tres"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "Un amigo que llega tarde", kind: "Un mensaje", lines: [
    ["ciao! scusa, sono in ritardo.", "CHA-o! SKU-za, SO-no in ri-TAR-do.", "¡Hola! Perdón, voy tarde."],
    ["piove molto.", "PIO-ve MOL-to.", "Está lloviendo mucho."],
    ["sono sull'autobus.", "SO-no sul-LAU-to-bus.", "Estoy en el autobús."],
    ["arrivo al bar tra dieci minuti.", "ar-RI-vo al bar tra DIE-chi mi-NU-ti.", "Llego al café en diez minutos."],
    ["ho molta fame! a dopo!", "o MOL-ta FA-me! a DO-po!", "¡Tengo mucha hambre! ¡Nos vemos pronto!"],
  ], questions: [
    ["¿Qué tiempo hace?", "Está lloviendo", "Hace sol", "Está nevando"],
    ["¿Cómo viene tu amigo?", "En autobús", "En tren", "A pie"],
    ["¿Dónde se van a ver?", "En el café", "En la estación", "En el hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "shopping", voice: "female", title: "La lista de compras", kind: "Una nota", lines: [
    ["vai al mercato, per favore.", "VA-i al mer-KA-to, per fa-VO-re.", "Por favor, ve al mercado."],
    ["abbiamo bisogno di pane, latte e uova.", "ab-BIA-mo bi-ZO-ño di PA-ne, LAT-te e UO-va.", "Necesitamos pan, leche y huevos."],
    ["e un chilo di pomodori.", "e un KI-lo di po-mo-DO-ri.", "Y un kilo de tomates."],
    ["non comprare il pesce: è troppo caro.", "non kom-PRA-re il PE-she: e TROP-po KA-ro.", "No compres pescado: es demasiado caro."],
    ["grazie! a stasera.", "GRAT-tsie! a sta-SE-ra.", "¡Gracias! Nos vemos esta noche."],
  ], questions: [
    ["¿Cuántos tomates tienes que comprar?", "Un kilo", "Medio kilo", "Dos kilos"],
    ["¿Qué no debes comprar?", "Pescado", "Huevos", "Pan"],
    ["¿Cuándo se van a ver?", "Esta noche", "Mañana", "El domingo"],
  ] },
  { key: "trip-message", level: "A2", after: "past-1", voice: "female", title: "Un mensaje desde Milán", kind: "Un mensaje", lines: [
    ["ciao! adesso sono a Milano.", "CHA-o! a-DES-so SO-no a mi-LA-no.", "¡Hola! Ahora estoy en Milán."],
    ["è la mia prima volta qui, è molto bello.", "e la MI-a PRI-ma VOL-ta kui, e MOL-to BEL-lo.", "Es mi primera vez aquí, y es muy bonito."],
    ["ieri sono andata al museo.", "YE-ri SO-no an-DA-ta al mu-ZE-o.", "Ayer fui al museo."],
    ["il cibo è molto buono, e non è caro.", "il CHI-bo e MOL-to BUO-no, e non e KA-ro.", "La comida es muy buena y no es cara."],
    ["domani piove, quindi resto in albergo.", "do-MA-ni PIO-ve, KUIN-di RE-sto in al-BER-go.", "Mañana va a llover, así que me quedo en el hotel."],
    ["mi manchi!", "mi MAN-ki!", "¡Te extraño!"],
  ], questions: [
    ["¿Qué hizo ayer tu amiga?", "Fue al museo", "Fue al mercado", "Fue a la playa"],
    ["¿Cómo es la comida?", "Buena y barata", "Buena pero cara", "No muy buena"],
    ["¿Por qué se queda mañana en el hotel?", "Va a llover", "Va a hacer mucho calor", "El museo está cerrado"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "Un mensaje de la abuela", kind: "Un mensaje", lines: [
    ["ciao, amore! come stai oggi?", "CHA-o, a-MO-re! KO-me STA-i OD-dyi?", "¡Hola, mi amor! ¿Cómo estás hoy?"],
    ["tua mamma dice che hai la febbre.", "TU-a MAM-ma DI-che ke A-i la FEB-bre.", "Tu mamá dice que tienes fiebre."],
    ["bevi il tè e dormi molto.", "BE-vi il te e DOR-mi MOL-to.", "Toma té y duerme mucho."],
    ["domani non andare al lavoro.", "do-MA-ni non an-DA-re al la-VO-ro.", "No vayas al trabajo mañana."],
    ["prego per te.", "PRE-go per te.", "Estoy orando por ti."],
    ["guarisci presto! che Dio ti benedica!", "gua-RI-shi PRE-sto! ke DI-o ti be-ne-DI-ka!", "Que te mejores pronto. ¡Dios te bendiga!"],
  ], questions: [
    ["¿Qué dice mamá?", "Que tienes fiebre", "Que te duele la cabeza", "Que llegas tarde"],
    ["¿Qué debes tomar?", "Té", "Café", "Leche"],
    ["¿Qué no debes hacer mañana?", "Ir al trabajo", "Dormir mucho", "Tomar té"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "La billetera perdida", kind: "Un cuento", lines: [
    ["un giorno Anna è andata al mercato.", "un DYOR-no AN-na e an-DA-ta al mer-KA-to.", "Un día, Anna fue al mercado."],
    ["all'improvviso ha detto: \"dov'è il mio portafoglio?\"", "al-lim-prov-VI-zo a DET-to: \"do-VE il MI-o por-ta-FOL-lio?\"", "De repente dijo: «¿Dónde está mi billetera?»."],
    ["era molto preoccupata.", "E-ra MOL-to pre-ok-ku-PA-ta.", "Estaba muy preocupada."],
    ["un uomo ha detto: \"è il suo portafoglio?\"", "un UO-mo a DET-to: \"e il SU-o por-ta-FOL-lio?\"", "Un hombre dijo: «¿Esta es tu billetera?»."],
    ["\"sì! grazie!\" ha detto Anna.", "\"si! GRAT-tsie!\" a DET-to AN-na.", "«¡Sí! ¡Gracias!», dijo Anna."],
    ["alla fine era contenta. \"grazie a Dio!\"", "AL-la FI-ne E-ra kon-TEN-ta. \"GRAT-tsie a DI-o!\"", "Al final estaba feliz. «¡Gracias a Dios!»."],
  ], questions: [
    ["¿Adónde fue Anna?", "Al mercado", "Al banco", "Al hotel"],
    ["¿Qué le faltaba?", "La billetera", "El teléfono", "La llave"],
    ["¿Quién la tenía?", "Un hombre", "Una amiga", "Su esposo"],
  ] },
];
