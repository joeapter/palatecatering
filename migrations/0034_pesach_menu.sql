-- The Pesach 5787 (2027) takeout menu opens.
--
-- Every dish, size and price below is transcribed from the owner's Pesach prep
-- sheet as finalised on 13 December 2026 (77 dishes). Products are tagged
-- `pesach` and slugged `pes27-`, the way the other seasons carry theirs. No
-- images and no descriptions: the menu is set as text, like Rosh Hashanah's.
--
-- Pesach does not mix with the everyday menu (see `pesachMismatch` in
-- lib/storefront/menus.ts): checkout only accepts Pesach dishes for the Pesach
-- date, and Pesach dishes only for it.
--
-- Re-runnable: every insert checks for what it would create.

BEGIN;

CREATE TEMP TABLE pesach_menu (
  sort_order integer,
  category   text,
  title      text,
  size_order integer,
  label      text,
  price      numeric
) ON COMMIT DROP;

INSERT INTO pesach_menu VALUES
  -- DIPS & SALADS
  (101, 'Dips & Salads', 'Dill Dip',            1, '250 ml',   45), (101, 'Dips & Salads', 'Dill Dip',            2, '500 ml',   80), (101, 'Dips & Salads', 'Dill Dip',            3, '1 litre', 150),
  (102, 'Dips & Salads', 'Pesto',               1, '250 ml',   45), (102, 'Dips & Salads', 'Pesto',               2, '500 ml',   80), (102, 'Dips & Salads', 'Pesto',               3, '1 litre', 150),
  (103, 'Dips & Salads', 'Roasted Pepper Dip',  1, '250 ml',   45), (103, 'Dips & Salads', 'Roasted Pepper Dip',  2, '500 ml',   80), (103, 'Dips & Salads', 'Roasted Pepper Dip',  3, '1 litre', 150),
  (104, 'Dips & Salads', 'Garlic Leek Confit',  1, '250 ml',   45), (104, 'Dips & Salads', 'Garlic Leek Confit',  2, '500 ml',   80), (104, 'Dips & Salads', 'Garlic Leek Confit',  3, '1 litre', 150),
  (105, 'Dips & Salads', 'Onion Dip',           1, '250 ml',   45), (105, 'Dips & Salads', 'Onion Dip',           2, '500 ml',   80), (105, 'Dips & Salads', 'Onion Dip',           3, '1 litre', 150),
  (106, 'Dips & Salads', 'Pickled Vegetables',  1, '250 ml',   45), (106, 'Dips & Salads', 'Pickled Vegetables',  2, '500 ml',   80), (106, 'Dips & Salads', 'Pickled Vegetables',  3, '1 litre', 150),
  (107, 'Dips & Salads', 'Matbucha',            1, '250 ml',   45), (107, 'Dips & Salads', 'Matbucha',            2, '500 ml',   80), (107, 'Dips & Salads', 'Matbucha',            3, '1 litre', 150),
  (108, 'Dips & Salads', 'Beet Salad',          1, '250 ml',   45), (108, 'Dips & Salads', 'Beet Salad',          2, '500 ml',   80), (108, 'Dips & Salads', 'Beet Salad',          3, '1 litre', 150),

  -- FISH
  (201, 'Fish', 'Moroccan White Fish',    1, '6 pieces', 180),
  (202, 'Fish', 'Lemon Herb White Fish',  1, '6 pieces', 180),
  (203, 'Fish', 'Moroccan Salmon',        1, '6 pieces', 300),
  (204, 'Fish', 'Pickled Salmon',         1, '6 pieces', 300),
  (205, 'Fish', 'Lemon Pepper Salmon',    1, '6 pieces', 300),
  (206, 'Fish', 'Gefilte Fish',           1, '1 loaf',   160),

  -- SOUPS
  (301, 'Soups', 'Chicken Soup',          1, '1 litre',  80), (301, 'Soups', 'Chicken Soup',          2, '3 litres', 240),
  (302, 'Soups', 'Meat Soup',             1, '1 litre', 100), (302, 'Soups', 'Meat Soup',             2, '3 litres', 300),
  (303, 'Soups', 'Mushroom Onion Soup',   1, '1 litre',  80), (303, 'Soups', 'Mushroom Onion Soup',   2, '3 litres', 240),
  (304, 'Soups', 'Creamy Broccoli Soup',  1, '1 litre',  80), (304, 'Soups', 'Creamy Broccoli Soup',  2, '3 litres', 240),
  (305, 'Soups', 'Orange Soup',           1, '1 litre',  80), (305, 'Soups', 'Orange Soup',           2, '3 litres', 240),
  (306, 'Soups', 'Vegetable Soup',        1, '1 litre',  80), (306, 'Soups', 'Vegetable Soup',        2, '3 litres', 240),

  -- APPETIZERS
  (401, 'Appetizers', 'Sautéed Liver & Onions', 1, '250 ml', 105),
  (402, 'Appetizers', 'Chopped Liver',          1, '250 ml',  95),

  -- CHICKEN
  (501, 'Chicken', 'Grilled Chicken (White Meat)',                     1, '6 pieces',      320),
  (502, 'Chicken', 'Stuffed Chicken Marbella',                         1, '6 pieces',      380),
  (503, 'Chicken', 'Grilled Chicken Capons',                           1, '6 pieces',      350),
  (504, 'Chicken', 'Capons Stuffed with Mashed Potatoes & Pastrami',   1, '6 pieces',      380),
  (505, 'Chicken', 'Chicken Marsala',                                  1, '6 pieces',      320),
  (506, 'Chicken', 'Onion Chicken (on the bone)',                      1, '6 pieces',      320),
  (507, 'Chicken', 'Lemon Herb Chicken',                               1, '6 pieces',      320),
  (508, 'Chicken', 'Roasted Garlic Chicken (on the bone)',             1, '6 pieces',      320),
  (509, 'Chicken', 'Honey Balsamic Glazed Spatchcock',                 1, 'Whole chicken', 180),
  (510, 'Chicken', 'Hot Honey Poppers',                                1, 'Half pan',      190), (510, 'Chicken', 'Hot Honey Poppers', 2, 'Full pan', 380),
  (511, 'Chicken', 'Schnitzelonim',                                    1, 'Half pan',      175), (511, 'Chicken', 'Schnitzelonim',     2, 'Full pan', 350),
  (512, 'Chicken', 'Spatchcock Chicken',                               1, 'Whole chicken', 180),

  -- MEAT
  (601, 'Meat', 'Beef Stir-Fry with Peppers & Broccoli', 1, 'Half pan', 240), (601, 'Meat', 'Beef Stir-Fry with Peppers & Broccoli', 2, 'Full pan', 480),
  (602, 'Meat', 'Sweet & Sour Meatballs',                1, '1 litre',  220),
  (603, 'Meat', 'Leek Meatballs (fried)',                1, '1 litre',  220),
  (604, 'Meat', 'Corned Beef',                           1, 'Half pan', 248), (604, 'Meat', 'Corned Beef',                           2, 'Full pan', 495),
  (605, 'Meat', 'Pulled Beef',                           1, 'Half pan', 245), (605, 'Meat', 'Pulled Beef',                           2, 'Full pan', 490),
  (606, 'Meat', 'Saucy Brisket',                         1, 'Half pan', 248), (606, 'Meat', 'Saucy Brisket',                         2, 'Full pan', 495),
  (607, 'Meat', 'French Onion Roast',                    1, 'Half pan', 248), (607, 'Meat', 'French Onion Roast',                    2, 'Full pan', 495),
  (608, 'Meat', 'Balsamic Herb Roast',                   1, 'Half pan', 248), (608, 'Meat', 'Balsamic Herb Roast',                   2, 'Full pan', 495),
  (609, 'Meat', 'Shepherd''s Pie',                       1, 'Half pan', 220), (609, 'Meat', 'Shepherd''s Pie',                       2, 'Full pan', 440),
  (610, 'Meat', 'Yapchik',                               1, 'Half pan', 220), (610, 'Meat', 'Yapchik',                               2, 'Full pan', 440),
  (611, 'Meat', 'Sweet & Sour Tongue',                   1, 'Half pan', 260), (611, 'Meat', 'Sweet & Sour Tongue',                   2, 'Full pan', 520),

  -- SIDES
  (701, 'Sides', 'Garlic Sautéed Broccoli with Peppers & Onions', 1, 'Half pan', 120), (701, 'Sides', 'Garlic Sautéed Broccoli with Peppers & Onions', 2, 'Full pan', 240),
  (702, 'Sides', 'Roasted Squash Cubes',                          1, 'Half pan', 100), (702, 'Sides', 'Roasted Squash Cubes',                          2, 'Full pan', 200),
  (703, 'Sides', 'Sweet Potato Wedges',                           1, 'Half pan', 100), (703, 'Sides', 'Sweet Potato Wedges',                           2, 'Full pan', 200),
  (704, 'Sides', 'Cauliflower Popcorn',                           1, 'Half pan', 130), (704, 'Sides', 'Cauliflower Popcorn',                           2, 'Full pan', 260),
  (705, 'Sides', 'Grilled Vegetables',                            1, 'Half pan', 120), (705, 'Sides', 'Grilled Vegetables',                            2, 'Full pan', 240),
  (706, 'Sides', 'Mashed Potatoes',                               1, 'Half pan', 100), (706, 'Sides', 'Mashed Potatoes',                               2, 'Full pan', 200),
  (707, 'Sides', 'Roasted Baby Potatoes',                         1, 'Half pan', 100), (707, 'Sides', 'Roasted Baby Potatoes',                         2, 'Full pan', 200),
  (708, 'Sides', 'Zucchini in Tomato Sauce',                      1, 'Half pan', 130), (708, 'Sides', 'Zucchini in Tomato Sauce',                      2, 'Full pan', 260),
  (709, 'Sides', 'Potato & Caramelized Onion Soufflé',            1, 'English loaf', 120), (709, 'Sides', 'Potato & Caramelized Onion Soufflé', 2, 'Half pan', 120), (709, 'Sides', 'Potato & Caramelized Onion Soufflé', 3, 'Full pan', 240),
  (710, 'Sides', 'Honey Glazed Carrots',                          1, 'Half pan', 110),
  (711, 'Sides', 'Pastrami Latkes',                               1, '6 pieces', 130),

  -- KUGELS
  (801, 'Kugels', 'Apple Kugel',                                       1, 'English loaf', 120), (801, 'Kugels', 'Apple Kugel',                                       2, 'Half pan', 240), (801, 'Kugels', 'Apple Kugel',                                       3, '9×13 pan', 360),
  (802, 'Kugels', 'Potato Kugel',                                      1, 'English loaf',  90), (802, 'Kugels', 'Potato Kugel',                                      2, 'Half pan', 180), (802, 'Kugels', 'Potato Kugel',                                      3, '9×13 pan', 270),
  (803, 'Kugels', 'Broccoli Cauliflower Kugel',                        1, 'English loaf', 120), (803, 'Kugels', 'Broccoli Cauliflower Kugel',                        2, 'Half pan', 240), (803, 'Kugels', 'Broccoli Cauliflower Kugel',                        3, '9×13 pan', 360),
  (804, 'Kugels', 'Butternut Squash Soufflé',                          1, 'English loaf',  90), (804, 'Kugels', 'Butternut Squash Soufflé',                          2, 'Half pan', 180), (804, 'Kugels', 'Butternut Squash Soufflé',                          3, '9×13 pan', 270),
  (805, 'Kugels', 'Carrot Muffins',                                    1, '6 muffins',     95),
  (806, 'Kugels', 'Potato Mushroom Fried Onion Kugel',                 1, 'English loaf', 100), (806, 'Kugels', 'Potato Mushroom Fried Onion Kugel',                 2, 'Half pan', 180), (806, 'Kugels', 'Potato Mushroom Fried Onion Kugel',                 3, '9×13 pan', 340),
  (807, 'Kugels', 'Onion Kugel',                                       1, 'English loaf',  80), (807, 'Kugels', 'Onion Kugel',                                       2, 'Half pan', 160), (807, 'Kugels', 'Onion Kugel',                                       3, '9×13 pan', 320),
  (808, 'Kugels', 'Potato Vegetable Kugel (carrots, zucchini, onion)', 1, 'English loaf',  80), (808, 'Kugels', 'Potato Vegetable Kugel (carrots, zucchini, onion)', 2, 'Half pan', 160), (808, 'Kugels', 'Potato Vegetable Kugel (carrots, zucchini, onion)', 3, '9×13 pan', 320),

  -- COOKIES & CAKES
  (901, 'Cookies & Cakes', 'Chocolate Chip Cookies',               1, '24 cookies', 125),
  (902, 'Cookies & Cakes', 'Zebra Crinkle Cookies',                1, '24 cookies', 115),
  (903, 'Cookies & Cakes', 'Lemon Crinkle Cookies',                1, '24 cookies', 115),
  (904, 'Cookies & Cakes', 'Almond Drops',                         1, '24 cookies', 170),
  (905, 'Cookies & Cakes', 'Rocky Road Cookies',                   1, '24 cookies', 170),
  (906, 'Cookies & Cakes', 'Chocolate Cake',                       1, 'Half pan',   240),
  (907, 'Cookies & Cakes', 'Coconut Cake with Chocolate Shavings', 1, 'Half pan',   240),
  (908, 'Cookies & Cakes', 'Blondies',                             1, 'Half pan',   220),
  (909, 'Cookies & Cakes', 'Brownies',                             1, 'Half pan',   220),

  -- DESSERTS
  (1001, 'Desserts', 'Fruit Compote',       1, '500 g',    110),
  (1002, 'Desserts', 'Frozen Lemon Mousse', 1, '1 cup',     17),
  (1003, 'Desserts', 'Berry Crumble',       1, 'Half pan', 245),
  (1004, 'Desserts', 'Chocolate Soufflé',   1, '1 piece',   17);

