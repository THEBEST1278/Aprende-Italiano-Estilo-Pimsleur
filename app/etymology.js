// De dónde vienen las palabras: sale al tocar una palabra en el texto que se ilumina (subrayada con puntos).
//   en: qué significa; parts: sus piezas [italiano, guía, significado]; note: la historia
window.ETYMOLOGY = {
  'ciao': { en: 'hola; chao', parts: [['ciao', 'CHA-o', 'del veneciano s-ciavo, (soy su) esclavo']], note: 'En Venecia se saludaba con s-ciào vostro, servidor de usted. La frase se encogió hasta quedar en ciao, y de ahí viene nuestro chao.' },
  'arrivederci': { en: 'adiós, hasta luego', parts: [['a', 'a', 'a, hasta'], ['rivedere', 'ri-ve-DE-re', 'volver a ver'], ['ci', 'chi', 'nos']], note: 'Hasta volver a vernos.' },
  'buongiorno': { en: 'buenos días', parts: [['buon', 'buon', 'buen'], ['giorno', 'DYOR-no', 'día']], note: 'Giorno es primo de jornada.' },
  'buonanotte': { en: 'buenas noches (al irte a dormir)', parts: [['buona', 'BUO-na', 'buena'], ['notte', 'NOT-te', 'noche']] },
  'benvenuto': { en: 'bienvenido', parts: [['ben', 'ben', 'bien'], ['venuto', 've-NU-to', 'venido']] },
  'benvenuta': { en: 'bienvenida', parts: [['ben', 'ben', 'bien'], ['venuta', 've-NU-ta', 'venida']] },
  'prego': { en: 'de nada; adelante', parts: [['prego', 'PRE-go', 'ruego']], note: 'Es ruego: se lo ruego, pase. Del mismo verbo sale pregherò, oraré. Primo de plegaria.' },
  'magari': { en: 'ojalá; quizás', parts: [['magari', 'ma-GA-ri', 'del griego makárie, dichoso']], note: 'En el sur de Italia se habló griego durante siglos. Dichoso sería yo: ¡ojalá!' },
  'colazione': { en: 'el desayuno', parts: [['colazione', 'ko-lat-TSIO-ne', 'del latín collatio, reunión']], note: 'La misma palabra que colación, una comida ligera.' },
  'compleanno': { en: 'el cumpleaños', parts: [['compie', 'KOM-pie', 'cumple'], ['anno', 'AN-no', 'año']], note: 'Está armada igual que cumpleaños.' },
  'aeroporto': { en: 'el aeropuerto', parts: [['aero', 'a-E-ro', 'aire'], ['porto', 'POR-to', 'puerto']] },
  'passaporto': { en: 'el pasaporte', parts: [['passa', 'PAS-sa', 'pasa'], ['porto', 'POR-to', 'puerto']] },
  'Ferragosto': { en: 'el quince de agosto', parts: [['Feriae Augusti', 'FE-rie au-GU-sti', 'latín: las fiestas de Augusto']], note: 'El emperador Augusto les dio descanso a los romanos en agosto. Más tarde, la Iglesia puso ese día la fiesta de la Asunción.' },
  'domenica': { en: 'el domingo', parts: [['domenica', 'do-ME-ni-ka', 'del latín dominica, (el día) del Señor']], note: 'La misma historia que domingo.' },
  'lunedì': { en: 'el lunes', parts: [['luna', 'LU-na', 'luna'], ['dì', 'di', 'día']], note: 'Los demás son de Marte, Mercurio, Júpiter y Venus, igual que en español. El italiano les pega el día al final.' },
  'mezzogiorno': { en: 'el mediodía', parts: [['mezzo', 'MED-dzo', 'medio'], ['giorno', 'DYOR-no', 'día']], note: 'También se llama así al sur de Italia: il Mezzogiorno.' },
  'pomodori': { en: 'los tomates', parts: [['pomo', 'PO-mo', 'fruto, manzana'], ['d\'oro', 'DO-ro', 'de oro']], note: 'Manzanas de oro: quizás porque los primeros que llegaron a Italia, desde México, eran amarillos.' },
  'cappuccino': { en: 'el cappuccino', parts: [['cappuccino', 'kap-put-CHI-no', 'fraile capuchino']], note: 'Por el hábito café de los frailes capuchinos: el color del café con leche.' },
  'pronto': { en: '¿bueno?; listo', parts: [['pronto', 'PRON-to', 'listo, preparado']], note: 'Los italianos contestan el teléfono diciendo: ¡listo!' },
  'panettone': { en: 'el pan dulce de Navidad', parts: [['panetto', 'pa-NET-to', 'panecillo'], ['-one', 'O-ne', '-ón, grande']], note: 'Un panecillo grandote. La terminación es la misma que nuestro -ón: porta, puerta; portone, portón.' },
  'aperitivo': { en: 'la copa antes de cenar', parts: [['aperire', 'a-pe-RI-re', 'latín: abrir']], note: 'Abre el apetito.' },
  'buonissimo': { en: 'buenísimo', parts: [['buono', 'BUO-no', 'bueno'], ['-issimo', 'IS-si-mo', '-ísimo']], note: 'Funciona igual que en español: bello, bellissimo.' },
};

