/* Foxwise – eigen energie-app voor Home Assistant.
 * Eén bestand, geen build. Leest alleen entiteiten uit Home Assistant.
 * Pas de entiteit-ids hieronder aan als jouw installatie andere namen heeft.
 */

const E = {
  net: "sensor.meterkast_p1_meter_vermogen",
  solar: null, // nog niet gekoppeld
  batSoc: "sensor.meterkast_kstar_thuisbatterij_batterij_laadniveau",
  batPower: "sensor.meterkast_kstar_thuisbatterij_batterij_vermogen", // + = ontladen
  batCapacityKwh: 10,
  hpIn: "sensor.zolder_flint_p40_heat_pump_vermogen_in",
  hpState: "sensor.zolder_flint_p40_heat_pump",
  hpRoom: "sensor.zolder_flint_p40_heat_pump_huidige_kamertemperatuur",
  hpOutside: "sensor.zolder_flint_p40_heat_pump_buitentemperatuur",
  hpCop: "sensor.warmtepomp_rendement",
  hpElec: "sensor.zolder_flint_p40_heat_pump_elektrisch_verbruik", // totaal kWh sinds installatie
  solarKwp: 3.78,
  tado: "climate.tado_smart_thermostat_ru3243857152", // woonkamer
  panel: "climate.smart_panel_heater", // elektrisch paneel (geen vermogensmeter)
  hpHeatTotal: "sensor.zolder_flint_p40_heat_pump_geleverde_energie_verwarming", // totaal kWh warmte sinds installatie
  price: "sensor.frank_energie_stroomprijzen_huidige_elektriciteitsprijs_all_in_2",
  pIn: "sensor.frank_energie_stroomprijzen_huidige_elektriciteit_inkoopprijs_btw_2",
  pTax: "sensor.frank_energie_stroomprijzen_huidige_elektriciteit_energiebelasting_incl_btw_2",
  pFee: "sensor.frank_energie_stroomprijzen_huidige_elektriciteit_inkoopvergoeding_2",
  gas: "sensor.frank_energie_gasprijzen_huidige_gasprijs_all_in_2",
  gIn: "sensor.frank_energie_gasprijzen_huidige_gasprijs_met_btw_2",
  gTax: "sensor.frank_energie_gasprijzen_huidige_gas_energiebelasting_incl_btw_2",
  gFee: "sensor.frank_energie_gasprijzen_huidige_gas_inkoopvergoeding_prijs_2",
  expected: "sensor.frank_energie_kosten_verwachte_kosten_deze_maand",
  actual: "sensor.frank_energie_kosten_werkelijke_kosten_tot_vandaag",
  lastInvoice: "sensor.frank_energie_kosten_factuurbedrag_vorige_maand",
  perYear: "sensor.frank_energie_kosten_gemiddelde_kosten_per_jaar_gecorrigeerd",
  advance: "sensor.frank_energie_gebruiker_voorschotbedrag",
  hpSaved: "sensor.warmtepomp_besparing_sinds_installatie",
  savedMonth: "sensor.besparing_totaal_deze_maand",
  hpSavedMonth: "sensor.warmtepomp_besparing_deze_maand",
  batSavedMonth: "sensor.batterij_opbrengst_deze_maand",
  batTrade: "sensor.smart_battery_cmxejy5rv004vno13ytxikmwm_periode_totaal_te_verrekenen",
  batTradeStart: "sensor.smart_battery_cmxejy5rv004vno13ytxikmwm_periode_startdatum",
  batTradeYesterday: "sensor.smart_battery_cmxejy5rv004vno13ytxikmwm_handelsresultaat_van_gisteren",
  solarSteer: "sensor.solaredge_totale_bonus",
  yElecCost: "sensor.frank_energie_inzicht_kosten_elektriciteit_gisteren",
  yElecUse: "sensor.frank_energie_inzicht_verbruik_elektriciteit_gisteren",
  yGasCost: "sensor.frank_energie_inzicht_kosten_gas_gisteren",
  yGasUse: "sensor.frank_energie_inzicht_verbruik_gas_gisteren",
  yBack: "sensor.frank_energie_inzicht_opbrengst_elektriciteit_gisteren",
  yBackUse: "sensor.frank_energie_inzicht_teruggeleverde_elektriciteit_gisteren",
  pVatMarket: "sensor.frank_energie_stroomprijzen_huidige_elektriciteit_btw_over_marktprijs_2",
  costPerDay: "sensor.frank_energie_kosten_kosten_per_dag_deze_maand_tot_vandaag",
  costPerDayExp: "sensor.frank_energie_kosten_verwachte_kosten_per_dag_deze_maand",
  avgMonth: "sensor.frank_energie_kosten_gemiddelde_kosten_per_maand_dit_jaar",
  elecMonth: "sensor.stroom_afname_deze_maand",
  backMonth: "sensor.stroom_teruglevering_deze_maand",
  gasMonth: "sensor.gas_deze_maand",
  elecCostMonth: "sensor.stroomkosten_deze_maand",
  gasCostMonth: "sensor.gaskosten_deze_maand",
  backEurMonth: "sensor.terugleververgoeding_deze_maand",
  hpHeatMonth: "sensor.warmtepomp_warmte_deze_maand",
  fixSupply: "number.frank_energie_kosten_vaste_leveringskosten",
  fixGrid: "number.frank_energie_kosten_netbeheerkosten",
  fixTaxCut: "number.frank_energie_kosten_vermindering_energiebelasting",
  weather: "weather.thuis",
  gasLast: "sensor.gasprijs_laatst_bekend",
  sunNow: "sensor.solar_production_forecast_geschat_vermogen_nu",
  sunToday: "sensor.solar_production_forecast_geschatte_energieproductie_vandaag",
  sunRest: "sensor.solar_production_forecast_geschatte_energieproductie_resterend_vandaag",
  sunTomorrow: "sensor.solar_production_forecast_geschatte_energieproductie_morgen",
  sunPeakToday: "sensor.solar_production_forecast_tijdstip_hoogste_vermogenspiek_vandaag",
  sunPeakTomorrow: "sensor.solar_production_forecast_tijdstip_hoogste_vermogenspiek_morgen",
};

const NOTIFY = [
  { id: "goedkoop", title: "Goedkoopste moment van de nacht", sub: "Elke avond om 20:00: wanneer je de vaatwasser of wasmachine het best aanzet" },
  { id: "negatief", title: "Stroom is nu gratis of negatief", sub: "Meteen, zodra stroom minder dan 1 cent per kWh kost" },
  { id: "zon", title: "Veel zon over", sub: "Als je meer dan 1,5 kW teruglevert en de batterij vol is" },
  { id: "duur", title: "Duur uur komt eraan", sub: "Een half uur voor het duurste uur van de dag, als dat echt duur is" },
  { id: "maand", title: "Maandoverzicht", sub: "Op de laatste dag van de maand om 21:00: kosten en besparing" },
  { id: "storing", title: "Storing", sub: "Als batterij, warmtepomp, slimme meter, Tado of Frank te lang geen gegevens geeft en herladen niet helpt. Hooguit eens per 6 uur" },
];

const HP_STATE = {
  standby: "Stand-by", heating: "Verwarmt", cooling: "Koelt", defrosting: "Ontdooit",
  dhw: "Warm water", off: "Uit", error: "Storing", unavailable: "Offline",
};

const BASE = window.__FOXWISE_BASE || (() => { try { return new URL(".", import.meta.url).href; } catch (e) { return ""; } })();

const greeting = () => {
  const h = new Date().getHours();
  return h < 6 ? "Goedenacht" : h < 12 ? "Goedemorgen" : h < 18 ? "Goedemiddag" : "Goedenavond";
};

const DAYS = ["zondag", "maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag"];
const MONTHS = ["januari", "februari", "maart", "april", "mei", "juni", "juli", "augustus", "september", "oktober", "november", "december"];

const ICON = {
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  grid: '<path d="M12 2 7 22M12 2l5 20M8.5 15h7M9.5 10h5M6 22h12"/>',
  home: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/>',
  battery: '<rect x="3" y="7" width="16" height="10" rx="2"/><path d="M21 11v2M6 10v4M9 10v4"/>',
  hp: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="4"/><path d="M12 8v8M8 12h8"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  euro: '<path d="M17 5.5A7 7 0 1 0 17 18.5M4 10h9M4 14h9"/>',
  bell: '<path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21h4"/>',
  clock: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>',
  warn: '<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  cloud: '<path d="M7 18h10a4 4 0 0 0 .5-7.97A6 6 0 0 0 6.1 9.2 4.5 4.5 0 0 0 7 18z"/>',
  rain: '<path d="M7 15h10a4 4 0 0 0 .5-7.97A6 6 0 0 0 6.1 6.2 4.5 4.5 0 0 0 7 15z"/><path d="M8 18l-1 3M12 18l-1 3M16 18l-1 3"/>',
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  snow: '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 4 13c0-6 6-9 16-9 0 10-3 16-9 16z"/><path d="M4 20c3-5 7-8 12-10"/>',
  flame: '<path d="M12 22c4 0 7-2.8 7-7 0-4-3-6.5-4.5-9.5C13.8 7.5 13 9 11.5 9.5 11.5 6.5 10 4 8 2.5 8 8 5 10 5 15c0 4.2 3 7 7 7z"/><path d="M12 22c-1.7 0-3-1.3-3-3.2 0-2 1.6-3 3-4.8 1.4 1.8 3 2.8 3 4.8 0 1.9-1.3 3.2-3 3.2z"/>',
  plug: '<path d="M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0zM12 17v5"/>',
  meter: '<rect x="4" y="3" width="16" height="18" rx="2"/><rect x="7" y="6" width="10" height="5" rx="1"/><path d="M8 15h.01M12 15h.01M16 15h.01M8 18h8"/>',
  thermo: '<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',
  home2: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
  down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  check: '<path d="M5 12.5 10 17l9-10"/>',
  equal: '<path d="M6 9h12M6 15h12"/>',
};

/* Het vosje dat het oordeel geeft: blij, neutraal of bezorgd (fox-<stemming>.png, in de stijl van het logo). */
const FOX_ALT = { blij: "Blij vosje", neutraal: "Rustig vosje", bezorgd: "Bezorgd vosje" };
const fox = (mood = "blij", size = 84) =>
  `<img class="fox ${mood}" src="${BASE}fox-${mood}.png" width="${size}" height="${size}" alt="${FOX_ALT[mood] || ""}">`;

/* Wanneer kwamen de investeringen erbij? Gebruikt voor de vergelijking met vroeger. */
// Tado-schema woonkamer, overgenomen uit de Tado-app (21 dec 2026): elke dag hetzelfde.
// Home Assistant kan het schema niet zelf uitlezen; Foxwise vergelijkt de stand van de thermostaat hiermee.
const TADO_SCHEDULE = [{ from: 0, to: 6, t: 19 }, { from: 6, to: 21.5, t: 19.5 }, { from: 21.5, to: 24, t: 19 }];
const TADO_AWAY = 18.5;
// Gegevens-check: waar komt elke waarde vandaan, en wat betekent hij voor jou?
const SOURCES = [
  [/meterkast_p1_meter/, "HomeWizard-meter"],
  [/kstar/, "Thuisbatterij (KSTAR)"],
  [/smart_battery_/, "Batterijhandel (Frank)"],
  [/zolder_flint_p40/, "Warmtepomp (Weheat)"],
  [/^climate\.(tado|woonkamer)/, "Thermostaat (Tado)"],
  [/smart_panel_heater/, "Elektrisch paneel"],
  [/frank_energie_(stroom|gas)prijzen/, "Prijzen (Frank)"],
  [/frank_energie/, "Kosten en verbruik (Frank)"],
  [/solar_production_forecast/, "Zonneprognose"],
  [/solaredge/, "Zonnepanelen (SolarEdge)"],
  [/^weather\./, "Weer"],
];
const LABEL = {
  net: "Vermogen nu", batSoc: "Laadniveau", batPower: "Vermogen", hpIn: "Stroomverbruik nu", hpState: "Status",
  hpRoom: "Kamertemperatuur", hpOutside: "Buitentemperatuur", hpCop: "Rendement", hpElec: "Stroomverbruik totaal",
  hpHeatTotal: "Geleverde warmte totaal", tado: "Woonkamer", panel: "Paneel", price: "Stroomprijs nu", gas: "Gasprijs nu",
  expected: "Verwachte kosten deze maand", actual: "Kosten tot vandaag", lastInvoice: "Factuur vorige maand",
  costPerDay: "Kosten per dag", yElecCost: "Stroomkosten gisteren", yGasCost: "Gaskosten gisteren",
  yGasUse: "Gasverbruik gisteren", yElecUse: "Stroomverbruik gisteren", yBack: "Teruglevering gisteren",
  batTrade: "Handelsresultaat", elecMonth: "Stroom deze maand", gasMonth: "Gas deze maand",
  elecCostMonth: "Stroomkosten deze maand", gasCostMonth: "Gaskosten deze maand", weather: "Weerbericht",
  sunToday: "Zon vandaag", sunTomorrow: "Zon morgen", solarSteer: "Bonus slim sturen",
};
// Waarden die horen te veranderen: als ze dat te lang niet doen, is de koppeling waarschijnlijk vastgelopen (uren).
const STALE = { net: 0.05, price: 3, hpOutside: 3, actual: 50, yElecCost: 50 };
// Gasprijzen vallen bij Frank soms even weg; Foxwise rekent dan met de laatst bekende prijs.
const SOFT = ["gas", "gIn", "gTax", "gFee"];
const INSTALL = { battery: new Date(2026, 7, 25), heatpump: new Date(2026, 9, 26) };
/* Vergelijking met een gemiddeld huishouden zoals het jouwe (pas aan voor jouw situatie).
 * Bronnen: Nibud/CBS en Consumentenbond: een stel in een appartement verbruikt ± 2.500 kWh stroom en 900 tot 1.100 m³ gas per jaar.
 * Voor een ruimer, ouder appartement nemen we de bovenkant. Zo'n huishouden stookt op gas en heeft geen zonnepanelen of batterij. */
const PEER = { label: "een gemiddeld stel in een ouder appartement", gasYear: 1100, elecYear: 2500, gasBaseDay: 0.4, degreeDaysYear: 2900 };
const HIST = ["gas", "stroom", "terug", "kosten", "dagen", "gd", "gasprijs", "stroomprijs"]; // foxwise:historie_* in Home Assistant (lange-termijnstatistiek)

