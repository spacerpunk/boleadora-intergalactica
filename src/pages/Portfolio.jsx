import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { PROJECTS } from "../data/projects.js";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import PortfolioGrid from "../components/PortfolioGrid.jsx";
import { useLanguage, L } from "../i18n/LanguageContext.jsx";
// The studio-wide archive. Each member's own work lives on their personal
// page, linked from their card on /nosotros.
// Patterns match the Spanish category and tags, whatever the UI language.
const FILTERS = [
  { label: "portfolio.filter.all", pattern: null },
  {
    label: "portfolio.filter.post",
    pattern:
      /motion|edición|animación|3d|vfx|video|realización|postproducción/i,
  },
  {
    label: "portfolio.filter.design",
    pattern: /diseño|ux|ui|branding|web|campaña/i,
  },
  { label: "portfolio.filter.sound", pattern: /sonido|sound|foley|música|audio/i },
  { label: "portfolio.filter.ai", pattern: /ia generativa|agentic|automatización/i },
];
export default function Portfolio() {
  const [filter, setFilter] = useState(0);
  const { t } = useLanguage();
  useEffect(() => {
    document.title = `${t("portfolio.docStudio")} — Ruido de Mate`;
  }, [t]);
  const pattern = FILTERS[filter].pattern;
  const visible = pattern
    ? PROJECTS.filter((p) =>
        pattern.test(`${L(p.categoria, "es")} ${L(p.tags, "es") || ""}`),
      )
    : PROJECTS;
  return (
    <>
      <Navbar />
      <main id="top" className="portfolio-page">
        <section className="page-heading">
          <div className="section-kicker mono">
            <span>{t("portfolio.kicker")}</span>
            <span>{t("portfolio.kicker2")}</span>
          </div>
          <h1>
            {t("portfolio.studioTitle1")}
            <br />
            <em>{t("portfolio.studioTitle2")}</em>
          </h1>
          <div className="portfolio-intro">
            <p>{t("portfolio.studioText")}</p>
            <Link className="text-link" to="/#contenido-sintetico">
              {t("portfolio.today")}
            </Link>
          </div>
        </section>
        <section className="portfolio-content" aria-label={t("portfolio.projectsAria")}>
          <div
            className="portfolio-filters"
            aria-label={t("portfolio.filterAria")}
          >
            {FILTERS.map((f, i) => (
              <button
                key={f.label}
                onClick={() => setFilter(i)}
                aria-pressed={filter === i}
              >
                {t(f.label)}
              </button>
            ))}
            <span className="mono" aria-live="polite">
              {t("portfolio.count", {
                n: String(visible.length).padStart(2, "0"),
              })}
            </span>
          </div>
          <PortfolioGrid projects={visible} filtered={filter !== 0} />
        </section>
        <div className="about-invite">
          <p>
            {t("portfolio.invite1")}
            <br />
            {t("portfolio.invite2")}
          </p>
          <Link className="solid-button" to="/#contacto">
            {t("portfolio.inviteCta")}
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
