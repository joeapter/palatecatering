-- Recipes that are not (yet) linked to a catalog item.
--
-- The owner collects recipes before they are on the menu — a salad seen on
-- Instagram, a dressing being tried out. Until now every recipe had to belong
-- to a product. Now product_id may be empty, in which case the recipe's own
-- name is its title; it can be linked to a dish later from the editor.
--
-- Also seeds the Poppyseed Honey Mustard Salad the owner sent (from
-- @erin.eats.mtl), unlinked.
--
-- Re-runnable: every step checks for what it would create.

BEGIN;

ALTER TABLE recipes ALTER COLUMN product_id DROP NOT NULL;

-- An unlinked recipe has nothing to be called but its name.
ALTER TABLE recipes DROP CONSTRAINT IF EXISTS recipes_named_or_linked;
ALTER TABLE recipes ADD CONSTRAINT recipes_named_or_linked
  CHECK (product_id IS NOT NULL OR coalesce(trim(name), '') <> '');

-- recipes_product_name_key treats every NULL product_id as different, so
-- unlinked recipes need their own guard against the same name twice.
CREATE UNIQUE INDEX IF NOT EXISTS recipes_unlinked_name_key
  ON recipes (lower(name)) WHERE product_id IS NULL;

WITH created AS (
  INSERT INTO recipes (product_id, name, base_quantity, base_unit, method, notes, updated_by)
  SELECT NULL, 'Poppyseed Honey Mustard Salad', 1, 'large bowl',
    E'1. Whisk together all dressing ingredients until smooth.\n2. Add salad ingredients to a large bowl.\n3. Toss everything together, drizzle with the dressing, and serve immediately.',
    'From @erin.eats.mtl (Instagram). Dress just before serving.',
    'admin'
  WHERE NOT EXISTS (
    SELECT 1 FROM recipes WHERE product_id IS NULL AND lower(name) = lower('Poppyseed Honey Mustard Salad')
  )
  RETURNING id
)
INSERT INTO recipe_ingredients (recipe_id, name, quantity, unit, note, sort_order)
SELECT created.id, i.name, i.quantity, i.unit, i.note, i.sort_order
FROM created
CROSS JOIN (VALUES
  -- Dressing
  ('Dijon mustard',           1::numeric,  'tbsp',  'Dressing · 1–2 tbsp, to taste',  0),
  ('Silan (date syrup)',      2,           'tbsp',  'Dressing',                       1),
  ('Garlic',                  1,           'clove', 'Dressing · minced',              2),
  ('Poppyseeds',              1,           'tbsp',  'Dressing',                       3),
  ('Olive oil',               3,           'tbsp',  'Dressing',                       4),
  ('Red wine vinegar',        1,           'tbsp',  'Dressing',                       5),
  ('Lemon juice',             0.5,         'lemon', 'Dressing · juice of',            6),
  ('Kosher salt',             0.5,         'tsp',   'Dressing',                       7),
  ('Black pepper',            NULL,        NULL,    'Dressing · a dash',              8),
  -- Salad
  ('Spring mix',              NULL,        NULL,    'Salad',                          9),
  ('Purple cabbage',          NULL,        NULL,    'Salad · grated',                10),
  ('Carrots',                 NULL,        NULL,    'Salad · grated',                11),
  ('Avocado',                 1,           NULL,    'Salad · diced',                 12),
  ('Cucumber',                NULL,        NULL,    'Salad · chopped',               13),
  ('Dried craisins',          NULL,        NULL,    'Salad',                         14),
  ('Pomegranate seeds',       NULL,        NULL,    'Salad',                         15)
) AS i(name, quantity, unit, note, sort_order);

COMMIT;
