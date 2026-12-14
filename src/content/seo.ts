import type { L10n } from "../i18n/types";
import type { Service } from "./services";

export const seo = {
  home: {
    title: {
      ar: "عيادة إليڤن لعلاج وتجميل الأسنان | ميامي، الإسكندرية",
      en: "Eleven Dental Clinic | Dental Care in Miami, Alexandria",
    },
    description: {
      ar: "عيادة أسنان متعددة الأطباء في ميامي، الإسكندرية، تقدم حشو الأسنان والتنظيف العميق وتنظيف الأسنان وتيجان الأسنان وتجميل الأسنان. تواصل مع العيادة عبر الهاتف أو واتساب.",
      en: "A multi-doctor dental clinic in Miami, Alexandria offering fillings, deep cleaning, dental cleaning, crowns and cosmetic dentistry. Contact the clinic by phone or WhatsApp.",
    },
  },
  about: {
    title: { ar: "عن عيادة إليڤن | رعاية أسنان في ميامي", en: "About Eleven Dental Clinic | Miami, Alexandria" },
    description: {
      ar: "تعرّف على عيادة إليڤن لعلاج وتجميل الأسنان في ميامي، الإسكندرية: فلسفة الرعاية، بيئة العيادة، وفريق الأطباء.",
      en: "Get to know Eleven Dental Clinic in Miami, Alexandria: its care philosophy, clinic environment and team of doctors.",
    },
  },
  dentists: {
    title: { ar: "أطباؤنا | د. بيتر، د. بيشوي مكرم، د. مينا", en: "Our Doctors | Eleven Dental Clinic" },
    description: {
      ar: "تعرّف على فريق أطباء عيادة إليڤن في ميامي، الإسكندرية: د. بيتر، د. بيشوي مكرم، ود. مينا. الملفات المهنية تُستكمل بعد اعتماد العيادة.",
      en: "Meet the doctors at Eleven Dental Clinic in Miami, Alexandria: Dr. Peter, Dr. Beshoy Makram and Dr. Mina. Professional profiles await clinic approval.",
    },
  },
  services: {
    title: { ar: "خدمات الأسنان | حشو، تنظيف، تيجان وتجميل", en: "Dental Services | Fillings, Cleaning, Crowns & Cosmetic" },
    description: {
      ar: "استكشف خدمات عيادة إليڤن المتاحة حاليًا: حشو الأسنان، التنظيف العميق، تنظيف الأسنان، تيجان الأسنان، وتجميل الأسنان، مع شرح تعليمي لكل خدمة.",
      en: "Explore the services currently listed at Eleven Dental Clinic: dental fillings, deep cleaning, dental cleaning, crowns and cosmetic dentistry, each explained clearly.",
    },
  },
  faq: {
    title: { ar: "الأسئلة الشائعة | عيادة إليڤن", en: "Frequently Asked Questions | Eleven Dental Clinic" },
    description: {
      ar: "إجابات عن أسئلة المواعيد والعلاجات ورعاية المريض ومعلومات عيادة إليڤن في ميامي، الإسكندرية.",
      en: "Answers about appointments, treatments, patient care and Eleven Dental Clinic in Miami, Alexandria.",
    },
  },
  contact: {
    title: { ar: "تواصل معنا | عيادة إليڤن، ميامي", en: "Contact Us | Eleven Dental Clinic, Miami" },
    description: {
      ar: "بيانات التواصل مع عيادة إليڤن: ٢٤٨ شارع جمال عبد الناصر، ميامي، ميدان جيهان، الإسكندرية. هاتف: 010 02082718. واتساب وخرائط وروابط التواصل.",
      en: "Contact Eleven Dental Clinic: 248 Gamal Abd El Nasser Street, Miami, Gihan's Square, Alexandria. Phone 010 02082718. WhatsApp, map and social links.",
    },
  },
  book: {
    title: { ar: "حجز موعد | عيادة إليڤن", en: "Book an Appointment | Eleven Dental Clinic" },
    description: {
      ar: "جهّز طلب موعد لعيادة إليڤن في ميامي، الإسكندرية عبر رسالة واتساب تتضمن بياناتك، ثم أكد الموعد مع فريق العيادة.",
      en: "Prepare an appointment request for Eleven Dental Clinic in Miami, Alexandria via WhatsApp, then confirm it with the clinic team.",
    },
  },
} satisfies Record<string, { title: L10n; description: L10n }>;

export function serviceSeo(service: Service) {
  return {
    title: {
      ar: `${service.title.ar} | عيادة إليڤن لعلاج وتجميل الأسنان`,
      en: `${service.title.en} | Eleven Dental Clinic`,
    } as L10n,
    description: {
      ar: `${service.short.ar} تعرّف على ما يتضمنه العلاج ومن قد يستفيد منه وخطواته العامة في عيادة إليڤن، ميامي، الإسكندرية.`,
      en: `${service.short.en} Learn what the treatment involves, who it may suit and the general process at Eleven Dental Clinic, Miami, Alexandria.`,
    } as L10n,
  };
}
