/*
  Gift card becomes a checkbox only: the customer asks for a blank gift card
  to be packed with the order and writes it by hand.

  - Add `orders.giftCard` (defaults to false).
  - Mark older orders that carried a gift card message as gift card orders.
*/
-- AlterTable
ALTER TABLE "orders" ADD COLUMN "giftCard" BOOLEAN NOT NULL DEFAULT false;

-- Backfill
UPDATE "orders" SET "giftCard" = true WHERE "giftMessage" IS NOT NULL;
