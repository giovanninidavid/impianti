<img src="icons/icon-192.png" width="96" align="right" alt="">

# Progetto impianti

Progetto di **impianti di riscaldamento** (radiatori o pannelli radianti a pavimento secondo UNI EN 1264) e di **impianti elettrici residenziali** (CEI 64-8) a partire dalla pianta e dalla relazione Legge 10, in una pagina web che funziona su iPhone, iPad e computer.

**Apri l'app:** https://giovanninidavid.github.io/impianti/

## Cosa fa

- Legge la relazione Legge 10 in PDF: carico termico di progetto, temperatura interna e superficie di ogni vano, temperatura esterna di progetto, altezza netta e comune. Riconosce le schede dei vani di TerMus.
- Legge la pianta in PDF: imposta la scala dal cartiglio («Scala 1:100»), riconosce i vani campiti e li abbina ai dati della relazione per nome e superficie.
- Pannelli radianti: circuiti a chiocciola bifilare con passo 10 cm (scelto anche per locale), al massimo circa 10 m² e 100 m di tubo per circuito adduzioni comprese (Quaderni Caleffi), resa e temperatura di mandata secondo UNI EN 1264-2 e -3, isolante minimo secondo UNI EN 1264-4.
- Le chiocciole seguono il contorno libero del locale, anche a forma di L, e riempiono i ritagli tra le adduzioni. Le adduzioni corrono affiancate a 10 cm nei pannelli a funghi senza passare sopra i circuiti, e scaldano i corridoi.
- Un collettore per unità immobiliare, oppure due collettori con due zone: si sceglie quali stanze vanno sul collettore 1 e quali sul 2. Il collettore va in automatico nella tramezza centrale della zona, preferibilmente sul corridoio.
- I locali assenti dalla relazione Legge 10 sono considerati non riscaldati (si può cambiare dalla scheda del locale).
- Giunti di dilatazione sulle soglie e nei locali oltre 40 m² o 8 m.
- Termoarredo nei bagni: idraulico sul collettore oppure elettrico.
- Radiatori: elementi per locale alla temperatura di mandata e ritorno scelta, scaldasalviette nei bagni.
- Impianto elettrico: frutti stanza per stanza secondo i livelli CEI 64-8, con simboli e legenda dello studio e interruttori numerati con le lampade che comandano.
- Tavola in PDF (scala 1:50, 1:100, 1:200 o automatica, formato da A4 ad A0) e DXF a layer, con cartiglio (committente e oggetto dalla Legge 10), legenda, tabella riepilogativa dei circuiti con sigle, particolare di ogni collettore o schede Legge 10 per locale.
- Relazione di calcolo in PDF: dati di progetto, metodo, locali, circuiti e collettori con perdite di carico e tarature, verifiche, prescrizioni di posa e collaudo.
- Esportazione anche in PNG, SVG e CSV; salvataggio del progetto in un file .json da riaprire con «Apri».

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
