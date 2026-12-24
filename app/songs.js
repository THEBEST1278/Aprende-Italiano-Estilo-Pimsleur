// Las canciones: solo letras libres de derechos (canciones tradicionales y un versículo de la Biblia).
//   sections: líneas con th (italiano), rom (guía), en (significado) y gloss: pares [español, italiano]
//   words: las palabras clave, que se enseñan primero y también entran en Palabras
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: 'fra-martino', title: 'fra Martino', titleEn: 'Fra Martino', artist: 'Tradicional · una ronda infantil',
    source: 'https://www.youtube.com/results?search_query=Fra%20Martino%20campanaro%20canzone', sourceLabel: 'Oírla en YouTube', video: '',
    about: 'Fray Martín, el campanero, ¿duermes? Es Martinillo en italiano: ya conoces la melodía. La más fácil para empezar.',
    sections: [
      { name: 'Canción', lines: [
        { th: 'fra Martino campanaro', rom: 'fra mar-TI-no kam-pa-NA-ro', en: 'fray Martín, campanero',
          gloss: [['fray', 'fra'], ['Martín', 'Martino'], ['campanero', 'campanaro']] },
        { th: 'dormi tu? dormi tu?', rom: 'DOR-mi tu? DOR-mi tu?', en: '¿duermes tú?, ¿duermes tú?',
          gloss: [['duermes', 'dormi'], ['tú', 'tu']] },
        { th: 'suona le campane, suona le campane', rom: 'SUO-na le kam-PA-ne, SUO-na le kam-PA-ne', en: 'toca las campanas, toca las campanas',
          gloss: [['toca', 'suona'], ['las', 'le'], ['campanas', 'campane']] },
        { th: 'din don dan, din don dan', rom: 'din don dan, din don dan', en: 'din, don, dan',
          gloss: [['din', 'din'], ['don', 'don'], ['dan', 'dan']] },
      ] },
    ],
    words: [
      { id: 'song-fra', en: 'fray (un fraile)', th: 'fra', rom: 'fra' },
      { id: 'song-campanaro', en: 'el campanero', th: 'campanaro', rom: 'kam-pa-NA-ro' },
      { id: 'song-dormi', en: 'duermes', th: 'dormi', rom: 'DOR-mi' },
      { id: 'song-suona', en: '¡toca!', th: 'suona', rom: 'SUO-na' },
      { id: 'song-campane', en: 'las campanas', th: 'campane', rom: 'kam-PA-ne' },
    ],
  },
  {
    id: 'giro-tondo', title: 'giro giro tondo', titleEn: 'Giro Giro Tondo', artist: 'Tradicional · una ronda',
    source: 'https://www.youtube.com/results?search_query=giro%20giro%20tondo%20casca%20il%20mondo', sourceLabel: 'Oírla en YouTube', video: '',
    about: 'Los niños se toman de la mano, dan vueltas, y al final todos caen al suelo.',
    sections: [
      { name: 'Canción', lines: [
        { th: 'giro giro tondo', rom: 'DYI-ro DYI-ro TON-do', en: 'vuelta y vuelta en ronda',
          gloss: [['vuelta', 'giro'], ['en ronda', 'tondo']] },
        { th: 'casca il mondo', rom: 'KA-ska il MON-do', en: 'se cae el mundo',
          gloss: [['se cae', 'casca'], ['el', 'il'], ['mundo', 'mondo']] },
        { th: 'casca la terra', rom: 'KA-ska la TER-ra', en: 'se cae la tierra',
          gloss: [['se cae', 'casca'], ['la', 'la'], ['tierra', 'terra']] },
        { th: 'tutti giù per terra!', rom: 'TUT-ti DYU per TER-ra!', en: '¡todos abajo, al suelo!',
          gloss: [['todos', 'tutti'], ['abajo', 'giù'], ['al', 'per'], ['suelo', 'terra']] },
      ] },
    ],
    words: [
      { id: 'song-giro', en: 'la vuelta', th: 'giro', rom: 'DYI-ro' },
      { id: 'song-casca', en: 'se cae', th: 'casca', rom: 'KA-ska' },
      { id: 'song-mondo', en: 'el mundo', th: 'mondo', rom: 'MON-do' },
      { id: 'song-terra', en: 'la tierra, el suelo', th: 'terra', rom: 'TER-ra' },
      { id: 'song-giu', en: 'abajo', th: 'giù', rom: 'dyu' },
    ],
  },
  {
    id: 'santa-lucia', title: 'Santa Lucia', titleEn: 'Santa Lucia', artist: 'Canción napolitana tradicional · Teodoro Cottrau, 1849',
    source: 'https://www.youtube.com/results?search_query=Santa%20Lucia%20canzone%20napoletana', sourceLabel: 'Oírla en YouTube', video: '',
    about: 'Un barquero de Nápoles invita a la gente a subir a su barca en una noche tranquila de luna. Una de las canciones italianas más conocidas del mundo.',
    sections: [
      { name: 'Estrofa', lines: [
        { th: 'sul mare luccica l\'astro d\'argento', rom: 'sul MA-re LUT-chi-ka LA-stro dar-DYEN-to', en: 'sobre el mar brilla el astro de plata',
          gloss: [['sobre el', 'sul'], ['mar', 'mare'], ['brilla', 'luccica'], ['el astro', 'l\'astro'], ['de plata', 'd\'argento']] },
        { th: 'placida è l\'onda, prospero è il vento', rom: 'PLA-chi-da e LON-da, PRO-spe-ro e il VEN-to', en: 'plácida es la ola, próspero es el viento',
          gloss: [['plácida', 'placida'], ['es', 'è'], ['la ola', 'l\'onda'], ['próspero', 'prospero'], ['el', 'il'], ['viento', 'vento']] },
        { th: 'venite all\'agile barchetta mia', rom: 've-NI-te AL-la-dyi-le bar-KET-ta MI-a', en: 'vengan a la ágil barquita mía',
          gloss: [['vengan', 'venite'], ['a la ágil', 'all\'agile'], ['barquita', 'barchetta'], ['mía', 'mia']] },
        { th: 'Santa Lucia! Santa Lucia!', rom: 'SAN-ta lu-CHI-a! SAN-ta lu-CHI-a!', en: '¡Santa Lucía! ¡Santa Lucía!',
          gloss: [['Santa', 'Santa'], ['Lucía', 'Lucia']] },
      ] },
    ],
    words: [
      { id: 'song-mare', en: 'el mar', th: 'mare', rom: 'MA-re' },
      { id: 'song-luccica', en: 'brilla', th: 'luccica', rom: 'LUT-chi-ka' },
      { id: 'song-onda', en: 'la ola', th: 'l\'onda', rom: 'LON-da' },
      { id: 'song-vento', en: 'el viento', th: 'vento', rom: 'VEN-to' },
      { id: 'song-barchetta', en: 'la barquita', th: 'barchetta', rom: 'bar-KET-ta' },
    ],
  },
  {
    id: 'tu-scendi', title: 'tu scendi dalle stelle', titleEn: 'Tu Scendi dalle Stelle', artist: 'Villancico · san Alfonso María de Ligorio, 1754',
    source: 'https://www.youtube.com/results?search_query=Tu%20scendi%20dalle%20stelle', sourceLabel: 'Oírla en YouTube', video: '',
    about: 'Tú bajas de las estrellas, oh Rey del Cielo: el villancico más querido de Italia, que se canta en cada casa y cada iglesia.',
    sections: [
      { name: 'Estrofa', lines: [
        { th: 'tu scendi dalle stelle', rom: 'tu SHEN-di DAL-le STEL-le', en: 'tú bajas de las estrellas',
          gloss: [['tú', 'tu'], ['bajas', 'scendi'], ['de las', 'dalle'], ['estrellas', 'stelle']] },
        { th: 'o Re del Cielo', rom: 'o re del CHE-lo', en: 'oh Rey del Cielo',
          gloss: [['oh', 'o'], ['Rey', 'Re'], ['del', 'del'], ['Cielo', 'Cielo']] },
        { th: 'e vieni in una grotta', rom: 'e VIE-ni in U-na GROT-ta', en: 'y vienes a una gruta',
          gloss: [['y', 'e'], ['vienes', 'vieni'], ['a', 'in'], ['una', 'una'], ['gruta', 'grotta']] },
        { th: 'al freddo e al gelo', rom: 'al FRED-do e al DYE-lo', en: 'al frío y al hielo',
          gloss: [['al', 'al'], ['frío', 'freddo'], ['y', 'e'], ['hielo', 'gelo']] },
      ] },
    ],
    words: [
      { id: 'song-scendi', en: 'bajas', th: 'scendi', rom: 'SHEN-di' },
      { id: 'song-stelle', en: 'las estrellas', th: 'stelle', rom: 'STEL-le' },
      { id: 'song-re', en: 'el rey', th: 'Re', rom: 're' },
      { id: 'song-cielo', en: 'el cielo', th: 'Cielo', rom: 'CHE-lo' },
      { id: 'song-grotta', en: 'la gruta, la cueva', th: 'grotta', rom: 'GROT-ta' },
    ],
  },
  {
    id: 'mio-pastore', title: 'il Signore è il mio pastore', titleEn: 'Il Signore È il Mio Pastore', artist: 'Salmo 23:1 · muchas melodías',
    source: 'https://www.youtube.com/results?search_query=Il%20Signore%20%C3%A8%20il%20mio%20pastore%20canto', sourceLabel: 'Oírla en YouTube', video: '',
    about: 'Salmo 23:1: el Señor es mi pastor, nada me faltará, en las palabras de la Biblia Diodati.',
    sections: [
      { name: 'Canción', lines: [
        { th: 'il Signore è il mio pastore', rom: 'il si-ÑO-re e il MI-o pa-STO-re', en: 'el Señor es mi pastor',
          gloss: [['el', 'il'], ['Señor', 'Signore'], ['es', 'è'], ['mi', 'mio'], ['pastor', 'pastore']] },
        { th: 'nulla mi mancherà', rom: 'NUL-la mi man-ke-RA', en: 'nada me faltará',
          gloss: [['nada', 'nulla'], ['me', 'mi'], ['faltará', 'mancherà']] },
      ] },
    ],
    words: [
      { id: 'song-signore', en: 'el Señor; señor', th: 'Signore', rom: 'si-ÑO-re' },
      { id: 'song-pastore', en: 'el pastor', th: 'pastore', rom: 'pa-STO-re' },
      { id: 'song-manchera', en: 'faltará', th: 'mancherà', rom: 'man-ke-RA' },
    ],
  },
];

// Las palabras de cada canción son también una unidad de Palabras, con su repaso.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Canción · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
