-- =====================================================================
-- Morning reminder emails: run the daily-reminders function every hour.
-- The function itself only emails people when it's 8 AM where they are,
-- once a day, and only if they ticked "Email me a morning reminder".
--
-- Run once in Supabase: SQL Editor > New query > paste > Run,
-- AFTER you replaced PASTE-YOUR-CRON-SECRET-HERE below with the same
-- random text you saved as the CRON_SECRET secret of the function.
-- (Don't commit the real secret to GitHub: paste it only in the SQL editor.)
-- =====================================================================

create extension if not exists pg_cron;
create extension if not exists pg_net;

-- keep the secret in the Vault, not in the job text
select vault.create_secret('PASTE-YOUR-CRON-SECRET-HERE', 'reminders_cron_secret')
where not exists (select 1 from vault.secrets where name = 'reminders_cron_secret');

-- every hour, on the hour (re-running this file just replaces the job)
select cron.schedule(
  'daily-reminders-hourly',
  '0 * * * *',
  $$
  select net.http_post(
    url     := 'https://rkxaukaolfrrporuzvwd.supabase.co/functions/v1/daily-reminders',
    headers := jsonb_build_object(
      'content-type', 'application/json',
      'x-cron-secret', (select decrypted_secret from vault.decrypted_secrets where name = 'reminders_cron_secret')
    ),
    body    := '{}'::jsonb,
    timeout_milliseconds := 30000
  );
  $$
);

-- To check it ran:  select * from cron.job_run_details order by start_time desc limit 5;
-- To see replies:   select status_code, content from net._http_response order by created desc limit 5;
-- To stop it:       select cron.unschedule('daily-reminders-hourly');
