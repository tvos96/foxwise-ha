# Foxwise

Een persoonlijke energie-app voor Home Assistant, in de zijbalk onder **Foxwise**.

- **Overzicht**: in één oogopslag hoe het gaat, met een vosje dat een oordeel geeft, een vergelijking met dezelfde maand vorig jaar (gecorrigeerd voor het weer), wat je investeringen opleveren en de status van je apparaten. Oude maanden zet je als lange-termijnstatistiek `foxwise:historie_*` in Home Assistant, zodat je eigen verbruik niet in deze code staat.
- **Nu**: live energiestroom (net, batterij, warmtepomp, zon), stroomprijs per uur en het goedkoopste moment voor de vaatwasser.
- **Kosten**: maandkosten in één zin, met en zonder je investeringen, waar je rekening uit bestaat, prijsopbouw en een tijdlijn per maand.
- **Besparing**: wat warmtepomp, batterij en zonnepanelen opleveren, warmte uit warmtepomp vs gas, en wat 1 januari 2027 (einde salderen) betekent.
- **Meldingen**: aan/uit voor slimme meldingen (via `input_boolean.energie_melding_*`).

Gemaakt voor een opstelling met Frank Energie, HomeWizard P1, Weheat en KSTAR (via [kstar-sync-ha](https://github.com/tvos96/kstar-sync-ha)).
Andere entiteit-ids? Pas het blok `E` bovenaan `frontend/foxwise-panel.js` aan.

## Installeren

1. Voeg deze repository toe in de Marketplace (of kopieer `custom_components/foxwise` naar je `config`-map).
2. Herstart Home Assistant.
3. Instellingen → Apparaten en diensten → Integratie toevoegen → **Foxwise**.
