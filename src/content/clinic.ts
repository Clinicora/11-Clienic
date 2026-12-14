import type { L10n } from "../i18n/types";

export const clinic = {
  name: "Eleven Dental Clinic",
  arName: "عيادة إليڤن لعلاج وتجميل الأسنان",
  shortName: "Eleven Dental",
  phoneDisplay: "010 02082718",
  instagram: "https://www.instagram.com/elevendentalcenter11/",
  facebook: "https://www.facebook.com/11DentallCenter/",
  mapsQuery: "248 Gamal Abd El Nasser Street, Miami, Gihan's Square, Alexandria, Egypt",
  coordinates: null,
  address: {
    en: "248 Gamal Abd El Nasser Street, Miami, Gihan's Square, Alexandria, Egypt.",
    ar: "٢٤٨ شارع جمال عبد الناصر، ميامي، ميدان جيهان، الإسكندرية، مصر.",
  } satisfies L10n,
  locations: [
    { name: { ar: "ميامي", en: "Miami" }, address: { ar: "٢٤٨ شارع جمال عبد الناصر، ميدان جيهان، الإسكندرية", en: "248 Gamal Abd El Nasser Street, Gihan's Square, Alexandria" }, phone: "01002082718" },
    { name: { ar: "محرم بك", en: "Moharam Bek" }, address: { ar: "٧٢ شارع الترعة، محرم بك، الإسكندرية", en: "72 El-Teraa Street, Moharam Bek, Alexandria" }, phone: "01550509292" },
    { name: { ar: "المهندسين", en: "Mohandessin" }, address: { ar: "٨ شارع جامعة الدول العربية، المهندسين، الجيزة", en: "8 Gameat El Dowal El Arabeya Street, Mohandessin, Giza" }, phone: "01554999954" },
  ] satisfies { name: L10n; address: L10n; phone: string }[],
  whatsappMessage: {
    en: "Hello Eleven Dental Clinic, I would like to ask about booking an appointment.",
    ar: "مرحباً عيادة إليڤن، أود الاستفسار عن حجز موعد.",
  } satisfies L10n,
} as const;

export const mapsEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3410.473539659834!2d29.99324989682007!3d31.26299422238351!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14f5dbee8967c2ab%3A0xa79ace140f6e3219!2sEleven%20Dental%20Center!5e0!3m2!1sen!2seg!4v1797130746095!5m2!1sen!2seg";
export const mapsDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clinic.mapsQuery)}`;
