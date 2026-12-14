import { Link } from "@tanstack/react-router";
import { useLanguage } from "../i18n/useLanguage";

export function Logo({ light = false, linked = true }: { light?: boolean; linked?: boolean }) {
  const { lang } = useLanguage();
  const content = (
    <span className={`logo ${light ? "logo--light" : ""}`}>
      <img className="logo__mark" src="/images/eleven-logo.jpg" alt="" />
      <span className="logo__text">
        <span className="logo__name">{lang === "ar" ? "١١ إليڤن" : "11 Eleven"}</span>
        <span className="logo__sub">{lang === "ar" ? "مركز إليڤن للأسنان" : "Dental Center"}</span>
      </span>
    </span>
  );

  if (!linked) return content;

  return (
    <Link to="/" className="logo-link" aria-label={lang === "ar" ? "عيادة إليڤن — الرئيسية" : "Eleven Dental Clinic — Home"}>
      {content}
    </Link>
  );
}
