/* ==========================================================================
   Masar — Supabase connection (optional)
   --------------------------------------------------------------------------
   Leave this file empty (url: '') and the site runs exactly as before:
   progress stays in this browser only, no account, no network calls.

   Fill it in and a visitor can optionally sign in, and their progress is
   mirrored to their own row in the `progress` table, so it follows them
   between devices.

   Only the PUBLISHABLE (anon) key belongs here. It is designed to be public:
   it grants nothing on its own, because every row in `progress` is pinned to
   the signed-in user by row level security (see supabase/schema.sql).
   Never put the secret / service_role key in this file, or anywhere the
   browser can read it.
   ========================================================================== */

window.MASAR_SUPABASE = {
  url: 'https://dyjwcurbjpqnrzecglmg.supabase.co',
  anonKey: 'sb_publishable_TMgyYfPUi-vZ7d2tCu-JHg_kM7lvmKT'
};
