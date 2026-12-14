import type { L10n } from "../i18n/types";

export interface Doctor {
  id: string;
  name: L10n;
  initials: string;
  tone: "navy" | "blue" | "sky";
  fullNamePending: boolean;
}

/**
 * Only the names supplied for this project are shown.
 * All profile fields below are explicit placeholders, never invented credentials.
 */
export const doctors: Doctor[] = [
  { id: "peter", name: { ar: "د. بيتر", en: "Dr. Peter" }, initials: "P", tone: "navy", fullNamePending: true },
  { id: "beshoy-makram", name: { ar: "د. بيشوي مكرم", en: "Dr. Beshoy Makram" }, initials: "BM", tone: "blue", fullNamePending: false },
  { id: "mina", name: { ar: "د. مينا", en: "Dr. Mina" }, initials: "M", tone: "sky", fullNamePending: true },
];

export const doctorPlaceholders = {
  specialty: {
    ar: "التخصص سيُضاف بعد اعتماد العيادة",
    en: "Specialty to be added once confirmed by the clinic",
  },
  bio: {
    ar: "نبذة الطبيب ومجالات اهتمامه ستُضاف هنا بعد تزويدنا بالمعلومات المؤكدة من العيادة. لم تُكتب أي تفاصيل غير مؤكدة.",
    en: "This doctor's biography and areas of focus will be added once the clinic provides confirmed information. No unverified details have been written.",
  },
  qualifications: {
    ar: "المؤهلات والشهادات غير متوفرة حاليًا، وستُضاف بعد اعتمادها.",
    en: "Qualifications and certifications are not currently available and will be added once approved.",
  },
  photo: {
    ar: "صورة الطبيب الرسمية لم تُوفَّر بعد. هذا إطار مؤقت قابل للاستبدال.",
    en: "An official portrait has not been provided yet. This is a replaceable placeholder frame.",
  },
  profileBadge: { ar: "بيانات مؤقتة", en: "Placeholder profile" },
} satisfies Record<string, L10n>;

export const teamIntro: L10n<string[]> = {
  ar: [
    "تضم عيادة إليڤن ثلاثة أطباء: د. بيتر، د. بيشوي مكرم، ود. مينا. نعرض هنا الأسماء المتوفرة فقط، دون إضافة تخصصات أو مؤهلات لم يتم تأكيدها.",
    "سيتم استكمال الملفات الشخصية والصور الرسمية بعد اعتماد العيادة، حتى تكون المعلومات التي يقرأها المريض دقيقة وموثوقة.",
  ],
  en: [
    "Eleven Dental Clinic's team includes three doctors: Dr. Peter, Dr. Beshoy Makram and Dr. Mina. We display only the names provided, without adding specialties or qualifications that have not been confirmed.",
    "The profiles and official portraits will be completed once the clinic approves them, so patients read information that is accurate and trustworthy.",
  ],
};