-- One product per dish, carrying its first size as the headline price.
INSERT INTO products (category, title, description, price, sold_by, qty_label,
                      image_url, menu_tags, active, needs_price_review, slug, sort_order)
SELECT m.category, m.title, '', m.price, m.label, 'Order Qty',
       '', ARRAY['pesach']::text[], true, false,
       'pes27-' || trim(both '-' from lower(regexp_replace(
         translate(m.title, 'éÉ×', 'eEx'), '[^a-zA-Z0-9]+', '-', 'g'))),
       m.sort_order
FROM pesach_menu m
WHERE m.size_order = 1
  AND NOT EXISTS (
    SELECT 1 FROM products p
    WHERE p.menu_tags @> ARRAY['pesach']::text[] AND p.title = m.title
  );

-- Every size as a variant, so the cart always references one.
INSERT INTO product_variants (product_id, label, sold_by, price, unit_type, unit_label,
                              minimum_quantity, quantity_step, active, sort_order)
SELECT p.id, m.label, m.label, m.price, 'container', m.label, 1, 1, true, m.size_order
FROM pesach_menu m
JOIN products p ON p.title = m.title AND p.menu_tags @> ARRAY['pesach']::text[]
WHERE NOT EXISTS (
  SELECT 1 FROM product_variants v WHERE v.product_id = p.id AND v.label = m.label
);

