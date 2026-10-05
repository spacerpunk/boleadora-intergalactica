import { useLanguage, L } from "../i18n/LanguageContext.jsx";
// A team member: real portrait, AI alter ego on hover, and a link straight to
// their personal page (Behance, IMDb, YouTube…) in a new tab.
export default function TeamCard({ member }) {
  const { lang, t } = useLanguage();
  return (
    <a
      className={`team-card team-card--${member.id}`}
      href={member.website.url}
      target="_blank"
      rel="noreferrer"
      aria-label={t("team.visit", {
        name: member.nombreCompleto,
        site: member.website.label,
      })}
    >
      <div className="team-card__media">
        <img
          className="portrait-original"
          src={member.portrait}
          alt={t("team.portraitAlt", { name: member.nombreCompleto })}
          loading="lazy"
        />
        <img
          className="portrait-alternate"
          src={`/imgs/alter-egos/${member.id}.webp`}
          alt=""
          loading="lazy"
        />
        <span className="portrait-label mono">
          {t("team.human")} <span>{t("team.alter")}</span>
        </span>
        <span className="portrait-arrow">↗</span>
      </div>
      <div className="team-card__body">
        <span className="mono">{L(member.tagline, lang)}</span>
        <h3>{member.nombreCompleto}</h3>
        <p>{L(member.rol, lang)}</p>
        <span className="team-card__site mono">{member.website.label} ↗</span>
      </div>
    </a>
  );
}
