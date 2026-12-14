-- Keep Shabbos Hagadol (16 April) and the Pesach menu on their own schedules.
-- Skip the next two Fridays and close any regular dates already saved that fortnight.
UPDATE order_windows SET active = false
WHERE event_type = 'shabbos' AND active = true
  AND event_date BETWEEN DATE '2027-04-18' AND DATE '2027-05-01';
