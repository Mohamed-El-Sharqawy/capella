"use client";

import { useTranslations } from "next-intl";
import { Checkbox } from "@/components/ui";
import type { GiftCardState } from "@/lib/gift-card";

interface GiftCardSectionProps {
  value: GiftCardState;
  onChange: (next: GiftCardState) => void;
}

export function GiftCardSection({ value, onChange }: GiftCardSectionProps) {
  const t = useTranslations("checkout");

  return (
    <div className="rounded-lg border p-4 space-y-2">
      <Checkbox
        id="checkout-gift-card"
        label={t("addGiftCard")}
        checked={value.enabled}
        onChange={(checked) => onChange({ enabled: checked })}
      />
      {value.enabled && (
        <p className="text-xs text-muted-foreground">{t("giftCardHint")}</p>
      )}
    </div>
  );
}
