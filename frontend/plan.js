/* =====================================================================
   GAME PLAN (owner only): the Grunge road to 1.0 as a skill tree.
   The roadmap's content is NOT in this public file: it lives in my own
   private row ("grunge-roadmap" in user_data), loaded once from
   grunge-roadmap.json on my PC (never committed). This file only draws it.
   Tasks in a tier run one after another from `start`, so each one gets a
   "finish by" date from its time limit (weeks).
   ===================================================================== */
let planSel = null;
const planColor = (c) => /^#[0-9a-f]{3,8}$/i.test(c || "") ? c : "var(--color-accent)";

function planSchedule(P) {
  const nodes = P.nodes.map(n => ({ ...n, needs: n.needs || [] }));
  const byId = Object.fromEntries(nodes.map(n => [n.id, n]));
  const [y, m, d] = String(P.start || "").split("-").map(Number);
  let t = y ? new Date(y, m - 1, d) : new Date();
  const range = {};
  for (const tier of P.tiers) {
    if (!tier.weeks) continue;
    const s = new Date(t);
    for (const n of nodes.filter(n => n.tier === tier.id)) {
      n.start = new Date(t); t = new Date(t.getTime() + (n.weeks || 0) * 7 * DAY); n.end = new Date(t.getTime() - DAY);
    }
    range[tier.id] = [s, new Date(t.getTime() - DAY)];
  }
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const first = P.tiers[0]?.id, last = P.tiers[P.tiers.length - 1]?.id;
  for (const n of nodes) {
    n.unlocks = nodes.filter(o => o.needs.includes(n.id)).map(o => o.id);
    n.status = n.tier === first ? "done" : (n.tier === last && !range[last]) ? "post" : (n.start && n.start <= today && today <= n.end) ? "now" : "todo";
  }
  if (!nodes.some(n => n.status === "now")) { const f = nodes.find(n => n.status === "todo"); if (f) f.status = "now"; }
  return { nodes, byId, range };
}

function renderPlan() {
  if (!Cloud.isOwner) return;
  const body = $("#plan-body"), P = S.plan;
  if (!P || !P.nodes) {
    body.innerHTML = `<div class="panel" style="max-width:640px"><h2 class="display" style="margin-top:0">Load your roadmap</h2>
      <p class="muted">One-time step. Pick <span class="mono">grunge-roadmap.json</span> from your local <span class="mono">Portfolio</span> folder. It's saved to your private account row, so only you can see it, on any device.</p>
      <label class="field"><span>grunge-roadmap.json</span><input type="file" id="plan-file" accept=".json"></label><p class="muted" id="plan-st"></p></div>`;
    return;
  }
  const { nodes, byId, range } = planSchedule(P);
  if (!planSel || !byId[planSel]) planSel = (nodes.find(n => n.status === "now") || nodes[0]).id;
  const loc = navigator.language || "en-CA";
  const fmt = (d) => d.toLocaleDateString(loc, { month: "short", day: "numeric", year: "numeric" });
  const short = (d) => d.toLocaleDateString(loc, { month: "short", day: "numeric" });
  const laneOf = (id) => P.lanes.find(l => l.id === id) || { name: id, color: "" };
  const counted = nodes.filter(n => n.weeks), weeks = counted.reduce((a, n) => a + n.weeks, 0);
  const release = counted.length ? counted[counted.length - 1].end : null;
  $("#plan-title").textContent = P.title || "Game plan";
  $("#plan-stats").innerHTML = [[counted.length, "tasks to 1.0"], [weeks + " wk", "of time limits"],
    [release ? release.toLocaleDateString(loc, { month: "short", year: "numeric" }) : "–", "release target"]]
    .map(([b, s]) => `<div class="plan-stat"><b>${esc(b)}</b><span>${esc(s)}</span></div>`).join("");
  const nodeBtn = (n) => `<button class="plan-node ${n.status}${n.id === planSel ? " sel" : ""}" id="pn-${esc(n.id)}" data-plan="${esc(n.id)}" style="--lc:${planColor(laneOf(n.lane).color)}">
      <span class="plan-lane">${esc(laneOf(n.lane).name)}</span><span class="t">${esc(n.title)}</span>
      <span class="m">${n.weeks ? `<span>${n.weeks} wk</span><b>by ${esc(short(n.end))}</b>` : `<span>${n.status === "done" ? "done" : "later"}</span>`}</span></button>`;
  const grid = `<div class="plan-grid" style="--lanes:${P.lanes.length}"><div class="plan-lh"></div>` +
    P.lanes.map(l => `<div class="plan-lh" style="color:${planColor(l.color)}">${esc(l.name)}<small>${esc(l.sub || "")}</small></div>`).join("") +
    P.tiers.map(t => { const r = range[t.id];
      return `<div class="plan-tier"><div class="plan-tl"><b>${esc(t.name)}</b><span>${esc(r ? `${fmt(r[0])} – ${fmt(r[1])}` : t.sub || "")}</span>${r ? `<span>${esc(t.sub || "")}</span>` : ""}</div>` +
        P.lanes.map(l => `<div class="plan-cell">${nodes.filter(n => n.tier === t.id && n.lane === l.id).map(nodeBtn).join("")}</div>`).join("") + `</div>`; }).join("") + `</div>`;
  const n = byId[planSel], lane = laneOf(n.lane), tier = P.tiers.find(t => t.id === n.tier) || {};
  const links = (ids) => ids.length ? `<div class="row" style="gap:6px">${ids.map(i => `<button class="btn ghost small" data-plan="${esc(i)}">${esc(byId[i]?.title || i)}</button>`).join("")}</div>` : `<p class="muted">Nothing yet.</p>`;
  const card = `<aside class="panel plan-card" style="--lc:${planColor(lane.color)}"><span class="plan-chip">${esc(lane.name)} · ${esc(tier.name || "")}</span>
      <h2 class="display">${esc(n.title)}</h2>
      <dl class="plan-kv">${n.weeks ? `<dt>Time limit</dt><dd>${n.weeks} week${n.weeks > 1 ? "s" : ""}</dd><dt>Start</dt><dd>${esc(fmt(n.start))}</dd><dt>Finish by</dt><dd>${esc(fmt(n.end))}</dd>`
        : `<dt>Status</dt><dd>${n.status === "done" ? "Done" : "After release"}</dd>`}</dl>
      <p>${esc(n.what || "")}</p>${n.done ? `<h3>Done when</h3><p>${esc(n.done)}</p>` : ""}
      <h3>Needs</h3>${links(n.needs)}<h3>Unlocks</h3>${links(n.unlocks)}</aside>`;
  body.innerHTML = `<div class="plan-wrap"><div class="plan-tree" id="plan-tree"><svg id="plan-wires" aria-hidden="true"></svg>${grid}</div>${card}</div>
    <div class="row" style="margin-top:16px;gap:10px;align-items:center"><label class="btn ghost small" style="cursor:pointer">Replace roadmap file<input type="file" id="plan-file" accept=".json" hidden></label><span class="muted" id="plan-st"></span></div>`;
  planWires(nodes);
}

