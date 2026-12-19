<img src="icons/icon-192.png" width="96" align="right" alt="">

# Progetto impianti

Progetto di **impianti di riscaldamento** (radiatori o pannelli radianti a pavimento secondo UNI EN 1264) e di **impianti elettrici residenziali** (CEI 64-8) a partire dalla pianta e dalla relazione Legge 10, in una pagina web che funziona su iPhone, iPad e computer.

**Apri l'app:** https://giovanninidavid.github.io/impianti/

## Cosa fa

- Legge la relazione Legge 10 in PDF: carico termico di progetto, temperatura interna e superficie di ogni vano, temperatura esterna di progetto, altezza netta e comune. Riconosce le schede dei vani di TerMus.
- Legge la pianta in PDF: imposta la scala dal cartiglio («Scala 1:100»), riconosce i vani campiti e li abbina ai dati della relazione per nome e superficie.
- Pannelli radianti: circuiti a chiocciola bifilare con passo 10 cm, al massimo circa 10 m² e 100 m di tubo per circuito (Quaderni Caleffi), resa e temperatura di mandata secondo UNI EN 1264-2 e -3, isolante minimo secondo UNI EN 1264-4, un collettore per unità immobiliare nella tramezza più centrale.
- Termoarredo nei bagni: idraulico sul collettore oppure elettrico.
- Radiatori: elementi per locale alla temperatura di mandata e ritorno scelta, scaldasalviette nei bagni.
- Impianto elettrico: frutti stanza per stanza secondo i livelli CEI 64-8, con simboli e legenda dello studio e interruttori numerati con le lampade che comandano.
- Esportazione della tavola in PNG e SVG e della tabella in CSV; salvataggio del progetto in un file .json.

## Come si usa

1. **Dati Legge 10** → **Carica relazione PDF**, controlla la tabella e importa.
2. **Carica pianta** con il PDF della pianta esportato dallo stesso programma.
3. Nel riquadro **Prossimo passo** scegli radiatori o pannelli e il termoarredo nei bagni, poi **Proponi impianto**.

## Installarla sull'iPhone o sull'iPad

1. Apri il link in **Safari**.
2. Tocca **Condividi** e poi **Aggiungi alla schermata Home**.
3. L'app si apre a schermo intero e funziona anche senza connessione, dopo il primo avvio. Per leggere i PDF senza rete basta averla usata una volta con la connessione.

I progetti restano salvati sul dispositivo e non vengono inviati da nessuna parte.

## Pubblicare una nuova versione

L'app è un solo file, `index.html`. Dopo averlo modificato, cambia `VERSIONE` in `sw.js` (per esempio `impianti-v2`) così i dispositivi scaricano la versione nuova.

## Avvertenza

Strumento di predimensionamento: i risultati vanno controllati e firmati da un tecnico abilitato.
