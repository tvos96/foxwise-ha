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
  batTrade: "sensor.smart_battery_cmxejy5rv004vno13ytxikmwm_periode_totaal_resultaat",
  batTradeYesterday: "sensor.smart_battery_cmxejy5rv004vno13ytxikmwm_handelsresultaat_van_gisteren",
  solarSteer: "sensor.solaredge_totaal_resultaat",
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
  { id: "storing", title: "Storing", sub: "Als batterij, warmtepomp of slimme meter een half uur geen gegevens geeft" },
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
};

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
    this._tab = "nu";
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
    const ticks = [0, 6, 12, 18, rows.length - 1].filter((i) => rows[i]).map((i) => `<span>${hh(rows[i].from)}</span>`).join("");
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
      <section class="tile"><span class="muted s13">Warmtepomp bespaard</span><span class="num t24 orange">${eur(hpSaved, 0)}</span><span class="muted s12">sinds installatie</span></section>
      <section class="tile"><span class="muted s13">Gisteren betaald</span><span class="num t24">${eur(yTotal)}</span><span class="muted s12">stroom + gas − terug</span></section>
      <section class="tile"><span class="muted s13">Batterij</span><div class="meter"><div style="width:${soc || 0}%"></div></div><span class="num s15 b">${num(((soc || 0) / 100) * E.batCapacityKwh, 1)} van ${E.batCapacityKwh} kWh</span><span class="muted s12">${batTxt}</span>${sunPct != null ? `<span class="muted s12">Zon morgen vult ± ${sunPct}% (zonder eigen verbruik)</span>` : ""}</section>
      <section class="tile"><span class="muted s13">Warmtepomp</span><span class="s15 b">${hpText}</span><span class="muted s12">Binnen ${num(room, 1)} °C · buiten ${num(out, 1)} °C</span>${night && night.templow != null ? `<span class="s12 ${cold ? "orange b" : "muted"}">${cold ? `Koude nacht (${num(night.templow, 0)} °C): warmtepomp draait meer` : `Vannacht ${num(night.templow, 0)} °C`}</span>` : ""}</section>
    </div>`;
  }

  _viewNu() {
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
    const prev = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const last = this._n(E.lastInvoice);
    if (last != null && !(months.get(key(prev)) || {}).cost) put(prev, "cost", last);
    const cur = new Date(now.getFullYear(), now.getMonth(), 1);
    put(cur, "cost", this._n(E.expected));
    const rows = [...months.values()].sort((a, b) => a.d - b.d).slice(-12);
    const max = Math.max(1, ...rows.map((r) => (r.cost || 0) + Math.max(r.saved, 0)));
    const avg = this._n(E.avgMonth);
    const bars = rows.map((r) => {
      const isCur = r.d.getMonth() === now.getMonth() && r.d.getFullYear() === now.getFullYear();
      const hc = Math.round(((r.cost || 0) / max) * 120), hs = Math.round((Math.max(r.saved, 0) / max) * 120);
      return `<div class="mcol"><span class="num s11 b">${r.cost == null ? "–" : eur(r.cost, 0)}</span>
        <div class="mstack"><div class="msave" style="height:${hs}px"></div><div class="mcost${isCur ? " cur" : ""}" style="height:${hc}px"></div></div>
        <span class="muted s11">${MONTHS[r.d.getMonth()].slice(0, 3)}</span></div>`;
    }).join("");
    return `
      <section class="card">
        <div class="col g2"><h2>Per maand</h2><span class="muted s13">Wat je betaalde${avg ? `, gemiddeld ${eur(avg, 0)} per maand dit jaar` : ""}</span></div>
        <div class="months">${bars}</div>
        <div class="row g16 s12 muted wrap"><span class="row g6"><span class="dot" style="background:#254D3A"></span>Betaald</span><span class="row g6"><span class="dot" style="background:var(--orange)"></span>Bespaard door investeringen</span><span class="row g6"><span class="dot" style="background:#9DBBA8"></span>Deze maand (verwacht)</span></div>
        <span class="muted s12 lh">Home Assistant meet sinds december 2026. Elke maand komt er een staaf bij. Eerdere maanden haal ik niet uit Frank op; vorige maand komt van je laatste factuur.</span>
      </section>`;
  }

  _viewKosten() {
    this._loadStats();
    const d = new Date();
    const dim = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    const exp = this._n(E.expected), act = this._n(E.actual);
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
    const warn = adv != null && exp != null && exp - adv > 20
      ? `<div class="note warn">${svg("warn", "#B4561A", 18, 2)}<span>Je voorschot (${eur(adv)}) is ${eur(exp - adv, 0)} lager dan wat Frank deze maand verwacht. Verhoog je voorschot in de Frank-app om een grote naheffing te voorkomen.</span></div>`
      : "";

    // Met en zonder
    const without = exp != null ? exp + S.total : null;
    const withoutRows = S.items.map((i) =>
      `<div class="row between s14"><span class="soft">${i.name}${i.est ? ' <span class="tag">schatting</span>' : ""}</span><span class="num b orange">${i.v == null ? "–" : (i.v >= 0 ? "+ " : "") + eur(i.v)}</span></div>`).join("");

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
        <span class="s15 lh">Deze maand betaal je ongeveer <b class="num">${eur(exp, 0)}</b>.${S.total > 0.5 ? ` Je investeringen schelen je ${sinceTxt} al <b class="num orange">${eur(S.total)}</b>.` : ""}</span>
        ${pace ? `<span class="soft s13 lh">${pace}</span>` : ""}
      </section>
      <div class="grid">
        <div class="col g16">
          <section class="card">
            <div class="col g2"><span class="muted s13">Verwacht deze maand</span><span class="num big">${eur(exp)}</span></div>
            <div class="col g6">
              <div class="meter thick"><div style="width:${pct}%;background:var(--text)"></div></div>
              <div class="row between muted s12"><span class="num">${eur(act)} tot nu toe</span><span>${d.getDate()} van ${dim} dagen</span></div>
            </div>
            <div class="three">
              <div class="col g2"><span class="muted s11">Vorige maand</span><span class="num s15 b">${eur(last)}</span></div>
              <div class="col g2"><span class="muted s11">Per jaar</span><span class="num s15 b">± ${eur(year, 0)}</span></div>
              <div class="col g2"><span class="muted s11">Voorschot</span><span class="num s15 b" style="color:${warn ? "var(--orange-t)" : "var(--text)"}">${eur(adv)}</span></div>
            </div>
            ${warn}
          </section>
          <section class="card">
            <div class="col g2"><h2>Met en zonder je investeringen</h2><span class="muted s13">Deze maand, ${sinceTxt}</span></div>
            <div class="compare">
              <div class="col g2"><span class="muted s12">Met</span><span class="num t26">${eur(exp, 0)}</span></div>
              <div class="col g2"><span class="muted s12">Zonder</span><span class="num t26 orange">${eur(without, 0)}</span></div>
            </div>
            ${withoutRows}
            <div class="row between s14"><span class="soft">Zonnepanelen</span><span class="muted">nog onbekend</span></div>
            <span class="muted s12 lh sep">Zonnepanelen tellen mee zodra SolarEdge gekoppeld is. Tado laten we weg: wat die bespaart, kun je niet meten.</span>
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
    const hp = this._n(E.gasLast) == null ? null : this._n(E.hpSaved), bt = this._n(E.batTrade), bty = this._n(E.batTradeYesterday), ss = this._n(E.solarSteer);

    // Warmte
    const heat = this._n(E.hpHeatMonth), gas = this._n(E.gasMonth);
    const gasHeat = gas != null ? gas * 8.8 * 0.9 : null;
    const share = heat != null && gasHeat != null && heat + gasHeat > 1 ? Math.round((heat / (heat + gasHeat)) * 100) : null;
    const cop = this._n(E.hpCop);

    // 2027
    const yBack = this._n(E.yBackUse);
    const loss = yBack != null ? yBack * ((this._n(E.pTax) || 0) + (this._n(E.pVatMarket) || 0)) : null;

    return `
      ${this._head("Wat het je oplevert", "Besparing")}
      <div class="grid">
        <div class="col g16">
          <section class="card">
            <div class="col g2"><h2>Sinds het begin</h2><span class="muted s13">Wat je meer had betaald zonder</span></div>
            ${saveRow("Warmtepomp", "sinds installatie, tegenover stoken op gas", plus(hp, 0), "#41B236", "#E8F3E3", false, true)}
            ${saveRow("Batterijhandel Frank", bty != null ? `Frank handelt met je batterij · gisteren ${eur(bty)}` : "Frank handelt met je batterij", plus(bt), "#1E7A34", "#EAF4E6")}
            ${saveRow("Slim sturen zonnepanelen", "Frank zet de panelen uit bij negatieve prijzen", plus(ss), "#E9823B", "#FDF0E6")}
            ${saveRow("Zonnepanelen", "opbrengst wordt gekoppeld zodra SolarEdge reageert. Prognose staat al op Nu.", "volgt", "#8A9A90", "#EEF2EA", true)}
            <div class="note">${svg("bell", "#5F7367", 18, 2)}<span><b>Hoe rekenen we?</b> De warmtepomp: de warmte die hij maakte, omgerekend naar gas (8,8 kWh per m³, ketel 90%), min de stroom die hij gebruikte, tegen de prijzen van dat uur. Dat is een schatting.</span></div>
          </section>
          <section class="card">
            <div class="col g2"><h2>Waar je warmte vandaan komt</h2><span class="muted s13">Deze maand: warmtepomp en cv-ketel samen</span></div>
            ${share == null ? `<span class="soft s13 lh">Wordt gemeten. Na een paar koude dagen zie je hier hoeveel warmte uit je warmtepomp komt.</span>` : `
            <div class="stack tall"><div style="flex:${share} 1 0;background:#41B236"></div><div style="flex:${100 - share} 1 0;background:#E9823B"></div></div>
            <div class="row between s13"><span class="row g6"><span class="dot" style="background:#41B236"></span>Warmtepomp ${share}%</span><span class="row g6"><span class="dot" style="background:#E9823B"></span>Gas ${100 - share}%</span></div>`}
            <div class="row between s13 sep"><span class="soft">Rendement warmtepomp</span><span class="num b">${cop == null ? "–" : `${num(cop, 1)}×`}</span></div>
            <span class="muted s12 lh">Rendement ${cop ? num(cop, 1) : "3,5"} betekent: voor elke kWh stroom maakt hij ${cop ? num(cop, 1) : "3,5"} kWh warmte. Gas wordt ook gebruikt voor warm water en koken, dus het gasdeel is een ruwe schatting.</span>
          </section>
        </div>
        <div class="col g16">
          <section class="card y2027">
            <span class="pill warn" style="align-self:flex-start">Belangrijk: over ${Math.max(0, Math.ceil((new Date(2027, 0, 1) - new Date()) / 86400000))} dagen</span>
            <h2>Je batterij en 1 januari 2027</h2>
            <span class="soft s14 lh">Tot en met 31 december mag je stroom die je teruglevert wegstrepen tegen stroom die je gebruikt. Dat heet salderen.</span>
            <span class="soft s14 lh">Vanaf 1 januari 2027 stopt dat. Teruggeleverde stroom levert dan alleen nog de kale stroomprijs op, zonder energiebelasting en btw. Frank rekent ook terugleverkosten.</span>
            ${loss != null ? `<div class="note warn">${svg("warn", "#B4561A", 18, 2)}<span>Gisteren leverde je ${num(yBack, 1)} kWh terug. Zonder salderen had dat ongeveer <b>${eur(loss)}</b> minder opgeleverd. Schatting.</span></div>` : ""}
            <span class="soft s14 lh"><b>Wat betekent dat voor jou?</b> Hoe meer stroom je zelf gebruikt of opslaat in je batterij, hoe meer je bespaart. Je batterij gaat vanaf januari echt voor je werken. Foxwise laat je dan zien wat dat oplevert.</span>
          </section>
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
    return `<nav aria-label="Hoofdmenu">${t("nu", "bolt", "Nu")}${t("kosten", "euro", "Kosten")}${t("besparing", "leaf", "Besparing")}${t("meldingen", "bell", "Meldingen")}</nav>`;
  }

  _render() {
    if (!this.shadowRoot || !this._hass) return;
    const ids = Object.values(E).filter((v) => typeof v === "string");
    const extra = Object.keys(this._hass.states).filter((k) => k.startsWith("input_boolean.energie_melding_") || k === "input_select.energie_melding_drempel");
    this._subscribeWeather();
    const sig = [this._tab, this._priceKind, this._narrow, this._statsAt, (this._wx_hourly || []).length && this._wx_hourly[0].datetime, (this._wx_daily || []).length && this._wx_daily[0].temperature, ...ids.concat(extra).map((i) => this._hass.states[i]?.state)].join("|");
    if (sig === this._sig) return;
    this._sig = sig;
    const views = { kosten: () => this._viewKosten(), besparing: () => this._viewBesparing(), meldingen: () => this._viewMeldingen() };
    const view = (views[this._tab] || (() => this._viewNu()))();
    this.shadowRoot.innerHTML = `<style>${CSS}</style><div class="page"><main>${view}</main>${this._nav()}</div>`;
  }
}

const CSS = `:host{display:block;min-height:100vh;background:#F4F7F1;--bg:#F4F7F1;--card:#FFFFFF;--line:#E1E8DC;--line2:#CCD6C6;--text:#254D3A;--soft:#3D5E4C;--muted:#5F7367;--green:#1E7A34;--leaf:#41B236;--orange:#E9823B;--orange-t:#B4561A;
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
nav button{display:flex;flex-direction:column;align-items:center;gap:4px;min-width:76px;flex:0 1 96px;min-height:52px;border:0;background:transparent;color:var(--muted);font-weight:500;font-size:12px;font-family:inherit;cursor:pointer;border-radius:12px}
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
@media (prefers-reduced-motion: reduce){.flow,.live i{animation:none}}
`;

if (!customElements.get("foxwise-panel")) customElements.define("foxwise-panel", FoxwisePanel);
