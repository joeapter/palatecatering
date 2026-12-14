BEGIN;

UPDATE order_windows
SET name = 'Pesach · Deliveries from Apr 14',
    event_date = DATE '2027-04-14',
    cutoff_at = TIMESTAMP '2027-04-07 23:59' AT TIME ZONE 'Asia/Jerusalem'
WHERE slug = 'pesach-2027' AND event_type = 'pesach';

UPDATE hero_slides
SET body = replace(body, ', delivered erev Pesach.', '. Deliveries start 14 April. Later dates by arrangement.')
WHERE cta_href = '/holidays/pesach' AND body LIKE '%, delivered erev Pesach.';

COMMIT;
