import { t, type UnwrapSchema } from "elysia";

export const OrderModel = {
  createBody: t.Object({
    items: t.Array(
      t.Object({
        variantId: t.String(),
        quantity: t.Integer({ minimum: 1 }),
      }),
      { minItems: 1 }
    ),
    shippingFirstName: t.String({ minLength: 1 }),
    shippingLastName: t.String({ minLength: 1 }),
    shippingStreet: t.String({ minLength: 1 }),
    shippingCity: t.String({ minLength: 1 }),
    shippingState: t.String({ minLength: 1 }),
    shippingZipCode: t.String({ minLength: 1 }),
    shippingCountry: t.String({ minLength: 1 }),
    shippingPhone: t.Optional(t.String()),
    note: t.Optional(t.String()),
    // Guest fields (required when not logged in)
    guestEmail: t.Optional(t.String({ format: "email" })),
    guestFirstName: t.Optional(t.String()),
    guestLastName: t.Optional(t.String()),
    guestPhone: t.Optional(t.String()),
    // Address ID for logged-in users
    addressId: t.Optional(t.String()),
    // Coupon code — the discount is recomputed server-side from the coupon
    // record (see OrderService.create). Client-supplied discount amounts are
    // never trusted.
    couponCode: t.Optional(t.String()),
    // Gift card (order-level option): pack a blank gift card with the order.
    // giftMessage is legacy and optional (older clients may still send it).
    giftCard: t.Optional(t.Boolean()),
    giftMessage: t.Optional(t.String({ maxLength: 300 })),
    fbp: t.Optional(t.String()),
    fbc: t.Optional(t.String()),
  }),
  updateStatusBody: t.Object({
    status: t.Union([
      t.Literal("PENDING"),
      t.Literal("CONFIRMED"),
      t.Literal("PROCESSING"),
      t.Literal("SHIPPED"),
      t.Literal("DELIVERED"),
      t.Literal("CANCELLED"),
      t.Literal("REFUNDED"),
    ]),
  }),
  listQuery: t.Object({
    page: t.Optional(t.String()),
    limit: t.Optional(t.String()),
    status: t.Optional(t.String()),
    search: t.Optional(t.String()),
    statuses: t.Optional(t.String()),
  }),
  bulkDeleteBody: t.Object({
    ids: t.Array(t.String()),
  }),
  updatePaymentBody: t.Object({
    paid: t.Boolean(),
  }),
} as const;

export type OrderModel = {
  [K in keyof typeof OrderModel]: UnwrapSchema<(typeof OrderModel)[K]>;
};