const svg = (name, color = "currentColor", size = 22, sw = 1.8) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[name]}</svg>`;

const nf = (d) => new Intl.NumberFormat("nl-NL", { minimumFractionDigits: d, maximumFractionDigits: d });
const eur = (v, d = 2) => (v == null ? "–" : `${v < 0 ? "− " : ""}€ ${nf(d).format(Math.abs(v))}`);
const num = (v, d = 0) => (v == null ? "–" : nf(d).format(v));
const watt = (v) => (v == null ? "–" : Math.abs(v) >= 1000 ? `${nf(1).format(Math.abs(v) / 1000)} kW` : `${nf(0).format(Math.abs(v))} W`);
const hh = (d) => `${String(d.getHours()).padStart(2, "0")}:00`;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

class FoxwisePanel extends HTMLElement {
  constructor() {
    super();
    this._tab = "overzicht";
    this._priceKind = "stroom";
    this._sig = "";
  }

  set hass(h) {
    this._hass = h;
    this._queue();
  }
  set narrow(n) {
    this._narrow = n;
    this._queue(true);
  }
  set panel(_p) {}
  set route(_r) {}

  connectedCallback() {
    if (!this.shadowRoot) {
      this.attachShadow({ mode: "open" });
      this.shadowRoot.addEventListener("click", (ev) => this._onClick(ev));
    }
    this._timer = setInterval(() => this._queue(true), 60000);
    this._queue(true);
  }
  disconnectedCallback() {
    clearInterval(this._timer);
    (this._unsubs || []).forEach((u) => u.then((f) => f && f()).catch(() => {}));
    this._unsubs = null;
  }

  _subscribeWeather() {
    if (this._unsubs || !this._hass || !this._hass.connection || !this._st(E.weather)) return;
    this._unsubs = ["hourly", "daily"].map((type) =>
      this._hass.connection.subscribeMessage((m) => { this["_wx_" + type] = m.forecast || []; this._queue(true); },
        { type: "weather/subscribe_forecast", entity_id: E.weather, forecast_type: type }).catch(() => null));
  }

  _sun() {
    const n = (id) => this._n(id);
    const t = (id) => { const s = this._st(id); const d = s ? new Date(s.state) : null; return d && !isNaN(d) ? d : null; };
    return { now: n(E.sunNow), today: n(E.sunToday), rest: n(E.sunRest), tomorrow: n(E.sunTomorrow), peakToday: t(E.sunPeakToday), peakTomorrow: t(E.sunPeakTomorrow) };
  }

  _wxIcon(c) {
    if (/sunny/.test(c || "")) return "sun";
    if (/night/.test(c || "")) return "moon";
    if (/rain|pouring|lightning/.test(c || "")) return "rain";
    if (/snow|hail/.test(c || "")) return "snow";
    return "cloud";
  }

  _weatherCard() {
    const w = this._st(E.weather);
    if (!w) return "";
    const COND = { sunny: "Zonnig", "clear-night": "Helder", partlycloudy: "Half bewolkt", cloudy: "Bewolkt", rainy: "Regen", pouring: "Zware regen", lightning: "Onweer", "lightning-rainy": "Onweer en regen", snowy: "Sneeuw", "snowy-rainy": "Natte sneeuw", fog: "Mist", windy: "Wind", "windy-variant": "Wind", hail: "Hagel", exceptional: "Bijzonder weer" };
    const hourly = (this._wx_hourly || []).filter((h) => new Date(h.datetime) > Date.now() - 3600000).slice(0, 6);
    const day = (this._wx_daily || [])[0];
    const S = this._sun();
    const hours = hourly.map((h) => `<div class="col g4 center"><span class="muted s11">${hh(new Date(h.datetime))}</span>${svg(this._wxIcon(h.condition), /sunny/.test(h.condition) ? "#E9823B" : "#5F7367", 20)}<span class="num s13 b">${num(h.temperature, 0)}°</span></div>`).join("");
    const peak = (d) => (d ? `rond ${String(d.getHours()).padStart(2, "0")}:00` : "");
    return `
    <section class="card">
      <div class="row between top">
        <div class="row g10">${svg(this._wxIcon(w.state), /sunny/.test(w.state) ? "#E9823B" : "#254D3A", 34, 1.6)}
          <div class="col g2"><span class="num mid">${num(w.attributes.temperature, 0)}°</span><span class="muted s13">${COND[w.state] || w.state}${day ? ` · ${num(day.templow, 0)}° tot ${num(day.temperature, 0)}°` : ""}</span></div>
        </div>
        <span class="muted s12">Weer thuis</span>
      </div>
      ${hours ? `<div class="hours">${hours}</div>` : ""}
      <div class="sunrow">
        ${svg("sun", "#E9823B", 20, 1.8)}
        <span class="s13 lh grow">Zon vandaag nog <b class="num">${S.rest == null ? "–" : num(S.rest, 1) + " kWh"}</b>${S.peakToday && S.rest > 0.2 ? ` (piek ${peak(S.peakToday)})` : ""}. Morgen <b class="num">${S.tomorrow == null ? "–" : num(S.tomorrow, 1) + " kWh"}</b>${S.peakTomorrow ? ` ${peak(S.peakTomorrow)}` : ""}.</span>
      </div>
      <span class="muted s11">Zonneprognose van Forecast.Solar voor 9 panelen (3,78 kWp) op het zuiden.</span>
    </section>`;
  }

  _queue(force) {
    if (force) this._sig = "";
    if (this._raf) return;
    this._raf = requestAnimationFrame(() => {
      this._raf = null;
      this._render();
    });
  }

  _st(id) {
    return id && this._hass ? this._hass.states[id] : undefined;
  }
  _n(id) {
    const s = this._st(id);
    if (!s) return null;
    const v = parseFloat(s.state);
    return Number.isFinite(v) ? v : null;
  }

  _onClick(ev) {
    const el = ev.target.closest("[data-action]");
    if (!el) return;
    const a = el.dataset.action;
    if (a === "tab") {
      this._tab = el.dataset.tab;
      this._queue(true);
      this.shadowRoot.querySelector(".page")?.scrollTo?.(0, 0);
      window.scrollTo(0, 0);
    } else if (a === "kind") {
      this._priceKind = el.dataset.kind;
      this._queue(true);
    } else if (a === "menu") {
      this.dispatchEvent(new Event("hass-toggle-menu", { bubbles: true, composed: true }));
    } else if (a === "toggle") {
      this._hass.callService("input_boolean", "toggle", { entity_id: el.dataset.entity });
    } else if (a === "level") {
      this._hass.callService("input_select", "select_option", { entity_id: "input_select.energie_melding_drempel", option: el.dataset.level });
    }
  }

  /* ---------- data ---------- */

  _prices() {
    const s = this._st(E.price);
    const list = (s && s.attributes.prices) || [];
    const now = Date.now();
    const rows = list
      .map((p) => ({ from: new Date(p.from), till: new Date(p.till), price: Number(p.price) }))
      .filter((p) => p.till.getTime() > now)
      .slice(0, 24);
    if (!rows.length) return null;
    const cur = rows[0];
    const avg = rows.reduce((a, p) => a + p.price, 0) / rows.length;
    let best = null;
    for (let i = 0; i + 3 <= rows.length; i++) {
      const m = (rows[i].price + rows[i + 1].price + rows[i + 2].price) / 3;
      if (!best || m < best.mean) best = { i, mean: m, from: rows[i].from, till: rows[i + 2].till };
    }
    return { rows, cur, avg, best, min: Math.min(...rows.map((r) => r.price)), max: Math.max(...rows.map((r) => r.price)) };
  }

  _dayWord(d) {
    const today = new Date();
    const t = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
    const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
    const diff = Math.round((x - t) / 86400000);
    if (diff === 0) return d.getHours() < 6 ? "vannacht" : d.getHours() >= 18 ? "vanavond" : "vandaag";
    if (diff === 1) return d.getHours() < 6 ? "vannacht" : "morgen";
    return DAYS[d.getDay()];
  }

  /* ---------- views ---------- */

  _flowCard() {
    const net = this._n(E.net);
    const bat = this._n(E.batPower);
    const soc = this._n(E.batSoc);
    const hp = this._n(E.hpIn);
    const solar = this._n(E.solar);

    let label, value, color, sub;
    if (net != null && net < -50) {
      label = "Je levert terug aan het net";
      value = watt(net);
      color = "var(--green)";
    } else if (net != null && net > 50) {
      label = "Je haalt stroom van het net";
      value = watt(net);
      color = "var(--text)";
    } else {
      label = "Je huis draait op eigen stroom. Van het net:";
      value = watt(net || 0);
      color = "var(--green)";
    }
    if (bat != null && bat > 30) sub = `Je batterij levert nu ${watt(bat)} aan je huis.`;
    else if (bat != null && bat < -30) sub = `Je batterij laadt op met ${watt(bat)}.`;
    else sub = "Je batterij staat even stil.";

    const line = (d, on, col) =>
      `<path d="${d}" stroke="#C5D1BE" stroke-width="2" fill="none"/>` +
      (on ? `<path class="flow" d="${on}" stroke="${col}" stroke-width="2.5" fill="none" stroke-linecap="round"/>` : "");
    const C = "154 105";
    const lines =
      line(`M${C} L60 50`, solar > 30 ? `M60 50 L${C}` : null, "#E9823B") +
      line(`M${C} L248 50`, net < -30 ? `M${C} L248 50` : net > 30 ? `M248 50 L${C}` : null, net < 0 ? "#1E7A34" : "#8A9A90") +
      line(`M${C} L60 160`, bat > 30 ? `M60 160 L${C}` : bat < -30 ? `M${C} L60 160` : null, "#41B236") +
      line(`M${C} L248 160`, hp > 40 ? `M${C} L248 160` : null, "#254D3A");

    const node = (pos, icon, col, title, val, valCol, border) =>
      `<div class="node" style="${pos};border-color:${border || "var(--line)"}">${svg(icon, col)}<span class="muted s12">${title}</span><span class="num v">${val}</span></div>`.replace(
        'class="num v"',
        `class="num v" style="color:${valCol || "var(--text)"}"`
      );

    return `
    <section class="card">
      <div class="col g2">
        <span class="muted s13">${label}</span>
        <span class="num big" style="color:${color}">${value}</span>
        <span class="soft s13">${sub}</span>
      </div>
      <div class="flowbox">
        <svg class="lines" viewBox="0 0 308 210" preserveAspectRatio="none" aria-hidden="true">${lines}</svg>
        ${node("left:2.6%;top:4%", "sun", "#E9823B", "Zon", solar != null ? watt(solar) : this._n(E.sunNow) != null ? `<span class="s12">± ${watt(this._n(E.sunNow))}</span><span class="tag">prognose</span>` : '<span class="muted s12">wordt gekoppeld</span>')}
        ${node("right:2.6%;top:4%", "grid", net < 0 ? "#1E7A34" : "#8A9A90", "Net", net == null ? "–" : `${net < 0 ? "−" : ""}${watt(net)}`, net < 0 ? "var(--green)" : null, net < 0 ? "#BFDDB5" : null)}
        <div class="node house">${svg("home", "#254D3A")}<span class="muted s12">Huis</span></div>
        ${node("left:2.6%;bottom:4%", "battery", "#41B236", `Batterij ${num(soc)}%`, watt(bat), null)}
        ${node("right:2.6%;bottom:4%", "hp", "#254D3A", "Warmtepomp", watt(hp))}
      </div>
    </section>`;
  }

  _priceCard(P) {
    if (!P) return `<section class="card"><span class="muted">Geen prijzen van Frank gevonden.</span></section>`;
    const { rows, cur, avg, best, min, max } = P;
    const span = Math.max(max - min, 0.01);
    let badge = `<span class="pill">Gemiddeld</span>`;
    if (cur.price <= avg * 0.85) badge = `<span class="pill ok">Goedkoop moment</span>`;
    else if (cur.price >= avg * 1.08) badge = `<span class="pill warn">Duur moment</span>`;
    const bestSet = new Set();
    if (best) for (let i = best.i; i < best.i + 3; i++) bestSet.add(i);
    const bars = rows
      .map((r, i) => {
        const h = Math.round(14 + ((r.price - min) / span) * 82);
        const c = i === 0 ? "#E9823B" : bestSet.has(i) ? "#1E7A34" : "#D9E2D3";
        return `<div class="bar" style="height:${h}px;background:${c}" title="${hh(r.from)}: ${eur(r.price, 3)}"></div>`;
      })
      .join("");
    const step = Math.max(1, Math.round((rows.length - 1) / 4));
    const tickIdx = [...new Set([0, step, 2 * step, 3 * step, rows.length - 1].filter((i) => i < rows.length))];
    const ticks = tickIdx.map((i) => `<span>${hh(rows[i].from)}</span>`).join("");
    return `
    <section class="card">
      <div class="row between top">
        <div class="col g2">
          <span class="muted s13">Stroomprijs nu</span>
          <span class="num mid">${eur(cur.price, 3)}<span class="muted unit"> /kWh</span></span>
        </div>
        ${badge}
      </div>
      <div class="bars" role="img" aria-label="Stroomprijs per uur, komende ${rows.length} uur">${bars}</div>
      <div class="row between num muted s11">${ticks}</div>
    </section>`;
  }

  _tipCard(P) {
    if (!P || !P.best) return "";
    const { best, cur } = P;
    const pct = Math.round((1 - best.mean / cur.price) * 100);
    const nowIsBest = best.i === 0;
    let title = nowIsBest ? "Nu is een goed moment voor de vaatwasser" : `Vaatwasser? ${this._dayWord(best.from)} om ${hh(best.from)}`;
    let body = nowIsBest
      ? `De komende 3 uur kost stroom gemiddeld ${eur(best.mean, 2)} per kWh. Goedkoper wordt het vandaag niet.`
      : `Van ${hh(best.from)} tot ${hh(best.till)} kost stroom gemiddeld ${eur(best.mean, 2)} per kWh.${pct > 2 ? ` Dat is ${pct}% goedkoper dan nu.` : ""}`;
    // Zon meenemen: na het einde van salderen (2027) is eigen zonnestroom het voordeligst.
    const S = this._sun();
    const SUNNY = 4; // kWh op een dag: genoeg zon om een wasmachine of vaatwasser op te laten draaien
    const noNetMetering = new Date() >= new Date(2027, 0, 1);
    const sunDay = S.rest != null && S.rest >= SUNNY && S.peakToday && S.peakToday > new Date() ? { d: S.peakToday, kwh: S.rest, w: "vandaag" }
      : S.tomorrow != null && S.tomorrow >= SUNNY && S.peakTomorrow ? { d: S.peakTomorrow, kwh: S.tomorrow, w: "morgen" } : null;
    if (sunDay && noNetMetering) {
      title = `Zonnig ${sunDay.w}: vaatwasser rond ${hh(sunDay.d)}`;
      body = `Je panelen leveren ${sunDay.w} naar verwachting ${num(sunDay.kwh, 1)} kWh. Rond ${hh(sunDay.d)} draait je vaatwasser op je eigen zonnestroom. Dat is nu voordeliger dan 's nachts goedkope stroom kopen.`;
    } else if (sunDay) {
      body += ` ${sunDay.w.charAt(0).toUpperCase() + sunDay.w.slice(1)} wordt het zonnig (± ${num(sunDay.kwh, 1)} kWh). Tot 1 januari maakt dat weinig uit door salderen; daarna is draaien op eigen zon slimmer.`;
    } else if (S.tomorrow != null) {
      body += ` Morgen weinig zon (± ${num(S.tomorrow, 1)} kWh), dus goedkope stroom kopen is het voordeligst.`;
    }
    return `
    <section class="card tip">
      <div class="ico">${svg("clock", "#FFFFFF", 20, 2)}</div>
      <div class="col g6">
        <span class="s15 b">${title.charAt(0).toUpperCase() + title.slice(1)}</span>
        <span class="soft s13 lh">${body}</span>
      </div>
    </section>`;
  }

  _tiles() {
    const soc = this._n(E.batSoc);
    const bat = this._n(E.batPower);
    const hpSaved = this._n(E.gasLast) == null ? null : this._n(E.hpSaved);
    const yc = this._n(E.yElecCost), yg = this._n(E.yGasCost), yb = this._n(E.yBack);
    const yTotal = yc == null && yg == null ? null : (yc || 0) + (yg || 0) - (yb || 0);
    const hpS = this._st(E.hpState);
    const hpText = hpS ? HP_STATE[hpS.state] || hpS.state : "–";
    const room = this._n(E.hpRoom), out = this._n(E.hpOutside);
    const batTxt = bat > 30 ? `ontlaadt ${watt(bat)}` : bat < -30 ? `laadt ${watt(bat)}` : "in rust";
    const S = this._sun();
    const sunPct = S.tomorrow != null ? Math.min(100, Math.round((S.tomorrow / E.batCapacityKwh) * 100)) : null;
    const night = (this._wx_daily || [])[0];
    const cold = night && night.templow != null && night.templow <= 2;
    return `
    <div class="tiles">
      <section class="tile"><span class="muted s13">Warmtepomp bespaard</span><span class="num t24 orange">${eur(hpSaved, 0)}</span><span class="muted s12">sinds installatie, schatting</span></section>
      <section class="tile"><span class="muted s13">Gisteren betaald</span><span class="num t24">${eur(this._frankLastDay != null ? this._frankLastDay : yTotal)}</span><span class="muted s12">${this._frankLastDay != null ? "alles bij elkaar, volgens Frank" : "stroom + gas − terug, zonder belasting"}</span></section>
      <section class="tile"><span class="muted s13">Batterij</span><div class="meter"><div style="width:${soc || 0}%"></div></div><span class="num s15 b">${num(((soc || 0) / 100) * E.batCapacityKwh, 1)} van ${E.batCapacityKwh} kWh</span><span class="muted s12">${batTxt}</span>${sunPct != null ? `<span class="muted s12">Zon morgen vult ± ${sunPct}% (zonder eigen verbruik)</span>` : ""}</section>
      <section class="tile"><span class="muted s13">Warmtepomp</span><span class="s15 b">${hpText}</span><span class="muted s12">Binnen ${num(room, 1)} °C · buiten ${num(out, 1)} °C</span>${night && night.templow != null ? `<span class="s12 ${cold ? "orange b" : "muted"}">${cold ? `Koude nacht (${num(night.templow, 0)} °C): warmtepomp draait meer` : `Vannacht ${num(night.templow, 0)} °C`}</span>` : ""}</section>
    </div>`;
  }

  /* ---------- overzicht ---------- */

  _loadHist() {
    if (!this._hass || this._histLoading || (this._histAt && Date.now() - this._histAt < 30 * 60000)) return;
    this._histLoading = true;
    const since = this._since();
    const from = new Date(); from.setFullYear(from.getFullYear() - 2);
    Promise.all([
      this._hass.callWS({ type: "recorder/statistics_during_period", start_time: from.toISOString(), period: "month", statistic_ids: HIST.map((k) => "foxwise:historie_" + k), types: ["mean"] }).catch(() => ({})),
      this._hass.callWS({ type: "recorder/statistics_during_period", start_time: new Date(since.getFullYear(), since.getMonth(), since.getDate()).toISOString(), period: "day", statistic_ids: [E.hpOutside], types: ["mean"] }).catch(() => ({})),
      this._hass.callWS({ type: "recorder/statistics_during_period", start_time: new Date(Date.now() - 8 * 86400000).toISOString(), period: "day", statistic_ids: [E.actual], types: ["change"] }).catch(() => ({})),
      this._hass.callWS({ type: "recorder/statistics_during_period", start_time: new Date(since.getFullYear(), since.getMonth(), since.getDate()).toISOString(), period: "month", statistic_ids: [E.hpElec, E.hpHeatTotal], types: ["change"] }).catch(() => ({})),
      (() => {
        const n = new Date(), f = (d) => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
        return fetch("https://www.daggegevens.knmi.nl/klimatologie/daggegevens", { method: "POST",
          body: new URLSearchParams({ stns: "260", vars: "TG", start: f(new Date(n.getFullYear(), n.getMonth(), 1)), end: f(n), fmt: "json" }) })
          .then((r) => r.json()).catch(() => []);
      })(),
    ]).then(([h, t, e, hp, kn]) => {
      const sum = (id) => { const r = hp[id] || []; return r.length ? r.reduce((a, x) => a + (x.change || 0), 0) : null; };
      this._hpElecM = sum(E.hpElec); this._hpHeatM = sum(E.hpHeatTotal);
      const tg = (Array.isArray(kn) ? kn : []).map((r) => r.TG).filter((v) => Number.isFinite(v)).map((v) => v / 10);
      this._gdMonth = tg.length ? tg.reduce((a, v) => a + Math.max(0, 18 - v), 0) / tg.length : null;
      // Franks werkelijke kosten van de laatste dag: de laatste stap omhoog van de teller.
      const fa = (e[E.actual] || []).map((r) => r.change).filter((v) => Number.isFinite(v) && v > 0);
      this._frankLastDay = fa.length ? fa[fa.length - 1] : null;
      const m = new Map();
      HIST.forEach((k) => (h["foxwise:historie_" + k] || []).forEach((r) => {
        const d = new Date(r.start); const key = `${d.getFullYear()}-${d.getMonth()}`;
        const row = m.get(key) || { d }; row[k] = r.mean; m.set(key, row);
      }));
      this._hist = m;
      this._temps = (t[E.hpOutside] || []).map((r) => r.mean).filter((v) => Number.isFinite(v));
    }).finally(() => { this._histLoading = false; this._histAt = Date.now(); this._queue(true); });
  }

  _since() {
    const d = new Date();
    return this._monthStart(E.gasMonth) || new Date(d.getFullYear(), d.getMonth(), 1);
  }

  _over() {
    const now = new Date();
    const dim = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    const since = this._since();
    const days = Math.max((now - since) / 86400000, 0.01);
    const H = this._hist || new Map();
    // Vergelijkingsmaand: dezelfde maand in het laatste jaar vóór je investeringen (niet zomaar "vorig jaar":
    // vanaf november 2027 heeft vorig jaar al een warmtepomp en batterij).
    const firstInvest = Math.min(INSTALL.battery, INSTALL.heatpump);
    const ly = [...H.values()]
      .filter((r) => r.d.getMonth() === now.getMonth() && new Date(r.d.getFullYear(), r.d.getMonth() + 1, 1) <= firstInvest)
      .sort((a, b) => b.d - a.d)[0];
    const lyName = ly ? `${MONTHS[ly.d.getMonth()]} ${ly.d.getFullYear()}` : null;

    // Gasmodel van vóór de warmtepomp: vaste hoeveelheid per dag (warm water, koken) + deel per graaddag.
    const rows = [...H.values()].filter((r) => r.dagen && r.gas != null && r.gd != null && r.d < INSTALL.heatpump);
    const summer = rows.filter((r) => r.gd < 1.6);
    const base = summer.length ? summer.reduce((a, r) => a + r.gas / r.dagen, 0) / summer.length : 0.4;
    const winter = rows.filter((r) => r.gd >= 7);
    const k = winter.length ? winter.reduce((a, r) => a + (r.gas - base * r.dagen), 0) / winter.reduce((a, r) => a + r.gd * r.dagen, 0) : null;

    const temps = this._temps || [];
    const gdNow = temps.length ? temps.reduce((a, t) => a + Math.max(0, 18 - t), 0) / temps.length : null;
    const tNow = temps.length ? temps.reduce((a, t) => a + t, 0) / temps.length : null;
    const gas = this._n(E.gasMonth), elec = this._n(E.elecMonth), back = this._n(E.backMonth);
    const gasDay = gas != null && days >= 0.5 ? gas / days : null;
    const gasWithout = k != null && gdNow != null ? base + k * gdNow : null;
    // Gas voor verwarming vergeleken met vorig jaar in dezelfde maand, omgerekend naar het weer van de gemeten dagen.
    const lyGd = ly && ly.dagen ? ly.gas / ly.dagen : null;
    const lyHeatNow = lyGd != null && ly.gd && gdNow != null ? Math.max(lyGd - base, 0) * (gdNow / ly.gd) : null;
    const gasSavePct = gasDay != null && lyHeatNow > 0.5 ? Math.round((1 - Math.max(gasDay - base, 0) / lyHeatNow) * 100) : null;

    // Alle bedragen komen van Frank zelf: dat is wat je straks betaalt.
    // Frank telt stroom, gas en vaste kosten; je meter in huis ziet de vaste kosten en heffingen niet.
    const costDay = this._n(E.costPerDay);
    const actual = this._n(E.actual);
    const frankExp = this._n(E.expected); // het bedrag dat Frank vooraf voor deze maand rekent
    const billDays = actual != null && costDay ? Math.round(actual / costDay) : null;
    const exp = actual != null && costDay != null && billDays != null
      ? actual + Math.max(dim - billDays, 0) * costDay // wat je al gebruikt hebt + de rest van de maand in hetzelfde tempo
      : frankExp;
    const settle = exp != null && frankExp != null ? exp - frankExp : null; // komt later op je rekening
    const lyFull = ly && ly.kosten != null && ly.dagen ? (ly.kosten / ly.dagen) * dim : null;
    const lyPartial = ly && ly.dagen && ly.dagen < dim - 1;
    const costDiff = exp != null && lyFull != null ? exp - lyFull : null;
    // Zonder investeringen: je verbruik van vorig jaar, maar met de prijzen van nu.
    const gasNow = this._n(E.gasLast), P = this._prices();
    // Stroomprijs: wat je deze maand echt gemiddeld betaalde (stabieler dan de prijzen van vandaag).
    const eCostM = this._n(E.elecCostMonth), eKwhM = this._n(E.elecMonth);
    const elecNow = eCostM != null && eKwhM > 5 ? eCostM / eKwhM : P ? P.avg : this._n(E.price);
    // Weer van deze maand (KNMI), zodat een zachte maand niet als besparing telt.
    const gdMonth = this._gdMonth != null ? this._gdMonth : gdNow;
    const lyGasDay = ly && ly.dagen ? ly.gas / ly.dagen : null;
    const lyGasAdj = lyGasDay != null && ly.gd && gdMonth != null ? base + Math.max(lyGasDay - base, 0) * (gdMonth / ly.gd) : lyGasDay;
    const zonder = lyFull != null && ly.gasprijs && gasNow != null
      ? lyFull + lyGasDay * dim * (gasNow - ly.gasprijs)
        + (ly.stroomprijs && elecNow != null ? (ly.stroom / ly.dagen) * dim * (elecNow - ly.stroomprijs) : 0)
        + (lyGasAdj - lyGasDay) * dim * gasNow
      : null;
    const save = zonder != null && exp != null ? zonder - exp : null;

    const hpM = this._n(E.hpSavedMonth), batM = this._n(E.batSavedMonth), trade = this._n(E.batTrade);
    const proj = (v) => (v == null ? null : (v / days) * dim);
    const batV = batM == null && trade == null ? null : proj(batM || 0) + (trade || 0);
    const hpV = save != null ? save - (batV || 0) : proj(hpM);
    const invest = [
      { id: "hp", icon: "hp", name: "Warmtepomp", v: hpV, note: gasSavePct != null ? `${gasSavePct}% minder gas voor verwarming, gecorrigeerd voor het weer` : "Minder gas, meer stroom" },
      { id: "bat", icon: "battery", name: "Thuisbatterij", v: batV, note: "Wat de batterij in huis levert, plus wat Frank met je verrekent voor de handel" },
    ];
    const investTotal = save != null ? save : invest.reduce((a, i) => a + (i.v || 0), 0);

    const issues = this._freshness();
    let mood = "neutraal";
    if (issues.some((i) => i !== "gasprijzen")) mood = "bezorgd";
    else if (save != null) mood = save >= 0.1 * zonder ? "blij" : save < -0.05 * zonder ? "bezorgd" : "neutraal";
    else if (costDiff != null) mood = costDiff <= -0.1 * lyFull ? "blij" : costDiff > 0.1 * lyFull ? "bezorgd" : "neutraal";
    else if (investTotal > 10) mood = "blij";
    // Goed bezig, maar er komt een flinke bijbetaling aan: dan is het vosje niet onbezorgd blij.
    const watch = mood === "blij" && settle != null && settle > 25;
    if (watch) mood = "neutraal";

    // Gemiddeld stel, bij hetzelfde weer en dezelfde prijzen als nu
    const peerK = (PEER.gasYear - PEER.gasBaseDay * 365) / PEER.degreeDaysYear;
    const season = 1 + 0.15 * Math.cos((2 * Math.PI * (now.getMonth() + 0.5)) / 12); // stroom: winter iets meer
    const peerGasDay = gdNow != null ? PEER.gasBaseDay + peerK * gdNow : null;
    const peerElecDay = (PEER.elecYear / 365) * season;
    const netElecDay = elec != null && back != null && days >= 0.5 ? (elec - back) / days : null;
    // Eerlijk vergelijken: zelfde periode, zelfde weer, zelfde prijzen, alleen stroom en gas (vaste kosten zijn voor iedereen gelijk).
    const peerCost = peerGasDay != null && gasNow != null && elecNow != null ? (peerGasDay * gasNow + peerElecDay * elecNow) * dim : null;
    const ourCost = gasDay != null && netElecDay != null && gasNow != null && elecNow != null ? (gasDay * gasNow + netElecDay * elecNow) * dim : null;
    // Op je hele rekening: zelfde vaste kosten voor allebei, alleen het verbruik verschilt.
    const peerBill = peerCost != null && ourCost != null && exp != null ? exp + (peerCost - ourCost) : null;

    return { now, dim, since, days, ly, lyName, lyHeatNow, gdMonth, lyGasAdj, actual, frankExp, billDays, settle, peerBill, peerGasDay, peerElecDay, peerCost, ourCost, netElecDay, lyFull, lyPartial, exp, costDiff, costDay, zonder, save, gasNow, elecNow, gasDay, gasWithout, gasSavePct, base, k, gdNow, tNow, gas, elec, back, invest, investTotal, mood, watch, prelim: days < 7, issues };
  }

  _schedAt(d) {
    const h = d.getHours() + d.getMinutes() / 60;
    const b = TADO_SCHEDULE.find((x) => h >= x.from && h < x.to);
    return b ? b.t : null;
  }

  _tips(O, P) {
    const tips = [];
    const st = (id) => this._st(id);
    const hh = (d) => `${String(d.getHours()).padStart(2, "0")}:00`;
    // Rendement van de warmtepomp, gemeten sinds installatie (warmte / stroom).
    const heatT = this._n(E.hpHeatTotal), elecT = this._n(E.hpElec);
    const cop = heatT && elecT > 10 ? heatT / elecT : null;

    // 1. Elektrisch paneel staat te verwarmen
    const pn = st(E.panel);
    if (pn && pn.state === "heat" && pn.attributes.current_temperature != null && pn.attributes.temperature != null
        && pn.attributes.current_temperature < pn.attributes.temperature) {
      tips.push({ prio: 1, icon: "plug", color: "#B4561A", title: "Het elektrische paneel verwarmt nu",
        text: `Het paneel staat op ${num(pn.attributes.temperature, 0)} °C en de kamer is ${num(pn.attributes.current_temperature, 1)} °C, dus het staat waarschijnlijk te stoken. Een paneel maakt van 1 kWh stroom 1 kWh warmte${cop ? `, je warmtepomp ${num(cop, 1)} kWh (gemeten sinds installatie). Warmte uit het paneel is dus ± ${num(cop, 1)} keer zo duur` : ""}. Zet het lager of uit als de kamer ook zonder warm genoeg wordt.` });
    }

    // 2. Thermostaat staat hoger dan het schema (handmatig aangepast)
    const td = st(E.tado);
    const plan = this._schedAt(new Date());
    if (td && td.state !== "off" && td.attributes.temperature != null && plan != null && td.attributes.temperature >= plan + 0.5) {
      tips.push({ prio: 2, icon: "thermo", color: "#B4561A", title: `Woonkamer staat op ${num(td.attributes.temperature, 1)} °C`,
        text: `Volgens jullie schema hoort het nu ${num(plan, 1)} °C te zijn. Iemand heeft de thermostaat waarschijnlijk hoger gezet. Een hogere stand kost meer energie, ook met een warmtepomp. Zet hem terug op het schema als het warm genoeg is.` });
    }

    // 3. De ketel stookte gisteren meer dan voor warm water en koken nodig is, terwijl het niet koud was
    const yGas = this._n(E.yGasUse), temps = this._temps || [];
    const yT = temps.length >= 2 ? temps[temps.length - 2] : null;
    if (yGas != null && yT != null && O.base != null && yT >= 6 && yGas > O.base + 1) {
      tips.push({ prio: 2, icon: "flame", color: "#E9823B", title: "De cv-ketel sprong gisteren bij",
        text: `Gisteren ging er ${num(yGas, 1)} m³ gas door, terwijl het buiten gemiddeld ${num(yT, 1)} °C was. Voor warm water en koken gebruikten jullie vroeger ± ${num(O.base, 1)} m³ per dag. De rest ging naar verwarming door de ketel. Bij deze temperatuur kan de warmtepomp dat meestal zelf, en dat is goedkoper. Vraag je installateur bij welke buitentemperatuur de ketel mag bijspringen.` });
    }

    // 4. Stroomprijs: nu duur, of straks duidelijk goedkoper
    if (P && P.best) {
      if (P.cur.price >= P.avg * 1.15 && P.best.from > new Date()) {
        tips.push({ prio: 3, icon: "bolt", color: "#B4561A", title: "Stroom is nu duur",
          text: `Nu ${eur(P.cur.price, 3)} per kWh. ${this._dayWord(P.best.from).charAt(0).toUpperCase() + this._dayWord(P.best.from).slice(1)} van ${hh(P.best.from)} tot ${hh(P.best.till)} is het gemiddeld ${eur(P.best.mean, 3)}. Wacht met wassen, drogen en vaatwassen als het kan.` });
      } else if (P.best.mean < P.avg * 0.85) {
        tips.push({ prio: 3, icon: "bolt", color: "#1E7A34", title: `Goedkope stroom ${this._dayWord(P.best.from)}`,
          text: `Van ${hh(P.best.from)} tot ${hh(P.best.till)} kost stroom gemiddeld ${eur(P.best.mean, 3)} per kWh, ${Math.round((1 - P.best.mean / P.avg) * 100)}% onder het gemiddelde. Zet dan de wasmachine, droger of vaatwasser aan.` });
      }
    }

    // 5. Daginstelling boven het advies van Milieu Centraal
    const day = Math.max(...TADO_SCHEDULE.map((b) => b.t));
    if (day > 19) {
      tips.push({ prio: 4, icon: "thermo", color: "#5F7367", title: `Overdag ${num(day, 1)} °C`,
        text: `Milieu Centraal raadt aan om de thermostaat overdag niet hoger dan 19 °C te zetten. Jullie schema staat een halve graad hoger. Als 19 °C comfortabel voelt, scheelt dat stookkosten.`, src: "Milieu Centraal, slim verwarmen met een warmtepomp" });
    }
    return tips.sort((a, b) => a.prio - b.prio).slice(0, 3);
  }

  _chip(pct, goodWhenDown = true) {
    if (pct == null) return "";
    const a = Math.abs(pct);
    const word = a < 5 ? "Gelijk" : pct < 0 ? (a >= 25 ? "Veel minder" : "Minder") : (a >= 25 ? "Veel meer" : "Iets meer");
    const good = a < 5 ? null : (pct < 0) === goodWhenDown;
    const cls = good == null ? "" : good ? "ok" : "warn";
    return `<span class="pill ${cls}">${svg(a < 5 ? "equal" : pct < 0 ? "down" : "up", "currentColor", 14, 2.4)}${word}</span>`;
  }

  _viewOverzicht() {
    this._loadHist();
    const O = this._over();
    const M = MONTHS[O.now.getMonth()];
    const Mc = M.charAt(0).toUpperCase() + M.slice(1);

    // 1. Oordeel van het vosje: één groot bedrag, één zin, de rest uitklapbaar.
    const broken = O.issues.some((i) => i !== "gasprijzen");
    const HB = this._health().bad;
    const missing = HB.length > 0;
    // Ontbreekt iets waar bedragen op rusten? Dan tonen we geen bedrag dat misschien niet klopt.
    const moneyOff = HB.some((r) => /Frank|Berekeningen/.test(r.src)) || O.issues.includes("stroomprijzen");
    const head = broken ? "Er is iets aan de hand"
      : missing ? "Er ontbreken gegevens"
      : O.watch ? "Goed bezig, maar zet geld apart"
      : { blij: `${Mc} gaat goed`, neutraal: `${Mc} loopt zoals verwacht`, bezorgd: `${Mc} is duurder dan verwacht` }[O.mood];
    const pill = broken || missing || O.watch || O.mood === "bezorgd" ? ["warn", "Let op"] : O.mood === "blij" ? ["ok", "Goed bezig"] : ["", "Normaal"];
    let key = "";
    if (broken) key = `Foxwise krijgt geen gegevens van: ${O.issues.join(", ")}. Kijk hieronder wat er ontbreekt.`;
    else if (missing) key = "Een deel van de gegevens komt niet binnen. Kijk hieronder welke.";
    else if (O.settle != null && O.settle > 10) key = `Zet <b class="num orange-l">± ${eur(O.settle, 0)}</b> apart. Dat komt bij de volgende verrekening van Frank.`;
    else if (O.settle != null && O.settle < -10) key = `Je krijgt waarschijnlijk <b class="num ok-t">± ${eur(-O.settle, 0)}</b> terug van Frank.`;
    else if (O.settle != null) key = "Dat klopt met wat Frank vooraf rekent. Geen verrassingen.";
    const saveTxt = O.save != null && O.ly
      ? (O.save > 5 ? `Je warmtepomp en batterij schelen <b class="num ok-t">± ${eur(O.save, 0)}</b> deze maand.` : O.save < -5 ? `Je betaalt nu <b class="num orange-l">± ${eur(-O.save, 0)}</b> meer dan zonder je investeringen.` : "Je investeringen schelen nu nog weinig.")
      : O.investTotal > 5 ? `Je warmtepomp en batterij schelen <b class="num ok-t">± ${eur(O.investTotal, 0)}</b> deze maand.` : "";
    const how = [
      O.actual != null && O.billDays ? `Je hebt in ${O.billDays} dagen voor ${eur(O.actual, 0)} gebruikt, volgens Frank. De rest van de maand rekenen we in hetzelfde tempo.` : "",
      O.frankExp != null ? `Frank rekent elke maand vooraf wat hij verwacht: ${eur(O.frankExp, 0)} voor ${M}. Het verschil met je echte kosten komt op de factuur van de maand erna.` : "",
      O.zonder != null ? `Zonder warmtepomp en batterij was je rekening ± ${eur(O.zonder, 0)} geweest: je verbruik van ${O.lyName}, vóór je investeringen, met de prijzen van nu en gecorrigeerd voor het weer (deze maand ${O.gdMonth != null && O.ly && O.gdMonth < O.ly.gd ? "zachter" : "kouder"} dan toen).` : "",
      O.prelim ? `Je meter in huis meet pas ${Math.max(1, Math.round(O.days))} ${Math.round(O.days) === 1 ? "dag" : "dagen"}. Daarom staat er "voorlopig" bij sommige cijfers. Na een week worden ze betrouwbaarder.` : "",
    ].filter(Boolean);
    const verdict = `
      <section class="card hero verdict">
        <div class="foxwrap">${fox(O.mood === "blij" ? "blij" : broken || O.mood === "bezorgd" ? "bezorgd" : "neutraal", 96)}</div>
        <div class="col g6 grow">
          <div class="row g6 wrap"><span class="pill ${pill[0]} on-dark">${pill[1]}</span>${O.prelim ? `<span class="pill on-dark">Voorlopig</span>` : ""}</div>
          <h2 class="t22">${head}</h2>
          ${O.exp != null && !moneyOff ? `<div class="col g2 bill"><span class="s13 soft">Je rekening voor ${M}</span><span class="num big">± ${eur(O.exp, 0)}</span></div>` : ""}
          ${key ? `<span class="s15 lh soft">${key}</span>` : ""}
          ${saveTxt && !missing && !broken ? `<span class="s15 lh soft">${saveTxt}</span>` : ""}
          ${how.length ? `<details class="how"><summary>Hoe rekenen we dit?</summary>${how.map((t) => `<p>${t}</p>`).join("")}</details>` : ""}
        </div>
      </section>`;

    // 1a. Apparatenstrook: werkt alles?
    const offS = (id) => { const x = this._st(id); return !x || x.state === "unavailable" || x.state === "unknown"; };
    const fr = O.issues;
    const strip = [
      { icon: "sun", name: "Zon", ok: null, word: "Nog niet live" },
      { icon: "battery", name: "Batterij", ok: !offS(E.batSoc) && !fr.includes("batterij"), word: offS(E.batSoc) ? "Storing" : `${num(this._n(E.batSoc))}% vol` },
      { icon: "hp", name: "Warmte&shy;pomp", ok: !offS(E.hpState) && !fr.includes("warmtepomp"), word: offS(E.hpState) ? "Storing" : (HP_STATE[this._st(E.hpState).state] || "Werkt") },
      { icon: "meter", name: "Meter", ok: !fr.includes("slimme meter"), word: fr.includes("slimme meter") ? "Storing" : "Werkt" },
      { icon: "euro", name: "Prijzen", ok: !offS(E.price), word: offS(E.price) ? "Ontbreken" : offS(E.gas) ? "Gas even weg" : "Binnen" },
    ];
    const devStrip = `
      <section class="card devstrip">
        ${strip.map((d) => `
          <div class="dev" title="${d.name.replace("&shy;", "")}: ${d.word}">
            <div class="devico">${svg(d.icon, "#254D3A", 22, 1.9)}<span class="status ${d.ok == null ? "idle" : d.ok ? "good" : "bad"}"></span></div>
            <span class="s13 b">${d.name}</span><span class="muted s11">${d.word}</span>
          </div>`).join("")}
      </section>`;

    // 1c. Tips voor nu: alleen als de data ze onderbouwt
    const P = this._prices();
    const tips = this._tips(O, P);
    const sched = TADO_SCHEDULE.map((b) => `${String(Math.floor(b.from)).padStart(2, "0")}:${b.from % 1 ? "30" : "00"}–${b.to === 24 ? "24:00" : `${String(Math.floor(b.to)).padStart(2, "0")}:${b.to % 1 ? "30" : "00"}`} ${num(b.t, 1)} °C`).join(", ");
    const tip = `
      <section class="card">
        <div class="row between top g10"><div class="col g2"><h2>Tips voor nu</h2><span class="muted s13">Op basis van wat er nu in huis gebeurt</span></div>${tips.length ? `<span class="pill">${tips.length} ${tips.length === 1 ? "tip" : "tips"}</span>` : `<span class="pill ok">${svg("check", "currentColor", 14, 2.4)}Alles zuinig</span>`}</div>
        ${tips.length ? tips.map((t) => `
          <div class="tiprow">
            <span class="mico" style="color:${t.color}">${svg(t.icon, "currentColor", 20, 2)}</span>
            <div class="col g2 grow"><span class="s15 b">${t.title}</span><span class="soft s13 lh">${t.text}</span>${t.src ? `<span class="muted s11">Bron: ${t.src}</span>` : ""}</div>
          </div>`).join("") : `<span class="soft s14 lh">Er is nu niets dat beter kan. Foxwise kijkt steeds opnieuw.</span>`}
        <details class="how light"><summary>Jullie verwarmingsschema</summary>
          <p>Tado woonkamer, elke dag: ${sched}. Afwezig: minimaal ${num(TADO_AWAY, 1)} °C.</p>
          <p>De nacht is maar een halve graad lager. Bij een (hybride) warmtepomp is dat goed: Milieu Centraal raadt hooguit 2 graden verlaging aan, omdat de warmtepomp anders 's ochtends hard moet werken of de ketel bijspringt.</p>
          <p>Verander je het schema in de Tado-app? Laat het Foxwise weten, dan past de app het aan.</p>
        </details>
      </section>`;

    // 2. Per dag vergeleken met vorig jaar
    const ly = O.ly;
    const per = (v) => (ly && ly.dagen && v != null ? v / ly.dagen : null);
    const pct = (a, b) => (a != null && b ? Math.round(((a - b) / b) * 100) : null);
    const elecDay = O.elec != null && O.days >= 0.5 ? O.elec / O.days : null;
    const costDay = O.costDay;
    const cmpRow = (icon, color, title, val, unit, lyv, chip, expl) => `
      <div class="crow">
        <div class="cico" style="color:${color}">${svg(icon, "currentColor", 22, 1.9)}</div>
        <span class="s15 b">${title}</span>
        <div class="col g4 endc">
          <span class="num s17 b">${val}<span class="muted s12"> ${unit}</span></span>
          <span class="muted s11 num">${ly.d.getFullYear()}: ${lyv}</span>
          ${chip}
        </div>
        <span class="cexp muted s12 lh">${expl}</span>
      </div>`;
    const gasLy = per(ly && ly.gas), elecLy = per(ly && ly.stroom), costLy = per(ly && ly.kosten);
    const weather = O.tNow != null && ly && ly.gd != null
      ? ` Het was ${Math.abs(O.gdNow - ly.gd) < 1 ? "ongeveer even koud" : O.gdNow < ly.gd ? "zachter" : "kouder"} dan in ${O.lyName} (nu gemiddeld ${num(O.tNow, 1)} °C).`
      : "";
    const perDay = ly ? `
      <section class="card">
        <div class="col g2"><h2>Per dag, vergeleken met ${O.lyName}</h2><span class="muted s13">Nu: gemeten sinds ${O.since.getDate()} ${MONTHS[O.since.getMonth()]}. ${O.lyName.charAt(0).toUpperCase() + O.lyName.slice(1)}: je oude rekening, vóór warmtepomp en batterij.</span></div>
        ${cmpRow("flame", "#E9823B", "Gas", num(O.gasDay, 1), "m³", `${num(gasLy, 1)} m³`, this._chip(pct(O.gasDay, gasLy)),
          (O.gasSavePct != null ? `Je warmtepomp neemt het meeste stookwerk over: <b>${O.gasSavePct}% minder gas</b> voor verwarming, gecorrigeerd voor het weer.` : "Je warmtepomp neemt stookwerk over van de ketel.") + weather)}
        ${cmpRow("plug", "#1E7A34", "Stroom van het net", num(elecDay, 1), "kWh", `${num(elecLy, 1)} kWh`, `<span class="pill">${svg("check", "currentColor", 14, 2.4)}Verwacht</span>`,
          `Meer dan toen, en dat hoort zo: je warmtepomp verwarmt op stroom${this._hpElecM != null && O.days >= 0.5 ? ` (± ${num(this._hpElecM / O.days, 1)} kWh per dag)` : ""}. En Frank laadt je batterij ook van het net om mee te handelen.`)}
        ${cmpRow("euro", "#254D3A", "Kosten", eur(costDay), "", eur(costLy), this._chip(pct(costDay, costLy)),
          "Alles bij elkaar: stroom, gas, vaste kosten en wat je terugkrijgt.")}
        ${ly.gasprijs && O.gasNow != null ? cmpRow("flame", "#B4561A", "Gasprijs", eur(O.gasNow), "per m³", eur(ly.gasprijs), this._chip(pct(O.gasNow, ly.gasprijs)),
          "Daarom zie je de besparing niet meteen terug op je rekening: gas is flink duurder geworden.") : ""}
      </section>` : "";

    // 3. Waar het geld heen gaat
    // Franks eigen cijfers van gisteren, zodat het optelt tot wat Frank per dag rekent.
    const yE = this._n(E.yElecCost), yG = this._n(E.yGasCost), yB = this._n(E.yBack) || 0, yT = this._frankLastDay;
    const yRest = yT != null && yE != null && yG != null ? yT - yE - yG + yB : null;
    const parts = [
      { icon: "plug", name: "Stroom", v: yE, c: "#41B236", note: "" },
      { icon: "flame", name: "Gas", v: yG, c: "#E9823B", note: "" },
      { icon: "home2", name: "Energiebelasting en vaste kosten", v: yRest != null && yRest > 0.05 ? yRest : null, c: "#9DBBA8" },
    ].filter((p) => p.v != null && p.v > 0);
    const sum = parts.reduce((a, p) => a + p.v, 0);
    const big = parts.slice().sort((a, b) => b.v - a.v)[0];
    const money = sum > 0 && yT != null ? `
      <section class="card">
        <div class="col g2"><h2>Waar je geld heen gaat</h2><span class="muted s13">Gisteren, volgens Frank: <b class="num">${eur(yT)}</b> in totaal</span></div>
        <div class="stack tall">${parts.map((p) => `<div style="flex:${Math.round(p.v * 100)} 1 0;background:${p.c}"></div>`).join("")}</div>
        ${parts.map((p) => `<div class="row g10 s14"><span class="mico" style="color:${p.c}">${svg(p.icon, "currentColor", 18, 2)}</span><span class="grow soft">${p.name}</span><span class="muted s12">${Math.round((p.v / sum) * 100)}%</span><span class="num b">${eur(p.v)}</span></div>`).join("")}
        ${yB ? `<div class="row g10 s14"><span class="mico" style="color:#1E7A34">${svg("sun", "currentColor", 18, 2)}</span><span class="grow soft">Terug van je zonnepanelen</span><span class="num b ok-t">− ${eur(yB)}</span></div>` : ""}
        <span class="soft s13 lh sep">${big ? `${big.name} ${big.name.includes(" en ") ? "waren" : "was"} je grootste post (${Math.round((big.v / sum) * 100)}%).` : ""} Frank toont stroom en gas zonder energiebelasting. Die belasting, de vaste kosten en je belastingkorting zitten samen in de derde post. Daarom rekent Foxwise met de totalen van Frank.</span>
      </section>` : "";

    // 4. Wat de investeringen opleveren
    // Geen losse oordeelwoorden: laat zien welk deel van je rekening het scheelt.
    const word = (v) => {
      if (v == null || !O.zonder) return ["–", ""];
      const p = Math.round((v / O.zonder) * 100);
      return v < -5 ? ["Kost geld", "warn"] : [`${p}% van je rekening`, p >= 5 ? "ok" : ""];
    };
    const S = this._sun();
    const invRows = O.invest.map((i) => { const [w, c] = word(i.v); return `
      <div class="crow">
        <div class="cico">${svg(i.icon, "#1E7A34", 22, 1.9)}</div>
        <span class="s15 b">${i.name}</span>
        <div class="col g4 endc"><span class="num s17 b orange">${i.v == null ? "–" : `± ${eur(i.v, 0)}`}</span><span class="muted s11">per maand</span><span class="pill ${c}">${w}</span></div>
        <span class="cexp muted s12 lh">${i.note}</span>
      </div>`; }).join("");
    const invest = `
      <section class="card">
        <div class="row between top g10"><div class="col g2"><h2>Wat je investeringen opleveren</h2><span class="muted s13">Verwachting voor ${M}, op basis van de dagen tot nu toe</span></div>${O.prelim ? `<span class="pill">Voorlopig</span>` : ""}</div>
        ${O.save != null ? `<div class="savebox"><span class="muted s12">Samen, deze maand</span><span class="num t26 orange">± ${eur(O.save, 0)}</span><span class="muted s12 lh">Zonder warmtepomp en batterij was je rekening ± ${eur(O.zonder, 0)} geweest: je verbruik van ${O.lyName}, vóór je investeringen, met de prijzen van nu. Omdat deze maand ${O.gdMonth != null && O.ly && O.gdMonth < O.ly.gd ? "zachter" : "kouder"} is, hebben we dat verbruik omgerekend naar het weer van nu (KNMI De Bilt).</span></div>` : ""}
        ${invRows}
        <div class="crow">
          <div class="cico">${svg("sun", "#E9823B", 22, 1.9)}</div>
          <span class="s15 b">Zonnepanelen</span>
          <div class="col g4 endc"><span class="pill">Winter</span></div>
          <span class="cexp muted s12 lh">In ${M} weinig zon: vandaag ± ${num(S.today, 1)} kWh (prognose). In juni is dat gemiddeld ± ${num(E.solarKwp * 4, 0)} kWh per dag. Wat de panelen opleveren tellen we mee zodra SolarEdge live gekoppeld is.</span>
        </div>
        <div class="crow">
          <div class="cico">${svg("thermo", "#5F7367", 22, 1.9)}</div>
          <span class="s15 b">Tado</span>
          <div class="col g4 endc"><span class="pill">Niet meetbaar</span></div>
          <span class="cexp muted s12 lh">Stookt slimmer, maar wat dat scheelt is niet los te meten.</span>
        </div>
      </section>`;

    // 5. De driehoek: zon, batterij, warmtepomp
    const cop = this._n(E.hpCop), heat = this._n(E.hpHeatMonth);
    const hpKwhDay = this._hpElecM != null && O.days >= 1 ? this._hpElecM / O.days : null;
    const share = hpKwhDay && S.today != null ? Math.min(100, Math.round((S.today / hpKwhDay) * 100)) : null;
    const strong = share != null && share >= 50;
    const tri = `
      <section class="card">
        <div class="col g2"><h2>Zon, batterij en warmtepomp</h2><span class="muted s13">Werken ze samen zoals beloofd?</span></div>
        <div class="tri">
          <svg viewBox="0 0 300 170" class="trilines" aria-hidden="true">
            <path d="M150 34 L52 136" stroke="${strong ? "#E9823B" : "#E1E8DC"}" stroke-width="3" stroke-dasharray="${strong ? "0" : "5 7"}" fill="none"/>
            <path d="M150 34 L248 136" stroke="${strong ? "#E9823B" : "#E1E8DC"}" stroke-width="3" stroke-dasharray="${strong ? "0" : "5 7"}" fill="none"/>
            <path d="M52 136 L248 136" stroke="#41B236" stroke-width="3" fill="none"/>
          </svg>
          <div class="tnode" style="left:50%;top:0">${svg("sun", "#E9823B", 22)}<span class="s12 b">Zon</span></div>
          <div class="tnode" style="left:17%;top:62%">${svg("battery", "#41B236", 22)}<span class="s12 b">Batterij</span></div>
          <div class="tnode" style="left:83%;top:62%">${svg("hp", "#254D3A", 22)}<span class="s12 b">Warmtepomp</span></div>
        </div>
        <span class="soft s14 lh">${share != null
          ? `Vandaag kan de zon ongeveer <b>${share}%</b> leveren van de stroom die je warmtepomp gebruikt (± ${num(hpKwhDay, 0)} kWh per dag).`
          : "Hoeveel zon er naar je warmtepomp gaat, zie je hier zodra er genoeg metingen zijn."}
          ${strong ? "De driehoek werkt: eigen zon, opgeslagen in je batterij, verwarmt je huis." : "In de winter is dat normaal weinig. Je batterij staat nu op handelen door Frank: die laadt en ontlaadt op momenten die voor de handel gunstig zijn, niet speciaal voor je warmtepomp. De driehoek gaat pas echt werken als er meer zon is."}</span>
      </section>`;

    // 6. Je apparaten
    const st = (id) => this._st(id);
    const off = (id) => { const s = st(id); return !s || s.state === "unavailable" || s.state === "unknown"; };
    const soc = this._n(E.batSoc), bat = this._n(E.batPower);
    const hpS = st(E.hpState);
    const copWord = cop == null ? "" : cop >= 4 ? "uitstekend" : cop >= 3.2 ? "goed" : cop >= 2.5 ? "redelijk" : "laag";
    const dev = [
      { icon: "sun", name: "Zonnepanelen", ok: null, text: S.today != null ? `Nog geen live meting. Verwacht vandaag ± ${num(S.today, 1)} kWh.` : "Nog niet gekoppeld." },
      { icon: "battery", name: "Thuisbatterij", ok: !off(E.batSoc), text: off(E.batSoc) ? "Geeft geen gegevens." : `${num(soc)}% vol, ${bat > 30 ? "levert stroom aan je huis" : bat < -30 ? "laadt op" : "in rust"}.` },
      { icon: "hp", name: "Warmtepomp", ok: !off(E.hpState), text: off(E.hpState) ? "Geeft geen gegevens." : `${HP_STATE[hpS.state] || hpS.state}${cop ? `. Rendement ${num(cop, 1)}: ${copWord}` : ""}.` },
      { icon: "meter", name: "Slimme meter", ok: !this._freshness().includes("slimme meter"), text: this._freshness().includes("slimme meter") ? "Geeft geen gegevens." : "Meet live je verbruik." },
      { icon: "euro", name: "Prijzen van Frank", ok: !off(E.price) && !off(E.gas), text: off(E.gas) ? "Gasprijzen ontbreken even. Foxwise rekent met de laatst bekende prijs." : off(E.price) ? "Stroomprijzen ontbreken." : "Stroom- en gasprijzen zijn binnen." },
    ];
    const devices = `
      <section class="card list">
        <div class="col g2 devhead"><h2>Je apparaten</h2></div>
        ${dev.map((d) => `
          <div class="nrow">
            <div class="cico">${svg(d.icon, "#254D3A", 20, 1.9)}</div>
            <div class="col g2 grow"><span class="s15 b">${d.name}</span><span class="muted s12 lh">${d.text}</span></div>
            <span class="status ${d.ok == null ? "idle" : d.ok ? "good" : "bad"}" title="${d.ok == null ? "Nog niet gekoppeld" : d.ok ? "Werkt" : "Storing"}"></span>
          </div>`).join("")}
      </section>`;

    // 1b. Hoe zuinig, vergeleken met een gemiddeld stel
    let peer = "";
    if (O.peerBill != null && O.exp != null) {
      const pc = Math.round(((O.exp - O.peerBill) / O.peerBill) * 100);
      const word = pc <= -25 ? "Veel zuiniger" : pc <= -5 ? "Zuiniger" : pc < 5 ? "Gemiddeld" : pc < 25 ? "Iets duurder" : "Duurder";
      const cls = pc <= -5 ? "ok" : pc < 5 ? "" : "warn";
      const max = Math.max(O.exp, O.peerBill);
      const bar = (label, v, color, strong) => `
        <div class="pbar"><span class="s13 ${strong ? "b" : "soft"}">${label}</span>
          <div class="ptrack"><div style="width:${Math.round((v / max) * 100)}%;background:${color}"></div></div>
          <span class="num s15 b">${eur(v, 0)}</span></div>`;
      const gasPct = O.gasDay != null && O.peerGasDay ? Math.round(((O.gasDay - O.peerGasDay) / O.peerGasDay) * 100) : null;
      peer = `
      <section class="card">
        <div class="row between top g10 wrap">
          <div class="col g2"><h2>Hoe zuinig zijn jullie?</h2><span class="muted s13">Je rekening voor ${M}, vergeleken met ${PEER.label}. Zelfde weer, zelfde prijzen.</span></div>
          <div class="row g6">${O.prelim ? `<span class="pill">Voorlopig</span>` : ""}<span class="pill ${cls}">${svg(pc < 5 ? "down" : "up", "currentColor", 14, 2.4)}${word}</span></div>
        </div>
        ${bar("Jullie", O.exp, "#1E7A34", true)}
        ${bar("Gemiddeld stel", O.peerBill, "#C5D1BE")}
        <span class="soft s14 lh">${Math.abs(pc) < 5 ? "Jullie zitten ongeveer op het gemiddelde." : pc < 0 ? `Jullie zijn ongeveer <b>${eur(O.peerBill - O.exp, 0)} per maand</b> goedkoper uit dan gemiddeld.` : `Jullie betalen ongeveer <b>${eur(O.exp - O.peerBill, 0)} per maand</b> meer dan gemiddeld.`}</span>
        <details class="how light"><summary>Hoe vergelijken we?</summary>
          ${gasPct != null ? `<p>Gas: jullie ${num(O.gasDay, 1)} m³ per dag, gemiddeld ${num(O.peerGasDay, 1)} m³.</p>` : ""}
          ${O.netElecDay != null ? `<p>Stroom: jullie netto ${num(O.netElecDay, 1)} kWh per dag, gemiddeld ${num(O.peerElecDay, 1)} kWh. Meer stroom is bij jullie logisch, want je verwarmt er deels mee.</p>` : ""}
          <p>Gemiddeld stel: ± ${num(PEER.elecYear)} kWh stroom en ${num(PEER.gasYear)} m³ gas per jaar, stookt op gas, zonder zonnepanelen of batterij. Bij hen tellen we dezelfde vaste kosten mee als bij jullie, zodat alleen het verbruik verschilt. Bron: Nibud, CBS en Consumentenbond.</p>
        </details>
      </section>`;
    }

    return `
      ${this._head(`${DAYS[O.now.getDay()].charAt(0).toUpperCase() + DAYS[O.now.getDay()].slice(1)} ${O.now.getDate()} ${M}`, "Overzicht", this._livePill())}
      ${verdict}
      ${this._healthCard(false)}
      ${devStrip}
      ${tip}
      ${peer}
      <div class="grid">
        <div class="col g16">${perDay}${money}</div>
        <div class="col g16">${invest}${tri}</div>
      </div>`;
  }

  _viewNu() {
    this._loadHist();
    const P = this._prices();
    const d = new Date();
    const date = `${DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]} · ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
    return `
      ${this._head(date.charAt(0).toUpperCase() + date.slice(1), "Je huis nu", this._livePill())}
      <div class="grid">
        <div class="col g16">${this._flowCard()}${this._weatherCard()}</div>
        <div class="col g16">${this._priceCard(P)}${this._tipCard(P)}${this._tiles()}</div>
      </div>`;
  }

  _freshness() {
    // Welke bronnen zijn offline of verouderd?
    const issues = [];
    const off = (id) => { const s = this._st(id); return !s || s.state === "unavailable" || s.state === "unknown"; };
    const age = (id) => { const s = this._st(id); return s ? (Date.now() - new Date(s.last_updated).getTime()) / 60000 : 1e9; };
    if (off(E.net) || age(E.net) > 3) issues.push("slimme meter");
    if (off(E.batPower) || off(E.batSoc)) issues.push("batterij");
    if (off(E.hpIn)) issues.push("warmtepomp");
    if (off(E.price)) issues.push("stroomprijzen");
    if (off(E.gas)) issues.push("gasprijzen");
    return issues;
  }

  _health() {
    const now = Date.now();
    const rows = [];
    for (const [key, id] of Object.entries(E)) {
      if (typeof id !== "string" || !id.includes(".")) continue;
      const src = (SOURCES.find(([re]) => re.test(id)) || [null, "Berekeningen in Home Assistant"])[1];
      const s = this._st(id);
      const name = LABEL[key] || (s && s.attributes.friendly_name) || id.split(".")[1].replace(/_/g, " ");
      let problem = null;
      if (!s) problem = "bestaat niet meer (naam veranderd of koppeling verwijderd)";
      else if (s.state === "unavailable") problem = `offline sinds ${this._ago(s.last_changed)}`;
      else if (s.state === "unknown" && !id.startsWith("climate.")) problem = "nog geen waarde";
      else if (STALE[key] && (now - new Date(s.last_changed).getTime()) / 3600e3 > STALE[key])
        problem = `al ${this._ago(s.last_changed)} niet veranderd`;
      rows.push({ key, id, src, name, problem, soft: SOFT.includes(key) && this._n(E.gasLast) != null });
    }
    const bad = rows.filter((r) => r.problem && !r.soft);
    const bySrc = {};
    rows.forEach((r) => { (bySrc[r.src] = bySrc[r.src] || []).push(r); });
    return { rows, bad, bySrc };
  }

  _ago(t) {
    const m = (Date.now() - new Date(t).getTime()) / 60000;
    if (m < 90) return `${Math.max(1, Math.round(m))} min`;
    if (m < 48 * 60) return `${Math.round(m / 60)} uur`;
    return `${Math.round(m / 1440)} dagen`;
  }

  _healthCard(full) {
    const Hh = this._health();
    if (!full && !Hh.bad.length) return "";
    const groups = Object.entries(Hh.bySrc).map(([src, rs]) => {
      const bad = rs.filter((r) => r.problem && !r.soft);
      const soft = rs.filter((r) => r.problem && r.soft);
      if (!full && !bad.length) return "";
      return `
        <div class="tiprow">
          <span class="status ${bad.length ? "bad" : "good"}" style="position:static;margin-top:6px"></span>
          <div class="col g2 grow">
            <span class="s15 b">${src}</span>
            ${bad.length === rs.length && rs.length > 2 && new Set(bad.map((r) => r.problem)).size === 1
              ? `<span class="soft s13 lh">Alle ${rs.length} waarden: ${bad[0].problem}.</span>`
              : bad.length ? bad.map((r) => `<span class="soft s13 lh"><b>${esc(r.name)}</b>: ${r.problem}.</span>`).join("")
              : `<span class="muted s13">${rs.length} ${rs.length === 1 ? "waarde komt" : "waarden komen"} binnen${soft.length ? ` (gasprijs even weg, we rekenen met de laatst bekende)` : ""}</span>`}
          </div>
        </div>`;
    }).join("");
    return `
      <section class="card">
        <div class="row between top g10"><div class="col g2"><h2>${full ? "Werkt alles?" : "Er ontbreken gegevens"}</h2><span class="muted s13">${full ? "Alle bronnen waar Foxwise mee rekent" : "Cijfers die hiervan afhangen tonen een streepje (–) of kloppen even niet"}</span></div>${Hh.bad.length ? `<span class="pill warn">${Hh.bad.length} ${Hh.bad.length === 1 ? "probleem" : "problemen"}</span>` : `<span class="pill ok">${svg("check", "currentColor", 14, 2.4)}Alles binnen</span>`}</div>
        ${groups}
        ${Hh.bad.length ? `<details class="how light"><summary>Wat kun je doen?</summary>
          <p>Meestal lost het zich binnen een uur vanzelf op. Blijft het weg? Ga in Home Assistant naar Instellingen → Apparaten en diensten, kies de koppeling en klik op ⋮ → Herladen.</p>
          <p>Staat er "bestaat niet meer"? Dan heeft een koppeling de naam van een waarde veranderd. Laat het Foxwise weten, dan past de app de naam aan.</p>
        </details>` : ""}
      </section>`;
  }

  _livePill() {
    const issues = this._freshness();
    if (!issues.length) return `<span class="pill ok live"><i></i>Live</span>`;
    return `<span class="pill warn" title="Deze gegevens komen nu niet binnen">${svg("warn", "#A14E15", 14, 2)}Geen gegevens: ${issues.join(", ")}</span>`;
  }

  _monthStart(id) {
    const s = this._st(id);
    const lr = s && s.attributes.last_reset ? new Date(s.attributes.last_reset) : null;
    return lr && lr.getDate() > 1 ? lr : null;
  }

  _savingsMonth() {
    const hp = this._n(E.hpSavedMonth), bat = this._n(E.batSavedMonth), trade = this._n(E.batTrade);
    const items = [
      { name: "Warmtepomp", v: hp, est: true },
      { name: "Thuisbatterij (eigen gebruik)", v: bat, est: true },
      { name: "Batterijhandel Frank", v: trade },
    ];
    const total = items.reduce((a, i) => a + (i.v || 0), 0);
    return { items, total };
  }

  _loadStats() {
    if (!this._hass || this._statsLoading || (this._statsAt && Date.now() - this._statsAt < 30 * 60000)) return;
    this._statsLoading = true;
    const start = new Date(); start.setMonth(start.getMonth() - 13); start.setDate(1); start.setHours(0, 0, 0, 0);
    this._hass
      .callWS({ type: "recorder/statistics_during_period", start_time: start.toISOString(), period: "month",
        statistic_ids: [E.actual, E.hpSavedMonth, E.batSavedMonth], types: ["max"] })
      .then((r) => { this._stats = r || {}; })
      .catch(() => { this._stats = {}; })
      .finally(() => { this._statsLoading = false; this._statsAt = Date.now(); this._queue(true); });
  }

  _timeline() {
    const months = new Map();
    const key = (d) => `${d.getFullYear()}-${d.getMonth()}`;
    const put = (d, field, v) => { const k = key(d); const m = months.get(k) || { d, cost: null, saved: 0 }; m[field] = field === "saved" ? m.saved + (v || 0) : v; months.set(k, m); };
    const st = this._stats || {};
    (st[E.actual] || []).forEach((r) => put(new Date(r.start), "cost", r.max));
    (st[E.hpSavedMonth] || []).forEach((r) => put(new Date(r.start), "saved", r.max));
    (st[E.batSavedMonth] || []).forEach((r) => put(new Date(r.start), "saved", r.max));
    const now = new Date();
    // Oude maanden: je echte rekeningen van ANWB (alleen hele maanden; de overstapmaand laten we weg).
    this._loadHist();
    for (const r of (this._hist || new Map()).values()) {
      if (r.kosten != null && r.dagen >= 25 && !(months.get(key(r.d)) || {}).cost) put(r.d, "cost", r.kosten);
    }
    const cur = new Date(now.getFullYear(), now.getMonth(), 1);
    const OT = this._over();
    put(cur, "cost", OT.exp != null ? OT.exp : this._n(E.expected));
    if (OT.save != null) { const m = months.get(key(cur)); m.saved = OT.save; }
    const rows = [...months.values()].sort((a, b) => a.d - b.d).slice(-12);
    const hist = this._hist || new Map();
    const fromAnwb = rows.filter((r) => { const h = hist.get(key(r.d)); return h && h.kosten === r.cost; });
    const lastAnwb = fromAnwb.length ? fromAnwb[fromAnwb.length - 1].d : null;
    const gaps = [];
    for (let i = 1; i < rows.length; i++) {
      const exp = new Date(rows[i - 1].d.getFullYear(), rows[i - 1].d.getMonth() + 1, 1);
      if (exp < rows[i].d) gaps.push(MONTHS[exp.getMonth()]);
    }
    const note = [
      lastAnwb ? `Tot en met ${MONTHS[lastAnwb.getMonth()]} ${lastAnwb.getFullYear()}: je rekeningen van ANWB.` : "",
      gaps.length ? `${gaps.join(" en ").charAt(0).toUpperCase() + gaps.join(" en ").slice(1)} ontbreekt: toen ben je halverwege overgestapt naar Frank.` : "",
      `${MONTHS[now.getMonth()].charAt(0).toUpperCase() + MONTHS[now.getMonth()].slice(1)} is een verwachting op basis van je verbruik tot nu toe.`,
    ].filter(Boolean).join(" ");
    const max = Math.max(1, ...rows.map((r) => (r.cost || 0) + Math.max(r.saved, 0)));
    const avg = this._n(E.avgMonth);
    const bars = rows.map((r) => {
      const isCur = r.d.getMonth() === now.getMonth() && r.d.getFullYear() === now.getFullYear();
      const hc = Math.round(((r.cost || 0) / max) * 120), hs = Math.round((Math.max(r.saved, 0) / max) * 120);
      return `<div class="mcol"><span class="num s11 b">${r.cost == null ? "–" : Math.round(r.cost)}</span>
        <div class="mstack"><div class="msave" style="height:${hs}px"></div><div class="mcost${isCur ? " cur" : ""}" style="height:${hc}px"></div></div>
        <span class="muted s11">${MONTHS[r.d.getMonth()].slice(0, 3)}</span></div>`;
    }).join("");
    return `
      <section class="card">
        <div class="col g2"><h2>Per maand</h2><span class="muted s13">Wat je per maand betaalde, in euro</span></div>
        <div class="months">${bars}</div>
        <div class="row g16 s12 muted wrap"><span class="row g6"><span class="dot" style="background:#254D3A"></span>Betaald</span><span class="row g6"><span class="dot" style="background:var(--orange)"></span>Bespaard door investeringen</span><span class="row g6"><span class="dot" style="background:#9DBBA8"></span>Deze maand (verwacht)</span></div>
        <span class="muted s12 lh">${note}</span>
      </section>`;
  }

  _viewKosten() {
    this._loadStats();
    this._loadHist();
    const d = new Date();
    const dim = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    const act = this._n(E.actual);
    const OO = this._over();
    const frankExp = OO.frankExp;
    const exp = OO.exp; // zelfde berekening als op het Overzicht
    const last = this._n(E.lastInvoice), year = this._n(E.perYear), adv = this._n(E.advance);
    const perDay = this._n(E.costPerDay), perDayExp = this._n(E.costPerDayExp);
    const pct = exp ? Math.min(100, Math.round(((act || 0) / exp) * 100)) : 0;
    const S = this._savingsMonth();
    const since = this._monthStart(E.hpSavedMonth);
    const sinceTxt = since ? `gemeten sinds ${since.getDate()} ${MONTHS[since.getMonth()]}` : "deze maand";

    let pace = "";
    if (perDay != null && perDayExp != null) {
      const diff = perDay - perDayExp;
      pace = Math.abs(diff) < 0.5
        ? `Je zit op koers: ongeveer ${eur(perDay)} per dag.`
        : diff > 0
          ? `Je verbruikt meer dan Frank verwachtte: ${eur(perDay)} per dag in plaats van ${eur(perDayExp)}.`
          : `Je verbruikt minder dan Frank verwachtte: ${eur(perDay)} per dag in plaats van ${eur(perDayExp)}.`;
    }
    // Frank rekent elke maand vooraf wat hij verwacht, en verrekent het verschil met je werkelijke kosten op de volgende factuur.
    const warn = frankExp != null && exp != null && exp - frankExp > 20
      ? `<div class="note warn">${svg("warn", "#B4561A", 18, 2)}<span>Frank rekende vooraf ${eur(frankExp, 0)}, maar je zit op ± ${eur(exp, 0)}. Het verschil, ± ${eur(exp - frankExp, 0)}, komt op je volgende factuur. Zet dat geld vast apart.</span></div>`
      : "";

    // Met en zonder
    // Zelfde besparing als op het Overzicht: één berekening voor de hele app.
    const without = OO.zonder != null ? OO.zonder : exp != null ? exp + S.total : null;
    const withoutRows = OO.invest.map((i) =>
      `<div class="row between s14"><span class="soft">${i.name} <span class="tag">schatting</span></span><span class="num b orange">${i.v == null ? "–" : (i.v >= 0 ? "+ " : "− ") + eur(Math.abs(i.v), 0)}</span></div>`).join("");

    // Rekening
    const kwh = this._n(E.elecMonth), m3 = this._n(E.gasMonth), back = this._n(E.backMonth);
    const eCost = this._n(E.elecCostMonth), gCost = this._n(E.gasCostMonth), backEur = this._n(E.backEurMonth);
    const ebE = kwh != null ? kwh * (this._n(E.pTax) || 0) : null;
    const ebG = m3 != null ? m3 * (this._n(E.gTax) || 0) : null;
    const fixed = [
      ["Vaste leveringskosten", this._n(E.fixSupply)],
      ["Netbeheerkosten", this._n(E.fixGrid)],
      ["Korting energiebelasting", this._n(E.fixTaxCut)],
    ];
    const fixedSum = fixed.reduce((a, [, v]) => a + (v || 0), 0);
    const bill = [
      [`Stroom · ${num(kwh, 0)} kWh`, eCost != null && ebE != null ? eCost - ebE : null, "#41B236"],
      [`Gas · ${num(m3, 1)} m³`, gCost != null && ebG != null ? gCost - ebG : null, "#1E7A34"],
      ["Energiebelasting", ebE != null && ebG != null ? ebE + ebG : null, "#E9823B"],
      [`Teruglevering · ${num(back, 0)} kWh`, backEur != null ? -backEur : null, "#9DBBA8"],
    ];
    const billRows = bill.map(([l, v, c]) => `<div class="row g10 s14"><span class="dot" style="background:${c}"></span><span class="grow soft">${l}</span><span class="num b">${eur(v)}</span></div>`).join("");
    const fixedRows = fixed.map(([l, v]) => `<div class="row between s13"><span class="muted">${l}</span><span class="num">${eur(v)}</span></div>`).join("");

    return `
      ${this._head(`${MONTHS[d.getMonth()].charAt(0).toUpperCase() + MONTHS[d.getMonth()].slice(1)} ${d.getFullYear()}`, "Kosten")}
      <section class="card hero">
        <span class="s15 lh">Deze maand betaal je ongeveer <b class="num">${eur(exp, 0)}</b>.${OO.save != null && OO.save > 5 ? ` Je warmtepomp en batterij schelen je ± <b class="num orange">${eur(OO.save, 0)}</b> deze maand.` : ""}</span>
        ${pace ? `<span class="soft s13 lh">${pace}</span>` : ""}
      </section>
      <div class="grid">
        <div class="col g16">
          <section class="card">
            <div class="col g2"><span class="muted s13">Je rekening voor deze maand</span><span class="num big">${eur(exp)}</span>${OO.actual != null && OO.billDays ? `<span class="muted s12">${eur(OO.actual)} in ${OO.billDays} dagen, plus de rest van de maand in hetzelfde tempo.</span>` : ""}${frankExp != null && Math.abs(frankExp - exp) > 10 ? `<span class="muted s12">Frank rekent vooraf ${eur(frankExp, 0)}. ${exp > frankExp ? `Reken op ± ${eur(exp - frankExp, 0)} extra bij de verrekening.` : `Je krijgt ± ${eur(frankExp - exp, 0)} terug bij de verrekening.`}</span>` : ""}</div>
            <div class="col g6">
              <div class="meter thick"><div style="width:${pct}%;background:var(--text)"></div></div>
              <div class="row between muted s12"><span class="num">${eur(act)} tot nu toe</span><span>${d.getDate()} van ${dim} dagen</span></div>
            </div>
            <div class="three">
              <div class="col g2"><span class="muted s11">Factuur ${MONTHS[(d.getMonth() + 11) % 12]}</span><span class="num s15 b">${eur(last)}</span></div>
              <div class="col g2"><span class="muted s11">${OO.lyName ? OO.lyName.charAt(0).toUpperCase() + OO.lyName.slice(1) : "Vóór investeringen"}</span><span class="num s15 b">${OO.ly && OO.ly.kosten != null ? eur(OO.ly.kosten) : "–"}</span></div>
              <div class="col g2"><span class="muted s11">Vooraf deze maand</span><span class="num s15 b" style="color:${warn ? "var(--orange-t)" : "var(--text)"}">${eur(frankExp)}</span></div>
            </div>
            ${warn}
          </section>
          <section class="card">
            <div class="col g2"><h2>Met en zonder je investeringen</h2><span class="muted s13">Verwachting voor deze maand, gecorrigeerd voor het weer</span></div>
            <div class="compare">
              <div class="col g2"><span class="muted s12">Met</span><span class="num t26">${eur(exp, 0)}</span></div>
              <div class="col g2"><span class="muted s12">Zonder</span><span class="num t26 orange">${eur(without, 0)}</span></div>
            </div>
            ${withoutRows}
            <div class="row between s14"><span class="soft">Zonnepanelen</span><span class="muted">nog onbekend</span></div>
            <span class="muted s12 lh sep">Zonder = je verbruik in dezelfde maand vóór je investeringen${OO.lyName ? ` (${OO.lyName})` : ""}, met de prijzen van nu en het weer van nu. Dit is hetzelfde bedrag als op het Overzicht. Zonnepanelen tellen mee zodra SolarEdge gekoppeld is. Tado laten we weg: wat die bespaart, kun je niet meten.</span>
          </section>
        </div>
        <div class="col g16">
          <section class="card">
            <div class="col g2"><h2>Waar je rekening uit bestaat</h2><span class="muted s13">Verbruik deze maand, ${sinceTxt}</span></div>
            ${billRows}
            <div class="sep col g6">
              <span class="s13 b">Vaste bedragen per maand</span>
              ${fixedRows}
              <div class="row between s13"><span class="b">Samen</span><span class="num b">${eur(fixedSum)}</span></div>
            </div>
            <span class="muted s12 lh">De vaste bedragen komen uit de instellingen van je Frank-koppeling. Vergelijk ze één keer met je jaarafrekening.</span>
          </section>
          ${this._priceParts()}
        </div>
      </div>
      ${this._timeline()}`;
  }

  _priceParts() {
    const kind = this._priceKind;
    const parts = kind === "gas"
      ? [["Gas zelf (incl. btw)", this._n(E.gIn), "#41B236"], ["Energiebelasting (incl. btw)", this._n(E.gTax), "#E9823B"], ["Opslag Frank", this._n(E.gFee), "#254D3A"]]
      : [["Stroom zelf (incl. btw)", this._n(E.pIn), "#41B236"], ["Energiebelasting (incl. btw)", this._n(E.pTax), "#E9823B"], ["Opslag Frank", this._n(E.pFee), "#254D3A"]];
    const total = kind === "gas" ? this._n(E.gas) : this._n(E.price);
    const stack = parts.map(([, v, c]) => `<div style="flex:${Math.round(Math.max(v || 0, 0) * 1000)} 1 0;background:${c}"></div>`).join("");
    const legend = parts.map(([l, v, c]) => `<div class="row g10 s13"><span class="dot" style="background:${c}"></span><span class="grow soft">${l}</span><span class="num b">${eur(v, 3)}</span></div>`).join("");
    return `
      <section class="card">
        <div class="row between"><h2>Prijs per ${kind === "gas" ? "m³" : "kWh"} nu</h2>
          <div class="seg" role="group" aria-label="Kies stroom of gas">
            <button data-action="kind" data-kind="stroom" aria-pressed="${kind !== "gas"}">Stroom</button>
            <button data-action="kind" data-kind="gas" aria-pressed="${kind === "gas"}">Gas</button>
          </div>
        </div>
        <span class="num t26">${eur(total, 3)}</span>
        <div class="stack">${stack}</div>
        ${legend}
      </section>`;
  }

  _viewBesparing() {
    const plus = (v, dd = 2) => (v == null ? "–" : `${v >= 0 ? "+ " : "− "}${eur(Math.abs(v), dd)}`);
    const saveRow = (name, sub, amount, dot, bg, pending, est) => `
      <div class="srow">
        <div class="sq" style="background:${bg}"><span style="background:${dot}"></span></div>
        <div class="col g2 grow"><span class="s15 b">${name}${est ? ' <span class="tag">schatting</span>' : ""}</span><span class="muted s12 lh">${sub}</span></div>
        <span class="num s17 b ${pending ? "muted" : "orange"}">${amount}</span>
      </div>`;
    this._loadHist();
    const hp = this._n(E.gasLast) == null ? null : this._n(E.hpSaved), bt = this._n(E.batTrade), bty = this._n(E.batTradeYesterday), ss = this._n(E.solarSteer);
    const btStart = this._st(E.batTradeStart) ? new Date(this._st(E.batTradeStart).state) : null;

    // Warmte
    const heat = this._hpHeatM != null ? this._hpHeatM : this._n(E.hpHeatMonth), gas = this._n(E.gasMonth);
    const gasHeat = gas != null ? gas * 8.8 * 0.9 : null;
    const share = heat != null && gasHeat != null && heat + gasHeat > 1 ? Math.round((heat / (heat + gasHeat)) * 100) : null;
    const cop = this._n(E.hpCop);

    // 2027
    const saldStop = new Date(2027, 0, 1);
    const yBack = this._n(E.yBackUse);
    const loss = yBack != null ? yBack * ((this._n(E.pTax) || 0) + (this._n(E.pVatMarket) || 0)) : null;

    return `
      ${this._head("Wat het je oplevert", "Besparing")}
      <div class="grid">
        <div class="col g16">
          <section class="card">
            <div class="col g2"><h2>Sinds het begin</h2><span class="muted s13">Wat je meer had betaald zonder</span></div>
            ${saveRow("Warmtepomp", "sinds installatie (26 oktober), tegenover stoken op gas, gerekend met de prijzen van nu", plus(hp, 0), "#41B236", "#E8F3E3", false, true)}
            ${saveRow("Batterijhandel Frank", `${btStart && !isNaN(btStart) ? `Sinds ${btStart.getDate()} ${MONTHS[btStart.getMonth()]}, ` : ""}wat Frank met je verrekent${bty != null ? ` · gisteren ${eur(bty)} handel` : ""}`, plus(bt), "#1E7A34", "#EAF4E6")}
            ${saveRow("Slim sturen zonnepanelen", "Bonus van Frank voor het uitzetten van je panelen bij negatieve prijzen", plus(ss), "#E9823B", "#FDF0E6")}
            ${saveRow("Zonnepanelen", "opbrengst wordt gekoppeld zodra SolarEdge reageert. Prognose staat al op Nu.", "volgt", "#8A9A90", "#EEF2EA", true)}
            <div class="note">${svg("bell", "#5F7367", 18, 2)}<span><b>Hoe rekenen we?</b> De warmtepomp: de warmte die hij maakte, omgerekend naar gas (8,8 kWh per m³, ketel 90%), min de stroom die hij gebruikte. Dat is een schatting. Het maandbedrag op het Overzicht rekent anders (met je verbruik van vóór je investeringen), dus die twee tel je niet zomaar op.</span></div>
          </section>
          <section class="card">
            <div class="col g2"><h2>Waar je warmte vandaan komt</h2><span class="muted s13">Sinds ${this._since().getDate()} ${MONTHS[this._since().getMonth()]}: warmtepomp en cv-ketel samen</span></div>
            ${share == null ? `<span class="soft s13 lh">Wordt gemeten. Na een paar koude dagen zie je hier hoeveel warmte uit je warmtepomp komt.</span>` : `
            <div class="stack tall"><div style="flex:${share} 1 0;background:#41B236"></div><div style="flex:${100 - share} 1 0;background:#E9823B"></div></div>
            <div class="row between s13"><span class="row g6"><span class="dot" style="background:#41B236"></span>Warmtepomp ${share}%</span><span class="row g6"><span class="dot" style="background:#E9823B"></span>Gas ${100 - share}%</span></div>`}
            <div class="row between s13 sep"><span class="soft">Rendement warmtepomp</span><span class="num b">${cop == null ? "–" : `${num(cop, 1)}×`}</span></div>
            <span class="muted s12 lh">Rendement ${cop ? num(cop, 1) : "3,5"} betekent: voor elke kWh stroom maakt hij ${cop ? num(cop, 1) : "3,5"} kWh warmte. Gas wordt ook gebruikt voor warm water en koken, dus het gasdeel is een ruwe schatting.</span>
          </section>
        </div>
        <div class="col g16">
          ${saldStop > new Date() ? `
          <section class="card y2027">
            <span class="pill warn" style="align-self:flex-start">Belangrijk: over ${Math.ceil((saldStop - new Date()) / 86400000)} ${Math.ceil((saldStop - new Date()) / 86400000) === 1 ? "dag" : "dagen"}</span>
            <h2>Je batterij en 1 januari 2027</h2>
            <span class="soft s14 lh">Tot en met 31 december mag je stroom die je teruglevert wegstrepen tegen stroom die je gebruikt. Dat heet salderen.</span>
            <span class="soft s14 lh">Vanaf 1 januari 2027 stopt dat. Teruggeleverde stroom levert dan alleen nog de kale stroomprijs op, zonder energiebelasting en btw.</span>
            ${loss != null ? `<div class="note warn">${svg("warn", "#B4561A", 18, 2)}<span>Gisteren leverde je ${num(yBack, 1)} kWh terug. Zonder salderen had dat ongeveer <b>${eur(loss)}</b> minder opgeleverd. Schatting.</span></div>` : ""}
            <span class="soft s14 lh"><b>Wat betekent dat voor jou?</b> Hoe meer stroom je zelf gebruikt of opslaat in je batterij, hoe meer je bespaart. Vanaf januari is stroom zelf gebruiken dus meer waard dan terugleveren.</span>
          </section>` : `
          <section class="card">
            <h2>Teruglevering zonder salderen</h2>
            <span class="soft s14 lh">Sinds 1 januari 2027 mag je teruggeleverde stroom niet meer wegstrepen tegen wat je gebruikt. Je krijgt alleen nog de kale stroomprijs, zonder energiebelasting en btw.</span>
            ${loss != null ? `<div class="note warn">${svg("warn", "#B4561A", 18, 2)}<span>Gisteren leverde je ${num(yBack, 1)} kWh terug. Met salderen had dat ongeveer <b>${eur(loss)}</b> meer opgeleverd. Schatting.</span></div>` : ""}
            <span class="soft s14 lh">Stroom zelf gebruiken of opslaan in je batterij is daarom meer waard dan terugleveren.</span>
          </section>`}
          <section class="card">
            <h2>Tado</h2>
            <span class="soft s13 lh">Tado regelt je verwarming slimmer, maar wat dat bespaart kun je niet los meten: je weet niet wat je zonder Tado had gestookt. Daarom telt Foxwise Tado niet mee.</span>
          </section>
        </div>
      </div>`;
  }

  _viewMeldingen() {
    const P = this._prices();
    const ex = P && P.best
      ? `Van ${hh(P.best.from)} tot ${hh(P.best.till)} kost stroom gemiddeld ${eur(P.best.mean, 2)} per kWh. Goed moment voor de vaatwasser.`
      : "Van 04:00 tot 07:00 is stroom het goedkoopst. Goed moment voor de vaatwasser.";
    const anyHelper = NOTIFY.some((n) => this._st(`input_boolean.energie_melding_${n.id}`));
    const rows = NOTIFY.map((n) => {
      const id = `input_boolean.energie_melding_${n.id}`;
      const s = this._st(id);
      const on = s && s.state === "on";
      return `
        <div class="nrow">
          <div class="col g2 grow"><span class="s15 b">${n.title}</span><span class="muted s12 lh">${n.sub}</span></div>
          <button class="sw" role="switch" aria-checked="${on}" aria-label="${esc(n.title)}" ${s ? `data-action="toggle" data-entity="${id}"` : "disabled"}><span></span></button>
        </div>`;
    }).join("");
    const lvl = this._st("input_select.energie_melding_drempel");
    const levels = ["10%", "20%", "30%"]
      .map((l) => `<button data-action="level" data-level="${l}" aria-pressed="${lvl && lvl.state === l}" ${lvl ? "" : "disabled"}>${l}</button>`)
      .join("");
    return `
      ${this._head("Op jullie telefoons", "Meldingen")}
      <div class="grid">
        <div class="col g16">
          <div class="col g6">
            <span class="muted s12 caps">Zo ziet een melding eruit</span>
            <div class="push">
              <div class="pico">${svg("bolt", "#FFFFFF", 18, 2.2)}</div>
              <div class="col g2 grow">
                <div class="row between muted s12"><span>Foxwise</span><span>20:00</span></div>
                <span class="s14 b">Goedkope stroom</span>
                <span class="soft s13 lh">${ex}</span>
              </div>
            </div>
          </div>
          ${anyHelper ? "" : `<div class="note">${svg("bell", "#8A9A90", 18, 2)}<span>De meldingen worden nog ingesteld. Daarna kun je ze hier aan- en uitzetten.</span></div>`}
        </div>
        <div class="col g16">
          <section class="card list">${rows}</section>
          ${this._healthCard(true)}
          <section class="card">
            <h2>Goedkoop is voor jou</h2>
            <span class="soft s13 lh">Zoveel onder de gemiddelde prijs van de komende 24 uur. De app kijkt vooruit met de prijzen van Frank.</span>
            <div class="seg wide" role="group" aria-label="Drempel voor goedkope stroom">${levels}</div>
          </section>
        </div>
      </div>`;
  }

  _head(kicker, title, extra = "") {
    return `
      <div class="brand">
        ${this._narrow ? `<button class="iconbtn" data-action="menu" aria-label="Menu">${svg("menu")}</button>` : ""}
        <img class="logo" src="${BASE}foxwise-logo.png" alt="Foxwise">
        <span class="hello">${greeting()}, familie Vos</span>
      </div>
      <header class="row between end">
        <div class="col g4"><span class="muted s13">${kicker}</span><h1>${title}</h1></div>
        ${extra}
      </header>`;
  }

  _nav() {
    const t = (id, icon, label) =>
      `<button data-action="tab" data-tab="${id}" ${this._tab === id ? 'aria-current="page"' : ""}>${svg(icon, "currentColor", 22, 2)}<span>${label}</span></button>`;
    return `<nav aria-label="Hoofdmenu">${t("overzicht", "home2", "Overzicht")}${t("nu", "bolt", "Nu")}${t("kosten", "euro", "Kosten")}${t("besparing", "leaf", "Besparing")}${t("meldingen", "bell", "Meldingen")}</nav>`;
  }

  _render() {
    if (!this.shadowRoot || !this._hass) return;
    const ids = Object.values(E).filter((v) => typeof v === "string");
    const extra = Object.keys(this._hass.states).filter((k) => k.startsWith("input_boolean.energie_melding_") || k === "input_select.energie_melding_drempel");
    this._subscribeWeather();
    const sig = [this._tab, this._priceKind, this._narrow, this._statsAt, this._histAt, (this._wx_hourly || []).length && this._wx_hourly[0].datetime, (this._wx_daily || []).length && this._wx_daily[0].temperature, ...ids.concat(extra).map((i) => this._hass.states[i]?.state)].join("|");
    if (sig === this._sig) return;
    this._sig = sig;
    const views = { overzicht: () => this._viewOverzicht(), kosten: () => this._viewKosten(), besparing: () => this._viewBesparing(), meldingen: () => this._viewMeldingen() };
    const view = (views[this._tab] || (() => this._viewNu()))();
    this.shadowRoot.innerHTML = `<style>${CSS}</style><div class="page"><main>${view}</main>${this._nav()}</div>`;
  }
}

const CSS = `:host{display:block;min-height:100vh;container-type:inline-size;background:#F4F7F1;--bg:#F4F7F1;--card:#FFFFFF;--line:#E1E8DC;--line2:#CCD6C6;--text:#254D3A;--soft:#3D5E4C;--muted:#5F7367;--green:#1E7A34;--leaf:#41B236;--orange:#E9823B;--orange-t:#B4561A;
  color:var(--text);font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
*{box-sizing:border-box}
.page{min-height:100vh;display:flex;flex-direction:column}
main{flex:1;width:100%;max-width:1120px;margin:0 auto;padding:max(18px,env(safe-area-inset-top)) 20px 32px;display:flex;flex-direction:column;gap:16px}
.brand{display:flex;align-items:center;gap:12px}
.logo{height:44px;width:auto;display:block}
.hello{margin-left:auto;font-size:13px;color:var(--muted);text-align:right;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
h1{margin:0;font-size:28px;font-weight:700;letter-spacing:-.02em}
h2{margin:0;font-size:17px;font-weight:600}
.num{font-variant-numeric:tabular-nums;letter-spacing:-.01em;white-space:nowrap}
.big{font-size:44px;font-weight:700;letter-spacing:-.02em;line-height:1.1}
.mid{font-size:30px;font-weight:700}.unit{font-size:14px;font-weight:500}
.t24{font-size:24px;font-weight:700}.t26{font-size:26px;font-weight:700}
.s11{font-size:11px}.s12{font-size:12px}.s13{font-size:13px}.s14{font-size:14px}.s15{font-size:15px}.s17{font-size:17px}
.b{font-weight:600}.lh{line-height:1.45}.caps{text-transform:uppercase;letter-spacing:.08em}
.muted{color:var(--muted)}.soft{color:var(--soft)}.green{color:var(--green)}.orange{color:var(--orange-t)}
.row{display:flex;align-items:center}.col{display:flex;flex-direction:column}
.between{justify-content:space-between}.top{align-items:flex-start}.end{align-items:flex-end}.right{align-items:flex-end;white-space:nowrap;flex:none}
.g2{gap:2px}.g4{gap:4px}.g6{gap:6px}.g10{gap:10px}.g16{gap:16px}.grow{flex:1;min-width:0}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,360px),1fr));gap:16px;align-items:start}
.card{background:var(--card);border:1px solid var(--line);border-radius:24px;padding:20px;display:flex;flex-direction:column;gap:14px;box-shadow:0 1px 2px rgba(37,77,58,.04),0 6px 20px rgba(37,77,58,.05)}
.pill{font-size:12px;font-weight:600;padding:6px 10px;border-radius:999px;background:#EEF2EA;color:var(--soft);white-space:nowrap;display:inline-flex;align-items:center;gap:6px}
.pill.ok{background:#E8F3E3;color:var(--green)}.pill.warn{background:#FDF0E6;color:#A14E15}
.live i{width:7px;height:7px;border-radius:50%;background:var(--leaf);animation:pulse 2s ease-in-out infinite}
@keyframes pulse{50%{opacity:.35}}
.flowbox{position:relative;height:250px;width:100%}
.flowbox svg.lines{position:absolute;inset:0;width:100%;height:100%}
.flow{stroke-dasharray:4 8;animation:flow 1.2s linear infinite}
@keyframes flow{from{stroke-dashoffset:24}to{stroke-dashoffset:0}}
.node{position:absolute;width:33.8%;display:flex;flex-direction:column;align-items:center;gap:4px;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:10px 6px;text-align:center}
.node .v{font-size:15px;font-weight:700}
.house{left:50%;top:50%;transform:translate(-50%,-50%);width:28%;background:#F4F7F1;border-color:var(--line2);border-radius:18px}
.bars{display:flex;align-items:flex-end;gap:3px;height:96px}.bar{flex:1;border-radius:4px 4px 2px 2px}
.tip{background:#E8F3E3;border-color:#CFE5C7;box-shadow:none;flex-direction:row;align-items:flex-start;gap:14px;padding:18px 20px}
.ico{width:40px;height:40px;flex:none;border-radius:12px;background:var(--green);display:flex;align-items:center;justify-content:center}
.tiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.tile{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:16px;display:flex;flex-direction:column;gap:6px}
.meter{height:8px;border-radius:99px;background:#E6ECE1;overflow:hidden}.meter>div{height:100%;background:var(--leaf);border-radius:99px}
.meter.thick{height:10px}
.three{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;border-top:1px solid var(--line);padding-top:14px}
.note{display:flex;gap:10px;align-items:flex-start;background:#EEF2EA;border-radius:14px;padding:12px;font-size:13px;line-height:1.45;color:var(--soft)}
.note.warn{background:#FDF0E6;color:#8A4413}.note svg{flex:none;margin-top:1px}
.srow{display:flex;align-items:center;gap:12px;padding:4px 0}
.sq{width:40px;height:40px;flex:none;border-radius:12px;display:flex;align-items:center;justify-content:center}.sq span{width:12px;height:12px;border-radius:4px}
.sep{border-top:1px solid var(--line);padding-top:12px}
.seg{display:flex;background:#EEF2EA;border-radius:12px;padding:3px;gap:2px}
.seg button{min-height:36px;padding:0 12px;border:0;border-radius:9px;font-weight:600;font-size:13px;font-family:inherit;cursor:pointer;background:transparent;color:var(--muted)}
.seg button[aria-pressed=true]{background:var(--card);color:var(--text);box-shadow:0 1px 3px rgba(37,77,58,.12)}
.seg.wide{background:transparent;padding:0;gap:8px}.seg.wide button{flex:1;min-height:44px;border:1px solid var(--line2);font-size:14px;color:var(--soft);background:var(--card)}
.seg.wide button[aria-pressed=true]{background:#E8F3E3;border-color:#BFDDB5;color:var(--green);box-shadow:none}
.stack{display:flex;height:12px;border-radius:99px;overflow:hidden;gap:2px}
.dot{width:10px;height:10px;border-radius:3px;flex:none}
.push{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:14px;display:flex;gap:12px;box-shadow:0 6px 20px rgba(37,77,58,.08)}
.pico{width:36px;height:36px;flex:none;border-radius:10px;background:#fff url("${BASE}foxwise-icon.png") center/30px no-repeat;border:1px solid var(--line)}
.pico svg{display:none}
.list{padding:6px 20px;gap:0}
.nrow{display:flex;align-items:center;gap:14px;padding:14px 0;border-bottom:1px solid var(--line)}.nrow:last-child{border-bottom:0}
.sw{width:52px;height:32px;flex:none;border:0;border-radius:99px;padding:3px;cursor:pointer;display:flex;justify-content:flex-start;background:var(--line2)}
.sw span{width:26px;height:26px;border-radius:50%;background:#fff;display:block;box-shadow:0 1px 3px rgba(0,0,0,.15)}
.sw[aria-checked=true]{background:var(--green);justify-content:flex-end}.sw:disabled{opacity:.45;cursor:default}
button:disabled{cursor:default;opacity:.5}
.iconbtn{width:44px;height:44px;border:0;border-radius:12px;background:var(--card);color:var(--text);display:flex;align-items:center;justify-content:center;cursor:pointer;border:1px solid var(--line)}
nav{position:sticky;bottom:0;z-index:2;background:rgba(255,255,255,.96);backdrop-filter:blur(8px);border-top:1px solid var(--line);display:flex;justify-content:center;gap:8px;padding:8px 8px max(10px,env(safe-area-inset-bottom))}
nav button{display:flex;flex-direction:column;align-items:center;gap:4px;min-width:60px;flex:0 1 96px;min-height:52px;border:0;background:transparent;color:var(--muted);font-weight:500;font-size:12px;font-family:inherit;cursor:pointer;border-radius:12px}
nav button[aria-current=page]{color:var(--green);font-weight:700}
nav button:hover{color:var(--text)}
button:focus-visible{outline:2px solid var(--green);outline-offset:2px}
@media (max-width:420px){.logo{height:34px}.hello{font-size:12px}}
.hero{background:#254D3A;border-color:#254D3A;color:#fff;gap:6px}.hero .soft{color:#D7E6DB}.hero .orange{color:#F6B07C}
.tag{display:inline-block;font-size:10px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:#5F7367;background:#EEF2EA;border-radius:6px;padding:2px 6px;vertical-align:middle}
.compare{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;background:#F4F7F1;border-radius:16px;padding:14px}
.stack.tall{height:16px}.wrap{flex-wrap:wrap}
.months{display:flex;align-items:flex-end;gap:10px;min-height:170px;overflow-x:auto;padding-top:4px}
.mcol{flex:1 0 44px;max-width:80px;display:flex;flex-direction:column;align-items:center;gap:6px}
.mstack{width:100%;display:flex;flex-direction:column;justify-content:flex-end;height:124px}
.mcost{background:#254D3A;border-radius:0 0 6px 6px;min-height:2px}.mcost.cur{background:#9DBBA8}
.msave{background:var(--orange);border-radius:6px 6px 0 0}
.y2027{border-color:#F3C9A6}
.hours{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:4px;border-top:1px solid var(--line);padding-top:12px}.center{align-items:center}
.sunrow{display:flex;gap:10px;align-items:flex-start;background:#FDF0E6;border-radius:14px;padding:12px;color:var(--text)}.sunrow svg{flex:none}
.node .tag{font-size:9px;padding:1px 5px}
.verdict{flex-direction:row;align-items:center;gap:18px;padding:22px}
.foxwrap{flex:none;width:112px;height:112px;border-radius:30px;background:#F4F7F1;display:flex;align-items:center;justify-content:center}
.fox{display:block}
.fox.blij{animation:bob 3.2s ease-in-out infinite}@keyframes bob{50%{transform:translateY(-3px) rotate(-2deg)}}
.t22{font-size:22px;font-weight:700;letter-spacing:-.01em;color:#fff}
.pill.on-dark{align-self:flex-start;background:rgba(255,255,255,.14);color:#fff}.pill.on-dark.ok{background:#41B236;color:#fff}.pill.on-dark.warn{background:#E9823B;color:#fff}
.bill{margin:4px 0 2px}.bill .big{color:#fff}
.how{margin-top:4px;color:#D7E6DB;font-size:13px;line-height:1.5}.how summary{cursor:pointer;color:#fff;font-weight:600;font-size:13px;list-style:none;display:inline-flex;align-items:center;gap:6px;padding:6px 0}.how summary::-webkit-details-marker{display:none}.how summary::after{content:"";width:7px;height:7px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg) translateY(-2px)}.how[open] summary::after{transform:rotate(-135deg) translateY(-1px)}.how p{margin:6px 0 0}
.how.light{color:var(--muted);margin-top:0}.how.light summary{color:var(--green)}
.devstrip{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;padding:14px 12px}
.dev{display:flex;flex-direction:column;align-items:center;text-align:center;gap:3px;min-width:0}.dev span{max-width:100%;overflow-wrap:anywhere;hyphens:manual;line-height:1.25}
.devico{position:relative;width:46px;height:46px;border-radius:14px;background:#EEF2EA;display:flex;align-items:center;justify-content:center;margin-bottom:4px}.devico .status{position:absolute;top:-3px;right:-3px;width:11px;height:11px}
@container (max-width:560px){.months{gap:3px}.mcol{flex:1 0 20px}.mcol .num{font-size:10px}.devstrip{gap:4px;padding:12px 6px}.devico{width:40px;height:40px;border-radius:12px}.dev .s13{font-size:12px}}
.tiprow{display:flex;gap:12px;align-items:flex-start;padding:12px 0;border-top:1px solid var(--line)}.tiprow .mico{margin-top:1px}
.tipbar{flex-direction:row;align-items:center;gap:12px;padding:14px 18px;background:#FDF5EE;border-color:#F6DCC6}
.hero .ok-t{color:#9BE08A}.hero .orange-l{color:#F6B07C}.ok-t{color:var(--green)}
.crow{display:grid;grid-template-columns:42px minmax(0,1fr) auto;column-gap:12px;row-gap:4px;align-items:center;padding:12px 0;border-top:1px solid var(--line)}
.cexp{grid-column:2/4}
.cico{width:42px;height:42px;flex:none;border-radius:13px;background:#F1F5EE;display:flex;align-items:center;justify-content:center}
.endc{align-items:flex-end;text-align:right;flex:none}
.pbar{display:grid;grid-template-columns:130px minmax(0,1fr) auto;gap:12px;align-items:center}
.ptrack{height:14px;border-radius:99px;background:#EEF2EA;overflow:hidden}.ptrack>div{height:100%;border-radius:99px}
@container (max-width:560px){.pbar{grid-template-columns:1fr auto}.pbar .ptrack{grid-column:1/3;grid-row:2}}
.savebox{display:flex;flex-direction:column;gap:2px;background:#FDF0E6;border-radius:16px;padding:14px}
.mico{width:30px;height:30px;flex:none;border-radius:9px;background:#F1F5EE;display:flex;align-items:center;justify-content:center}
.tri{position:relative;height:190px}.trilines{position:absolute;inset:0;width:100%;height:100%}
.tnode{position:absolute;transform:translate(-50%,0);display:flex;flex-direction:column;align-items:center;gap:4px;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:8px 12px;min-width:92px}
.status{width:12px;height:12px;border-radius:50%;flex:none}.status.good{background:var(--leaf);box-shadow:0 0 0 4px #E8F3E3}.status.bad{background:var(--orange);box-shadow:0 0 0 4px #FDF0E6}.status.idle{background:#C5D1BE;box-shadow:0 0 0 4px #EEF2EA}
.devhead{padding:16px 0 6px}
@container (max-width:560px){.verdict{flex-direction:column;align-items:flex-start;gap:12px}.foxwrap{width:84px;height:84px;border-radius:24px}.foxwrap .fox{width:72px;height:72px}.t22{font-size:20px}}
@media (prefers-reduced-motion: reduce){.flow,.live i,.fox{animation:none}}
`;

if (!customElements.get("foxwise-panel")) customElements.define("foxwise-panel", FoxwisePanel);
