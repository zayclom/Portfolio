/* =====================================================================
   Portfolio app: public pages (Work, About), tools for everyone (To-do,
   Health, Theme) and my private hub (only after I sign in).
   Saving goes through Cloud (cloud.js): your account, or this browser.
   ===================================================================== */
const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);
const isWeb = (p) => /^https?:/i.test(p || "");
const winPath = (p) => isWeb(p) ? p : String(p || "").replace(/\//g, "\\");
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.style.display = "block"; clearTimeout(toast.t); toast.t = setTimeout(() => t.style.display = "none", 2200); }

/* ---------- state (filled from Cloud on load / sign-in) ---------- */
const S = { todos: [], theme: {}, catalog: null, hub: { notes: {}, custom: [] }, thumbUrls: {}, loaded: false };
const saveTodos = () => Cloud.set("todos", S.todos);
const saveTheme = () => Cloud.set("theme", S.theme);
const saveHub = () => Cloud.set("hub-notes", S.hub);

async function loadAll() {
  S.loaded = false;
  S.todos = await Cloud.get("todos", []) || [];
  S.theme = await Cloud.get("theme", {}) || {};
  S.catalog = null; S.plan = null; S.hub = { notes: {}, custom: [] }; S.thumbUrls = {}; S.calendar = null; S.deadlines = null;
  if (Cloud.isOwner) {
    S.calendar = await Cloud.get("calendar-events", null);
    S.deadlines = await Cloud.get("npower-deadlines", null);
    S.mydl = await Cloud.get("personal-deadlines", null) || { items: [] };
    S.iv = await Cloud.get("interview-practice", null) || { answers: {}, drafts: {} };
    S.plan = await Cloud.get("grunge-roadmap", null);
    S.catalog = await Cloud.get("hub-catalog", null);
    S.hub = await Cloud.get("hub-notes", null) || { notes: {}, custom: [] };
    S.hub.notes ||= {}; S.hub.custom ||= [];
    loadThumbs();
  }
  S.loaded = true;
  loadStars();
  applyTheme(); renderTheme(); renderAccount(); route();
}

/* ================= ROUTER ================= */
const PAGES = ["work", "plan", "creative", "about", "todo", "events", "deadlines", "interview", "health", "theme", "hub"];
function route() {
  let [page, sub] = (location.hash.slice(1) || "work").split("/");
  if (!PAGES.includes(page) || (["hub", "deadlines", "interview", "plan"].includes(page) && !Cloud.isOwner)) page = "work";
  if (page === "hub") activeCat = (S.catalog?.categories || []).some(c => c.id === sub) ? sub : "all";
  if (page === "creative") { creativeCat = ASSET_CATEGORIES.some(c => c.id === sub) ? sub : "all"; renderCreative(); }
  document.querySelectorAll(".page").forEach(el => el.classList.toggle("active", el.id === "page-" + page));
  document.querySelectorAll("nav a").forEach(a => a.classList.toggle("active", a.dataset.page === page));
  // the menu holding the current page lights up and shows its name ("Me · Work")
  document.querySelectorAll(".nav-group").forEach(g => {
    const cur = g.querySelector("a.active");
    g.classList.toggle("has-active", !!cur);
    g.querySelector(".nav-cur").textContent = cur ? " · " + cur.textContent.replace(" 🔒", "") : "";
  });
  closeNavMenus();
  if (page === "todo") renderTodos();
  if (page === "events") renderEvents();
  if (page === "deadlines") renderDeadlines();
  if (page === "interview") { ivQid = sub || null; renderInterview(); }
  if (page === "hub") renderHub();
  if (page === "plan" && typeof renderPlan === "function") renderPlan();
  if (page === "health") loadHealthFrame();
}
addEventListener("hashchange", route);

