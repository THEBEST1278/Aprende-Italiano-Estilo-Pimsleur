# Checking the Italian (and the Spanish): a guide for the native speaker

The course was written by Claude, not by a native speaker, so every phrase needs a native speaker's eye
before learners rely on it. The phrases are in [app/course.js](../app/course.js), the conversations in
[app/dialogues.js](../app/dialogues.js). Most of the Italian is the same as in the
[course for English speakers](https://github.com/THEBEST1278/Learn-Italian-Pimsleur-Style); the Spanish side is new.

## What to look for

1. **Would an Italian actually say it this way?** The course teaches everyday Italian, as spoken in Italy.
2. **The Spanish meanings and notes.** They are in Latin American Spanish (mostly Mexican). Change anything
   that sounds wrong or too regional.
3. **The pronunciation guide,** written in Spanish spelling (buongiorno: buon-DYOR-no).
4. **The computer voice.** Listen in the app: if a voice says something wrong, note it. Your recording
   (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon), or tell Claude the phrase id (like `hello`) and the fix. After
changing a phrase, run `node tools/check_course.js` and `python3 tools/generate_audio.py`.

Also worth a look: the sounds in [app/letters.js](../app/letters.js), the sound pairs in
[app/tones.js](../app/tones.js), the new sentences in [app/drills.js](../app/drills.js), the word stories
and false friends in [app/etymology.js](../app/etymology.js), the songs in [app/songs.js](../app/songs.js) and
the word meanings in [app/lexicon.js](../app/lexicon.js).

## Please check these first

| Phrase id | Question |
|---|---|
| `from-us`, `live-america`, `american`, `born-america` | The learner is from Mexico in the examples: *vengo dal Messico*, *abito in Messico*. Natural? |
| `speak-english`, `she-speaks`, `they-speak` | *Parli spagnolo?*, *lei parla spagnolo*: fine without the article? |
| `receipt` | The note says many bars have you pay first and take the *scontrino* to the counter. Fair? |
| `s` (sound) | The single s between vowels is taught as a z (*casa*, *rosa*), with a note that the south does not do it. |
| `casa / cassa` and `rosa / rossa` | Clear pairs in the voices? |
| false friends | *burro*, *salire*, *largo*, *topo*, *aceto*, *imbarazzata*: are the Spanish meanings right? |
