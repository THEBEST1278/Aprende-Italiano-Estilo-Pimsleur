// El italiano no tiene tonos: las herramientas de tonos del motor (del curso de tailandés) quedan apagadas.
// Lo que se usa aquí es SOUNDS, los pares de Escuchar › Sonidos difíciles: palabras que cambian por un solo
// sonido que al oído hispano se le escapa; y KINDS, sus nombres.
//   { key, kind, title, words: [[italiano, guía, significado], ...] }
(function () {
  const SOUNDS = [
    { key: 'double-1', kind: 'double', title: 'una o dos', words: [['pala', 'PA-la', 'pala'], ['palla', 'PAL-la', 'pelota']] },
    { key: 'double-2', kind: 'double', title: 'una o dos', words: [['caro', 'KA-ro', 'caro; querido'], ['carro', 'KAR-ro', 'carreta']] },
    { key: 'double-3', kind: 'double', title: 'una o dos', words: [['sete', 'SE-te', 'sed'], ['sette', 'SET-te', 'siete']] },
    { key: 'double-4', kind: 'double', title: 'una o dos', words: [['nono', 'NO-no', 'noveno'], ['nonno', 'NON-no', 'abuelo']] },
    { key: 'double-5', kind: 'double', title: 'una o dos', words: [['capello', 'ka-PEL-lo', 'un cabello'], ['cappello', 'kap-PEL-lo', 'sombrero']] },
    { key: 'double-6', kind: 'double', title: 'una o dos', words: [['fato', 'FA-to', 'destino'], ['fatto', 'FAT-to', 'hecho']] },
    { key: 'soft-1', kind: 'soft', title: 'ch o k', words: [['ci', 'chi', 'nos'], ['chi', 'ki', 'quién']] },
    { key: 'soft-2', kind: 'soft', title: 'ch o k', words: [['c\'è', 'CHE', 'hay'], ['che', 'ke', 'qué']] },
    { key: 'soft-3', kind: 'soft', title: 'dy o g', words: [['giro', 'DYI-ro', 'vuelta'], ['ghiro', 'GUI-ro', 'lirón']] },
    { key: 'sh-1', kind: 'sh', title: 'ch o sh', words: [['cena', 'CHE-na', 'cena'], ['scena', 'SHE-na', 'escena']] },
    { key: 'sh-2', kind: 'sh', title: 'ch o sh', words: [['ci', 'chi', 'nos'], ['sci', 'shi', 'esquí']] },
    { key: 'z-1', kind: 'z', title: 'z o ss', words: [['casa', 'KA-za', 'casa'], ['cassa', 'KAS-sa', 'caja']] },
    { key: 'z-2', kind: 'z', title: 'z o ss', words: [['rosa', 'RO-za', 'rosa'], ['rossa', 'ROS-sa', 'roja']] },
    { key: 'bv-1', kind: 'bv', title: 'b o v', words: [['bene', 'BE-ne', 'bien'], ['vene', 'VE-ne', 'venas']] },
    { key: 'bv-2', kind: 'bv', title: 'b o v', words: [['basta', 'BA-sta', 'basta'], ['vasta', 'VA-sta', 'vasta, amplia']] },
  ];
  const KINDS = { double: 'Una o dos', soft: 'Suave o fuerte', sh: 'ch o sh', z: 'z o ss', bv: 'b o v' };
  const api = {
    check: () => null,
    SOUNDS, KINDS,
    // lo que el motor espera de un idioma con tonos o acento, vacío:
    LIST: [], LABEL: {}, SHORT: {}, CONTOUR: {}, CONTRASTS: [], CHANGES: [],
    CHART: { heads: [], rows: {}, cols: [] },
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
