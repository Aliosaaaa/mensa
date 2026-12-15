# Form mensa — genitori dell'asilo

Pagina HTML (stile AI Osha) che raccoglie voto 1–10, argomenti, segnalazioni, cosa funziona,
e nome + cellulare facoltativi. Le risposte finiscono nel foglio Google «Feedback menù mensa (Risposte)»,
nella scheda **Risposte dal sito** (la scheda del vecchio Google Form resta com'è).

Link pubblico (GitHub Pages): https://aliosaaaa.github.io/mensa/

## Collegare il foglio (una volta sola, 5 minuti)

1. Apri il foglio «Feedback menù mensa (Risposte)» → menu **Estensioni → Apps Script**.
2. Nell'editor: cancella il contenuto di `Codice.gs` e incolla il file `Codice.gs` di questa cartella.
3. Icona **+** accanto a «File» → **HTML** → chiamalo `index` → incolla dentro il file `index.html` di questa cartella.
4. In alto a destra **Distribuisci → Nuova distribuzione** → ingranaggio → **App web**:
   - Esegui come: **Me**
   - Chi può accedere: **Chiunque**
   → **Distribuisci** → **Autorizza l'accesso** (account Google del foglio) → Consenti.
5. Copia l'**URL dell'app web** (finisce con `/exec`) e incollalo in chat a Claude:
   lo mette in `index.html` (riga `const ENDPOINT`) e aggiorna la pagina su GitHub Pages.

Quell'URL `/exec` è già un form funzionante da solo (brutto da leggere, ma funziona):
se serve subito, si può mandare anche quello.

Prova: nell'editor scegli la funzione `testLocale` → **Esegui** → nel foglio compare la scheda
«Risposte dal sito» con una riga di prova (cancellala).

Avviso email a ogni risposta: in `Codice.gs` metti la tua email in `AVVISA_EMAIL` e ridistribuisci
(Distribuisci → Gestisci distribuzioni → matita → Versione: Nuova → Distribuisci).

## Modifiche alla pagina

Si modifica `index.html` qui, poi `git push`: GitHub Pages si aggiorna in un minuto.
Se cambi il testo del form va reincollato anche nel file `index` di Apps Script
solo se usi l'URL `/exec` come link; con GitHub Pages non serve.

## Messaggio per il gruppo WhatsApp

> Ciao a tutti! Come rappresentante per la mensa sto raccogliendo le opinioni dei genitori
> da portare in commissione. Due minuti, anche anonimo: un voto da 1 a 10 e cosa vorreste
> segnalare. Nome e cellulare sono facoltativi, solo se volete che vi richiami in privato.
> 👉 https://aliosaaaa.github.io/mensa/
> Più siamo, più peso ha la nostra voce. Grazie!