/* header menus: "Me" and "Features" open on click (and on hover with a mouse) */
function closeNavMenus(except) {
  document.querySelectorAll(".nav-group.open").forEach(g => { if (g !== except) { g.classList.remove("open"); g.querySelector(".nav-group-btn").setAttribute("aria-expanded", "false"); } });
}
document.querySelectorAll(".nav-group-btn").forEach(btn => btn.addEventListener("click", e => {
  const g = btn.closest(".nav-group"), open = !g.classList.contains("open");
  closeNavMenus(g); g.classList.toggle("open", open); btn.setAttribute("aria-expanded", String(open));
  if (open) g.querySelector(".nav-menu a:not([hidden])")?.focus({ preventScroll: true });
  e.stopPropagation();
}));
document.addEventListener("click", e => { if (!e.target.closest(".nav-group")) closeNavMenus(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeNavMenus(); });

/* ================= WORK + ABOUT (public) ================= */
function renderPublic() {
  $("#hero-name").textContent = ABOUT.name;
  $("#hero-title").textContent = ABOUT.title;
  $("#hero-tagline").textContent = ABOUT.tagline;
  $("#hero-links").innerHTML = `<a class="btn primary" href="${esc(ABOUT.cv)}" download>Download CV</a>
    <a class="btn" href="#creative">See my creative work →</a>
    <a class="btn" href="mailto:${esc(ABOUT.email)}">Email me</a>
    ${ABOUT.links.map(([l, u]) => `<a class="btn" href="${esc(u)}" target="_blank" rel="noopener">${esc(l)} ↗</a>`).join("")}`;
  $("#projects").innerHTML = PROJECT_GROUPS.map(g => {
    const list = PROJECTS.filter(p => p.group === g);
    return `<section class="cat"><h2 class="display">${esc(g)}</h2><div class="grid" style="margin-top:12px">${list.map(projectCard).join("")}</div></section>`;
  }).join("");
  $("#about-bio").innerHTML = ABOUT.bio.map(p => `<p style="margin-top:0">${esc(p)}</p>`).join("");
  $("#about-facts").innerHTML = [["Location", ABOUT.location], ["Education", ABOUT.education], ["Languages", ABOUT.languages], ["Certifications", ABOUT.certifications, ABOUT.certificationsUrl], ["Interests", ABOUT.interests]]
    .filter(([, v]) => v).map(([k, v, url]) => `<div style="margin-bottom:12px"><div class="muted" style="font-size:.8em;text-transform:uppercase;letter-spacing:1px">${k}</div><div>${esc(v)}${url ? ` <a href="${esc(url)}" target="_blank" rel="noopener">View certificate ↗</a>` : ""}</div></div>`).join("")
    + `<a class="btn primary" href="${esc(ABOUT.cv)}" download>Download CV</a>`;
  $("#about-skills").innerHTML = Object.entries(ABOUT.skills).map(([k, v]) =>
    `<div class="panel" style="margin:0"><h3>${esc(k)}</h3><div class="tags">${v.map(s => `<span class="tag">${esc(s)}</span>`).join("")}</div></div>`).join("");
  $("#about-contact").innerHTML = `<p style="margin-top:0">For work or collaborations, email me at <a href="mailto:${esc(ABOUT.email)}">${esc(ABOUT.email)}</a>.</p>
    <div class="row">${ABOUT.links.map(([l, u]) => `<a class="btn" href="${esc(u)}" target="_blank" rel="noopener">${esc(l)} ↗</a>`).join("")}</div>`;
}
function projectCard(p) {
  return `<button class="card" data-project="${esc(p.id)}">
    <div class="thumb">${p.thumb ? `<img src="${esc(p.thumb)}" alt="" loading="lazy">` : `<span class="ph">${esc(p.name[0])}</span>`}</div>
    <div class="body"><div class="row" style="justify-content:space-between"><h3>${esc(p.name)}</h3><span class="status-pill ${p.status === "Finished" ? "" : "wip"}">${esc(p.status)}</span></div>
      <div class="type">${esc(p.type)}${p.year ? ` · ${esc(p.year)}` : ""}</div><div class="desc">${esc(p.desc)}</div>
      <div class="badges">${starBadge(p.id)}${(p.tags || []).slice(0, 4).map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div></div></button>`;
}
function openProject(id) {
  const p = PROJECTS.find(x => x.id === id); if (!p) return;
  drawerId = null;
  openDrawerHtml(`
    <div class="row"><span class="muted">${esc(p.group)}</span><span style="flex:1"></span><button class="btn small" data-act="close">✕ Close</button></div>
    <h2 class="display" style="font-size:2rem;margin-top:8px">${esc(p.name)}</h2>
    <div class="row"><span class="muted">${esc(p.type)}${p.year ? ` · ${esc(p.year)}` : ""}</span><span class="status-pill ${p.status === "Finished" ? "" : "wip"}">${esc(p.status)}</span></div>
    ${p.thumb ? `<div class="media"><img src="${esc(p.thumb)}" alt="${esc(p.name)}"></div>` : ""}
    <p class="lead" style="font-size:1.05rem">${esc(p.desc)}</p>
    ${p.highlights ? `<div class="panel"><h3>What it does</h3><ul class="highlights">${p.highlights.map(h => `<li>${esc(h)}</li>`).join("")}</ul></div>` : ""}
    ${p.gallery ? `<div class="gallery">${p.gallery.map(g => `<a href="${esc(g)}" target="_blank" rel="noopener"><img src="${esc(g)}" alt="" loading="lazy"></a>`).join("")}</div>` : ""}
    <div class="panel"><h3>${p.stack ? "Built with" : "Tags"}</h3><div class="row">${(p.stack || p.tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div></div>
    <div class="row">
      ${p.try ? `<a class="btn primary" href="${esc(p.try)}" data-act="close">${esc(p.tryLabel || "Try it")} →</a>` : ""}
      ${(p.links || []).map(([l, u]) => `<a class="btn ${p.try ? "" : "primary"}" href="${esc(u)}" target="_blank" rel="noopener">${esc(l)} ↗</a>`).join("")}
    </div>
    ${socialHtml(p.id)}`);
  if (socialOn()) fillSocial(p.id);
}
document.addEventListener("click", e => {
  const c = e.target.closest("[data-project]"); if (c) openProject(c.dataset.project);
});

/* ================= STARS + COMMENTS (public, stored in Supabase) =================
   Anyone can read. Signed-in people can star and comment, and delete their own
   comments; I (the owner) can delete any comment. Rules: supabase/social.sql */
const SOCIAL = { counts: {}, mine: new Set() };
const socialOn = () => !!Cloud.client;
async function loadStars() {
  if (!socialOn()) return;
  const { data, error } = await Cloud.client.from("stars").select("item_id,user_id");
  if (error) { console.warn(error); return; }
  SOCIAL.counts = {}; SOCIAL.mine = new Set();
  data.forEach(r => { SOCIAL.counts[r.item_id] = (SOCIAL.counts[r.item_id] || 0) + 1; if (Cloud.user && r.user_id === Cloud.user.id) SOCIAL.mine.add(r.item_id); });
  if ($("#page-creative").classList.contains("active")) renderCreative();
  if ($("#page-work").classList.contains("active")) renderPublic();
}
const starBadge = (id) => SOCIAL.counts[id] ? `<span class="badge star-count">★ ${SOCIAL.counts[id]}</span>` : "";
const socialHtml = (id) => socialOn() ? `<div class="panel social" data-social="${esc(id)}"><p class="muted" style="margin:0">Loading comments…</p></div>` : "";
async function fillSocial(id) {
  const box = document.querySelector(`.social[data-social="${CSS.escape(id)}"]`); if (!box) return;
  const { data: comments, error } = await Cloud.client.from("comments").select("id,user_id,name,body,created_at").eq("item_id", id).order("created_at");
  if (!document.body.contains(box)) return;
  const n = SOCIAL.counts[id] || 0, starred = SOCIAL.mine.has(id), me = Cloud.user;
  const when = (t) => new Date(t).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
  box.innerHTML = `
    <div class="row" style="justify-content:space-between;margin-bottom:12px">
      <h3 style="margin:0">Comments ${comments?.length ? `<span class="muted" style="font-weight:400">(${comments.length})</span>` : ""}</h3>
      <button class="btn ${starred ? "primary" : ""}" data-social-act="star" aria-pressed="${starred}" title="${me ? (starred ? "Remove your star" : "Star this") : "Sign in to star"}">${starred ? "★" : "☆"} ${n ? n : ""} ${starred ? "Starred" : "Star"}</button>
    </div>
    ${error ? `<p class="muted">Comments couldn't load right now.</p>` : ""}
    <ul class="comment-list">${(comments || []).map(c => `
      <li><div class="row" style="justify-content:space-between"><b>${esc(c.name)}</b><span class="muted" style="font-size:.8em">${when(c.created_at)}
        ${me && (c.user_id === me.id || Cloud.isOwner) ? `<button class="btn ghost small" data-social-act="del" data-cid="${esc(c.id)}">Delete</button>` : ""}</span></div>
        <div class="comment-body">${esc(c.body)}</div></li>`).join("") || `<li class="muted">No comments yet. Be the first!</li>`}</ul>
    ${me ? `<form class="comment-form" data-social-form>
        <input type="text" name="name" maxlength="40" required placeholder="Your name" value="${esc(localStorage.getItem("comment-name") || "")}" aria-label="Your name">
        <textarea name="body" maxlength="1000" required placeholder="Say something about this work…" aria-label="Comment"></textarea>
        <div class="row" style="justify-content:space-between"><span class="muted" style="font-size:.8em">Your name and comment are public.</span><button class="btn primary">Post</button></div>
      </form>`
      : `<div class="row"><button class="btn" data-social-act="signin">Sign in to star and comment</button><span class="muted" style="font-size:.85em">It's free: just an email link.</span></div>`}`;
}
document.getElementById("drawer").addEventListener("click", async e => {
  if (e.target.closest("[data-cview-drawer]")) { viewAsVisitor = false; closeDrawer(); renderCreative(); return; }
  const b = e.target.closest("[data-social-act]"); if (!b) return;
  const box = b.closest(".social"), id = box.dataset.social, act = b.dataset.socialAct;
  if (act === "signin" || (act === "star" && !Cloud.user)) { $("#account-btn").click(); return; }
  if (act === "star") {
    b.disabled = true;
    const q = SOCIAL.mine.has(id) ? Cloud.client.from("stars").delete().eq("item_id", id).eq("user_id", Cloud.user.id) : Cloud.client.from("stars").insert({ item_id: id });
    const { error } = await q; if (error) toast("Couldn't save your star. Try again.");
    await loadStars(); fillSocial(id);
  }
  if (act === "del" && confirm("Delete this comment?")) {
    const { error } = await Cloud.client.from("comments").delete().eq("id", b.dataset.cid);
    if (error) toast("Couldn't delete it."); fillSocial(id);
  }
});
document.getElementById("drawer").addEventListener("submit", async e => {
  const f = e.target.closest("[data-social-form]"); if (!f) return;
  e.preventDefault(); e.stopPropagation();
  const id = f.closest(".social").dataset.social, name = f.name.value.trim(), body = f.body.value.trim();
  if (!name || !body) return;
  localStorage.setItem("comment-name", name);
  f.querySelector("button").disabled = true;
  const { error } = await Cloud.client.from("comments").insert({ item_id: id, name, body });
  if (error) { toast("Couldn't post your comment. Try again."); f.querySelector("button").disabled = false; return; }
  toast("Comment posted"); fillSocial(id);
}, true);

/* ================= CREATIVE (public asset library) ================= */
let creativeCat = "all";
function assetCard(a) {
  if (a.locked) return `<button class="card locked-card" data-asset="${esc(a.id)}" aria-label="Work in progress, not public yet">
    <div class="thumb">${a.thumb ? `<img src="${esc(a.thumb)}" alt="" loading="lazy">` : ""}<span class="lock-big">🔒</span></div>
    <div class="body"><span class="status-pill wip" style="align-self:flex-start">In progress</span><div class="desc">Not public yet.</div></div></button>`;
  return `<button class="card" data-asset="${esc(a.id)}">
    <div class="thumb">${a.thumb ? `<img src="${esc(a.thumb)}" alt="" loading="lazy">` : `<span class="ph">${a.media?.type === "audio" ? "♪" : esc(a.name[0])}</span>`}${a.media ? `<span class="play">${a.media.type === "video" ? "▶ watch" : "♪ listen"}</span>` : ""}</div>
    <div class="body"><h3>${esc(a.name)}</h3><div class="type">${esc(a.type)}</div><div class="desc">${esc(a.desc)}</div>
      <div class="badges">${starBadge(a.id)}${a.private ? `<span class="badge flag">🔒 private</span>` : ""}${ownerCreative() ? ownerBadges(a.id) : ""}${(a.tags || []).slice(0, 3).map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div></div></button>`;
}
/* When I'm signed in as the owner, Creative shows my whole hub (public + private),
   unless I flip "View as visitor". Private items get a lock badge. */
let viewAsVisitor = false;
const PUBLIC_IDS = new Set(ASSETS.map(a => a.id));
const ownerCreative = () => Cloud.isOwner && S.catalog && !viewAsVisitor;
function creativeData() {
  if (!ownerCreative()) return { cats: ASSET_CATEGORIES, items: ASSETS };
  const pub = Object.fromEntries(ASSETS.map(a => [a.id, a]));
  const items = hubItems().map(i => ({ ...i, thumb: pub[i.id]?.thumb || thumbSrc(i), media: pub[i.id]?.media, private: !PUBLIC_IDS.has(i.id),
    gallery: i.gallery?.length ? i.gallery.map(g => ({ ...g, thumb: S.thumbUrls[g.thumb] })) : pub[i.id]?.gallery }));
  return { cats: S.catalog.categories, items };
}
function renderCreativeBar() {
  const bar = $("#c-owner");
  if (!Cloud.isOwner || !S.catalog) { bar.hidden = true; return; }
  const all = hubItems().length, pub = hubItems().filter(i => PUBLIC_IDS.has(i.id)).length;
  bar.hidden = false;
  bar.innerHTML = viewAsVisitor
    ? `<span>👀 Viewing as a visitor: <b>${pub}</b> public pieces.</span><button class="btn small" data-cview="owner">Show everything</button>`
    : `<span>🔓 Owner view: all <b>${all}</b> items. <span class="muted">${all - pub} are private 🔒 and only you see them.</span></span><button class="btn small" data-cview="visitor">View as visitor</button>`;
}
function renderCreative() {
  renderCreativeBar();
  const { cats, items: ALL } = creativeData();
  if (!cats.some(c => c.id === creativeCat)) creativeCat = "all";
  const q = $("#c-search").value.trim().toLowerCase();
  const list = ALL.filter(a => !q || !a.locked && [a.name, a.type, a.desc, ...(a.tags || [])].join(" ").toLowerCase().includes(q));
  const ASSET_CATEGORIES = cats; // shadow: the code below works for both views
  $("#c-chips").innerHTML = [["all", "Overview", list.length], ...ASSET_CATEGORIES.map(c => [c.id, c.name, list.filter(a => a.cat === c.id).length])]
    .map(([id, name, n]) => `<button class="side-item ${creativeCat === id ? "active" : ""}" data-ccat="${id}"><span class="ico">${ICONS[id] || "•"}</span>${esc(name)}<span class="n">${n}</span></button>`).join("");
  let html = "";
  if (creativeCat === "all" && !q) {
    $("#c-crumb").innerHTML = "";
    html = ASSET_CATEGORIES.map(c => {
      const items = list.filter(a => a.cat === c.id); if (!items.length) return "";
      return `<section class="shelf"><div class="shelf-head"><h2 class="display">${ICONS[c.id] || ""} ${esc(c.name)}</h2><span class="muted">${items.length}</span>
        <button class="btn small see" data-ccat="${c.id}">See all →</button></div>
        <div class="shelf-row">${items.slice(0, SHELF_SIZE).map(assetCard).join("")}${items.length > SHELF_SIZE ? `<button class="more-card" data-ccat="${c.id}">+${items.length - SHELF_SIZE} more →</button>` : ""}</div></section>`;
    }).join("");
  } else {
    const view = q ? "all" : creativeCat, cur = ASSET_CATEGORIES.find(c => c.id === view);
    $("#c-crumb").innerHTML = `${creativeCat !== "all" ? `<button class="btn small" data-ccat="all">← Overview</button>` : ""}<span class="muted">${q ? `${list.length} results` : ""}</span>`;
    html = ASSET_CATEGORIES.filter(c => view === "all" || c.id === view).map(c => {
      const items = list.filter(a => a.cat === c.id); if (!items.length) return "";
      return `<section class="cat"><h2 class="display">${ICONS[c.id] || ""} ${esc(c.name)}</h2><p class="muted">${esc(c.blurb || "")}</p><div class="grid">${items.map(assetCard).join("")}</div></section>`;
    }).join("");
    if (cur && !q) html = html || `<div class="empty">Nothing here yet.</div>`;
  }
  $("#c-sections").innerHTML = html || `<div class="empty">Nothing matches. Try another word.</div>`;
}
function openAsset(id) {
  const a = ASSETS.find(x => x.id === id); if (!a) return;
  if (a.locked) {
    drawerId = null;
    openDrawerHtml(`<div class="row"><span style="flex:1"></span><button class="btn small" data-act="close">✕ Close</button></div>
      ${a.thumb ? `<div class="media locked-media"><img src="${esc(a.thumb)}" alt=""><span class="lock-big">🔒</span></div>` : ""}
      <div class="empty" style="padding-top:8px"><span class="status-pill wip">In progress</span>
      <p class="muted">This piece isn't public yet. Only the owner can open it.</p>
      ${Cloud.isOwner ? `<button class="btn primary" data-cview-drawer>Show everything</button>` : ""}</div>`);
    return;
  }
  const cat = ASSET_CATEGORIES.find(c => c.id === a.cat);
  drawerId = null;
  openDrawerHtml(`
    <div class="row"><span class="muted">${esc(cat?.name || "")}</span><span style="flex:1"></span><button class="btn small" data-act="close">✕ Close</button></div>
    <h2 class="display" style="font-size:2rem;margin-top:8px">${esc(a.name)}</h2>
    <div class="muted">${esc(a.type)}</div>
    ${a.media?.type === "video" ? `<div class="media"><video controls playsinline preload="metadata" ${a.thumb ? `poster="${esc(a.thumb)}"` : ""} src="${esc(a.media.src)}"></video></div>`
      : a.thumb ? `<div class="media"><img src="${esc(a.thumb)}" alt="${esc(a.name)}"></div>` : ""}
    ${a.media?.type === "audio" ? `<audio controls preload="none" src="${esc(a.media.src)}" style="width:100%;margin:16px 0"></audio>` : ""}
    ${a.media ? `<p class="muted" style="font-size:.85em;margin:0">Short preview clip.</p>` : ""}
    <p class="lead" style="font-size:1.05rem">${esc(a.desc)}</p>
    <div class="row" style="margin-bottom:16px">${(a.tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div>
    ${galleryHtml(a.gallery, g => g.thumb, a.lockedThumbs)}
    ${socialHtml(a.id)}`);
  if (socialOn()) fillSocial(a.id);
}
/* every file inside a grouped card (e.g. all 31 animation documents), not just the cover */
function galleryHtml(list, src, lockedThumbs = []) {
  list = list || []; lockedThumbs = lockedThumbs || [];
  if (!list.length && !lockedThumbs.length) return "";
  const locks = lockedThumbs.map(t => `<figure><div class="lock-tile"><img src="${esc(t)}" alt="" loading="lazy"><span>🔒</span></div><figcaption>In progress</figcaption></figure>`).join("");
  return `<div class="panel"><h3>All ${list.length + lockedThumbs.length} files${lockedThumbs.length ? ` <span class="muted" style="font-weight:400">(${lockedThumbs.length} in progress)</span>` : ""}</h3><div class="kra-gallery">${list.map(g => { const u = src(g);
    return `<figure>${u ? `<a href="${esc(u)}" target="_blank" rel="noopener"><img src="${esc(u)}" alt="${esc(g.name)}" loading="lazy"></a>` : `<div class="ph-box">…</div>`}<figcaption>${esc(g.name)}${g.private ? " 🔒" : ""}</figcaption></figure>`; }).join("")}${locks}</div></div>`;
}
function ownerBadges(id) {
  const n = S.hub.notes[id], imp = openImprove(id), todos = S.todos.filter(t => t.item === id && !t.done).length;
  return [n?.rating ? `<span class="badge note">${"★".repeat(n.rating)}</span>` : "", n?.notes || n?.opinion ? `<span class="badge note">✎ notes</span>` : "",
    imp ? `<span class="badge note">${imp} to improve</span>` : "", todos ? `<span class="badge">${todos} to-do</span>` : ""].join("");
}
$("#page-creative").addEventListener("click", e => {
  const v = e.target.closest("[data-cview]"); if (v) { viewAsVisitor = v.dataset.cview === "visitor"; renderCreative(); return; }
  const c = e.target.closest("[data-asset]");
  if (c) return ownerCreative() ? openHubItem(c.dataset.asset) : openAsset(c.dataset.asset);
  const b = e.target.closest("[data-ccat]");
  if (b) { creativeCat = b.dataset.ccat; $("#c-search").value = ""; history.replaceState(null, "", "#creative" + (creativeCat === "all" ? "" : "/" + creativeCat)); renderCreative(); scrollTo({ top: 0, behavior: "smooth" }); }
});
$("#c-search").addEventListener("input", renderCreative);

/* ================= DRAWER ================= */
let drawerId = null;
function openDrawerHtml(html) {
  $("#drawer-inner").innerHTML = html;
  $("#drawer").classList.add("open"); $("#scrim").classList.add("open"); $("#drawer").scrollTop = 0;
}
function closeDrawer() {
  $("#drawer").classList.remove("open"); $("#scrim").classList.remove("open");
  $("#drawer").querySelectorAll("video,audio").forEach(m => m.pause());
  const wasHub = !!drawerId; drawerId = null; if (wasHub) renderHub();
  if ($("#page-creative").classList.contains("active")) renderCreative();
  if ($("#page-work").classList.contains("active")) renderPublic();
}
$("#scrim").addEventListener("click", closeDrawer);
addEventListener("keydown", e => { if (e.key === "Escape" && $("#drawer").classList.contains("open")) closeDrawer(); });

/* ================= ACCOUNT ================= */
function renderAccount() {
  const u = Cloud.user;
  $("#account-label").textContent = u ? (Cloud.isOwner ? "Me" : (u.email || "Account").split("@")[0]) : "Guest";
  $("#save-dot").className = "dot" + (u ? " cloud" : "");
  $("#nav-hub").hidden = !Cloud.isOwner;
  $("#nav-deadlines").hidden = !Cloud.isOwner;
  $("#nav-interview").hidden = !Cloud.isOwner;
  $("#nav-plan").hidden = !Cloud.isOwner;
}
Cloud.onStatus(s => { const d = $("#save-dot"); d.className = "dot " + (s === "saving" ? "saving" : s === "error" ? "error" : Cloud.user ? "cloud" : ""); if (s === "error") toast("A change didn't save. Check your connection."); });
$("#account-btn").addEventListener("click", () => {
  const u = Cloud.user, b = $("#account-body");
  if (!Cloud.configured) {
    b.innerHTML = `<h2 class="display" style="margin-bottom:12px">Saved in this browser</h2>
      <p class="muted">Your to-dos, health log and theme are saved in this browser on this device. Accounts aren't switched on for this site yet.</p>`;
  } else if (!u) {
    b.innerHTML = `<h2 class="display" style="margin-bottom:12px">Sign in</h2>
      <p class="muted" style="margin-top:0">Right now you're a guest: your to-dos and health log are saved in this browser only. Sign in to keep them in your account and use them on any device. What you saved as a guest moves into your account.</p>
      <form id="signin-form"><label class="field"><span>Email</span><input type="email" id="signin-email" required autocomplete="email" placeholder="you@example.com"></label>
      <button class="btn primary">Email me a sign-in link</button> <span class="muted" id="signin-status"></span></form>
      <form id="code-form" hidden style="margin-top:12px"><label class="field"><span>Or type the code from the email</span><input id="signin-code" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6,8}" maxlength="8" required placeholder="123456"></label>
      <button class="btn primary">Sign in with code</button> <span class="muted" id="code-status"></span></form>
      <p class="muted" style="font-size:.8em">No password. We email you a link and a code: click the link, or type the code here (use the code in the phone app). Your email is only used to sign you in.</p>`;
  } else {
    b.innerHTML = `<h2 class="display" style="margin-bottom:12px">${Cloud.isOwner ? "Signed in as the owner" : "Signed in"}</h2>
      <p>${esc(u.email || "")}</p><p class="muted">Your data is saved in your account. Only you can read it.</p>
      <div class="panel" style="margin:12px 0"><label class="row" style="gap:10px;align-items:flex-start;cursor:pointer">
        <input type="checkbox" id="reminder-opt" style="margin-top:4px">
        <span><b>Email me a morning reminder</b><br><span class="muted" style="font-size:.88em">At 8 AM your time: ${Cloud.isOwner ? "deadlines, " : ""}to-dos due soon or overdue, and a health tip from your tracker. Only about your own data. Untick to stop.</span></span></label>
        <span class="muted" id="reminder-status" style="font-size:.85em"></span></div>
      ${!(window.SITE_CONFIG || {}).ownerId ? `<div class="notice"><b>Site owner setup:</b> your user id is<br><span class="mono" id="my-id">${esc(u.id)}</span> <button class="btn small" id="copy-id">Copy</button><br>Paste it into <span class="mono">config.js</span> (ownerId) and into step 2 of <span class="mono">supabase/schema.sql</span>.</div>` : ""}
      <div class="row" style="margin-top:16px"><button class="btn" id="signout">Sign out</button></div>`;
  }
  $("#account-dialog").showModal();
  if (u && $("#reminder-opt")) Cloud.get("email-prefs", null).then(p => { $("#reminder-opt").checked = !!p?.reminders; });
});
// opt in/out of the morning email (read by the daily-reminders function on Supabase)
$("#account-dialog").addEventListener("change", async e => {
  if (e.target.id !== "reminder-opt") return;
  const on = e.target.checked, tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "America/Toronto";
  const prev = await Cloud.get("email-prefs", null) || {};
  Cloud.set("email-prefs", { ...prev, reminders: on, tz, changed: new Date().toISOString() });
  await Cloud.flushAll();
  $("#reminder-status").textContent = on ? `On: you'll get it around 8 AM (${tz}).` : "Off: no more reminder emails.";
});
$("#account-dialog").addEventListener("submit", async e => {
  if (e.target.id === "code-form") {
    e.preventDefault();
    const cs = $("#code-status"); cs.textContent = "Checking…";
    try { await Cloud.verifyCode($("#signin-email").value.trim(), $("#signin-code").value.trim()); $("#account-dialog").close(); toast("Signed in"); }
    catch (err) { cs.textContent = "That code didn't work. Check it, or send a new email."; }
    return;
  }
  if (e.target.id !== "signin-form") return;
  e.preventDefault();
  const st = $("#signin-status"); st.textContent = "Sending…";
  try { await Cloud.signIn($("#signin-email").value.trim()); st.textContent = "Check your inbox."; $("#code-form").hidden = false; $("#signin-code").focus(); }
  catch (err) { st.textContent = err.message || "Couldn't send the link. Try again in a minute."; }
});
$("#account-dialog").addEventListener("click", async e => {
  if (e.target.id === "signout") { await Cloud.signOut(); $("#account-dialog").close(); toast("Signed out"); }
  if (e.target.id === "copy-id") navigator.clipboard.writeText(Cloud.user.id).then(() => toast("User id copied"));
});
async function moveGuest() { if (Cloud.user) { const n = await Cloud.moveGuestData(); if (n) toast("Your guest data moved into your account"); } }
Cloud.onAuth(async () => {
  await moveGuest();
  await loadAll();
  const f = $("#health-frame"); if (f.src) f.contentWindow?.location.reload();
});

/* ================= EVENTS =================
   Owner: my Google Calendar events, copied into my private "calendar-events"
   row by a daily sync ({ synced, events: [{ title, start, end, allDay, location, link }] }).
   Everyone else: the most widely celebrated holidays of the next 12 months. */
const DAY = 864e5;
const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const nthWeekday = (y, m, wd, n) => { const d = new Date(y, m, 1); d.setDate(1 + (wd - d.getDay() + 7) % 7 + (n - 1) * 7); return d; };
function easter(y) { // Anonymous Gregorian algorithm
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3),
    h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  return new Date(y, Math.floor((h + l - 7 * m + 114) / 31) - 1, ((h + l - 7 * m + 114) % 31) + 1);
}
// moon- and lunisolar-calendar holidays (Islamic dates are approximate: they depend on the moon sighting)
const MOVING_HOLIDAYS = {
  2026: [["2026-02-17", "Lunar New Year"], ["2026-02-18", "Ramadan begins", 1], ["2026-03-20", "Eid al-Fitr", 1], ["2026-05-27", "Eid al-Adha", 1], ["2026-11-08", "Diwali"], ["2026-12-04", "Hanukkah begins (at sundown)"]],
  2027: [["2027-02-06", "Lunar New Year"], ["2027-02-08", "Ramadan begins", 1], ["2027-03-10", "Eid al-Fitr", 1], ["2027-05-16", "Eid al-Adha", 1], ["2027-10-29", "Diwali"], ["2027-12-24", "Hanukkah begins (at sundown)"]],
  2028: [["2028-01-26", "Lunar New Year"], ["2028-01-28", "Ramadan begins", 1], ["2028-02-26", "Eid al-Fitr", 1], ["2028-05-05", "Eid al-Adha", 1], ["2028-10-17", "Diwali"], ["2028-12-12", "Hanukkah begins (at sundown)"]],
};
function holidaysFor(y) {
  const e = easter(y), plus = (d, n) => new Date(d.getTime() + n * DAY);
  const victoria = new Date(y, 4, 24); victoria.setDate(24 - ((victoria.getDay() + 6) % 7)); // Monday on or before May 24
  const list = [
    [new Date(y, 0, 1), "New Year's Day"], [new Date(y, 1, 14), "Valentine's Day"], [new Date(y, 2, 17), "St. Patrick's Day"],
    [plus(e, -2), "Good Friday"], [e, "Easter"], [plus(e, 1), "Easter Monday"],
    [nthWeekday(y, 4, 0, 2), "Mother's Day"], [victoria, "Victoria Day / Journée nationale des patriotes"], [nthWeekday(y, 5, 0, 3), "Father's Day"],
    [new Date(y, 5, 24), "Fête nationale du Québec (Saint-Jean)"], [new Date(y, 6, 1), "Canada Day"], [nthWeekday(y, 8, 1, 1), "Labour Day"],
    [nthWeekday(y, 9, 1, 2), "Thanksgiving (Canada)"], [new Date(y, 9, 31), "Halloween"], [new Date(y, 10, 11), "Remembrance Day"],
    [new Date(y, 11, 24), "Christmas Eve"], [new Date(y, 11, 25), "Christmas"], [new Date(y, 11, 26), "Boxing Day"], [new Date(y, 11, 31), "New Year's Eve"],
  ].map(([d, title]) => ({ start: ymd(d), title, allDay: true }));
  (MOVING_HOLIDAYS[y] || []).forEach(([start, title, approx]) => list.push({ start, title, allDay: true, approx: !!approx }));
  return list;
}
function upcomingHolidays() {
  const today = ymd(new Date()), until = ymd(new Date(Date.now() + 365 * DAY)), y = new Date().getFullYear();
  return [...holidaysFor(y), ...holidaysFor(y + 1)].filter(h => h.start >= today && h.start <= until).sort((a, b) => a.start.localeCompare(b.start));
}
const evDate = (ev) => ev.allDay ? new Date(ev.start + "T00:00:00") : new Date(ev.start);
function eventRow(ev, kind) {
  const d = evDate(ev), loc = navigator.language || "en-CA";
  const when = ev.allDay ? "All day" : `${d.toLocaleTimeString(loc, { hour: "numeric", minute: "2-digit" })}${ev.end ? " – " + new Date(ev.end).toLocaleTimeString(loc, { hour: "numeric", minute: "2-digit" }) : ""}`;
  const soon = Math.ceil((new Date(ymd(d) + "T00:00:00") - new Date(ymd(new Date()) + "T00:00:00")) / DAY);
  const rel = soon === 0 ? "Today" : soon === 1 ? "Tomorrow" : `in ${soon} days`;
  return `<li class="ev-row ${kind}">
    <div class="ev-date"><b>${d.getDate()}</b><span>${d.toLocaleDateString(loc, { weekday: "short" })}</span></div>
    <div class="txt"><div class="ev-title">${esc(ev.title || "(no title)")}${ev.approx ? ` <span class="meta">(approx.)</span>` : ""}</div>
      <div class="meta">${when} · ${rel}${ev.location ? ` · ${isWeb(ev.location) ? `<a href="${esc(ev.location)}" target="_blank" rel="noopener">Join ↗</a>` : esc(ev.location)}` : ""}</div></div>
    ${ev.link ? `<a class="btn ghost small" href="${esc(ev.link)}" target="_blank" rel="noopener">Open ↗</a>` : ""}
  </li>`;
}
function monthGroups(list, kind) {
  const loc = navigator.language || "en-CA"; let html = "", cur = "";
  for (const ev of list) {
    const m = evDate(ev).toLocaleDateString(loc, { month: "long", year: "numeric" });
    if (m !== cur) { html += `${cur ? "</ul>" : ""}<h3 class="ev-month">${m}</h3><ul class="list">`; cur = m; }
    html += eventRow(ev, kind);
  }
  return html ? html + "</ul>" : "";
}
async function renderEvents() {
  const body = $("#events-body"), owner = Cloud.isOwner;
  $("#events-title").textContent = owner ? "Events & rendez-vous" : "Holidays & festivals";
  if (!owner) {
    $("#events-intro").textContent = "The most widely celebrated holidays and festivals of the next 12 months.";
    body.innerHTML = `<div class="panel">${monthGroups(upcomingHolidays(), "holiday")}</div>`;
    return;
  }
  const cal = S.calendar || { events: [] };
  const now = Date.now();
  // calendar events that are also one of my personal deadlines show on the Deadlines tab only
  const asDeadline = new Set((S.mydl?.items || []).map(x => x.calId).filter(Boolean));
  const mine = (cal.events || []).filter(ev => !asDeadline.has(ev.id)).filter(ev => (ev.end ? new Date(ev.allDay ? ev.end + "T00:00:00" : ev.end) : new Date(evDate(ev).getTime() + DAY)).getTime() > now)
    .sort((a, b) => evDate(a) - evDate(b));
  $("#events-intro").textContent = `Only you can see this. Everything coming up in your Google Calendar${cal.synced ? `, last synced ${new Date(cal.synced).toLocaleString(navigator.language || "en-CA", { dateStyle: "medium", timeStyle: "short" })}` : ""}.`;
  body.innerHTML = `<div class="toolbar"><a class="btn primary small" href="https://calendar.google.com/calendar/r/eventedit" target="_blank" rel="noopener">+ New event in Google Calendar</a>
      <a class="btn ghost small" href="https://calendar.google.com/calendar/r" target="_blank" rel="noopener">Open Google Calendar ↗</a></div>
    <div class="panel">${monthGroups(mine, "mine") || `<p class="muted">Nothing coming up.</p>`}</div>
    <details class="panel ev-holidays"><summary><h3 style="display:inline">Holidays & festivals</h3></summary>${monthGroups(upcomingHolidays(), "holiday")}</details>`;
}

/* ================= DEADLINES (owner only) =================
   My NPower Carrière Express assignments, copied from Blackboard into my private
   "npower-deadlines" row: { synced, items: [{ id, title, course, due (ISO), link, type }] }.
   Ticking one off is stored here too, in S.deadlines.done (ids).
   My own deadlines (not from Blackboard) live in a separate private row,
   "personal-deadlines": { items: [{ id: "my-…", title, due, done }] }, so the sync never wipes them. */
let dlFilter = "open";
const saveDeadlines = () => Cloud.set("npower-deadlines", S.deadlines);
const saveMyDeadlines = () => Cloud.set("personal-deadlines", S.mydl);
function renderDeadlines() {
  if (!Cloud.isOwner) return;
  const D = S.deadlines || { items: [] }; D.done ||= [];
  S.mydl ||= { items: [] };
  const items = [...D.items, ...S.mydl.items.map(x => ({ ...x, course: "Personal", mine: true }))];
  const loc = navigator.language || "en-CA", now = Date.now();
  $("#dl-intro").textContent = `Only you can see this. Your own deadlines plus assignments from NPower's Blackboard${D.synced ? ` (last synced ${new Date(D.synced).toLocaleString(loc, { dateStyle: "medium", timeStyle: "short" })})` : ""}.`;
  const isDone = (x) => x.mine ? !!x.done : D.done.includes(x.id);
  const counts = { open: items.filter(x => !isDone(x)).length, done: items.filter(isDone).length, all: items.length };
  $("#dl-filters").innerHTML = [["open", "To do"], ["done", "Done"], ["all", "All"]]
    .map(([k, l]) => `<button class="chip ${dlFilter === k ? "active" : ""}" data-dlf="${k}">${l}<span class="n">${counts[k]}</span></button>`).join("");
  const list = items.filter(x => dlFilter === "all" || (dlFilter === "done" ? isDone(x) : !isDone(x)))
    .sort((a, b) => (a.due || "9999").localeCompare(b.due || "9999"));
  const row = (x) => {
    const due = x.due ? new Date(x.due) : null, days = due ? Math.ceil((due - now) / DAY) : null;
    const late = due && due < now && !isDone(x);
    const when = !due ? "No due date" : `${due.toLocaleDateString(loc, { weekday: "short", month: "short", day: "numeric" })}, ${due.toLocaleTimeString(loc, { hour: "numeric", minute: "2-digit" })}`;
    const rel = !due ? "" : late ? `<span class="prio high">Late</span>` : days <= 0 ? `<span class="prio high">Due today</span>` : days === 1 ? `<span class="prio high">Tomorrow</span>` : days <= 3 ? `<span class="prio med">in ${days} days</span>` : `<span class="meta">in ${days} days</span>`;
    return `<li class="${isDone(x) ? "done" : ""}" data-dl="${esc(x.id)}">
      <input type="checkbox" ${isDone(x) ? "checked" : ""} data-dlact="toggle" aria-label="Done">
      <span class="txt"><span class="ev-title">${esc(x.title)}</span> ${rel}<br><span class="meta">${when}${x.course ? " · " + esc(x.course) : ""}${x.type ? " · " + esc(x.type) : ""}</span></span>
      ${x.link ? `<a class="btn ghost small" href="${esc(x.link)}" target="_blank" rel="noopener">Open ↗</a>` : ""}
      ${x.mine ? `<button class="btn ghost small" data-dlact="del" aria-label="Delete">✕</button>` : ""}
    </li>`;
  };
  const addForm = `<form id="dl-add" class="row" style="gap:8px;flex-wrap:wrap;margin-bottom:12px">
      <input id="dl-add-title" placeholder="Add my own deadline…" required style="flex:1;min-width:200px">
      <input id="dl-add-due" type="datetime-local" required>
      <button class="btn small" type="submit">Add</button></form>`;
  $("#dl-body").innerHTML = `${addForm}<div class="panel"><ul class="list">${list.map(row).join("") ||
    `<li class="muted" style="justify-content:center;padding:24px">${items.length ? "Nothing here." : "No deadlines yet."}</li>`}</ul></div>`;
}
$("#dl-filters").addEventListener("click", e => { const b = e.target.closest("[data-dlf]"); if (b) { dlFilter = b.dataset.dlf; renderDeadlines(); } });
$("#dl-body").addEventListener("submit", e => {
  if (e.target.id !== "dl-add") return; e.preventDefault();
  const title = $("#dl-add-title").value.trim(), due = $("#dl-add-due").value;
  if (!title || !due) return;
  S.mydl ||= { items: [] };
  S.mydl.items.push({ id: "my-" + Date.now().toString(36), title, due: new Date(due).toISOString(), done: false });
  saveMyDeadlines(); renderDeadlines();
});
$("#dl-body").addEventListener("click", e => {
  const el = e.target.closest("[data-dlact]"); if (!el) return;
  const id = el.closest("[data-dl]").dataset.dl;
  if (id.startsWith("my-")) {
    if (el.dataset.dlact === "del") { if (!confirm("Delete this deadline?")) return; S.mydl.items = S.mydl.items.filter(x => x.id !== id); }
    else { const it = S.mydl.items.find(x => x.id === id); if (it) it.done = el.checked; }
    saveMyDeadlines(); renderDeadlines(); return;
  }
  if (el.dataset.dlact !== "toggle" || !S.deadlines) return;
  const D = S.deadlines; D.done ||= [];
  D.done = el.checked ? [...new Set([...D.done, id])] : D.done.filter(x => x !== id);
  saveDeadlines(); renderDeadlines();
});

/* ================= INTERVIEW PRACTICE (owner only) =================
   Questions come from interview-data.js (loaded the first time I open the tab).
   My answers live in my private row "interview-practice":
     { answers: { [questionId]: [{ text, at, score }] (newest first, max 10) },
       drafts:  { [questionId]: "text I haven't evaluated yet" } }
   Scoring is done right here in the browser with a rubric (no AI, nothing sent
   anywhere): key points covered, structure (STAR / steps), length, specifics,
   and a few red flags. It's a coach, not a judge: use it to find gaps. */
let ivQid = null, ivCat = "all", ivFilter = "all", ivResult = null, ivTimer = null, ivStart = 0;
const saveIv = () => Cloud.set("interview-practice", S.iv);
function loadInterviewData() {
  if (window.INTERVIEW_QUESTIONS) return Promise.resolve();
  return loadInterviewData.p ||= new Promise((ok, fail) => {
    const sc = document.createElement("script"); sc.src = "interview-data.js"; sc.onload = ok; sc.onerror = fail; document.head.appendChild(sc);
  });
}
const ivNorm = (t) => String(t || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[’‘]/g, "'");
function ivHas(norm, kw) {
  const k = ivNorm(kw).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  // short keywords ("ad", "ip", "53") must be a whole word; longer ones can be a word start ("troubleshoot" → "troubleshooting")
  const short = kw.length <= 3;
  return new RegExp(`(^|[^a-z0-9])${k}${short ? "($|[^a-z0-9])" : ""}`).test(norm);
}
const ivCount = (norm, list) => list.reduce((n, w) => n + (ivHas(norm, w) ? 1 : 0), 0);

function ivEvaluate(q, text) {
  const norm = ivNorm(text), words = (text.trim().match(/\S+/g) || []).length;
  const fb = [];   // { kind: "good" | "fix", msg }
  // 1) key points: 6 pts
  const covered = q.points.map(p => p.kw.some(k => ivHas(norm, k)));
  const nCov = covered.filter(Boolean).length;
  const content = 6 * nCov / q.points.length;
  // 2) structure: 2 pts
  let structure = 0;
  if (q.type === "behavioral") {
    const sit = ivCount(norm, ["when i", "once", "one time", "last year", "at subtech", "during", "in my", "une fois", "quand j", "lorsque", "pendant", "chez subtech", "l'annee derniere", "a customer", "un client"]) > 0;
    const act = (norm.match(/(^|[^a-z])(i|j'ai|je)\s/g) || []).length >= 3;
    const res = ivCount(norm, ["result", "in the end", "finally", "so the", "as a result", "learned", "thanks to", "resultat", "finalement", "au final", "grace a", "j'ai appris", "satisf", "thanked", "remerci"]) > 0 || /\d/.test(norm);
    structure = (sit + act + res) * 2 / 3;
    fb.push(sit ? { kind: "good", msg: "You set the scene (Situation)." } : { kind: "fix", msg: "Start with the Situation: when, where, who. (\"At Subtech, a customer came in…\")" });
    fb.push(act ? { kind: "good", msg: "You said what YOU did (Action)." } : { kind: "fix", msg: "Say what you personally did, with \"I…\" sentences (Action)." });
    fb.push(res ? { kind: "good", msg: "You gave a Result." } : { kind: "fix", msg: "End with the Result: how it turned out, ideally a number, or what you learned." });
    const we = (norm.match(/(^|[^a-z])(we|on|nous)\s/g) || []).length, i = (norm.match(/(^|[^a-z])(i|je|j')\s?/g) || []).length;
    if (we > i) fb.push({ kind: "fix", msg: "You say \"we\" more than \"I\". Interviewers want YOUR part." });
  } else if (q.type === "technical") {
    const seq = ivCount(norm, ["first", "then", "next", "after that", "finally", "step", "start by", "d'abord", "ensuite", "puis", "apres", "enfin", "etape", "je commence"]) >= 2 || /(^|\n)\s*(\d+[.)]|-|•)/.test(text);
    const close = ivCount(norm, ["verify", "confirm", "document", "ticket", "escalat", "follow up", "verifi", "confirme", "documente", "suivi", "user"]) > 0;
    structure = (seq + close) * 1;
    fb.push(seq ? { kind: "good", msg: "Clear order of steps." } : { kind: "fix", msg: "Give your steps in order (first… then… finally…) so they hear a method." });
    fb.push(close ? { kind: "good", msg: "You close the loop (verify / document / escalate)." } : { kind: "fix", msg: "Finish with: verify it works for the user, document the ticket, escalate if needed." });
  } else {
    const ex = ivCount(norm, ["for example", "for instance", "when i", "at subtech", "in my", "par exemple", "quand j", "chez subtech", "dans mon", "like when"]) > 0;
    const them = ivCount(norm, ["you", "your", "this role", "this position", "the team", "vous", "votre", "ce poste", "l'equipe"]) > 0;
    structure = (ex + them) * 1;
    fb.push(ex ? { kind: "good", msg: "You backed it with an example." } : { kind: "fix", msg: "Add one short real example as proof." });
    fb.push(them ? { kind: "good", msg: "You tied it back to them / the role." } : { kind: "fix", msg: "Connect your answer to this company or role." });
  }
  // 3) length: 1.5 pts
  const [lo, hi] = q.type === "behavioral" ? [110, 300] : q.type === "technical" ? [60, 260] : [45, 220];
  let length = 1.5;
  if (words < lo * 0.4) { length = 0; fb.push({ kind: "fix", msg: `Very short (${words} words). Aim for ${lo}–${hi}.` }); }
  else if (words < lo) { length = 0.75; fb.push({ kind: "fix", msg: `A bit short (${words} words). Aim for ${lo}–${hi}.` }); }
  else if (words > hi * 1.5) { length = 0.5; fb.push({ kind: "fix", msg: `Too long (${words} words). Spoken, that's over ${Math.round(words / 140)} minutes. Cut to ${hi} words.` }); }
  else if (words > hi) { length = 1; fb.push({ kind: "fix", msg: `Slightly long (${words} words). Tighten it.` }); }
  // 4) specifics: 0.5 pt
  const specific = /\d/.test(text) || /\b(ipconfig|ping|nslookup|active directory|intune|entra|outlook|teams|servicenow|jira|powershell|windows|subtech|teccart|npower)\b/i.test(text);
  if (!specific) fb.push({ kind: "fix", msg: "Add something concrete: a number, a tool, a place." });
  // 5) red flags
  let pen = 0;
  const fillers = ivCount(norm, ["um", "uh", "like,", "basically", "kinda", "euh", "genre", "tse", "en fait,"]);
  if (fillers) { pen += 0.5; fb.push({ kind: "fix", msg: "Remove filler words (um, like, basically, euh, genre)." }); }
  if (ivCount(norm, ["hate", "stupid", "boring", "my old boss", "my last boss", "lazy", "deteste", "nul", "ennuyant", "mon ancien patron"])) { pen += 1; fb.push({ kind: "fix", msg: "Avoid negative words about people or past jobs." }); }
  if (q.id === "weakness" && ivCount(norm, ["perfectionist", "perfectionniste", "work too hard", "travaille trop", "care too much"])) { pen += 1; fb.push({ kind: "fix", msg: "\"Perfectionist\" sounds rehearsed. Use a real weakness + what you're doing about it." }); }
  if (ivCount(norm, ["i don't know", "je ne sais pas", "no idea", "aucune idee"]) && !ivCount(norm, ["find out", "check", "research", "verif", "chercher", "ask", "demander"])) { pen += 0.5; fb.push({ kind: "fix", msg: "If you don't know, say how you'd find out." }); }
  const score = Math.max(0, Math.min(10, Math.round((content + structure + length + (specific ? 0.5 : 0) - pen) * 2) / 2));
  const verdict = score >= 8 ? "Strong" : score >= 6 ? "Good" : score >= 4 ? "Needs work" : "Weak";
  return { score, verdict, words, covered, fb, parts: { content, structure, length } };
}

const ivBest = (id) => { const a = S.iv?.answers?.[id]; return a && a.length ? Math.max(...a.map(x => x.score)) : null; };
const ivScoreClass = (s) => s == null ? "" : s >= 8 ? "good" : s >= 6 ? "ok" : "low";
function ivPickNext(excludeId) {
  const Q = window.INTERVIEW_QUESTIONS.filter(q => q.id !== excludeId && (ivCat === "all" || q.cat === ivCat));
  const fresh = Q.filter(q => ivBest(q.id) == null);
  const pool = fresh.length ? fresh : Q.filter(q => ivBest(q.id) < 8).length ? Q.filter(q => ivBest(q.id) < 8) : Q;
  return pool[Math.floor(Math.random() * pool.length)];
}

async function renderInterview() {
  if (!Cloud.isOwner) return;
  const body = $("#iv-body");
  if (!window.INTERVIEW_QUESTIONS) {
    body.innerHTML = `<div class="panel muted">Loading questions…</div>`;
    try { await loadInterviewData(); } catch (e) { body.innerHTML = `<div class="panel">Couldn't load the questions. Refresh the page.</div>`; return; }
  }
  S.iv ||= { answers: {}, drafts: {} }; S.iv.answers ||= {}; S.iv.drafts ||= {};
  clearInterval(ivTimer);
  const q = ivQid && window.INTERVIEW_QUESTIONS.find(x => x.id === ivQid);
  q ? ivRenderQuestion(q) : ivRenderList();
}

/* "Ma présentation": my elevator pitch (strengths, proof, target role) pinned
   on top of the Interview tab. The text lives only in my private row
   (S.iv.pitch), never in this file. Light formatting: "## " title,
   "- " bullet, "> " quote, **bold**. */
let ivPitchEdit = false;
function ivFmt(text) {
  const inline = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
  let html = "", list = false;
  for (const raw of String(text || "").split(/\r?\n/)) {
    const l = raw.trim();
    if (l.startsWith("- ")) { if (!list) { html += `<ul style="margin:4px 0 8px">`; list = true; } html += `<li>${inline(l.slice(2))}</li>`; continue; }
    if (list) { html += "</ul>"; list = false; }
    if (!l) continue;
    if (l.startsWith("## ")) html += `<h3 style="margin:14px 0 4px">${inline(l.slice(3))}</h3>`;
    else if (l.startsWith("> ")) html += `<p class="notice" style="margin:6px 0"><i>${inline(l.slice(2))}</i></p>`;
    else html += `<p style="margin:4px 0">${inline(l)}</p>`;
  }
  return html + (list ? "</ul>" : "");
}
function ivPitchHtml() {
  const t = S.iv.pitch || "";
  if (ivPitchEdit || !t) return `<div class="panel"><h2 class="display" style="margin-top:0">🎤 Ma présentation</h2>
    <p class="muted" style="margin-top:0">Your pitch for every time you introduce yourself. Private. Format: "## " title, "- " bullet, "> " quote, **bold**.</p>
    <textarea id="iv-pitch" class="iv-text" style="min-height:320px">${esc(t)}</textarea>
    <div class="row" style="margin-top:10px"><button class="btn primary" data-ivact="pitch-save">Save</button>
      ${t ? `<button class="btn ghost" data-ivact="pitch-cancel">Cancel</button>` : ""}</div></div>`;
  return `<details class="panel" open><summary style="cursor:pointer"><b class="display" style="font-size:1.3rem">🎤 Ma présentation</b>
      <span class="muted"> · read it before every interview</span></summary>
    <div style="margin-top:8px">${ivFmt(t)}</div>
    <div class="row" style="margin-top:10px"><button class="btn small" data-ivact="pitch-edit">Edit</button>
      <button class="btn ghost small" data-ivact="pitch-copy">Copy text</button></div></details>`;
}

function ivRenderList() {
  const Q = window.INTERVIEW_QUESTIONS, C = window.INTERVIEW_CATS;
  const answered = Q.filter(q => ivBest(q.id) != null), bests = answered.map(q => ivBest(q.id));
  const avg = bests.length ? (bests.reduce((a, b) => a + b, 0) / bests.length).toFixed(1) : "–";
  const strong = bests.filter(b => b >= 8).length;
  const count = (c) => Q.filter(q => c === "all" || q.cat === c).length;
  const shown = Q.filter(q => (ivCat === "all" || q.cat === ivCat) &&
    (ivFilter === "all" || (ivFilter === "todo" ? ivBest(q.id) == null : ivFilter === "weak" ? ivBest(q.id) != null && ivBest(q.id) < 6 : ivBest(q.id) >= 8)));
  const row = (q) => { const b = ivBest(q.id), n = (S.iv.answers[q.id] || []).length;
    return `<li><span class="txt"><a href="#interview/${esc(q.id)}" class="ev-title">${esc(q.q)}</a><br>
      <span class="meta">${esc(C.find(c => c.id === q.cat)?.label || "")}${n ? ` · ${n} attempt${n > 1 ? "s" : ""}` : ""}${S.iv.drafts[q.id] ? " · draft saved" : ""}</span></span>
      ${b != null ? `<span class="iv-score ${ivScoreClass(b)}">${b}/10</span>` : `<span class="meta">not done</span>`}
      <a class="btn small" href="#interview/${esc(q.id)}">${n ? "Retry" : "Answer"}</a></li>`; };
  $("#iv-body").innerHTML = `${ivPitchHtml()}
    <div class="iv-stats">
      <div class="panel"><b>${answered.length}/${Q.length}</b><span class="muted">answered</span></div>
      <div class="panel"><b>${avg}</b><span class="muted">average best score</span></div>
      <div class="panel"><b>${strong}</b><span class="muted">strong (8+)</span></div>
      <div class="panel iv-go"><button class="btn primary" data-ivact="random">🎲 Random question</button><span class="muted">New ones first, then your weakest</span></div>
    </div>
    <div class="toolbar"><div class="chips" style="margin:0">${[["all", "All"], ...C.map(c => [c.id, c.label])].map(([id, l]) =>
      `<button class="chip ${ivCat === id ? "active" : ""}" data-ivcat="${id}">${esc(l)}<span class="n">${count(id)}</span></button>`).join("")}</div></div>
    <div class="toolbar"><div class="chips" style="margin:0">${[["all", "All"], ["todo", "Not answered"], ["weak", "Below 6"], ["strong", "Strong"]].map(([id, l]) =>
      `<button class="chip ${ivFilter === id ? "active" : ""}" data-ivf="${id}">${l}</button>`).join("")}</div></div>
    <div class="panel"><ul class="list">${shown.map(row).join("") || `<li class="muted" style="justify-content:center;padding:24px">Nothing here.</li>`}</ul></div>
    <p class="muted" style="font-size:.85em">Scores come from a checklist in your browser (key points, STAR or step-by-step structure, length, concrete details). Use them to find what's missing, then practise saying it out loud.</p>`;
}

function ivRenderQuestion(q) {
  const C = window.INTERVIEW_CATS, hist = S.iv.answers[q.id] || [];
  const draft = S.iv.drafts[q.id] ?? "";
  const r = ivResult && ivResult.id === q.id ? ivResult.r : null;
  const idx = window.INTERVIEW_QUESTIONS.indexOf(q);
  $("#iv-body").innerHTML = `
    <div class="row" style="justify-content:space-between;margin-bottom:12px">
      <a class="btn ghost small" href="#interview">← All questions</a>
      <span class="muted">${idx + 1} of ${window.INTERVIEW_QUESTIONS.length} · ${esc(C.find(c => c.id === q.cat)?.label || "")} · ${q.type === "behavioral" ? "answer with STAR" : q.type === "technical" ? "answer in steps" : "short and specific"}</span>
    </div>
    <div class="panel iv-q">
      <h2 class="display">${esc(q.q)}</h2>
      <p class="muted" style="margin:8px 0 0"><b>What they're checking:</b> ${esc(q.why)}</p>
    </div>
    <div class="panel">
      <label class="field" style="margin:0"><span>Your answer (English or French)</span>
        <textarea id="iv-text" class="iv-text" placeholder="Write it the way you'd say it out loud…">${esc(draft)}</textarea></label>
      <div class="muted mono" id="iv-meta" style="font-size:.8em;margin-top:6px">0 words</div>
      <div class="row" style="margin-top:12px">
        <button class="btn primary" data-ivact="eval">Evaluate & save</button>
        <button class="btn" data-ivact="tip">${r ? "Tip" : "Show tip"}</button>
        <span style="flex:1"></span>
        <button class="btn ghost small" data-ivact="next">Next question →</button>
      </div>
      <div id="iv-tip" class="notice" style="margin-top:12px" ${r ? "" : "hidden"}><b>How to build it:</b> ${esc(q.tip)}</div>
    </div>
    ${r ? `<div class="panel iv-result">
      <div class="row" style="align-items:center;gap:16px"><span class="iv-big ${ivScoreClass(r.score)}">${r.score}<small>/10</small></span>
        <div><b>${r.verdict}</b><br><span class="muted">${r.words} words · key points ${r.covered.filter(Boolean).length}/${q.points.length}</span></div></div>
      <h3 style="margin-top:16px">Key points</h3>
      <ul class="iv-check">${q.points.map((p, i) => `<li class="${r.covered[i] ? "yes" : "no"}">${r.covered[i] ? "✓" : "✗"} ${esc(p.label)}</li>`).join("")}</ul>
      <h3 style="margin-top:16px">Feedback</h3>
      <ul class="iv-check">${r.fb.map(f => `<li class="${f.kind === "good" ? "yes" : "no"}">${f.kind === "good" ? "✓" : "→"} ${esc(f.msg)}</li>`).join("")}</ul>
    </div>` : ""}
    ${hist.length ? `<div class="panel"><h3>Your saved answers</h3><ul class="list">${hist.map((h, i) => `<li style="align-items:flex-start">
      <span class="iv-score ${ivScoreClass(h.score)}">${h.score}/10</span>
      <span class="txt"><span class="meta">${new Date(h.at).toLocaleString(navigator.language || "en-CA", { dateStyle: "medium", timeStyle: "short" })}</span>
        <details><summary class="muted" style="cursor:pointer">${esc(h.text.slice(0, 90))}${h.text.length > 90 ? "…" : ""}</summary><p class="iv-saved">${esc(h.text)}</p></details></span>
      <button class="btn ghost small" data-ivact="load" data-i="${i}" title="Put this answer back in the box">Edit</button>
      <button class="btn ghost small" data-ivact="del" data-i="${i}" aria-label="Delete">✕</button></li>`).join("")}</ul></div>` : ""}`;
  const ta = $("#iv-text"), meta = $("#iv-meta");
  const upd = () => { const w = (ta.value.trim().match(/\S+/g) || []).length;
    const sec = ivStart ? Math.floor((Date.now() - ivStart) / 1000) : 0;
    meta.textContent = `${w} words · ~${Math.max(1, Math.round(w / 140 * 60))}s spoken · writing ${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`; };
  ivStart = 0; upd();
  ta.addEventListener("input", () => { if (!ivStart) { ivStart = Date.now(); ivTimer = setInterval(upd, 1000); } upd(); S.iv.drafts[q.id] = ta.value; saveIv(); });
}

$("#iv-body").addEventListener("click", e => {
  const cat = e.target.closest("[data-ivcat]"); if (cat) { ivCat = cat.dataset.ivcat; return ivRenderList(); }
  const f = e.target.closest("[data-ivf]"); if (f) { ivFilter = f.dataset.ivf; return ivRenderList(); }
  const b = e.target.closest("[data-ivact]"); if (!b) return;
  const act = b.dataset.ivact, q = ivQid && window.INTERVIEW_QUESTIONS.find(x => x.id === ivQid);
  if (act === "random" || act === "next") { ivResult = null; const n = ivPickNext(q?.id); if (n) location.hash = "interview/" + n.id; return; }
  if (act === "pitch-edit") { ivPitchEdit = true; ivRenderList(); $("#iv-pitch")?.focus(); return; }
  if (act === "pitch-cancel") { ivPitchEdit = false; return ivRenderList(); }
  if (act === "pitch-save") { S.iv.pitch = $("#iv-pitch").value.trim(); saveIv(); ivPitchEdit = false; toast("Pitch saved."); return ivRenderList(); }
  if (act === "pitch-copy") { navigator.clipboard?.writeText(S.iv.pitch || "").then(() => toast("Copied.")); return; }
  if (!q) return;
  if (act === "tip") { const t = $("#iv-tip"); t.hidden = !t.hidden; return; }
  if (act === "eval") {
    const text = $("#iv-text").value.trim();
    if (text.length < 10) { toast("Write your answer first."); return; }
    const r = ivEvaluate(q, text);
    S.iv.answers[q.id] = [{ text, at: new Date().toISOString(), score: r.score }, ...(S.iv.answers[q.id] || [])].slice(0, 10);
    S.iv.drafts[q.id] = text; saveIv();
    ivResult = { id: q.id, r }; ivRenderQuestion(q);
    $(".iv-result")?.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  const i = +b.dataset.i, h = (S.iv.answers[q.id] || [])[i]; if (!h) return;
  if (act === "load") { S.iv.drafts[q.id] = h.text; saveIv(); ivRenderQuestion(q); $("#iv-text").focus(); return; }
  if (act === "del") { if (!confirm("Delete this saved answer?")) return; S.iv.answers[q.id].splice(i, 1); saveIv(); ivRenderQuestion(q); }
});

/* ================= TODOS (everyone) ================= */
let todoFilter = "open";
const openSubs = new Set();
const ownerMode = () => Cloud.isOwner && S.catalog;
// the owner's three big categories (tasks without one show under "Other")
const TODO_CATS = [["job", "Job Search"], ["grunge", "Grunge Indie Game"], ["content", "Content Creation"]];
const catName = (c) => (TODO_CATS.find(([k]) => k === c) || [, "Other"])[1];
const catOptions = (blank) => `<option value="">${blank}</option>` + TODO_CATS.map(([k, n]) => `<option value="${k}">${n}</option>`).join("");
function groupOf(t) { return ownerMode() ? (t.item || "") : (t.list || ""); }
function groupName(g) { return ownerMode() ? (hubItem(g)?.name || "") : g; }
function groupOptions(blank) {
  if (ownerMode()) {
    return `<option value="">${blank}</option>` + S.catalog.categories.map(c => {
      const opts = hubItems().filter(i => i.cat === c.id).map(i => `<option value="${esc(i.id)}">${esc(i.name)}</option>`).join("");
      return opts ? `<optgroup label="${esc(c.name)}">${opts}</optgroup>` : "";
    }).join("");
  }
  const lists = [...new Set(S.todos.map(t => t.list).filter(Boolean))].sort();
  return `<option value="">${blank}</option>` + lists.map(l => `<option value="${esc(l)}">${esc(l)}</option>`).join("");
}
function renderTodos() {
  const owner = ownerMode();
  $("#todo-group-label").textContent = owner ? "Project (optional)" : "List (optional)";
  $("#todo-item").hidden = !owner; $("#todo-list-name").hidden = owner;
  $("#todo-cat-field").hidden = !owner; $("#todo-cat-filter").hidden = !owner;
  if (!$("#todo-cat").options.length) {
    $("#todo-cat").innerHTML = catOptions("No category");
    $("#todo-cat-filter").innerHTML = catOptions("All categories") + `<option value="other">Other</option>`;
  }
  const keepItem = $("#todo-item").value, keepF = $("#todo-proj-filter").value;
  $("#todo-item").innerHTML = groupOptions("No project"); $("#todo-item").value = keepItem;
  $("#todo-proj-filter").innerHTML = groupOptions(owner ? "All projects" : "All lists"); $("#todo-proj-filter").value = keepF;
  $("#todo-lists").innerHTML = [...new Set(S.todos.map(t => t.list).filter(Boolean))].map(l => `<option value="${esc(l)}">`).join("");
  const counts = { open: S.todos.filter(t => !t.done).length, done: S.todos.filter(t => t.done).length, all: S.todos.length };
  $("#todo-filters").innerHTML = [["open", "Open"], ["done", "Done"], ["all", "All"]]
    .map(([k, l]) => `<button class="chip ${todoFilter === k ? "active" : ""}" data-f="${k}">${l}<span class="n">${counts[k]}</span></button>`).join("");
  const order = { high: 0, med: 1, low: 2, "": 3 };
  const f = $("#todo-proj-filter").value;
  const list = S.todos
    .filter(t => todoFilter === "all" || (todoFilter === "done" ? t.done : !t.done))
    .filter(t => !f || groupOf(t) === f)
    .sort((a, b) => (a.done - b.done) || (order[a.prio || ""] - order[b.prio || ""]) || ((a.due || "9999") < (b.due || "9999") ? -1 : (a.due || "9999") > (b.due || "9999") ? 1 : 0) || b.created - a.created);
  const cf = $("#todo-cat-filter").value;
  const shown = owner && cf ? list.filter(t => (t.cat || "") === (cf === "other" ? "" : cf)) : list;
  let html = shown.map(t => rowHtml(t, "todo")).join("");
  if (owner && !cf) {  // one section per category, in a fixed order
    html = [...TODO_CATS.map(([k]) => k), ""].map(k => {
      const rows = shown.filter(t => (t.cat || "") === k); if (!rows.length) return "";
      return `<li class="cat-head"><h3>${catName(k)}</h3><span class="n">${rows.length}</span></li>` + rows.map(t => rowHtml(t, "todo")).join("");
    }).join("");
  }
  $("#todo-list").innerHTML = html ||
    `<li class="muted" style="justify-content:center;padding:24px">${S.todos.length ? "Nothing here." : "No tasks yet. Add your first one above."}</li>`;
}
// web addresses in a task become a short clickable "Open" link
const linkText = (s) => esc(s).replace(/https?:\/\/[^\s<]+/g, u => `<a href="${u}" target="_blank" rel="noopener">Open ↗</a>`);
function rowHtml(x, kind) {
  let meta = "";
  if (kind === "todo") {
    const g = groupOf(x);
    meta = [x.prio ? `<span class="prio ${x.prio}">${{ high: "High", med: "Medium", low: "Low" }[x.prio]}</span>` : "",
      x.due ? `<span class="meta">due ${esc(x.due)}</span>` : "",
      g && !drawerId ? (ownerMode() ? `<a class="meta" href="#hub" data-open-item="${esc(g)}">${esc(groupName(g))}</a>` : `<span class="meta">${esc(g)}</span>`) : ""].join(" ");
  }
  const subs = kind === "todo" ? (x.subs ||= []) : null;
  const subDone = subs ? subs.filter(s => s.done).length : 0;
  const open = subs && openSubs.has(x.id);
  return `<li class="${x.done ? "done" : ""}" data-kind="${kind}" data-id="${esc(x.id)}" ${kind === "sub" ? `data-parent="${esc(x.parent)}"` : ""}>
    <input type="checkbox" ${x.done ? "checked" : ""} data-act="toggle" aria-label="Done">
    <span class="txt">${linkText(x.text)} ${meta}</span>
    ${subs ? `<button class="btn small subs-btn ${subs.length && subDone === subs.length ? "all-done" : ""}" data-act="subs" aria-expanded="${open}">${open ? "▾" : "▸"} ${subs.length ? `${subDone}/${subs.length}` : "+ sub-tasks"}</button>` : ""}
    ${kind === "todo" && ownerMode() ? `<select class="cat-pick" aria-label="Category">${catOptions("Other").replace(`value="${x.cat || ""}"`, `value="${x.cat || ""}" selected`)}</select>` : ""}
    <button class="btn ghost small" data-act="edit">Edit</button>
    <button class="btn ghost small" data-act="del" aria-label="Delete">✕</button>
    ${open ? `<div class="subs">
      ${subs.length ? `<div class="sub-bar"><i style="width:${Math.round(subDone / subs.length * 100)}%"></i></div>` : ""}
      <ul class="list">${subs.map(s => rowHtml({ ...s, parent: x.id }, "sub")).join("")}</ul>
      <form class="row sub-form" data-parent="${esc(x.id)}" style="flex-wrap:nowrap"><input type="text" placeholder="Add a sub-task…" aria-label="New sub-task"><button class="btn small">Add</button></form>
    </div>` : ""}</li>`;
}
function rowList(li) {
  const k = li.dataset.kind;
  if (k === "imp") return noteOf(drawerId).improve;
  if (k === "sub") return S.todos.find(t => t.id === li.dataset.parent)?.subs || [];
  return S.todos;
}
function saveFor(li) { li.dataset.kind === "imp" ? saveHub() : saveTodos(); }
function handleRowAction(e, act, rerender) {
  const li = e.target.closest("li[data-id]"); if (!li) return;
  const list = rowList(li); const x = list.find(r => r.id === li.dataset.id); if (!x) return;
  if (act === "subs") { openSubs.has(x.id) ? openSubs.delete(x.id) : openSubs.add(x.id); rerender(); return; }
  if (act === "toggle") {
    x.done = e.target.checked;
    if (li.dataset.kind === "sub" && x.done && list.every(s => s.done)) { const p = S.todos.find(t => t.id === li.dataset.parent); if (p) p.done = true; }
    saveFor(li); rerender();
  }
  if (act === "del") { if (confirm(`Delete "${x.text}"?`)) { list.splice(list.indexOf(x), 1); saveFor(li); rerender(); } }
  if (act === "edit") {
    const span = li.querySelector(".txt");
    span.outerHTML = `<input type="text" class="edit-input" value="${esc(x.text)}" aria-label="Edit text">`;
    const inp = li.querySelector(".edit-input"); inp.focus(); inp.select();
    const btn = e.target.closest("button"); btn.textContent = "Save"; btn.dataset.act = "save-edit";
    const commit = () => { const v = inp.value.trim(); if (v) { x.text = v; saveFor(li); } rerender(); };
    inp.addEventListener("keydown", ev => { if (ev.key === "Enter") { ev.preventDefault(); commit(); } if (ev.key === "Escape") { ev.stopPropagation(); rerender(); } });
    btn.onclick = (ev) => { ev.stopPropagation(); commit(); };
  }
}
function addSub(e, rerender) {
  const f = e.target.closest(".sub-form"); if (!f) return false;
  e.preventDefault();
  const inp = f.querySelector("input"); const v = inp.value.trim();
  const t = S.todos.find(t => t.id === f.dataset.parent); if (!v || !t) return true;
  (t.subs ||= []).push({ id: uid(), text: v, done: false }); t.done = false; saveTodos(); rerender();
  document.querySelector(`.sub-form[data-parent="${t.id}"] input`)?.focus();
  return true;
}
$("#todo-form").addEventListener("submit", e => {
  e.preventDefault();
  const text = $("#todo-text").value.trim(); if (!text) return;
  const t = { id: uid(), text, done: false, prio: $("#todo-prio").value, due: $("#todo-due").value, created: Date.now(), subs: [] };
  if (ownerMode()) { t.item = $("#todo-item").value; t.cat = $("#todo-cat").value; } else t.list = $("#todo-list-name").value.trim();
  S.todos.unshift(t); saveTodos();
  $("#todo-text").value = ""; $("#todo-due").value = ""; renderTodos(); $("#todo-text").focus();
});
$("#todo-filters").addEventListener("click", e => { const b = e.target.closest("[data-f]"); if (b) { todoFilter = b.dataset.f; renderTodos(); } });
$("#todo-proj-filter").addEventListener("change", renderTodos);
$("#todo-cat-filter").addEventListener("change", renderTodos);
// move a task to another category from its row
$("#todo-list").addEventListener("change", e => {
  const sel = e.target.closest(".cat-pick"); if (!sel) return;
  const t = S.todos.find(x => x.id === sel.closest("li[data-id]").dataset.id); if (!t) return;
  t.cat = sel.value; saveTodos(); renderTodos();
});
$("#todo-clear").addEventListener("click", () => {
  const n = S.todos.filter(t => t.done).length; if (!n) return toast("No done tasks");
  if (confirm(`Delete ${n} done task${n > 1 ? "s" : ""}?`)) { S.todos = S.todos.filter(t => !t.done); saveTodos(); renderTodos(); }
});
$("#todo-list").addEventListener("submit", e => addSub(e, renderTodos));
$("#todo-list").addEventListener("click", e => {
  const open = e.target.closest("[data-open-item]"); if (open) { e.preventDefault(); location.hash = "hub"; openHubItem(open.dataset.openItem); return; }
  const act = e.target.closest("[data-act]")?.dataset.act; if (act) handleRowAction(e, act, renderTodos);
});

/* ================= HEALTH (iframe) ================= */
function loadHealthFrame() {
  const f = $("#health-frame"); if (!f.src) f.src = "health/";
}
setInterval(() => { // keep the iframe as tall as the tracker
  const f = $("#health-frame"); if (!f.src || !$("#page-health").classList.contains("active")) return;
  try { const h = f.contentDocument.documentElement.scrollHeight; if (h && Math.abs(f.offsetHeight - h) > 4) f.style.height = h + "px"; } catch (e) {}
}, 500);

/* ================= MY HUB (owner only) ================= */
let activeCat = "all";
const hubItems = () => [...(S.catalog?.items || []), ...S.hub.custom];
const hubItem = (id) => hubItems().find(i => i.id === id);
const noteOf = (id) => (S.hub.notes[id] ||= { notes: "", opinion: "", rating: 0, improve: [] });
const hasNotes = (id) => { const n = S.hub.notes[id]; return !!n && (n.notes || n.opinion || n.rating || n.improve?.length); };
const openImprove = (id) => (S.hub.notes[id]?.improve || []).filter(x => !x.done).length;
// the public site's image wins when it has one (e.g. the Blender portfolio renders), else my private upload
const publicAsset = (id) => ASSETS.find(a => a.id === id);
const thumbSrc = (i) => publicAsset(i.id)?.thumb || (i.thumb ? S.thumbUrls[i.thumb] : null);
const hubGallery = (i) => i.gallery?.length ? { list: i.gallery, src: g => S.thumbUrls[g.thumb] } : { list: publicAsset(i.id)?.gallery || [], src: g => g.thumb };
const ICONS = { all: "▦", game: "🎮", "3d": "🧊", art: "🎨", anim: "🎞", audio: "🎸", video: "📹", web: "💻", write: "✍" };
const SHELF_SIZE = 6;

async function loadThumbs() {
  const paths = [...new Set(hubItems().flatMap(i => [i.thumb, ...(i.gallery || []).map(g => g.thumb)]).filter(Boolean))];
  if (!paths.length || !Cloud.client) return;
  const full = paths.map(p => Cloud.user.id + "/" + p);
  const { data, error } = await Cloud.client.storage.from("hub").createSignedUrls(full, 60 * 60 * 6);
  if (error) { console.warn(error); return; }
  data.forEach((d, k) => { if (d.signedUrl) S.thumbUrls[paths[k]] = d.signedUrl; });
  if ($("#page-hub").classList.contains("active")) renderHub();
  if ($("#page-creative").classList.contains("active")) renderCreative();
}
function renderHub() {
  if (!Cloud.isOwner) return;
  const empty = !S.catalog;
  $("#hub-empty").hidden = !empty; $("#hub-main").hidden = empty;
  if (empty) return;
  const cats = S.catalog.categories;
  const items = hubItems();
  const q = $("#search").value.trim().toLowerCase();
  const nf = $("#filter-notes").value;
  const match = (i) => {
    if (q && ![i.name, i.type, i.desc, (i.path || "").split("/").pop(), ...(i.tags || [])].join(" ").toLowerCase().includes(q)) return false;
    if (nf === "notes" && !hasNotes(i.id)) return false;
    if (nf === "improve" && !openImprove(i.id)) return false;
    if (nf === "none" && hasNotes(i.id)) return false;
    return true;
  };
  const filtered = items.filter(match);
  $("#chips").innerHTML = [["all", "Overview", filtered.length], ...cats.map(c => [c.id, c.name, filtered.filter(i => i.cat === c.id).length])]
    .map(([id, name, n]) => `<button class="side-item ${activeCat === id ? "active" : ""}" data-cat="${id}"><span class="ico">${ICONS[id] || "•"}</span>${esc(name)}<span class="n">${n}</span></button>`).join("");
  const filtering = q || nf;
  let html = "";
  if (activeCat === "all" && !filtering) {
    $("#crumb").innerHTML = `<span class="muted">Pick a category on the left, or scroll the shelves. Each row scrolls sideways.</span>`;
    html = cats.map(c => {
      const list = filtered.filter(i => i.cat === c.id); if (!list.length) return "";
      return `<section class="shelf"><div class="shelf-head"><h2 class="display">${ICONS[c.id] || ""} ${esc(c.name)}</h2><span class="muted">${list.length} items</span>
        <button class="btn small see" data-cat="${c.id}">See all →</button></div>
        <div class="shelf-row">${list.slice(0, SHELF_SIZE).map(hubCard).join("")}${list.length > SHELF_SIZE ? `<button class="more-card" data-cat="${c.id}">+${list.length - SHELF_SIZE} more →</button>` : ""}</div></section>`;
    }).join("");
  } else {
    const view = q ? "all" : activeCat;
    const cur = cats.find(c => c.id === view);
    $("#crumb").innerHTML = `${activeCat !== "all" ? `<button class="btn small" data-cat="all">← Overview</button>` : ""}
      <span class="muted">${filtering ? `${filtered.filter(i => view === "all" || i.cat === view).length} results${cur ? " in " + esc(cur.name) : ""}` : ""}</span>`;
    html = cats.filter(c => view === "all" || c.id === view).map(c => {
      const list = filtered.filter(i => i.cat === c.id); if (!list.length) return "";
      return `<section class="cat"><h2 class="display">${ICONS[c.id] || ""} ${esc(c.name)}</h2><p class="muted">${esc(c.blurb || "")}</p><div class="grid">${list.map(hubCard).join("")}</div></section>`;
    }).join("");
  }
  $("#sections").innerHTML = html || `<div class="empty">Nothing matches. Try another search.</div>`;
}
function hubCard(i) {
  const n = S.hub.notes[i.id], imp = openImprove(i.id), src = thumbSrc(i);
  const todos = S.todos.filter(t => t.item === i.id && !t.done).length;
  return `<button class="card" data-open="${esc(i.id)}">
    <div class="thumb">${src ? `<img src="${esc(src)}" alt="" loading="lazy">` : `<span class="ph">${esc(i.name[0])}</span>`}</div>
    <div class="body"><h3>${esc(i.name)}</h3><div class="type">${esc(i.type)}</div><div class="desc">${esc(i.desc)}</div>
      <div class="badges">
        ${i.flag ? `<span class="badge flag">⚠ ${esc(i.flag.split(":")[0])}</span>` : ""}
        ${n?.rating ? `<span class="badge note">${"★".repeat(n.rating)}</span>` : ""}
        ${n?.notes || n?.opinion ? `<span class="badge note">✎ notes</span>` : ""}
        ${imp ? `<span class="badge note">${imp} to improve</span>` : ""}
        ${todos ? `<span class="badge">${todos} to-do</span>` : ""}
        ${(i.tags || []).slice(0, 2).map(t => `<span class="tag">${esc(t)}</span>`).join("")}
      </div></div></button>`;
}
function setCat(id) { activeCat = id; $("#search").value = ""; history.replaceState(null, "", "#hub" + (id === "all" ? "" : "/" + id)); renderHub(); scrollTo({ top: 0, behavior: "smooth" }); }
$("#page-hub").addEventListener("click", e => {
  const c = e.target.closest("[data-open]"); if (c) return openHubItem(c.dataset.open);
  const b = e.target.closest("[data-cat]"); if (b) setCat(b.dataset.cat);
});
$("#search").addEventListener("input", renderHub);
$("#filter-notes").addEventListener("change", renderHub);

function openHubItem(id) { drawerId = id; renderHubDrawer(); $("#drawer").classList.add("open"); $("#scrim").classList.add("open"); $("#drawer").scrollTop = 0; }
function renderHubDrawer() {
  const i = hubItem(drawerId); if (!i) return closeDrawer();
  const n = noteOf(i.id), cat = S.catalog.categories.find(c => c.id === i.cat);
  const linked = S.todos.filter(t => t.item === i.id);
  const custom = S.hub.custom.some(c => c.id === i.id), src = thumbSrc(i);
  $("#drawer-inner").innerHTML = `
    <div class="row"><span class="muted">${esc(cat?.name || "")}</span><span style="flex:1"></span>
      ${custom ? `<button class="btn small" data-act="edit-item">Edit</button><button class="btn small" data-act="del-item">Delete</button>` : ""}
      <button class="btn small" data-act="close">✕ Close</button></div>
    <h2 class="display" style="font-size:2rem;margin-top:8px">${esc(i.name)}</h2>
    <div class="muted">${esc(i.type)}</div>
    ${i.flag ? `<div class="flagline">⚠ ${esc(i.flag)}</div>` : ""}
    ${src ? `<div class="media"><img src="${esc(src)}" alt="Preview of ${esc(i.name)}"></div>` : ""}
    <p>${esc(i.desc)}</p>
    <div class="row" style="margin-bottom:16px">${(i.tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div>
    ${(({ list, src }) => galleryHtml(list, src))(hubGallery(i))}
    <div class="panel"><h3>${isWeb(i.path) ? "Link" : "File location (on my PC)"}</h3>
      <div class="pathbox"><span class="mono">${esc(winPath(i.path))}</span><button class="btn small" data-act="copy">Copy</button>
        ${isWeb(i.path) ? `<a class="btn small" href="${esc(i.path)}" target="_blank" rel="noopener">Open</a>` : ""}</div>
      ${(i.links || []).length ? `<div class="row" style="margin-top:12px">${i.links.map(([l, u]) => `<a class="btn small" href="${esc(u)}" target="_blank" rel="noopener">${esc(l)} ↗</a>`).join("")}</div>` : ""}</div>
    <div class="panel">
      <div class="row" style="margin-bottom:12px"><h3 style="margin:0">My notes</h3><span style="flex:1"></span><span class="saved" id="saved">Saved</span></div>
      <label class="field"><span>Rating</span><div class="stars">${[1, 2, 3, 4, 5].map(s => `<button type="button" data-star="${s}" class="${s <= n.rating ? "on" : ""}" aria-label="${s} stars">★</button>`).join("")}</div></label>
      <label class="field"><span>Notes</span><textarea data-note="notes" placeholder="What is it, how I made it, settings to remember…">${esc(n.notes)}</textarea></label>
      <label class="field" style="margin:0"><span>My opinion</span><textarea data-note="opinion" placeholder="What I think of it…">${esc(n.opinion)}</textarea></label></div>
    <div class="panel"><h3>Things to improve <span class="muted" style="font-weight:400">(${n.improve.filter(x => !x.done).length} open)</span></h3>
      <ul class="list">${n.improve.map(x => rowHtml(x, "imp")).join("") || `<li class="muted">Nothing yet.</li>`}</ul>
      <form class="row" id="imp-form" style="flex-wrap:nowrap"><input type="text" id="imp-text" placeholder="Add something to improve…"><button class="btn primary">Add</button></form></div>
    <div class="panel"><h3>Linked to-dos</h3>
      <ul class="list">${linked.map(t => rowHtml(t, "todo")).join("") || `<li class="muted">No to-dos linked to this yet.</li>`}</ul>
      <form class="row" id="drawer-todo-form" style="flex-wrap:nowrap"><input type="text" id="drawer-todo-text" placeholder="Add a to-do for this project…"><button class="btn">Add to-do</button></form></div>
    ${PUBLIC_IDS.has(i.id) || PROJECTS.some(p => p.id === i.id) ? socialHtml(i.id) : ""}`;
  if (socialOn() && (PUBLIC_IDS.has(i.id) || PROJECTS.some(p => p.id === i.id))) fillSocial(i.id);
}
function flashSaved() { const s = $("#saved"); if (!s) return; s.classList.add("show"); clearTimeout(flashSaved.t); flashSaved.t = setTimeout(() => s.classList.remove("show"), 900); }
const drawer = $("#drawer");
drawer.addEventListener("input", e => { const f = e.target.dataset.note; if (!f || !drawerId) return; noteOf(drawerId)[f] = e.target.value; saveHub(); flashSaved(); });
drawer.addEventListener("submit", e => {
  e.preventDefault();
  if (addSub(e, renderHubDrawer)) return;
  if (e.target.id === "imp-form") { const v = $("#imp-text").value.trim(); if (!v) return; noteOf(drawerId).improve.push({ id: uid(), text: v, done: false }); saveHub(); renderHubDrawer(); $("#imp-text").focus(); }
  else if (e.target.id === "drawer-todo-form") { const v = $("#drawer-todo-text").value.trim(); if (!v) return; S.todos.unshift({ id: uid(), text: v, done: false, item: drawerId, prio: "", due: "", created: Date.now(), subs: [] }); saveTodos(); renderHubDrawer(); toast("Added to your To-do page"); }
});
drawer.addEventListener("click", e => {
  const star = e.target.closest("[data-star]");
  if (star && drawerId) { const n = noteOf(drawerId); const v = +star.dataset.star; n.rating = n.rating === v ? 0 : v; saveHub(); renderHubDrawer(); return; }
  const act = e.target.closest("[data-act]")?.dataset.act; if (!act) return;
  if (act === "close") return closeDrawer();
  if (!drawerId) return;
  if (act === "copy") { navigator.clipboard.writeText(winPath(hubItem(drawerId).path)).then(() => toast("Copied")); return; }
  if (act === "edit-item") return openAddDialog(hubItem(drawerId));
  if (act === "del-item") { if (confirm("Delete this item? Its notes are deleted too.")) { S.hub.custom = S.hub.custom.filter(c => c.id !== drawerId); delete S.hub.notes[drawerId]; saveHub(); closeDrawer(); } return; }
  handleRowAction(e, act, renderHubDrawer);
});

let editing = null;
function openAddDialog(item) {
  editing = item || null; const f = $("#add-form");
  $("#add-cat").innerHTML = S.catalog.categories.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join("");
  $("#add-title").textContent = item ? "Edit item" : "Add item";
  f.name.value = item?.name || ""; f.cat.value = item?.cat || (activeCat !== "all" ? activeCat : S.catalog.categories[0].id);
  f.type.value = item?.type || ""; f.path.value = item ? winPath(item.path) : ""; f.desc.value = item?.desc || "";
  $("#add-dialog").showModal();
}
$("#btn-add").addEventListener("click", () => openAddDialog());
$("#add-dialog").addEventListener("close", () => {
  if ($("#add-dialog").returnValue !== "ok") return;
  const f = $("#add-form");
  const data = { name: f.name.value.trim(), cat: f.cat.value, type: f.type.value.trim() || "Item", path: f.path.value.trim().replace(/\\/g, "/").replace(/^"|"$/g, ""), desc: f.desc.value.trim(), tags: ["Added by me"] };
  if (!data.name) return;
  if (editing) Object.assign(S.hub.custom.find(c => c.id === editing.id), data); else S.hub.custom.push({ id: "custom-" + uid(), ...data });
  saveHub(); renderHub(); if (drawerId) renderHubDrawer(); toast(editing ? "Item updated" : "Item added");
});

/* ---- one-time import of my local hub (file stays on my PC, data goes to my private rows) ---- */
$("#btn-reimport").addEventListener("click", () => { $("#hub-empty").hidden = false; $("#hub-empty").scrollIntoView({ behavior: "smooth" }); });
$("#imp-go").addEventListener("click", async () => {
  const st = $("#imp-status"), main = $("#imp-main").files[0], bak = $("#imp-backup").files[0];
  if (!main) { st.textContent = "Pick hub-import.json first."; return; }
  try {
    const d = JSON.parse(await main.text());
    if (!d.categories || !d.items) throw new Error("That isn't hub-import.json.");
    const b = bak ? JSON.parse(await bak.text()) : null;
    st.textContent = "Uploading preview images…";
    const thumbs = Object.entries(d.thumbs || {});
    let done = 0;
    for (const [name, b64] of thumbs) {
      const bytes = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
      const { error } = await Cloud.client.storage.from("hub").upload(`${Cloud.user.id}/${name}`, new Blob([bytes], { type: "image/jpeg" }), { upsert: true });
      if (error) throw new Error("Image upload failed: " + error.message + " (did you run step 2 of schema.sql?)");
      st.textContent = `Uploading preview images… ${++done}/${thumbs.length}`;
    }
    st.textContent = "Saving your hub…";
    S.catalog = { categories: d.categories, items: d.items };
    Cloud.set("hub-catalog", S.catalog);
    S.hub = { notes: { ...(S.hub.notes || {}), ...(b?.notes || {}) }, custom: [...(S.hub.custom || []), ...(b?.custom || []).filter(c => !S.hub.custom.some(x => x.id === c.id))] };
    saveHub();
    // to-dos: keep what's here, add the backup's (or the starter list) without duplicates
    const incoming = (b?.todos?.length ? b.todos : d.todos || []);
    const have = new Set(S.todos.map(t => t.id));
    incoming.forEach(t => { if (!have.has(t.id)) S.todos.push({ subs: [], ...t }); });
    saveTodos();
    if (b?.theme && Object.keys(b.theme).length) { S.theme = b.theme; saveTheme(); applyTheme(); renderTheme(); }
    if (d.pantry) Cloud.set("pantry", d.pantry);
    await Cloud.flushAll();
    st.textContent = "Done!"; toast("Hub imported");
    await loadThumbs(); renderHub();
  } catch (err) { st.textContent = err.message || "Import failed."; }
});

/* ================= THEME (everyone) ================= */
const COLOR_TOKENS = [
  ["--color-bg", "Page background"], ["--color-surface", "Cards & panels"], ["--color-surface-2", "Inputs & hover"], ["--color-border", "Borders"],
  ["--color-text", "Main text"], ["--color-text-muted", "Secondary text"], ["--color-accent", "Accent (buttons)"], ["--color-accent-text", "Text on accent"],
  ["--color-accent-2", "Second accent"], ["--color-warning", "Warnings / stars"],
];
const FONTS = {
  "--font-display": ["Headings", [["Permanent Marker", '"Permanent Marker", "Segoe Print", cursive'], ["Bebas Neue", '"Bebas Neue", sans-serif'], ["Special Elite (typewriter)", '"Special Elite", monospace'], ["Caveat (handwritten)", '"Caveat", cursive'], ["Fraunces (serif)", '"Fraunces", serif'], ["Space Grotesk", '"Space Grotesk", sans-serif'], ["Inter", '"Inter", sans-serif']]],
  "--font-body": ["Body text", [["Space Grotesk", '"Space Grotesk", "Segoe UI", system-ui, sans-serif'], ["Inter", '"Inter", "Segoe UI", sans-serif'], ["Rubik", '"Rubik", sans-serif'], ["IBM Plex Mono", '"IBM Plex Mono", monospace'], ["Fraunces (serif)", '"Fraunces", serif'], ["System", 'system-ui, "Segoe UI", sans-serif']]],
  "--font-mono": ["File paths", [["IBM Plex Mono", '"IBM Plex Mono", Consolas, monospace'], ["Consolas", "Consolas, monospace"], ["Special Elite", '"Special Elite", monospace']]],
};
const SIZES = [
  ["--radius-card", "Card corners", 0, 28, "px"], ["--radius-button", "Button corners", 0, 24, "px"], ["--radius-pill", "Tag corners", 0, 999, "px"],
  ["--space-unit", "Spacing unit", 4, 14, "px"], ["--card-min-width", "Card width", 170, 380, "px"], ["--font-size-base", "Text size", 12, 20, "px"], ["--border-width", "Border thickness", 0, 4, "px"],
];
const PRESETS = {
  "Grunge zine (default)": {},
  "Clean light": { "--color-bg": "#f6f4ef", "--color-surface": "#ffffff", "--color-surface-2": "#efece5", "--color-border": "#dcd6ca", "--color-text": "#1c1a17", "--color-text-muted": "#6c665c", "--color-accent": "#d1492a", "--color-accent-text": "#ffffff", "--color-accent-2": "#2f8a5b", "--color-warning": "#b07a10", "--font-display": '"Fraunces", serif', "--font-body": '"Inter", "Segoe UI", sans-serif' },
  "VHS night": { "--color-bg": "#0d0f1a", "--color-surface": "#161a2b", "--color-surface-2": "#1f2440", "--color-border": "#2c3358", "--color-text": "#e8ecff", "--color-text-muted": "#8f97c4", "--color-accent": "#ff3d81", "--color-accent-text": "#0d0f1a", "--color-accent-2": "#34e0d1", "--color-warning": "#ffd23f", "--font-display": '"Bebas Neue", sans-serif' },
  "Sketchbook": { "--color-bg": "#efe7d6", "--color-surface": "#f8f2e4", "--color-surface-2": "#e9dfc9", "--color-border": "#c9bb9c", "--color-text": "#2a2520", "--color-text-muted": "#75695a", "--color-accent": "#3b5bdb", "--color-accent-text": "#ffffff", "--color-accent-2": "#2b8a3e", "--color-warning": "#c2410c", "--font-display": '"Caveat", cursive', "--font-body": '"Rubik", sans-serif', "--radius-card": "2px", "--radius-button": "2px" },
};
const fileDefaults = {};
function readDefaults() { const cs = getComputedStyle(document.documentElement); [...COLOR_TOKENS.map(t => t[0]), ...Object.keys(FONTS), ...SIZES.map(s => s[0])].forEach(k => fileDefaults[k] = cs.getPropertyValue(k).trim()); }
function applyTheme() { const r = document.documentElement; Object.keys(fileDefaults).forEach(k => r.style.removeProperty(k)); Object.entries(S.theme || {}).forEach(([k, v]) => r.style.setProperty(k, v)); }
const tok = (k) => S.theme[k] ?? fileDefaults[k];
function toHex(c) { const d = document.createElement("canvas").getContext("2d"); d.fillStyle = c; return d.fillStyle.startsWith("#") ? d.fillStyle : "#000000"; }
function renderTheme() {
  $("#presets").innerHTML = Object.entries(PRESETS).map(([name, p]) => { const v = (k) => p[k] || fileDefaults[k];
    return `<button class="preset" data-preset="${esc(name)}"><i style="background:${v("--color-bg")}"></i><i style="background:${v("--color-accent")}"></i><i style="background:${v("--color-accent-2")}"></i><span>${esc(name)}</span></button>`; }).join("");
  $("#theme-colors").innerHTML = COLOR_TOKENS.map(([k, l]) => `<label class="swatch"><input type="color" data-tok="${k}" value="${toHex(tok(k))}"><span><div>${l}</div><div class="mono">${k}</div></span></label>`).join("");
  $("#theme-fonts").innerHTML = Object.entries(FONTS).map(([k, [l, opts]]) => { const cur = tok(k); const known = opts.some(o => o[1] === cur);
    return `<label class="field"><span>${l}</span><select data-tok="${k}">${known ? "" : `<option value="${esc(cur)}">Default</option>`}${opts.map(([n, v]) => `<option value="${esc(v)}" ${v === cur ? "selected" : ""}>${n}</option>`).join("")}</select></label>`; }).join("");
  $("#theme-sizes").innerHTML = SIZES.map(([k, l, min, max, u]) => { const v = parseFloat(tok(k)) || 0;
    return `<label class="field"><span>${l}: <b data-out="${k}">${v}${u}</b></span><input type="range" min="${min}" max="${max}" step="1" value="${Math.min(v, max)}" data-tok="${k}" data-unit="${u}"></label>`; }).join("");
}
$("#page-theme").addEventListener("input", e => { const k = e.target.dataset.tok; if (!k) return; const v = e.target.value + (e.target.dataset.unit || ""); S.theme[k] = v; document.documentElement.style.setProperty(k, v); saveTheme(); const o = document.querySelector(`[data-out="${k}"]`); if (o) o.textContent = v; });
$("#page-theme").addEventListener("click", e => { const p = e.target.closest("[data-preset]"); if (p) { S.theme = { ...PRESETS[p.dataset.preset] }; saveTheme(); applyTheme(); renderTheme(); toast("Preset applied"); } });
$("#theme-reset").addEventListener("click", () => { if (confirm("Reset the theme to the default?")) { S.theme = {}; saveTheme(); applyTheme(); renderTheme(); } });
$("#theme-copy").addEventListener("click", () => navigator.clipboard.writeText(":root {\n" + Object.keys(fileDefaults).map(k => `  ${k}: ${tok(k)};`).join("\n") + "\n}\n").then(() => toast("Theme CSS copied")));

/* ================= START ================= */
readDefaults(); renderPublic(); route();
Cloud.ready.then(moveGuest).then(loadAll);
