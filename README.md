# Aprende italiano de oído

*L'italiano a orecchio*

Un curso de **italiano de Italia** gratis, explicado en español, que se aprende **escuchando y hablando, sin
tener que leer al principio**. Funciona como Pimsleur y Anki juntos. El narrador habla español; las voces
hablan italiano. Como el italiano
se parece tanto al español, el curso entrena desde la primera semana **lo que engaña**: las consonantes dobles,
la *ch* que suena k, la *z* que suena ts, la *v* que no es b, y los falsos amigos.

Está hecho a partir de [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) de NewhopeLaw: el mismo
método y el mismo motor.

## Cómo usarlo

1. **Cada día: Palabras.** Toca Empezar. Unos 15 minutos.
2. **Después de cada unidad: Conversar.** Su lección pone las palabras en una conversación. Sin manos,
   de 20 a 30 minutos.
3. **Desde la segunda semana: Sonidos.** Los sonidos del italiano, unos minutos al día.
4. **Unos minutos, cuando puedas: Escuchar › Sonidos difíciles.**

La tarjeta **Hoy** en Palabras siempre dice qué sigue. Ver [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## La pronunciación

- **Una guía de pronunciación con letras del español,** con la sílaba fuerte en mayúsculas: *buongiorno* es
  *buon-DYOR-no*, *grazie* es *GRAT-tsie*. Una consonante repetida a los dos lados del guion (*NOT-te*) se
  alarga; *dy* es una y fuerte, como en inyección; *ts* es la de pizza; *z* zumba como una abeja; *sh* es la de
  pedir silencio; *lli* (*VOL-lio*) es la ll antigua.
- **Sonidos:** tarjetas en 5 grupos: ci/chi/gi/ghi, gn/gli/sci/qu, z/s/v/h, las consonantes dobles y el acento
  escrito.
- **Escuchar › Sonidos difíciles:** pares como *sete / sette*, *ci / chi*, *cena / scena*, *casa / cassa*.
- **Toca cualquier palabra** en el texto que se ilumina: la tarjeta de la palabra muestra cómo se dice y qué
  significa.

## El método

- **Palabras** son tarjetas de audio con repaso espaciado. Cada frase tiene dos tarjetas: *¿Qué significa?*
  (italiano → español, entrena el oído) y *¿Cómo se dice…?* (español → italiano, entrena la boca).
- **Conversar** es una lección al estilo Pimsleur para cada unidad, alrededor de una conversación entre
  Marco y Giulia ([app/dialogues.js](app/dialogues.js)).
- **Canciones:** *Fra Martino*, *Giro Giro Tondo*, *Santa Lucia*, *Tu Scendi dalle Stelle* y el Salmo 23.
- **Familias de palabras:** cómo pasa una palabra del español al italiano (-ción → *-zione*, -ch- → *-tt-*, h- → *f-*), y los
  falsos amigos.

### Las voces

Las voces son las voces neuronales de Microsoft, Diego (aquí Marco) y Isabella (Giulia), hechas con
[edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). El narrador en español es la voz del
navegador. Las grabaciones de un hablante nativo reemplazan a las voces de computadora frase por frase: se
graban en [record.html](record.html), con los pasos de [docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Estado

- **38 unidades (A1 y A2)**: 407 frases, 38 conversaciones, frases nuevas para escuchar, 5 canciones.
- Cada frase debe revisarla un hablante nativo: [docs/REVIEW.md](docs/REVIEW.md).

## Cómo está organizado

```
index.html              la app
app/lang.js             lo que el motor necesita saber del italiano
app/course.js           el curso: unidades y frases  ← aquí se agrega material
app/dialogues.js        una conversación para cada unidad
app/lexicon.js          el significado de cada palabra, para la tarjeta de la palabra
app/letters.js          los sonidos, para la pestaña Sonidos
app/tones.js            los pares de Sonidos difíciles
app/drills.js           frases nuevas para Escuchar › Frases nuevas
app/texts.js            short texts to read, with questions (Letters › Read)
app/etymology.js        de dónde vienen las palabras, las familias y los falsos amigos
app/songs.js            las canciones
app/app.js              el motor (del curso de tailandés), en español
audio/male, audio/female    las voces de computadora (tools/generate_audio.py)
audio/native            las grabaciones de un hablante nativo (tools/add_native.py)
worker/                 la sincronización entre dispositivos (un Cloudflare Worker)
```

### Agregar frases

Agrega un item a una unidad de `app/course.js`:

```js
I('want-tea', 'quisiera un té', 'vorrei un tè', 'vor-RE-i un te', 'El [tè|te] lleva acento.'),
```

Y luego:

```sh
pip install edge-tts
node tools/check_course.js          # errores: palabras sin guía, repetidas, sin significado
python3 tools/generate_audio.py     # las voces para cada frase nueva
node tools/recording_list.js        # las listas para grabar
sh tools/bump.sh                    # versión nueva, para que las apps instaladas se actualicen
```

## Mazo de Anki

Todo el curso (menos las canciones) es también un mazo de Anki, con submazos para las unidades, los sonidos,
las conversaciones, las frases nuevas y las familias de palabras, y las mismas grabaciones (la de un hablante
nativo donde la hay). `.github/workflows/anki.yml` lo vuelve a crear cada vez que cambian el curso o sus audios
y lo adjunta a la [versión anki](../../releases/tag/anki); la pestaña Ayuda tiene el enlace. Para crearlo tú
mismo: `pip install genanki && python tools/make_anki.py`.

## Publicar

La app son archivos estáticos: no hay nada que compilar. Con **GitHub Pages**: **Settings › Pages**,
**Deploy from a branch**, rama `main`, carpeta `/ (root)`. La sincronización entre dispositivos corre en
un Cloudflare Worker (`worker/`), en la dirección `syncUrl` de `app/lang.js`.

## Licencia

CC BY-SA 4.0, como el curso de tailandés del que viene. Ver [LICENSE](LICENSE).
