# Perché Il Lettore non fa tornare la gente (9 dicembre 2026)

Prova: 3 casi giocati nel browser (Rolex, Foglie d'alloro, L'ultima sosta) andando dritti alla soluzione.
Strumento: `node tools/gioca-e-conta.js <cartella-gioco> rolex pittule stangadavanti` (serve playwright-core e Chrome).

| Caso | Parole lette | Tocchi |
|---|---|---|
| Il Rolex del notaio | ~1.300 nel caso + ~100 di regole | 30 |
| Foglie d'alloro | ~1.230 + ~100 | 24 |
| L'ultima sosta | ~1.240 + ~100 | 23 |

Circa 6 minuti solo per leggere, prima di pensare. I punti più pesanti:
- il taccuino riscrive con altre parole quello che hai appena letto (~150-250 parole ripetute);
- osservare un sospettato (il cuore "Mentalist") è un paragrafo di 35-45 parole: è raccontato, non mostrato;
- i dettagli della scena sono testo; la copertina è solo decorazione;
- l'accusa chiede di rileggere tutte le note come opzioni;
- la soluzione finale è un altro blocco da ~140 parole.

Le proposte di cambio sono nella chat della sessione; questo file resta come misura di partenza
per confrontare il prototipo nuovo (obiettivo: sotto le 250 parole, 3 minuti).
