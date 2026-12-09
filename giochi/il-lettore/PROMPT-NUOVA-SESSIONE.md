Riprendiamo il mio gioco "Il Lettore" (in cinese 读心者), nel repo `lugiacomo4-star/immagini-carousel`, cartella `giochi/il-lettore`, branch `claude/optimistic-heisenberg-gvlo8w`. Prima di proporre qualsiasi cosa leggi `index.html`, `casi/00-base.json`, `tools/` e `PROSSIMI-PASSI.md`.

## Cos'è
Gioco investigativo in solitaria ispirato a The Mentalist, ambientato in Puglia. Un caso al giorno uguale per tutti. Il giocatore esamina 4 dettagli su 7, fa al massimo 6 domande, osserva il linguaggio del corpo dei sospettati, mette a confronto due note per far crollare chi mente, può usare un bluff e alla fine accusa (colpevole + prova + movente, 3 stelle, conta solo il primo tentativo). Alla fine c'è un risultato da condividere in stile Wordle.
Ci sono già 24 casi, ritratti e copertine fatti con Higgsfield, versione italiana e cinese. È pubblicato come artifact privato: https://claude.ai/artifact/EYUi9EpBwaUwS3HdX5ypbE

## Il problema vero
Il gioco funziona, ma non crea la voglia di tornarci. L'ho fatto provare a Gioia: le è sembrato carino, ma non l'ha catturata e non ci è tornata. Il motivo che mi ha detto: **non le piace leggere tanto**. Oggi un caso è quasi tutto testo (introduzione, 7 dettagli, domande e risposte, taccuino, soluzione). Prima di scrivere altri casi o pubblicare, voglio sistemare questo.

## Cosa ti chiedo
1. Gioca 2-3 casi da giocatore vero (puoi farlo girare in locale con Playwright). Conta quante parole bisogna leggere per arrivare alla soluzione e dimmi dove si potrebbe mostrare invece di raccontare: indizi nelle immagini, risposte di una riga, meno passaggi.
2. Confronta con i giochi che invece fanno tornare la gente (Wordle, Connections, giochi gialli come The Case of the Golden Idol, Her Story, Return of the Obra Dinn): cosa fanno loro che noi non facciamo.
3. Proponimi 2 o 3 cambi forti, non ritocchi, con un obiettivo preciso: un caso si deve poter giocare in 3 minuti leggendo pochissimo, guardando e toccando più che leggendo. Pensa anche al gancio dei primi secondi, a un motivo per tornare domani e a qualcosa da fare con gli amici. Spiegami perché ognuno dovrebbe funzionare. Prima dimmi cosa faresti e aspetta che scelga. Poi costruiamo un prototipo di un solo caso col nuovo formato da far riprovare a Gioia.

## Regole tra noi
- Parlami in italiano semplice, senza termini tecnici.
- Prima di spendere qualsiasi cosa (Higgsfield o altri servizi) dimmi il costo stimato e aspetta il mio ok. Sempre.
- Higgsfield funziona già: la chiave è salvata come credenziale API su `api.higgsfield.ai` e lo script è `tools/genera-immagini.mjs` (comandi `stima`, `una`, `coppia`, `tutto`). Nei prompt delle immagini niente negazioni: scrivi solo quello che vuoi vedere, perché "niente divisa" fa disegnare la divisa.
- I casi passano dal controllo `node tools/validate.js casi/*.json`, le traduzioni cinesi da `node tools/check-zh.js casi-zh/*.json`. Dopo ogni modifica ai casi si rilancia `node tools/build.js`.
- I casi del giorno sono finiti il 19 ottobre e ora il gioco ricomincia da capo: va risolto, ma solo dopo aver sistemato il gancio.
- Committa e pusha sul branch indicato quando finisci un pezzo di lavoro.
