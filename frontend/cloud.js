/* =====================================================================
   DATA LAYER used by every page (portfolio, to-do, health tracker).
   - Signed in  → saved in Supabase, in rows only that account can read.
   - Signed out → saved in this browser (localStorage, "guest:" keys).
   When someone signs in, anything they saved as a guest is moved into
   their account automatically.
   ===================================================================== */
(function () {
  const cfg = window.SITE_CONFIG || {};
  const configured = !!(cfg.supabaseUrl && cfg.supabaseAnonKey && window.supabase && window.supabase.createClient);
  const client = configured ? window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey) : null;
  const GUEST = "guest:";
  let user = null;
  const authListeners = [], statusListeners = [];
  const pending = {}, timers = {};

  function status(s) { statusListeners.forEach(f => { try { f(s); } catch (e) {} }); }
  function lsGet(key) { try { const v = localStorage.getItem(GUEST + key); return v == null ? undefined : JSON.parse(v); } catch (e) { return undefined; } }
  function lsSet(key, data) { try { localStorage.setItem(GUEST + key, JSON.stringify(data)); status("saved-local"); } catch (e) { status("error"); } }
  function lsKeys(prefix = "") {
    const out = [];
    try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith(GUEST + prefix)) out.push(k.slice(GUEST.length)); } } catch (e) {}
    return out;
  }

  async function flush(key) {
    const data = pending[key]; delete pending[key];
    const { error } = await client.from("user_data").upsert({ user_id: user.id, key, data, updated_at: new Date().toISOString() });
    status(error ? "error" : "saved-cloud");
    if (error) console.warn("Save failed", key, error);
  }

  const Cloud = {
    configured,
    client,
    get user() { return user; },
    get mode() { return user ? "cloud" : "local"; },
    get isOwner() { return !!user && !!cfg.ownerId && user.id === cfg.ownerId; },
    onAuth(fn) { authListeners.push(fn); },
    onStatus(fn) { statusListeners.push(fn); },

    async get(key, fallback = null) {
      if (!user) { const v = lsGet(key); return v === undefined ? fallback : v; }
      if (key in pending) return pending[key];
      const { data, error } = await client.from("user_data").select("data").eq("user_id", user.id).eq("key", key).maybeSingle();
      if (error) { console.warn(error); status("error"); return fallback; }
      return data ? data.data : fallback;
    },
    async getPrefix(prefix) {
      const out = {};
      if (!user) { lsKeys(prefix).forEach(k => out[k] = lsGet(k)); return out; }
      const { data, error } = await client.from("user_data").select("key,data").eq("user_id", user.id).like("key", prefix.replace(/[%_]/g, "\\$&") + "%");
      if (error) { console.warn(error); status("error"); return out; }
      data.forEach(r => out[r.key] = r.data);
      Object.keys(pending).filter(k => k.startsWith(prefix)).forEach(k => out[k] = pending[k]);
      return out;
    },
    /* writes are batched per key (0.6 s) so typing doesn't spam the database */
    set(key, data) {
      if (!user) return lsSet(key, data);
      pending[key] = data; status("saving");
      clearTimeout(timers[key]); timers[key] = setTimeout(() => flush(key), 600);
    },
    async del(key) {
      if (!user) { try { localStorage.removeItem(GUEST + key); } catch (e) {} return; }
      delete pending[key]; clearTimeout(timers[key]);
      await client.from("user_data").delete().eq("user_id", user.id).eq("key", key);
    },
    async flushAll() { await Promise.all(Object.keys(pending).map(k => { clearTimeout(timers[k]); return flush(k); })); },

    async signIn(email) {
      if (!client) throw new Error("Accounts aren't set up on this site yet.");
      const base = location.href.split("#")[0].replace(/health\/(index\.html)?$/, "");
      const { error } = await client.auth.signInWithOtp({ email, options: { emailRedirectTo: base } });
      if (error) throw error;
    },
    /* the same email also carries a short code: typing it signs you in right here,
       which is what the installed phone app needs (links open in the browser, not the app) */
    async verifyCode(email, code) {
      if (!client) throw new Error("Accounts aren't set up on this site yet.");
      const { error } = await client.auth.verifyOtp({ email, token: code, type: "email" });
      if (error) throw error;
    },
    async signOut() { if (client) { await Cloud.flushAll(); await client.auth.signOut(); } },

    /* copy guest data into the account the first time someone signs in */
    async moveGuestData() {
      if (!user) return 0;
      let moved = 0;
      for (const k of lsKeys()) {
        const { data } = await client.from("user_data").select("key").eq("user_id", user.id).eq("key", k).maybeSingle();
        if (data) continue; // the account already has its own copy: leave the guest copy alone
        const { error } = await client.from("user_data").insert({ user_id: user.id, key: k, data: lsGet(k) });
        if (!error) { moved++; try { localStorage.removeItem(GUEST + k); } catch (e) {} }
      }
      return moved;
    },
  };

  /* ready: resolves once we know whether someone is signed in */
  Cloud.ready = (async () => {
    if (!client) return;
    try {
      const { data } = await client.auth.getSession();
      user = data.session ? data.session.user : null;
    } catch (e) { console.warn(e); }
    client.auth.onAuthStateChange((_ev, session) => {
      const before = user && user.id; user = session ? session.user : null;
      if (before !== (user && user.id)) authListeners.forEach(f => { try { f(user); } catch (e) {} });
    });
  })();

  window.Cloud = Cloud;
})();
