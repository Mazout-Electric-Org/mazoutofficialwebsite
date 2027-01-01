import { useEffect, useState, type ReactNode } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { HI, MSG } from "./i18n";
import logo from "@/assets/evcharm/logo.svg";
import "./evcharm.css";

export type Lang = "en" | "hi";

export const PHONE = "+918920114132";
export const PHONE_LABEL = "+91 8920114132";
export const EMAIL = "info@mazoutelectric.com";
import { EVC_INSTAGRAM } from "./seo";
export const INSTAGRAM = EVC_INSTAGRAM;
export const wa = (text?: string) =>
  `https://wa.me/918920114132${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const HOME_PATH = "/evcharm";
export const BLOGS_PATH = "/evcharm-blogs";
export const TRAINING_PATH = "/evcharm-delhi-electric-vehicle-training";

/** Workshop / training centre location. */
export const MAPS_URL = "https://maps.app.goo.gl/W5CyXzYfiYaKxPgFA";
export const MAP_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d599.8435007930412!2d77.2030538383324!3d28.516265447892092!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce1e4f9688439%3A0xcc7a44c1b9919270!2sB42%2C%20Gali%20Number%202%2C%20B%20Lane%2C%20Block%20D%2C%20Paryavaran%20Complex%2C%20Sainik%20Farm%2C%20New%20Delhi%2C%20Delhi%20110030!5e0!3m2!1sen!2sin!4v1798798977427!5m2!1sen!2sin";

/** The Google Maps embed shared by the home and training pages. */
export const MapEmbed = () => (
  <iframe
    title="EV Charm location on Google Maps"
    loading="lazy"
    referrerPolicy="strict-origin-when-cross-origin"
    allowFullScreen
    src={MAP_EMBED}
  />
);

/** Language lives in ?lang=hi (English default), same as the reference design. */
export const useEvcLang = () => {
  const [params, setParams] = useSearchParams();
  const lang: Lang = params.get("lang") === "hi" ? "hi" : "en";

  const setLang = (l: Lang) =>
    setParams(
      (p) => {
        if (l === "hi") p.set("lang", "hi");
        else p.delete("lang");
        return p;
      },
      { replace: true, preventScrollReset: true },
    );

  /** Hindi text for `key` when Hindi is on, otherwise the English text given. */
  const t = (key: string, en: string) => (lang === "hi" && HI[key] ? HI[key] : en);
  const msg = (key: keyof (typeof MSG)["en"]) => MSG[lang][key];
  /** Keep the chosen language when linking between EV Charm pages. */
  const withLang = (path: string, hash = "") => `${path}${lang === "hi" ? "?lang=hi" : ""}${hash}`;

  return { lang, setLang, t, msg, withLang };
};

export type EvcLang = ReturnType<typeof useEvcLang>;

/* ---------- icons (from the reference design) ---------- */
type IconProps = { className?: string };
const stroke = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const WhatsAppIcon = ({ className }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.3-.5 0-1 .2-3.3-.7a11.4 11.4 0 0 1-4.5-4c-.4-.5-1-1.5-1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2c0 .2.1.3 0 .5l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.2.5.1.7 0l.9-1.1c.2-.3.4-.2.7-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7 0 1.6z" />
  </svg>
);
export const InstagramIcon = ({ className }: IconProps) => (
  <svg className={className} {...stroke}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);
export const PlayIcon = ({ className }: IconProps) => (
  <svg className={className} {...stroke}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <path d="m10 8.5 5 3.5-5 3.5z" fill="currentColor" />
  </svg>
);
export const CheckIcon = () => (
  <svg {...stroke} strokeWidth={2.5}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);
export const Icon = ({ children }: { children: ReactNode }) => <svg {...stroke}>{children}</svg>;

/* ---------- layout ---------- */
type Page = "home" | "blogs" | "training";

const EvcLayout = ({
  page,
  lang: L,
  quickbarWa,
  children,
}: {
  page: Page;
  lang: EvcLang;
  /** Prefilled WhatsApp message for the mobile quick bar. */
  quickbarWa?: string;
  children: ReactNode;
}) => {
  const { lang, setLang, t, withLang } = L;
  const [menuOpen, setMenuOpen] = useState(false);

  // Set <html lang> for Hindi, and put the site's original value back when leaving.
  // (Helmet's htmlAttributes would strip the attribute entirely on unmount, leaving the
  // rest of the site without lang="en".)
  useEffect(() => {
    const html = document.documentElement;
    const prev = html.getAttribute("lang");
    html.setAttribute("lang", lang);
    return () => {
      if (prev === null) html.removeAttribute("lang");
      else html.setAttribute("lang", prev);
    };
  }, [lang]);

  // On the home page section links are plain in-page anchors; from other pages they go back home.
  const section = (id: string, key: string, en: string) =>
    page === "home" ? (
      <a href={`#${id}`} onClick={() => setMenuOpen(false)}>
        {t(key, en)}
      </a>
    ) : (
      <Link to={withLang(HOME_PATH, `#${id}`)} onClick={() => setMenuOpen(false)}>
        {t(key, en)}
      </Link>
    );

  return (
    <div className="evc" lang={lang}>
      <Helmet>
        <link rel="icon" type="image/svg+xml" href="/evcharm-favicon.svg" />
        <link rel="apple-touch-icon" href="/evcharm-logo.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Hind:wght@400;500;600;700&display=swap"
        />
      </Helmet>

      <header>
        <div className="wrap bar">
          <div className="brand">
            <Link className="logo" to={withLang(HOME_PATH)} aria-label="EV Charm home">
              <img src={logo} alt="EV Charm" width={63} height={50} />
            </Link>
            <span className="brand-text">
              <Link className="brand-parent" to="/">
                {t("brand.by", "by Mazout Electric")}
              </Link>
            </span>
          </div>
          <nav id="mainnav" aria-label="Main" className={menuOpen ? "open" : undefined}>
            <ul>
              <li>{section("services", "nav.services", "Services")}</li>
              <li>{section("buy-sell", "nav.buysell", "Buy & sell")}</li>
              <li>
                <Link
                  to={withLang(TRAINING_PATH)}
                  aria-current={page === "training" ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {t("nav.training", "Training")}
                </Link>
              </li>
              <li>
                <Link
                  to={withLang(BLOGS_PATH)}
                  aria-current={page === "blogs" ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {t("nav.blog", "Blogs")}
                </Link>
              </li>
              <li>{section("contact", "nav.contact", "Contact")}</li>
            </ul>
          </nav>
          <div className="head-tools">
            <label className="lang" aria-label="Language">
              <svg className="globe" {...stroke}>
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
              </svg>
              <select value={lang} onChange={(e) => setLang(e.target.value as Lang)}>
                <option value="en">English</option>
                <option value="hi">हिन्दी</option>
              </select>
              <svg className="chev" {...stroke} strokeWidth={2.5}>
                <path d="m6 9 6 6 6-6" />
              </svg>
            </label>
            <a className="btn btn-main head-call" href={`tel:${PHONE}`}>
              {t("call.head", `Call ${PHONE_LABEL}`)}
            </a>
            <button
              className="menu-btn"
              aria-expanded={menuOpen}
              aria-controls="mainnav"
              onClick={() => setMenuOpen((o) => !o)}
            >
              {t("menu", "Menu")}
            </button>
          </div>
        </div>
      </header>

      <main id="top">{children}</main>

      <footer className="site-foot">
        <div className="wrap">
          <div className="foot-grid">
            <div className="foot-brand">
              <div className="foot-name">EV Charm</div>
              <span className="foot-tag">{t("f.tag", "A Mazout Electric venture")}</span>
              <p className="foot-contact">
                <a href={`tel:${PHONE}`}>{PHONE_LABEL}</a>
                <span aria-hidden="true">|</span>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </p>
            </div>
            <ul className="foot-links">
              <li>{section("services", "nav.services", "Services")}</li>
              <li>{section("buy-sell", "nav.buysell", "Buy & sell")}</li>
              <li>{section("rewards", "nav.rewards", "Rewards")}</li>
              <li>
                <Link to={withLang(TRAINING_PATH)}>{t("nav.training", "Training")}</Link>
              </li>
              <li>
                <Link to={withLang(BLOGS_PATH)}>{t("nav.blog", "Blogs")}</Link>
              </li>
              <li>
                <Link to="/">Mazout Electric</Link>
              </li>
            </ul>
            <div className="socials">
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" aria-label="EV Charm on Instagram">
                <InstagramIcon />
              </a>
              <a href={wa()} target="_blank" rel="noopener noreferrer" aria-label="Chat with EV Charm on WhatsApp">
                <WhatsAppIcon />
              </a>
            </div>
          </div>
          <p className="copy">{t("f.copy", "© 2026 EV Charm, a Mazout Electric venture.")}</p>
        </div>
      </footer>

      <div className="quickbar">
        <a className="btn btn-main" href={`tel:${PHONE}`}>
          {t("qb.call", "Call")}
        </a>
        <a className="btn btn-ghost" href={wa(quickbarWa)} target="_blank" rel="noopener noreferrer">
          WhatsApp
        </a>
      </div>
    </div>
  );
};

export default EvcLayout;
