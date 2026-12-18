# Thuis Energie

Een eigen energiescherm voor Home Assistant, in de zijbalk onder **Energie**.

- **Nu**: live energiestroom (net, batterij, warmtepomp, zon), stroomprijs per uur en het goedkoopste moment voor de vaatwasser.
- **Kosten**: verwachte maandkosten, wat de warmtepomp en batterij opleveren, waar de prijs uit bestaat en de kosten van gisteren.
- **Meldingen**: aan/uit voor slimme meldingen (via `input_boolean.energie_melding_*`).

Gemaakt voor een opstelling met Frank Energie, HomeWizard P1, Weheat en KSTAR (via [kstar-sync-ha](https://github.com/tvos96/kstar-sync-ha)).
Andere entiteit-ids? Pas het blok `E` bovenaan `frontend/thuis-energie-panel.js` aan.

## Installeren

1. Voeg deze repository toe in de Marketplace (of kopieer `custom_components/thuis_energie` naar je `config`-map).
2. Herstart Home Assistant.
3. Instellingen → Apparaten en diensten → Integratie toevoegen → **Thuis Energie**.
