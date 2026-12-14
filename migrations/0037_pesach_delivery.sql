-- One Pesach deadline, with a separate delivery choice and calculated fee per order.
-- Existing orders and pickup orders have no Pesach delivery charge.
ALTER TABLE orders ADD COLUMN IF NOT EXISTS pesach_delivery jsonb;