// Familias: cómo cambian las palabras del español al italiano, y los falsos amigos (Palabras › Familias).
//   { root, en, note, words: [[italiano, guía, significado], ...] }
window.ROOTS = [
  { root: '-zione', en: 'español -ción', note: 'Cambia -ción por -zione y ya sabes cientos de palabras. La z suena ts.', words: [['stazione', 'stat-TSIO-ne', 'estación (de tren)'], ['informazione', 'in-for-mat-TSIO-ne', 'información'], ['prenotazione', 'pre-no-tat-TSIO-ne', 'reservación'], ['educazione', 'e-du-kat-TSIO-ne', 'educación; buenos modales'], ['nazione', 'nat-TSIO-ne', 'nación']] },
  { root: '-tà', en: 'español -dad', words: [['città', 'chit-TA', 'ciudad'], ['università', 'u-ni-ver-si-TA', 'universidad'], ['possibilità', 'pos-si-bi-li-TA', 'posibilidad'], ['qualità', 'kua-li-TA', 'calidad']] },
  { root: 'chi-', en: 'español ll-', note: 'Donde el español tiene ll al principio, el italiano muchas veces tiene chi, que suena ki.', words: [['chiave', 'KIA-ve', 'llave'], ['chiamare', 'kia-MA-re', 'llamar']] },
  { root: 'pi-, fi-', en: 'español ll-', note: 'La misma historia: una l vieja se volvió i en italiano.', words: [['piove', 'PIO-ve', 'llueve'], ['pieno', 'PIE-no', 'lleno'], ['fiamma', 'FIAM-ma', 'llama (de fuego)']] },
  { root: 'f-', en: 'español h-', note: 'El español cambió la f del latín por una h muda. El italiano la conservó.', words: [['fare', 'FA-re', 'hacer'], ['figlio', 'FIL-lio', 'hijo'], ['fame', 'FA-me', 'hambre'], ['farina', 'fa-RI-na', 'harina'], ['ferro', 'FER-ro', 'hierro']] },
  { root: '-gli-', en: 'español -j-', words: [['figlio', 'FIL-lio', 'hijo'], ['moglie', 'MOL-lie', 'mujer, esposa'], ['foglia', 'FOL-lia', 'hoja'], ['aglio', 'AL-lio', 'ajo']] },
  { root: '-tt-', en: 'español -ch-', note: 'Donde el español tiene ch, el italiano suele tener dos tes.', words: [['notte', 'NOT-te', 'noche'], ['otto', 'OT-to', 'ocho'], ['latte', 'LAT-te', 'leche'], ['fatto', 'FAT-to', 'hecho'], ['letto', 'LET-to', 'lecho, cama']] },
  { root: 'uo', en: 'español ue', words: [['buono', 'BUO-no', 'bueno'], ['nuovo', 'NUO-vo', 'nuevo'], ['fuoco', 'FUO-ko', 'fuego'], ['scuola', 'SKUO-la', 'escuela']] },
  { root: 's-', en: 'español es-', note: 'El italiano no pone la e: empieza directo con la s.', words: [['studente', 'stu-DEN-te', 'estudiante'], ['scuola', 'SKUO-la', 'escuela'], ['stella', 'STEL-la', 'estrella'], ['stomaco', 'STO-ma-ko', 'estómago'], ['Spagna', 'SPA-ña', 'España']] },
  { root: '-oso', en: 'español -oso', note: 'Estas casi no cambian. La s zumba.', words: [['delizioso', 'de-lit-TSIO-zo', 'delicioso'], ['famoso', 'fa-MO-zo', 'famoso'], ['nervoso', 'ner-VO-zo', 'nervioso'], ['generoso', 'dye-ne-RO-zo', 'generoso']] },
  { root: '¡Ojo!', en: 'falsos amigos', note: 'Se parecen al español, pero quieren decir otra cosa.', words: [['burro', 'BUR-ro', 'mantequilla'], ['salire', 'sa-LI-re', 'subir'], ['guardare', 'guar-DA-re', 'mirar'], ['caldo', 'KAL-do', 'calor; caliente'], ['gamba', 'GAM-ba', 'pierna'], ['camera', 'KA-me-ra', 'habitación'], ['subito', 'SU-bi-to', 'enseguida'], ['largo', 'LAR-go', 'ancho'], ['topo', 'TO-po', 'ratón'], ['aceto', 'a-CHE-to', 'vinagre'], ['imbarazzata', 'im-ba-rat-TSA-ta', 'avergonzada']] },
];
