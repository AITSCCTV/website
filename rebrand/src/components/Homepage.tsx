"use client";
import { useEffect, useRef, useState } from "react";
import { en } from "@/locales/en";
import { th } from "@/locales/th";
import { Arrow, Chevron } from "./Icons";
import PageEffects from "./PageEffects";
import ScrollProgress from "./ScrollProgress";
import FeaturePanel from "./FeaturePanel";
import HeaderDropdown from "./HeaderDropdown";
import { useSectionReveal } from "./useSectionReveal";
type Panel =
  | { kind: "solution" | "project"; index: number }
  | {
      kind:
        | "about"
        | "resources"
        | "consultation"
        | "applications"
        | "privacy"
        | "terms"
        | "cookies";
    };
const productImages = ["cctv", "wifi", "access", "home", "solar"];
const projectImages = ["residence", "office", "industrial"];
export default function Homepage() {
  const [lang, setLang] = useState<"th" | "en">("th");
  const [menu, setMenu] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);
  const [panel, setPanel] = useState<Panel | null>(null);
  const [selectedSolution,setSelectedSolution]=useState<number|null>(null);
  const [selectedIndustry,setSelectedIndustry]=useState<number|null>(null);
  useSectionReveal();
  const [saved, setSaved] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const header = useRef<HTMLElement>(null);
  const t = lang === "th" ? th : en;
  useEffect(() => {
    let locale: string | null = null;
    try {
      locale = localStorage.getItem("aits-language");
    } catch {}
    const query = new URLSearchParams(location.search).get("lang");
    if (query === "en" || query === "th") locale = query;
    if (locale === "en" || locale === "th") setLang(locale);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  useEffect(() => {
    // Keep the complete control visible when tabbing between compact sections.
    function revealKeyboardFocus(event: FocusEvent) {
      const target = event.target;
      if (!(target instanceof HTMLElement) || !target.matches("a,button,input,select,textarea,summary,[tabindex]") || !target.matches(":focus-visible")) return;
      const bounds = target.getBoundingClientRect();
      if (bounds.top < 0 || bounds.bottom > window.innerHeight) {
        target.scrollIntoView({ block: "center", behavior: "instant" });
      }
    }
    document.addEventListener("focusin", revealKeyboardFocus);
    return () => document.removeEventListener("focusin", revealKeyboardFocus);
  }, []);
  useEffect(() => {
    if (panel) {
      dialog.current?.showModal();
    } else {
      dialog.current?.close();
    }
  }, [panel]);
  useEffect(() => {
    document.body.style.overflow = menu || panel ? "hidden" : "";
    document.querySelectorAll<HTMLElement>("main,footer").forEach((el) => {
      el.inert = menu;
    });
    return () => {
      document.body.style.overflow = "";
      document.querySelectorAll<HTMLElement>("main,footer").forEach((el) => {
        el.inert = false;
      });
    };
  }, [menu, panel]);
  useEffect(() => {
    function dismiss(e: PointerEvent) {
      if (header.current && !header.current.contains(e.target as Node))
        setDropdown(null);
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setDropdown(null);
        setMenu(false);
      }
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  function switchLanguage(value: "th" | "en") {
    setLang(value);
    try {
      localStorage.setItem("aits-language", value);
    } catch {}
    const url = new URL(location.href);
    url.searchParams.set("lang", value);
    history.replaceState(null, "", url);
    setDropdown(null);
  }
  function open(value: Panel) {
    setPanel(value);
    setMenu(false);
    setDropdown(null);
    setSaved(false);
  }
  const consult = () => open({ kind: "consultation" });
  function navItem(i: number, footer = false) {
    if (i === 0)
      return (
        <a href="#solutions" onClick={() => setMenu(false)}>
          <span className={footer ? undefined : "nav-label"}>{t.nav[i]}</span>
        </a>
      );
    if (i === 2)
      return (
        <a href="#projects" onClick={() => setMenu(false)}>
          <span className={footer ? undefined : "nav-label"}>{t.nav[i]}</span>
        </a>
      );
    return (
      <button
        onClick={() =>
          open({
            kind: i === 1 ? "applications" : i === 3 ? "about" : "resources",
          })
        }
      >
        <span className={footer ? undefined : "nav-label"}>{t.nav[i]}</span>
        {!footer && i === 1 && <Chevron />}
      </button>
    );
  }
  return (
    <>
      <PageEffects lang={lang} />
      <title>{t.metaTitle}</title>
      <meta name="description" content={t.metaDescription} />
      <meta property="og:title" content={t.metaTitle} />
      <meta property="og:description" content={t.metaDescription} />
      <meta property="og:locale" content={lang === "th" ? "th_TH" : "en_US"} />
      <a className="skip-link" href="#main">
        {t.skip}
      </a>
      <header className="site-header" ref={header}>
        <a className="brand" href="#home" aria-label={t.home}>
          <img
            src="/website/images/aits-logo-transparent.png?v=3"
            width="1646"
            height="956"
            alt="AITS — CCTV One Stop Service"
          />
          <span>ALL IT SOLUTION</span>
        </a>
        <button
          className="mobile-toggle"
          aria-label={menu ? t.close : t.menu}
          aria-expanded={menu}
          aria-controls="main-nav"
          onClick={() => setMenu(!menu)}
        >
          {menu ? "×" : "☰"}
        </button>
        <nav
          id="main-nav"
          className={menu ? "navigation is-open" : "navigation"}
          aria-label={t.menu}
        >
          <HeaderDropdown id="solution-menu" label={t.nav[0]} open={dropdown==='solutions'} onOpen={()=>setDropdown('solutions')} onClose={()=>setDropdown(value=>value==='solutions'?null:value)}>
            {t.solutions.names.map((name,i)=><button key={name} aria-current={selectedSolution===i?'true':undefined} onClick={()=>{setSelectedSolution(i);open({kind:'solution',index:i})}}><span>{name}</span></button>)}
          </HeaderDropdown>
          <HeaderDropdown id="industry-menu" label={t.nav[1]} open={dropdown==='industries'} onOpen={()=>setDropdown('industries')} onClose={()=>setDropdown(value=>value==='industries'?null:value)}>
            {t.projects.names.map((name,i)=><button key={name} aria-current={selectedIndustry===i?'true':undefined} onClick={()=>{setSelectedIndustry(i);open({kind:'project',index:i})}}><span>{name}</span></button>)}
          </HeaderDropdown>
          {[2, 3, 4].map((i) => (
            <div key={i}>{navItem(i)}</div>
          ))}
          <button className="btn contact-button" data-magnetic onClick={consult}>
            {t.contact}
            <Arrow />
          </button>
          <HeaderDropdown id="language-menu" className="language" label={lang.toUpperCase()} accessibleLabel={t.language} open={dropdown==='language'} onOpen={()=>setDropdown('language')} onClose={()=>setDropdown(value=>value==='language'?null:value)}>
            <button lang="th" aria-pressed={lang==='th'} onClick={()=>switchLanguage('th')}><span>TH — ไทย</span></button>
            <button lang="en" aria-pressed={lang==='en'} onClick={()=>switchLanguage('en')}><span>EN — English</span></button>
          </HeaderDropdown>
        </nav>
        <ScrollProgress />
      </header>
      <main id="main">
        <section className="hero" id="home" data-enter>
          <picture>
            <source
              media="(max-width: 600px)"
              srcSet="/website/images/hero-mobile.webp?v=2"
            />{" "}
            <img
              className="hero__bg"
              src="/website/images/hero.webp?v=2"
              width="3840"
              height="2160"
              alt=""
              fetchPriority="high"
            />
          </picture>
          <div className="hero-shade" />
          <div className="hero-content">
            <h1>{t.hero.title}</h1>
            <div className="red-rule" />
            <p>{t.hero.description}</p>
            <div className="hero-actions">
              <a className="btn" href="#solutions">
                {t.hero.explore}
                <Arrow />
              </a>
              <button className="btn btn-outline" data-magnetic onClick={consult}>
                {t.hero.consult}
              </button>
            </div>
          </div>
        </section>
        {t.features.map((f, i) => (
          <FeaturePanel
            key={f.id}
            feature={f}
            onExplore={() => open({ kind: "solution", index: i === 2 ? 3 : i })}
          />
        ))}
        <section className="solutions" id="solutions">
          <div className="eyebrow centered">
            <i />
            {t.solutions.eyebrow}
            <i />
          </div>
          <h2>{t.solutions.title}</h2>
          <p>{t.solutions.description}</p>
          <div className="product-grid">
            {productImages.map((image, i) => (
              <button
                className="product"
                key={image}
                onClick={() => open({ kind: "solution", index: i })}
              >
                <span className="product-picture">
                  <img
                    src={`/website/images/${image}.webp?v=2`}
                    alt=""
                    width="3840"
                    height="2160"
                    loading="lazy"
                  />
                </span>
                <span>{t.solutions.names[i]}</span>
              </button>
            ))}
          </div>
        </section>
        <section className="projects" id="projects">
          <div className="project-intro">
            <div className="eyebrow">
              {t.projects.eyebrow}
              <i />
            </div>
            <h2>{t.projects.title}</h2>
            <p>{t.projects.description}</p>
            <button
              className="text-link"
              onClick={() => open({ kind: "applications" })}
            >
              {t.projects.action}
              <Arrow />
            </button>
          </div>
          <div className="project-grid">
            {projectImages.map((image, i) => (
              <button
                className="project-card card"
                key={image}
                onClick={() => open({ kind: "project", index: i })}
              >
                <span className="project-picture">
                  <img
                    src={`/website/images/${image}.webp?v=2`}
                    alt=""
                    width="3840"
                    height="2160"
                    loading="lazy"
                  />
                </span>
                <span className="project-label">
                  <span>
                    <strong>{t.projects.names[i]}</strong>
                    <small>{t.projects.types[i]}</small>
                  </span>
                  <Arrow />
                </span>
              </button>
            ))}
          </div>
        </section>
        <section className="cta" id="contact">
          <picture>
            <source
              media="(max-width: 600px)"
              srcSet="/website/images/landscape-mobile.webp?v=2"
            />{" "}
            <img
              src="/website/images/landscape.webp?v=2"
              alt=""
              width="3840"
              height="2160"
              loading="lazy"
            />
          </picture>
          <div>
            <h2>{t.cta.title}</h2>
            <p>{t.cta.description}</p>
            <button className="btn" data-magnetic onClick={consult}>
              {t.hero.consult}
              <Arrow />
            </button>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="footer-top">
          <a className="brand" href="#home" aria-label={t.home}>
            <img
              src="/website/images/aits-logo-transparent.png?v=3"
              loading="lazy"
              alt="AITS — CCTV One Stop Service"
              width="1646"
              height="956"
            />
            <span>ALL IT SOLUTION</span>
          </a>
          <nav aria-label={t.nav[0]}>
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i}>{navItem(i, true)}</span>
            ))}
          </nav>
          <div className="socials">
            {[
              {
                name: "LINE",
                icon: "line",
                url: "https://lin.ee/MbzD6Wr",
              },
              {
                name: "YouTube",
                icon: "youtube",
                url: "https://www.youtube.com/@aitscctv9107",
              },
              {
                name: "Facebook",
                icon: "facebook",
                url: "https://web.facebook.com/aitscctv",
              },
              {
                name: "Instagram",
                icon: "instagram",
                url: "https://www.instagram.com/aitscctv/",
              },
            ].map((s) => (
              <a
                key={s.name}
                href={s.url}
                aria-label={s.name}
                target="_blank"
                rel="noreferrer"
              >
                <img
                  src={`/website/icons/${s.icon}.svg`}
                  loading="lazy"
                  width="16"
                  height="16"
                  alt=""
                />
              </a>
            ))}
          </div>
        </div>
        <div className="footer-bottom">
          <p>{t.footer.rights}</p>
          <div>
            {(["privacy", "terms", "cookies"] as const).map((kind) => (
              <button key={kind} onClick={() => open({ kind })}>
                {t.footer[kind]}
              </button>
            ))}
          </div>
        </div>
      </footer>
      <dialog
        ref={dialog}
        className="detail-dialog"
        aria-label={t.dialog.applications}
        onCancel={() => setPanel(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setPanel(null);
        }}
      >
        <div className="dialog-body">
          <button
            className="dialog-close"
            aria-label={t.close}
            onClick={() => setPanel(null)}
          >
            ×
          </button>
          {panel && (
            <>
              {panel.kind === "solution" ? (
                <>
                  <div className="eyebrow">{t.solutions.eyebrow}</div>
                  <h2>{t.solutions.names[panel.index]}</h2>
                  <img
                    className="dialog-product"
                    src={`/website/images/${productImages[panel.index]}.webp?v=2`}
                    alt=""
                  />
                  <p>{t.solutions.descriptions[panel.index]}</p>
                  <button className="btn" data-magnetic onClick={consult}>
                    {t.dialog.more}
                    <Arrow />
                  </button>
                </>
              ) : panel.kind === "project" ? (
                <>
                  <h2>{t.projects.names[panel.index]}</h2>
                  <img
                    className="dialog-project"
                    src={`/website/images/${projectImages[panel.index]}.webp?v=2`}
                    alt=""
                  />
                  <p>{t.projects.descriptions[panel.index]}</p>
                  <button className="btn" data-magnetic onClick={consult}>
                    {t.hero.consult}
                    <Arrow />
                  </button>
                </>
              ) : panel.kind === "applications" ? (
                <>
                  <h2>{t.dialog.applications}</h2>
                  {t.projects.names.map((n, i) => (
                    <button
                      className="application-row"
                      key={n}
                      onClick={() => open({ kind: "project", index: i })}
                    >
                      {n}
                      <Arrow />
                    </button>
                  ))}
                </>
              ) : panel.kind === "consultation" ? (
                <>
                  <h2>{t.dialog.consultationTitle}</h2>
                  <p>{t.dialog.consultation}</p>
                  <a
                    className="btn"
                    href="https://aitscctv.com/contact/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t.dialog.continue}
                    <Arrow />
                  </a>
                </>
              ) : panel.kind === "about" || panel.kind === "resources" ? (
                <>
                  <h2>
                    {panel.kind === "about"
                      ? t.dialog.aboutTitle
                      : t.dialog.resourcesTitle}
                  </h2>
                  <p>{t.dialog[panel.kind]}</p>
                  <button className="btn" data-magnetic onClick={consult}>
                    {t.hero.consult}
                    <Arrow />
                  </button>
                </>
              ) : (
                <>
                  <h2>{t.footer[panel.kind]}</h2>
                  <p>{t.dialog[panel.kind]}</p>
                  {panel.kind === "cookies" && (
                    <>
                      <div className="cookie-row">
                        <span>{t.dialog.essential}</span>
                        <span>{t.dialog.always}</span>
                      </div>
                      <button
                        className="btn"
                        onClick={() => {
                          try {
                            localStorage.setItem(
                              "aits-essential-preferences",
                              "accepted",
                            );
                          } catch {}
                          setSaved(true);
                        }}
                      >
                        {t.dialog.save}
                      </button>
                      <p role="status">{saved ? t.dialog.saved : ""}</p>
                    </>
                  )}
                </>
              )}
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