function planWires(nodes) {
  const svg = $("#plan-wires"), tree = $("#plan-tree");
  if (!svg || !tree || getComputedStyle(svg).display === "none") return;
  const R = tree.getBoundingClientRect(), sel = planSel;
  let out = "";
  for (const n of nodes) for (const p of n.needs) {
    const a = document.getElementById("pn-" + p), b = document.getElementById("pn-" + n.id);
    if (!a || !b) continue;
    const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
    const x1 = ra.left + ra.width / 2 - R.left, y1 = ra.bottom - R.top, x2 = rb.left + rb.width / 2 - R.left, y2 = rb.top - R.top, my = (y1 + y2) / 2;
    const hot = n.id === sel || p === sel;
    out += `<path d="M${x1} ${y1}C${x1} ${my} ${x2} ${my} ${x2} ${y2}" fill="none" stroke="${hot ? "var(--color-text)" : "var(--color-border)"}" stroke-width="${hot ? 2.5 : 1.4}"/>`;
  }
  svg.setAttribute("viewBox", `0 0 ${R.width} ${R.height}`);
  svg.innerHTML = out;
}

document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-plan]");
  if (!b || !$("#page-plan")?.classList.contains("active")) return;
  planSel = b.dataset.plan;
  renderPlan();
  if (innerWidth < 1000) $(".plan-card")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
});
document.addEventListener("change", async (e) => {
  if (e.target.id !== "plan-file" || !Cloud.isOwner) return;
  const f = e.target.files[0], st = $("#plan-st");
  try {
    const d = JSON.parse(await f.text());
    if (!Array.isArray(d.lanes) || !Array.isArray(d.tiers) || !Array.isArray(d.nodes)) throw new Error("That isn't grunge-roadmap.json.");
    S.plan = d; planSel = null;
    await Cloud.set("grunge-roadmap", d);
    toast("Roadmap saved to your account"); renderPlan();
  } catch (err) { if (st) st.textContent = err.message; }
});
const planRO = new ResizeObserver(() => { if ($("#page-plan")?.classList.contains("active") && S.plan) planWires(planSchedule(S.plan).nodes); });
planRO.observe(document.body);
