// Frases nuevas para Escuchar › Frases nuevas: cosas que el estudiante nunca ha oído, hechas solo con
// palabras que ya sabe. No se enseñan en ningún otro lado ni se repasan. Un grupo por unidad, que se abre
// cuando se aprenden sus palabras. Las respuestas equivocadas son los significados de las otras del grupo.
//   [italiano, guía de pronunciación, significado]
window.SENTENCES = [
  { unit: 'greetings', items: [
    ['buongiorno, come stai?', 'buon-DYOR-no, KO-me STA-i?', 'Buenos días, ¿cómo estás?'],
    ['buonasera, come stai?', 'buo-na-SE-ra, KO-me STA-i?', 'Buenas noches, ¿cómo estás?'],
    ['bene, e tu?', 'BE-ne, e tu?', 'Bien, ¿y tú?'],
    ['no, grazie', 'no, GRAT-tsie', 'No, gracias.'],
    ['sì, per favore', 'si, per fa-VO-re', 'Sí, por favor.'],
  ] },
  { unit: 'getting-by', items: [
    ['non parlo bene italiano', 'non PAR-lo BE-ne i-ta-LIA-no', 'No hablo bien italiano.'],
    ['parli un po\' di spagnolo?', 'PAR-li un PO di spa-ÑO-lo?', '¿Hablas un poco de español?'],
    ['capisco un po\'', 'ka-PI-sko un PO', 'Entiendo un poco.'],
    ['non so', 'non SO', 'No sé.'],
  ] },
  { unit: 'numbers', items: [
    ['uno, due, tre', 'U-no, DU-e, tre', 'Uno, dos, tres.'],
    ['quattro, cinque, sei', 'KUAT-tro, CHIN-kue, SE-i', 'Cuatro, cinco, seis.'],
    ['sette, otto, nove', 'SET-te, OT-to, NO-ve', 'Siete, ocho, nueve.'],
    ['dieci, nove, otto', 'DIE-chi, NO-ve, OT-to', 'Diez, nueve, ocho.'],
  ] },
  { unit: 'money', items: [
    ['costa venti euro', 'KO-sta VEN-ti EU-ro', 'Cuesta veinte euros.'],
    ['costa cento euro', 'KO-sta CHEN-to EU-ro', 'Cuesta cien euros.'],
    ['è troppo caro per me', 'e TROP-po KA-ro per me', 'Es demasiado caro para mí.'],
    ['posso pagare in contanti?', 'POS-so pa-GA-re in kon-TAN-ti?', '¿Puedo pagar en efectivo?'],
  ] },
  { unit: 'want-have-can', items: [
    ['vorrei un cornetto', 'vor-RE-i un kor-NET-to', 'Quisiera un cuernito.'],
    ['non ho fame', 'non o FA-me', 'No tengo hambre.'],
    ['hai sete?', 'A-i SE-te?', '¿Tienes sed?'],
    ['non ho bisogno di aiuto', 'non o bi-ZO-ño di a-YU-to', 'No necesito ayuda.'],
  ] },
  { unit: 'question-words', items: [
    ['dov\'è il bar?', 'do-VE il bar?', '¿Dónde está el bar?'],
    ['a che ora apre il bar?', 'a ke O-ra A-pre il bar?', '¿A qué hora abre el bar?'],
    ['il bagno è chiuso', 'il BA-ño e KIU-zo', 'El baño está cerrado.'],
    ['quando chiude?', 'KUAN-do KIU-de?', '¿Cuándo cierra?'],
  ] },
  { unit: 'cafe', items: [
    ['due caffè, per favore', 'DU-e kaf-FE, per fa-VO-re', 'Dos cafés, por favor.'],
    ['un cappuccino al banco', 'un kap-put-CHI-no al BAN-ko', 'Un cappuccino en la barra.'],
    ['un altro cornetto', 'un AL-tro kor-NET-to', 'Otro cuernito.'],
    ['acqua frizzante, per favore', 'AK-kua frit-TSAN-te, per fa-VO-re', 'Agua con gas, por favor.'],
  ] },
  { unit: 'food', items: [
    ['il gelato è buonissimo', 'il dye-LA-to e buo-NIS-si-mo', 'El helado está buenísimo.'],
    ['un bicchiere di vino, per favore', 'un bik-KIE-re di VI-no, per fa-VO-re', 'Una copa de vino, por favor.'],
    ['la pizza è buonissima', 'la PIT-tsa e buo-NIS-si-ma', 'La pizza está buenísima.'],
    ['non sono {vegetariano|vegetariana}', 'non SO-no {ve-dye-ta-RIA-no|ve-dye-ta-RIA-na}', 'No soy {vegetariano|vegetariana}.'],
  ] },
  { unit: 'shopping', items: [
    ['è troppo piccolo', 'e TROP-po PIK-ko-lo', 'Es demasiado pequeño.'],
    ['posso provare questo?', 'POS-so pro-VA-re KUE-sto?', '¿Puedo probarme esto?'],
    ['un chilo di pomodori, per favore', 'un KI-lo di po-mo-DO-ri, per fa-VO-re', 'Un kilo de tomates, por favor.'],
    ['mezzo chilo, per favore', 'MED-dzo KI-lo, per fa-VO-re', 'Medio kilo, por favor.'],
  ] },
  { unit: 'directions', items: [
    ['il museo è a destra', 'il mu-ZE-o e a DE-stra', 'El museo está a la derecha.'],
    ['la stazione è a sinistra', 'la stat-TSIO-ne e a si-NI-stra', 'La estación está a la izquierda.'],
    ['la piazza è lontana?', 'la PIAT-tsa e lon-TA-na?', '¿La plaza está lejos?'],
    ['cinque minuti a piedi', 'CHIN-kue mi-NU-ti a PIE-di', 'Cinco minutos a pie.'],
  ] },
  { unit: 'transport', items: [
    ['un biglietto per Firenze', 'un bil-LIET-to per fi-REN-tse', 'Un boleto a Florencia.'],
    ['l\'autobus è in ritardo', 'LAU-to-bus e in ri-TAR-do', 'El autobús viene retrasado.'],
    ['scendo alla prossima fermata', 'SHEN-do AL-la PROS-si-ma fer-MA-ta', 'Me bajo en la próxima parada.'],
    ['quale treno va a Roma?', 'KUA-le TRE-no va a RO-ma?', '¿Qué tren va a Roma?'],
  ] },
  { unit: 'about-you', items: [
    ['sono {italiano|italiana}', 'SO-no {i-ta-LIA-no|i-ta-LIA-na}', 'Soy {italiano|italiana}.'],
    ['abito in Italia', 'A-bi-to in i-TA-lia', 'Vivo en Italia.'],
    ['lavoro in Messico', 'la-VO-ro in MES-si-ko', 'Trabajo en México.'],
    ['non sono {sposato|sposata}', 'non SO-no {spo-ZA-to|spo-ZA-ta}', 'No estoy {casado|casada}.'],
  ] },
  { unit: 'family', items: [
    ['ho un fratello', 'o un fra-TEL-lo', 'Tengo un hermano.'],
    ['ho una sorella', 'o U-na so-REL-la', 'Tengo una hermana.'],
    ['mia figlia ha sei anni', 'MI-a FIL-lia a SE-i AN-ni', 'Mi hija tiene seis años.'],
    ['i miei nonni abitano a Roma', 'i MIE-i NON-ni A-bi-ta-no a RO-ma', 'Mis abuelos viven en Roma.'],
  ] },
  { unit: 'free-time', items: [
    ['mi piace il cinema', 'mi PIA-che il CHI-ne-ma', 'Me gusta el cine.'],
    ['non mi piace il calcio', 'non mi PIA-che il KAL-cho', 'No me gusta el futbol.'],
    ['andiamo al mare?', 'an-DIA-mo al MA-re?', '¿Vamos al mar?'],
    ['ti piace cucinare?', 'ti PIA-che ku-chi-NA-re?', '¿Te gusta cocinar?'],
  ] },
  { unit: 'days', items: [
    ['oggi è lunedì', 'OD-dyi e lu-ne-DI', 'Hoy es lunes.'],
    ['domani è sabato', 'do-MA-ni e SA-ba-to', 'Mañana es sábado.'],
    ['ieri era domenica', 'YE-ri E-ra do-ME-ni-ka', 'Ayer fue domingo.'],
    ['ci vediamo venerdì', 'chi ve-DIA-mo ve-ner-DI', 'Nos vemos el viernes.'],
  ] },
  { unit: 'telling-time', items: [
    ['sono le otto', 'SO-no le OT-to', 'Son las ocho.'],
    ['sono le due e mezza', 'SO-no le DU-e e MED-dza', 'Son las dos y media.'],
    ['ci vediamo alle sette', 'chi ve-DIA-mo AL-le SET-te', 'Nos vemos a las siete.'],
    ['sono le dieci e un quarto', 'SO-no le DIE-chi e un KUAR-to', 'Son las diez y cuarto.'],
  ] },
  { unit: 'weather', items: [
    ['oggi fa caldo', 'OD-dyi fa KAL-do', 'Hoy hace calor.'],
    ['domani fa freddo', 'do-MA-ni fa FRED-do', 'Mañana va a hacer frío.'],
    ['oggi piove', 'OD-dyi PIO-ve', 'Hoy llueve.'],
    ['oggi c\'è il sole', 'OD-dyi CHE il SO-le', 'Hoy hace sol.'],
  ] },
  { unit: 'feelings', items: [
    ['sono molto {stanco|stanca}', 'SO-no MOL-to {STAN-ko|STAN-ka}', 'Estoy muy {cansado|cansada}.'],
    ['non sono triste', 'non SO-no TRI-ste', 'No estoy triste.'],
    ['sei {>contento|contenta}?', 'SE-i {>kon-TEN-to|kon-TEN-ta}?', '¿Estás {>contento|contenta}?'],
    ['sei {>preoccupato|preoccupata}?', 'SE-i {>pre-ok-ku-PA-to|pre-ok-ku-PA-ta}?', '¿Estás {>preocupado|preocupada}?'],
  ] },
  { unit: 'health', items: [
    ['mi fa male la gamba', 'mi fa MA-le la GAM-ba', 'Me duele la pierna.'],
    ['ho bisogno di una farmacia', 'o bi-ZO-ño di U-na far-ma-CHI-a', 'Necesito una farmacia.'],
    ['non ho la febbre', 'non o la FEB-bre', 'No tengo fiebre.'],
    ['mia figlia è malata', 'MI-a FIL-lia e ma-LA-ta', 'Mi hija está enferma.'],
  ] },
  { unit: 'past-1', items: [
    ['ieri ho mangiato una pizza', 'YE-ri o man-DYA-to U-na PIT-tsa', 'Ayer comí una pizza.'],
    ['ho comprato un gelato', 'o kom-PRA-to un dye-LA-to', 'Compré un helado.'],
    ['non ho dormito bene', 'non o dor-MI-to BE-ne', 'No dormí bien.'],
    ['hai visto il film?', 'A-i VI-sto il film?', '¿Viste la película?'],
  ] },
  { unit: 'future-1', items: [
    ['domani vado al mare', 'do-MA-ni VA-do al MA-re', 'Mañana voy al mar.'],
    ['stasera vado al cinema', 'sta-SE-ra VA-do al CHI-ne-ma', 'Esta noche voy al cine.'],
    ['la settimana prossima vado a Roma', 'la set-ti-MA-na PROS-si-ma VA-do a RO-ma', 'La próxima semana voy a Roma.'],
    ['cosa fai stasera?', 'KO-za FA-i sta-SE-ra?', '¿Qué haces esta noche?'],
  ] },
];
