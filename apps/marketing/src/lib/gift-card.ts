/**
 * Order-level gift card option: the customer asks for a blank gift card to be
 * packed with the order (they write it by hand). Persisted in localStorage so
 * the choice made on a product page carries to checkout (mirrors the guest
 * cart pattern in lib/cart.ts). Cleared after a successful order.
 */

export interface GiftCardState {
  enabled: boolean;
}

const GIFT_CARD_STORAGE_KEY = "capella_gift_card";

const DEFAULT_STATE: GiftCardState = { enabled: false };

export function getGiftCard(): GiftCardState {
  if (typeof window === "undefined") return DEFAULT_STATE;
  try {
    const stored = localStorage.getItem(GIFT_CARD_STORAGE_KEY);
    if (!stored) return DEFAULT_STATE;
    const parsed = JSON.parse(stored) as Partial<GiftCardState>;
    return { enabled: !!parsed.enabled };
  } catch {
    return DEFAULT_STATE;
  }
}

export function saveGiftCard(state: GiftCardState): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(
      GIFT_CARD_STORAGE_KEY,
      JSON.stringify({ enabled: state.enabled }),
    );
  } catch {
    console.error("Failed to save gift card to localStorage");
  }
}

export function clearGiftCard(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(GIFT_CARD_STORAGE_KEY);
  } catch {
    // Storage unavailable: nothing to clear.
  }
}
