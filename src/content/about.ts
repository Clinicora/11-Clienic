import type { L10n } from "../i18n/types";

export const about = {
  eyebrow: { ar: "عن العيادة", en: "About the clinic" },
  title: { ar: "عيادة أسنان متعددة الأطباء، في قلب ميامي.", en: "A multi-doctor dental practice, in the heart of Miami." },
  lead: {
    ar: "تعرّف على عيادة إليڤن لعلاج وتجميل الأسنان: الفكرة التي تقف وراء التجربة، والاهتمام بالتفاصيل، والفريق الذي يعتني بك.",
    en: "Get to know Eleven Dental Clinic: the thinking behind the experience, the attention to detail, and the team looking after you.",
  },
  image: "/images/clinic-interior.webp",
  imageAlt: {
    ar: "مساحة داخلية لعيادة أسنان بتصميم هادئ — صورة توضيحية",
    en: "Dental clinic interior with a calm design — representative image",
  },
  imageBadge: { ar: "ميامي، الإسكندرية", en: "Miami, Alexandria" },
  intro: {
    eyebrow: { ar: "من نحن", en: "Who we are" },
    title: { ar: "رعاية تبدو بسيطة، لأن التفاصيل مرتبة.", en: "Care that feels simple, because the details are considered." },
    body: {
      ar: [
        "عيادة إليڤن لعلاج وتجميل الأسنان عيادة متعددة الأطباء في ميامي، الإسكندرية، تقدم خدمات علاج الأسنان وتجميلها. تقوم التجربة على فكرة واضحة: أن يفهم المريض ما يحدث، وأن يشعر بالراحة أثناء اتخاذ قراراته.",
        "لا نضيف تواريخ تأسيس أو أرقام خبرة أو إنجازات غير موثقة. ما تقرأه هنا يقتصر على المعلومات المتاحة، وسيتم تحديثه عندما تزوّدنا العيادة بتفاصيلها الرسمية.",
      ],
      en: [
        "Eleven Dental Clinic is a multi-doctor practice in Miami, Alexandria, offering dental treatment and cosmetic dentistry. The experience is built on a clear idea: patients should understand what is happening and feel comfortable while making decisions.",
        "We do not add founding dates, years of experience or achievements that are not documented. What you read here is limited to the information available, and it will be updated when the clinic provides its official details.",
      ],
    },
    points: [
      { ar: "علاج وتجميل الأسنان", en: "Dental treatment & cosmetic dentistry" },
      { ar: "ثلاثة أطباء في فريق العيادة", en: "Three doctors on the clinic team" },
      { ar: "موقع بالعربية والإنجليزية", en: "Website in Arabic and English" },
    ] satisfies L10n[],
  },
  values: {
    eyebrow: { ar: "فلسفتنا في الرعاية", en: "Our care philosophy" },
    title: { ar: "الطريقة التي نريد أن تشعر بها.", en: "The way we want you to feel." },
    items: [
      {
        icon: "ear",
        title: { ar: "نستمع أولًا", en: "We listen first" },
        text: { ar: "زيارتك تبدأ بمساحة لتحكي ما يشغلك. الفحص والخطة يأتيان بعد فهم قصتك وأسئلتك.", en: "Your visit begins with room to share what is on your mind. Examination and planning come after understanding your story and questions." },
      },
      {
        icon: "message",
        title: { ar: "نشرح بوضوح", en: "We explain clearly" },
        text: { ar: "نريد أن تفهم الخيارات والخطوات والاعتبارات بلغة مباشرة، دون ضغط لاتخاذ قرار.", en: "The aim is for you to understand options, steps and considerations in direct language, without pressure to decide." },
      },
      {
        icon: "heart",
        title: { ar: "نهتم بالراحة", en: "We care about comfort" },
        text: { ar: "من الاستقبال إلى كرسي العلاج، نلتفت للتفاصيل التي تساعدك على الشعور بالاطمئنان.", en: "From reception to the treatment chair, we pay attention to the details that help you feel at ease." },
      },
    ] satisfies { icon: string; title: L10n; text: L10n }[],
    note: {
      ar: "هذه الصياغة مقترحة بناءً على انطباعات المرضى وتحتاج اعتماد العيادة.",
      en: "This wording is proposed from patient feedback and requires the clinic's approval.",
    },
  },
  environment: {
    eyebrow: { ar: "بيئة العيادة", en: "The clinic environment" },
    title: { ar: "مساحة مرتبة، وإيقاع هادئ.", en: "An organised space, at a calmer pace." },
    body: {
      ar: [
        "البيئة جزء من الرعاية. نهدف إلى مساحة نظيفة ومنظمة، بإضاءة مريحة وتفاصيل لا تشتت انتباهك، حتى يكون التركيز على ما تحتاجه أنت.",
        "الصور المعروضة حاليًا توضيحية وستُستبدل بصور العيادة الفعلية. لا نعرضها كأنها صور حقيقية قبل توفير التصوير الرسمي.",
      ],
      en: [
        "The environment is part of the care. The aim is a clean, organised space with comfortable lighting and details that do not distract, so the focus stays on what you need.",
        "The images currently shown are representative and will be replaced with actual clinic photography. They are not presented as real photographs until official photography is available.",
      ],
    },
    images: [
      { src: "/images/clinic-chair.webp", alt: { ar: "غرفة علاج أسنان — صورة توضيحية", en: "Dental treatment room — representative image" } },
      { src: "/images/clinic-room.webp", alt: { ar: "مساحة استقبال عيادة — صورة توضيحية", en: "Clinic reception area — representative image" } },
    ] satisfies { src: string; alt: L10n }[],
  },
  team: {
    eyebrow: { ar: "الفريق", en: "The team" },
    title: { ar: "أسماء تعرفها، وملفات ستكتمل.", en: "Familiar names, profiles still to complete." },
    body: {
      ar: "تضم العيادة د. بيتر، د. بيشوي مكرم، ود. مينا. نعرض الأسماء المتوفرة فقط، مع ترك التخصصات والنبذات والمؤهلات كمساحات واضحة تُستكمل بعد اعتماد العيادة.",
      en: "The clinic team includes Dr. Peter, Dr. Beshoy Makram and Dr. Mina. Only the provided names are shown, with specialties, bios and qualifications left as clear placeholders to be completed after clinic approval.",
    },
  },
  cta: {
    eyebrow: { ar: "تعرف علينا عن قرب", en: "Get to know us" },
    title: { ar: "زيارة واحدة تكفي لتبدأ.", en: "One visit is enough to begin." },
    body: {
      ar: "احجز موعدك أو أرسل استفسارك عبر واتساب، وسيساعدك فريق العيادة في الخطوة التالية.",
      en: "Book an appointment or send your question on WhatsApp, and the clinic team will help with the next step.",
    },
  },
} as const;
