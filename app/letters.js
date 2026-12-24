// Los sonidos del italiano, para la pestaña Sonidos: lo que el español no tiene, o escribe de otra manera.
//   th: la escritura; name: una palabra clave con ese sonido, y rom su guía; kind: la clase;
//   sound: el sonido, corto; say: lo que explica el narrador; example: otra palabra {th, rom, en};
//   also: otras escrituras del mismo sonido; same: suena igual que…; note: una nota
// Un hablante nativo debe revisar cada palabra (docs/REVIEW.md).
(() => {
  const S = (kind, th, name, rom, sound, say, example, more = {}) => ({ id: 'L:' + th, th, name, rom, kind, sound, say, example, ...more });
  const ex = (th, rom, en) => ({ th, rom, en });

  window.LETTERS = {
    groups: [
      {
        key: 'consonants-1', title: 'Sonidos 1 · ci, chi, gi, ghi',
        items: [
          S('consonant', 'ci', 'ciao', 'CHA-o', 'ch', 'la c antes de e o i suena como nuestra ch', ex('cena', 'CHE-na', 'cena'), { note: 'en ciao la i no se oye: solo ablanda la c' }),
          S('consonant', 'ch', 'chiesa', 'KIE-za', 'k', 'la ch es al revés que en español: siempre suena k', ex('chiave', 'KIA-ve', 'llave')),
          S('consonant', 'gi', 'giorno', 'DYOR-no', 'dy', 'la g antes de e o i nunca es jota: es una y fuerte, como en inyección, o como la j de John', ex('gelato', 'dye-LA-to', 'helado')),
          S('consonant', 'gh', 'spaghetti', 'spa-GUET-ti', 'g', 'gh es la g de gato: hace lo que en español hace gu en guerra', ex('ghiaccio', 'GIAT-cho', 'hielo')),
        ],
      },
      {
        key: 'consonants-2', title: 'Sonidos 2 · gn, gli, sci, qu',
        items: [
          S('consonant', 'gn', 'bagno', 'BA-ño', 'ñ', 'gn es la ñ', ex('signore', 'si-ÑO-re', 'señor')),
          S('consonant', 'gli', 'famiglia', 'fa-MIL-lia', 'li', 'gli es la ll antigua, la que no suena y: pega la lengua ancha al paladar y di li', ex('figlio', 'FIL-lio', 'hijo')),
          S('consonant', 'sci', 'sciarpa', 'SHAR-pa', 'sh', 'la sc antes de e o i es sh, como al pedir silencio', ex('pesce', 'PE-she', 'pescado, pez')),
          S('consonant', 'qu', 'questo', 'KUE-sto', 'ku', 'en qu la u sí se oye: questo es kuesto', ex('quattro', 'KUAT-tro', 'cuatro')),
        ],
      },
      {
        key: 'consonants-3', title: 'Sonidos 3 · z, s, v, h',
        items: [
          S('consonant', 'z', 'pizza', 'PIT-tsa', 'ts', 'la z suena ts, como en pizza', ex('grazie', 'GRAT-tsie', 'gracias'), { note: 'en algunas palabras es dz, con zumbido: zero, mezzo' }),
          S('consonant', 's', 'casa', 'KA-za', 'z', 'una sola s entre vocales suele zumbar, como una abeja: zzz', ex('rosa', 'RO-za', 'rosa'), { note: 'al principio de la palabra es la s de siempre: sole. Y en el sur de Italia no zumba casi nunca' }),
          S('consonant', 'v', 'vino', 'VI-no', 'v', 'la v no es b: los dientes de arriba tocan el labio de abajo, y vibra', ex('vero', 'VE-ro', 'verdadero')),
          S('consonant', 'h', 'ho', 'o', 'muda', 'la h es muda, como en español', ex('hai', 'A-i', 'tienes')),
        ],
      },
      {
        key: 'doubles', title: 'Sonidos 4 · Consonantes dobles',
        items: [
          S('double', 'tt', 'gatto', 'GAT-to', 'más larga', 'una consonante doble dura más: detente un momento antes de soltarla. Fato es destino; fatto es hecho', ex('notte', 'NOT-te', 'noche')),
          S('double', 'll', 'bello', 'BEL-lo', 'más larga', 'la doble l no es nuestra ll: es una l larga', ex('stella', 'STEL-la', 'estrella')),
          S('double', 'ss', 'rosso', 'ROS-so', 'más larga', 'la doble s no zumba: es la s del español, más larga', ex('adesso', 'a-DES-so', 'ahora')),
          S('double', 'nn', 'nonno', 'NON-no', 'más larga', 'alarga la n. Nono es noveno; nonno es abuelo', ex('anno', 'AN-no', 'año')),
          S('double', 'pp', 'troppo', 'TROP-po', 'más larga', 'cierra los labios y espera un momento antes de abrirlos', ex('cappello', 'kap-PEL-lo', 'sombrero')),
        ],
      },
      {
        key: 'accents', title: 'Sonidos 5 · El acento escrito',
        items: [
          S('stress', 'à', 'città', 'chit-TA', 'à', 'el italiano solo escribe el acento cuando la fuerza va en la última vocal. Città, ciudad', ex('papà', 'pa-PA', 'papá')),
          S('stress', 'è', 'caffè', 'kaf-FE', 'è', 'è con acento es es o está. La e sin acento es y', ex('tè', 'te', 'té')),
          S('stress', 'ì', 'lunedì', 'lu-ne-DI', 'ì', 'de lunes a viernes, todos los días terminan en ì', ex('così', 'ko-ZI', 'así')),
          S('stress', 'ò', 'però', 'pe-RO', 'ò', 'el futuro de yo termina en ò: andrò, iré', ex('andrò', 'an-DRO', 'iré')),
          S('stress', 'ù', 'più', 'piu', 'ù', 'la fuerza en la u del final', ex('giù', 'dyu', 'abajo')),
        ],
      },
    ],
  };
})();
