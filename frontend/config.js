/* =====================================================================
   SITE CONFIG: fill these in after creating the free Supabase project
   (steps in SETUP.md at the root of the repo).

   Both values below are SAFE to be public: the anon key only lets people
   do what the database rules (supabase/schema.sql) allow, and those rules
   let every account read and write only its own rows.

   Leave them empty and the site still works: everything is then saved in
   each visitor's own browser, and there is no sign-in.
   ===================================================================== */
window.SITE_CONFIG = {
  supabaseUrl: "https://rkxaukaolfrrporuzvwd.supabase.co",           // Supabase > Project Settings > API > Project URL
  supabaseAnonKey: "sb_publishable_SCO88izSFJClt0tigQkLvg_nMhuxIws", // Supabase > Project Settings > API Keys > Publishable key
  ownerId: "073a43a6-f3e6-4def-a65d-f89cb1194b39", // your own user id: sign in once, open the account menu, copy it here
};
