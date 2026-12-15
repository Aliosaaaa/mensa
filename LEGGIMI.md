# Form mensa — genitori dell'asilo

Pagina HTML (stile AI Osha) che raccoglie voto 1–10, argomenti, segnalazioni, cosa funziona,
e nome + cellulare facoltativi. Le risposte finiscono nel foglio Google «Feedback menù mensa (Risposte)»,
nella scheda **Risposte dal sito** (la scheda del vecchio Google Form resta com'è).

Link pubblico (GitHub Pages): https://aliosaaaa.github.io/mensa/

## Stato (15/12/2026): COLLEGATO E TESTATO

Apps Script «Form mensa genitori» è legato al foglio (Estensioni → Apps Script), con i due file
`Codice.gs` e `index` (HTML), distribuito come app web (esegui come Aliosha, accesso: chiunque).
L'URL `/exec` è dentro `index.html` (`const ENDPOINT`). Prova fatta dalla pagina pubblica: la riga
arriva nella scheda «Risposte dal sito».

Se si cambia `Codice.gs`: incollarlo di nuovo nell'editor Apps Script, poi
Distribuisci → Gestisci distribuzioni → matita → Versione: Nuova → Distribuisci (l'URL resta lo stesso).
Avviso email a ogni risposta: mettere l'email in `AVVISA_EMAIL` e ridistribuire come sopra.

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
