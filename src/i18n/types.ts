export type Locale = "ar" | "en";

/** A localized value, keyed by locale. */
export type L10n<T = string> = Record<Locale, T>;

export const CLINIC_PHONE_DISPLAY = "010 02082718";
export const CLINIC_PHONE_E164 = "+201002082718";
export const CLINIC_PHONE_TEL = "tel:+201002082718";
export const CLINIC_WHATSAPP_NUMBER = "201002082718";

export function whatsappUrl(message: string) {
  return `https://wa.me/${CLINIC_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
