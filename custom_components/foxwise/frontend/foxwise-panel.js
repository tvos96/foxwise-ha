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
};

const NOTIFY = [
  { id: "goedkoop", title: "Goedkoopste moment van de nacht", sub: "Elke avond om 20:00: wanneer je de vaatwasser of wasmachine het best aanzet" },
  { id: "negatief", title: "Stroom is nu gratis of negatief", sub: "Meteen, zodra de prijs onder € 0 komt" },
  { id: "zon", title: "Veel zon over", sub: "Als je meer dan 1,5 kW teruglevert en de batterij vol is" },
  { id: "duur", title: "Duur uur komt eraan", sub: "Een half uur voor het duurste uur van de dag" },
  { id: "maand", title: "Maandoverzicht", sub: "Op de 1e: wat je betaalde en wat je investeringen opleverden" },
  { id: "storing", title: "Storing", sub: "Als de warmtepomp of batterij offline is of een storing meldt" },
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
        ${node("left:2.6%;top:4%", "sun", "#E9823B", "Zon", solar == null ? '<span class="muted s12">wordt gekoppeld</span>' : watt(solar))}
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
    const title = nowIsBest ? "Nu is een goed moment voor de vaatwasser" : `Vaatwasser? ${this._dayWord(best.from)} om ${hh(best.from)}`;
    const body = nowIsBest
      ? `De komende 3 uur kost stroom gemiddeld ${eur(best.mean, 2)} per kWh. Goedkoper wordt het vandaag niet.`
      : `Van ${hh(best.from)} tot ${hh(best.till)} kost stroom gemiddeld ${eur(best.mean, 2)} per kWh.${pct > 2 ? ` Dat is ${pct}% goedkoper dan nu.` : ""}`;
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
    const hpSaved = this._n(E.hpSaved);
    const yc = this._n(E.yElecCost), yg = this._n(E.yGasCost), yb = this._n(E.yBack);
    const yTotal = yc == null && yg == null ? null : (yc || 0) + (yg || 0) - (yb || 0);
    const hpS = this._st(E.hpState);
    const hpText = hpS ? HP_STATE[hpS.state] || hpS.state : "–";
    const room = this._n(E.hpRoom), out = this._n(E.hpOutside);
    const batTxt = bat > 30 ? `ontlaadt ${watt(bat)}` : bat < -30 ? `laadt ${watt(bat)}` : "in rust";
    return `
    <div class="tiles">
      <section class="tile"><span class="muted s13">Warmtepomp bespaard</span><span class="num t24 orange">${eur(hpSaved, 0)}</span><span class="muted s12">sinds installatie</span></section>
      <section class="tile"><span class="muted s13">Gisteren betaald</span><span class="num t24">${eur(yTotal)}</span><span class="muted s12">stroom + gas − terug</span></section>
      <section class="tile"><span class="muted s13">Batterij</span><div class="meter"><div style="width:${soc || 0}%"></div></div><span class="num s15 b">${num(((soc || 0) / 100) * E.batCapacityKwh, 1)} van ${E.batCapacityKwh} kWh</span><span class="muted s12">${batTxt}</span></section>
      <section class="tile"><span class="muted s13">Warmtepomp</span><span class="s15 b">${hpText}</span><span class="muted s12">Binnen ${num(room, 1)} °C · buiten ${num(out, 1)} °C</span></section>
    </div>`;
  }

  _viewNu() {
    const P = this._prices();
    const d = new Date();
    const date = `${DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]} · ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
    return `
      ${this._head(date.charAt(0).toUpperCase() + date.slice(1), "Je huis nu", `<span class="pill ok live"><i></i>Live</span>`)}
      <div class="grid">
        <div class="col g16">${this._flowCard()}</div>
        <div class="col g16">${this._priceCard(P)}${this._tipCard(P)}${this._tiles()}</div>
      </div>`;
  }

  _viewKosten() {
    const d = new Date();
    const dim = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    const exp = this._n(E.expected), act = this._n(E.actual);
    const last = this._n(E.lastInvoice), year = this._n(E.perYear), adv = this._n(E.advance);
    const pct = exp ? Math.min(100, Math.round(((act || 0) / exp) * 100)) : 0;
    const warn =
      adv != null && exp != null && exp - adv > 20
        ? `<div class="note warn">${svg("warn", "#E9823B", 18, 2)}<span>Je voorschot is ${eur(exp - adv, 0)} lager dan wat Frank deze maand verwacht.</span></div>`
        : "";

    const saveRow = (name, sub, amount, dot, bg, pending) => `
      <div class="srow">
        <div class="sq" style="background:${bg}"><span style="background:${dot}"></span></div>
        <div class="col g2 grow"><span class="s15 b">${name}</span><span class="muted s12 lh">${sub}</span></div>
        <span class="num s17 b ${pending ? "muted" : "orange"}">${amount}</span>
      </div>`;
    const hp = this._n(E.hpSaved), bt = this._n(E.batTrade), bty = this._n(E.batTradeYesterday), ss = this._n(E.solarSteer);
    const month = this._n(E.savedMonth);
    const plus = (v, dd = 2) => (v == null ? "–" : `${v >= 0 ? "+ " : ""}${eur(v, dd)}`);

    const kind = this._priceKind;
    const parts =
      kind === "gas"
        ? [["Gas inkoop incl. btw", this._n(E.gIn), "#41B236"], ["Energiebelasting incl. btw", this._n(E.gTax), "#E9823B"], ["Inkoopvergoeding Frank", this._n(E.gFee), "#254D3A"]]
        : [["Stroom inkoop incl. btw", this._n(E.pIn), "#41B236"], ["Energiebelasting incl. btw", this._n(E.pTax), "#E9823B"], ["Inkoopvergoeding Frank", this._n(E.pFee), "#254D3A"]];
    const total = kind === "gas" ? this._n(E.gas) : this._n(E.price);
    const stack = parts.map(([, v, c]) => `<div style="flex:${Math.round(Math.max(v || 0, 0) * 1000)} 1 0;background:${c}"></div>`).join("");
    const legend = parts
      .map(([l, v, c]) => `<div class="row g10 s13"><span class="dot" style="background:${c}"></span><span class="grow soft">${l}</span><span class="num b">${eur(v, 3)}</span></div>`)
      .join("");

    const yRow = (l, v, cls = "") => `<div class="row between s14"><span class="soft">${l}</span><span class="num b ${cls}">${v}</span></div>`;
    const ycost = this._n(E.yElecCost), yuse = this._n(E.yElecUse), ygc = this._n(E.yGasCost), ygu = this._n(E.yGasUse), yb = this._n(E.yBack), ybu = this._n(E.yBackUse);
    const ytot = (ycost || 0) + (ygc || 0) - (yb || 0);

    return `
      ${this._head(`${MONTHS[d.getMonth()].charAt(0).toUpperCase() + MONTHS[d.getMonth()].slice(1)} ${d.getFullYear()}`, "Kosten")}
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
              <div class="col g2"><span class="muted s11">Voorschot</span><span class="num s15 b" style="color:${warn ? "var(--amber)" : "var(--text)"}">${eur(adv)}</span></div>
            </div>
            ${warn}
          </section>
          <section class="card">
            <div class="row between top">
              <div class="col g2"><h2>Wat je investeringen opleveren</h2><span class="muted s13">Wat je meer had betaald zonder</span></div>
              ${month ? `<div class="col g2 right"><span class="muted s11">Deze maand</span><span class="num s17 b orange">${plus(month)}</span></div>` : ""}
            </div>
            ${saveRow("Warmtepomp", "sinds installatie, tegenover gas stoken", plus(hp, 0), "#1E7A34", "#E8F3E3")}
            ${saveRow("Batterijhandel Frank", bty != null ? `handel door Frank, gisteren ${eur(bty)}` : "handel door Frank", plus(bt), "#41B236", "#EAF4E6")}
            ${saveRow("Slim sturen zonnepanelen", "Frank, bij negatieve prijzen", plus(ss), "#E9823B", "#FDF0E6")}
            ${saveRow("Zonnepanelen", "live opwek wordt nog gekoppeld", "volgt", "#8A9A90", "#EEF2EA", true)}
            ${saveRow("Tado", "niet te meten, alleen als schatting", "n.v.t.", "#8A9A90", "#EEF2EA", true)}
            <span class="muted s12 lh sep">Elke maand zie je hier het verschil. De warmtepomp rekent met 8,8 kWh warmte per m³ gas.</span>
          </section>
        </div>
        <div class="col g16">
          <section class="card">
            <div class="row between"><h2>Waar je prijs uit bestaat</h2>
              <div class="seg" role="group" aria-label="Kies stroom of gas">
                <button data-action="kind" data-kind="stroom" aria-pressed="${kind !== "gas"}">Stroom</button>
                <button data-action="kind" data-kind="gas" aria-pressed="${kind === "gas"}">Gas</button>
              </div>
            </div>
            <span class="num t26">${eur(total, 3)} <span class="muted s14">per ${kind === "gas" ? "m³" : "kWh"} nu</span></span>
            <div class="stack">${stack}</div>
            ${legend}
          </section>
          <section class="card">
            <h2>Gisteren</h2>
            ${yRow(`Stroom · ${num(yuse, 1)} kWh`, eur(ycost))}
            ${yRow(`Gas · ${num(ygu, 2)} m³`, eur(ygc))}
            ${yRow(`Teruggeleverd · ${num(ybu, 1)} kWh`, eur(-(yb || 0)), "green")}
            <div class="row between s15 sep"><span class="b">Totaal</span><span class="num b">${eur(ytot)}</span></div>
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
    return `<nav aria-label="Hoofdmenu">${t("nu", "bolt", "Nu")}${t("kosten", "euro", "Kosten")}${t("meldingen", "bell", "Meldingen")}</nav>`;
  }

  _render() {
    if (!this.shadowRoot || !this._hass) return;
    const ids = Object.values(E).filter((v) => typeof v === "string");
    const extra = Object.keys(this._hass.states).filter((k) => k.startsWith("input_boolean.energie_melding_") || k === "input_select.energie_melding_drempel");
    const sig = [this._tab, this._priceKind, this._narrow, ...ids.concat(extra).map((i) => this._hass.states[i]?.state)].join("|");
    if (sig === this._sig) return;
    this._sig = sig;
    const view = this._tab === "kosten" ? this._viewKosten() : this._tab === "meldingen" ? this._viewMeldingen() : this._viewNu();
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
.num{font-variant-numeric:tabular-nums;letter-spacing:-.01em}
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
nav button{display:flex;flex-direction:column;align-items:center;gap:4px;min-width:96px;min-height:52px;border:0;background:transparent;color:var(--muted);font-weight:500;font-size:12px;font-family:inherit;cursor:pointer;border-radius:12px}
nav button[aria-current=page]{color:var(--green);font-weight:700}
nav button:hover{color:var(--text)}
button:focus-visible{outline:2px solid var(--green);outline-offset:2px}
@media (max-width:420px){.logo{height:34px}.hello{font-size:12px}}
@media (prefers-reduced-motion: reduce){.flow,.live i{animation:none}}
`;

if (!customElements.get("foxwise-panel")) customElements.define("foxwise-panel", FoxwisePanel);
