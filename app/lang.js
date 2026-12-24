// El idioma que enseña esta app: italiano de Italia, explicado en español. Todo lo que el motor (app.js)
// necesita saber del italiano está aquí. El narrador habla español; las voces hablan italiano.
(function () {
  const api = {
    code: 'it',
    bcp47: 'it-IT',
    // el narrador del navegador
    narrator: 'es-US',
    narratorPrefer: ['es-us', 'es-mx', 'es-419', 'es'],
    name: 'italiano',
    dir: 'ltr',
    // Las dos personas de cada conversación (las voces Diego y Isabella de Microsoft, hasta que las
    // grabaciones de un hablante nativo las reemplacen).
    speakers: { male: 'Marco', female: 'Giulia' },
    testPhrase: "ciao, come stai?",
    // Lo que no es parte de una palabra: se quedan las letras con sus tildes y el apóstrofo (c'è).
    notLetters: /[^A-Za-zÀ-ÖØ-öø-ÿ']/g,
    wordRe: /[A-Za-zÀ-ÖØ-öø-ÿ]/,
    // La guía de pronunciación: una por palabra, en letras del español, con las sílabas separadas por
    // guiones y la sílaba fuerte en mayúsculas (buongiorno: buon-DYOR-no).
    romUnit: /[^\s]+/g,
    plainReading: false,
    stripPoints: s => s,
    // Reconocimiento de voz: sin tildes, mayúsculas ni puntuación.
    speechNorm: s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[\s.,!?…'’"-]/g, ''),
    syncUrl: 'https://aprende-italiano-sync.businessempire767.workers.dev',

    // Sonidos: qué letras de `text` hacen el sonido de la tarjeta `it`, para resaltarlas (it.th, y sus
    // otras escrituras en it.also).
    part(it, text) {
      const chars = [...text], low = chars.map(c => c.toLowerCase()), on = chars.map(() => false);
      const bare = c => c.normalize('NFD').replace(/[̀-́]/g, '').normalize('NFC');
      const sp = [...it.th.toLowerCase()];
      const at = i => sp.every((c, k) => low[i + k] != null && low[i + k] === c);
      if (it.kind === 'vowel') {
        const i = low.findIndex(c => bare(c) === bare(sp[0]));
        if (i >= 0) on[i] = true;
        return on;
      }
      for (let i = 0; i + sp.length <= chars.length; i++) {
        if (!at(i)) continue;
        // a single c or g card: not when it is part of ci, ce, gi, ge, ch, gh, gn, gl, sc
        if ((it.th === 'c' || it.th === 'g') && 'eièéìhnl'.includes(low[i + 1] || '-')) continue;
        if (it.th === 'c' && low[i - 1] === 's') continue;
        sp.forEach((c, k) => { on[i + k] = true; });
      }
      if (on.some(Boolean)) return on;
      const soft = (c, v) => low.flatMap((x, i) => (x === c && 'eèé'.includes(low[i + 1] || '-') ? [i] : []));
      const other = {
        ci: () => soft('c'), gi: () => soft('g'),
        sci: () => low.flatMap((x, i) => (x === 's' && low[i + 1] === 'c' && 'eèé'.includes(low[i + 2] || '-') ? [i, i + 1] : [])),
        ch: () => low.flatMap((x, i) => (x === 'c' && 'aouàòù'.includes(low[i + 1] || '-') ? [i] : [])),
        gh: () => low.flatMap((x, i) => (x === 'g' && 'aouàòù'.includes(low[i + 1] || '-') ? [i] : [])),
      }[it.th];
      if (other) other().forEach(i => { on[i] = true; });
      return on;
    },

    // La pestaña Sonidos: los sonidos que el español no tiene, o escribe de otra manera.
    letters: {
      tab: 'Sonidos',
      kinds: { consonant: 'escritura', double: 'consonante doble', stress: 'acento escrito' },
      intro: k => 'Este sonido se dice así:',
      ask: k => '¿Cómo se dice este sonido?',
      which: k => '¿Qué letras hacen este sonido? Imagínalas.',
      soundAsk: it => '¿Cómo se dice?',
      soundIntro: n => `${n} sonidos, unos pocos nuevos en cada ronda`,
      spoken: false,            // el nombre de la tarjeta es una palabra clave: "suena como" muestra la escritura
      today: 'Cinco minutos con los sonidos del italiano.',
    },

    // Formas que cambian:
    //   {m|f}      la forma de quien habla: hombre | mujer
    //   {>m|f}     la forma de quien escucha: a un hombre | a una mujer
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