-- One delivery, erev Pesach: Wednesday 21 April 2027. Orders close Sunday
-- 18 April at 23:59 Jerusalem time, which is 20:59 UTC while Israel is on
-- daylight time — the same way every other window in this table is stored.
INSERT INTO order_windows (name, slug, event_type, event_date, opens_at, cutoff_at, active)
VALUES ('Erev Pesach · Apr 21', 'pesach-2027', 'pesach', '2027-04-21', now(), '2027-04-18 20:59:00+00', true)
ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name, event_type = EXCLUDED.event_type, event_date = EXCLUDED.event_date,
  cutoff_at = EXCLUDED.cutoff_at, active = true;

-- Shabbos Chol Hamoed (Friday 23 April) is not cooked: the kitchen delivers
-- once, before Pesach, and offering the everyday menu that week would sell
-- chametz-menu food for Pesach. Weekday dates in Pesach are refused by the
-- custom-date endpoint for the same reason.
UPDATE order_windows SET active = false
WHERE event_type = 'shabbos' AND COALESCE(is_custom, false) = false
  AND event_date BETWEEN '2027-04-22' AND '2027-04-29';

-- Chanukah is over. The home page slide that led with it now leads with Pesach.
UPDATE hero_slides
SET eyebrow = 'Pesach',
    headline = 'Pesach, already cooked.',
    body = 'The Pesach takeout menu is open — fish, soups, chicken, brisket, kugels and desserts, delivered erev Pesach.',
    cta_label = 'See the Pesach menu',
    cta_href = '/holidays/pesach'
WHERE cta_href = '/holidays/chanukah';

COMMIT;
