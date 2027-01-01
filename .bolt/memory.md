# Project memory

## Product intent & audience

- Sito ecommerce "Silhouette Studios" dal repository GitHub `istagni38-png/silhouette-studios`, ora popolato e scaricato nel progetto (export funzionante da Figma Make).
- È un negozio di abbigliamento denim: "Silhouette Studios — Pilot Denim Capsule & Atelier", capsule collection con capi (corset, obi, lace, velvet, zebra, wild), pagine prodotto, misure su misura, stile atelier.
- Contenuto in italiano. Pubblico target non ancora esplicitato (presumibilmente cliente fashion/premium).
- Il progetto originale è privo di carrello con pagamento reale e di pannello amministrazione prodotti: proposte all'utente come estensioni, nessuna conferma.

## Brand personality & voice

- Tono italiano, stile atelier/sartoriale dedicato al denim; personality da affinare con l'utente.

## Visual design & UX direction

- Stack tecnico: React + Vite + Tailwind 4; cartella `public` con immagini dei prodotti incluse.
- Stile atelier coerente col tema denim: da esplorare nel codice per dettagli di palette e tipografia prima di modifiche.
- Pagine presenti: home e pagine prodotto con focus su misure su misura.

## Decisions, constraints & rationale

- Il download del repo inizialmente falliva per limiti di GitHub; risolto scaricando i file via richiesta diretta bloccata al commit specifico indicato dall'utente (`25f2d9db...`). Il pin al commit è affidabile per future richieste.
- Progetto spostato nella cartella principale, dipendenze installate, build verificata senza errori.
- Nessun materiale protetto da copyright copiato: il codice proviene dal repo dell'utente stesso.

## Open questions & assumptions

- L'utente vorrà carrello con pagamento reale e/o pannello amministrazione prodotti?
- Pubblico target e direzione di brand da confermare.
- Assunzione: il commit pinnato è la versione di riferimento del progetto; futuri aggiornamenti potrebbero richiedere un nuovo pin.