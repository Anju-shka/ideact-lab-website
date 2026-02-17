import { useState } from "react";
import Head from "../components/Head";
import Hero from "../components/Hero";
import { useI18n } from "../i18n/useI18n";
import "../styles/Home.css";

export default function Home() {
  const { t, language } = useI18n();
  const [selectedPillar, setSelectedPillar] = useState(0);
  const [expandedPartner, setExpandedPartner] = useState<number | null>(null);
  const [expandedHowWeWork, setExpandedHowWeWork] = useState<number | null>(null);
  const [openRrethNeshCard, setOpenRrethNeshCard] = useState<number | null>(null);
  const [expandedFounder, setExpandedFounder] = useState<number | null>(null);
  const [expandedBoardMember, setExpandedBoardMember] = useState<number | null>(null);
  const [contactStatus, setContactStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const partnerItems = [1, 2, 3, 4, 5].map((i) => ({
    title: t(`whoWeWorkWith.item${i}Title`),
    desc: t(`whoWeWorkWith.item${i}Desc`),
  }));

  const howWeWorkItems = [1, 2, 3, 4, 5, 6].map((i) => ({
    title: t(`howWeWork.item${i}`),
    desc: t(`howWeWork.item${i}Desc`),
  }));

  const whatWeDoPillars = [
    { key: "pillar1" },
    { key: "pillar2" },
    { key: "pillar3" },
    { key: "pillar4" },
    { key: "pillar5" },
  ].map(({ key }) => ({
    title: t(`whatWeDo.${key}.title`),
    description: t(`whatWeDo.${key}.description`),
    includes: t(`whatWeDo.${key}.includes`).split("\n").filter(Boolean),
  }));

  return (
    <>
      <Head
        title="IDEACT LAB — Laboratori i Politikave Inovative"
        description={t("hero.description")}
      />

      <div id="hero">
        <Hero
          title={t("hero.title")}
          subtitle={t("hero.subtitle")}
          description={t("hero.description")}
          cta={
            <a href="#what-we-do" className="hero-cta-button">
              {t("hero.cta")}
              <span className="hero-cta-arrow" aria-hidden>→</span>
            </a>
          }
        />
      </div>

      <main className="home-main">
        <section id="about-us" className="hero-mission">
          <div className="container">
            <div className="mission-card">
              <div className="mission-content">
                <div className="mission-badge">{language === "sq" ? "Misioni ynë" : "Our Mission"}</div>
                <p className="mission-text">{t("sections.aboutMissionText")}</p>
                <div className="mission-objectives">
                  <h3 className="mission-objectives-title">{t("objectives.title")}</h3>
                  <ul className="mission-objectives-list">
                    <li>{t("objectives.item1")}</li>
                    <li>{t("objectives.item2")}</li>
                    <li>{t("objectives.item3")}</li>
                    <li>{t("objectives.item4")}</li>
                    <li>{t("objectives.item5")}</li>
                  </ul>
                </div>
                <p className="mission-cta-wrap">
                  <a href="#rreth-nesh" className="mission-cta">
                    {t("sections.aboutCta")}
                    <span className="mission-cta-arrow" aria-hidden>→</span>
                  </a>
                </p>
              </div>
              <div className="mission-canva-image"></div>
            </div>
          </div>
        </section>

        <section id="rreth-nesh" className="rreth-nesh-section">
          <div className="container">
            <h2 className="rreth-nesh-title">{t("sections.aboutCta")}</h2>

            <div className="rreth-nesh-intro-block">
              <p className="rreth-nesh-intro">{t("sections.aboutIntro")}</p>
              <h3 className="rreth-nesh-standout">{t("sections.aboutWeStandOut")}</h3>
              <ul className="rreth-nesh-diffs">
                <li>{t("sections.aboutDiff1")}</li>
                <li>{t("sections.aboutDiff2")}</li>
                <li>{t("sections.aboutDiff3")}</li>
                <li>{t("sections.aboutDiff4")}</li>
                <li>{t("sections.aboutDiff5")}</li>
              </ul>
            </div>

            <div className="rreth-nesh-cards">
              <div className={`rreth-nesh-card ${openRrethNeshCard === 0 ? "open" : ""}`}>
                <button
                  type="button"
                  className="rreth-nesh-card-trigger"
                  onClick={() => setOpenRrethNeshCard(openRrethNeshCard === 0 ? null : 0)}
                  aria-expanded={openRrethNeshCard === 0 ? "true" : "false"}
                >
                  <span>{t("vision.title")}</span>
                  <span className="rreth-nesh-card-arrow" aria-hidden>▼</span>
                </button>
                <div className="rreth-nesh-card-content">
                  <p>{t("vision.description")}</p>
                </div>
              </div>
              <div className={`rreth-nesh-card ${openRrethNeshCard === 1 ? "open" : ""}`}>
                <button
                  type="button"
                  className="rreth-nesh-card-trigger"
                  onClick={() => setOpenRrethNeshCard(openRrethNeshCard === 1 ? null : 1)}
                  aria-expanded={openRrethNeshCard === 1 ? "true" : "false"}
                >
                  <span>{t("values.title")}</span>
                  <span className="rreth-nesh-card-arrow" aria-hidden>▼</span>
                </button>
                <div className="rreth-nesh-card-content">
                  <p className="rreth-nesh-card-intro">{t("values.intro")}</p>
                  <ul className="rreth-nesh-card-list">
                    <li>{t("values.item1")}</li>
                    <li>{t("values.item2")}</li>
                    <li>{t("values.item3")}</li>
                    <li>{t("values.item4")}</li>
                    <li>{t("values.item5")}</li>
                    <li>{t("values.item6")}</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="what-we-do" className="focus-section">
          <div className="container">
            <div className="focus-section-header">
              <h2 className="focus-section-title">
                {t("sections.whatWeDoTitle")}
              </h2>
              <p className="focus-section-subtitle">
                {t("whatWeDo.intro1")}
              </p>
              <p className="focus-section-subtitle">
                {t("whatWeDo.intro2")}
              </p>
            </div>

            <div className="focus-two-col">
              <p className="focus-scroll-hint" aria-hidden="true">
                <span className="focus-scroll-hint-text">
                  {language === "sq" ? "Rrëshqit për më shumë fusha" : "Scroll for more"}
                </span>
                <svg className="focus-scroll-hint-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </p>
              <nav className="focus-nav" aria-label={language === "sq" ? "Çfarë bëjmë" : "What We Do"}>
                {whatWeDoPillars.map((pillar, index) => (
                  <button
                    key={index}
                    type="button"
                    className={`focus-nav-item ${
                      selectedPillar === index ? "active" : ""
                    }`}
                    onClick={() => setSelectedPillar(index)}
                  >
                    {pillar.title}
                  </button>
                ))}
              </nav>

              <div className="focus-panel">
                <div key={selectedPillar} className="focus-panel-content">
                  <h3 className="focus-panel-title">
                    {whatWeDoPillars[selectedPillar].title}
                  </h3>
                  <p className="focus-panel-description">
                    {whatWeDoPillars[selectedPillar].description}
                  </p>
                  <div className="focus-panel-details">
                    <div className="focus-detail-item">
                      <div className="focus-detail-label">
                        {language === "sq" ? "Përfshin:" : "Includes:"}
                      </div>
                      <ul className="focus-includes-list">
                        {whatWeDoPillars[selectedPillar].includes.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <p className="focus-section-cta-wrap">
              <a href="#contact" className="focus-section-cta">
                {t("whatWeDo.sectionCta")}
                <span className="focus-section-cta-arrow" aria-hidden>→</span>
              </a>
            </p>
          </div>
        </section>

        <section id="how-we-work" className="how-we-work-section">
          <div className="container">
            <div className="section-header">
              <div className="section-title">
                <h2>{t("howWeWork.title")}</h2>
              </div>
              <p className="how-we-work-intro">{t("howWeWork.intro")}</p>
            </div>
            <p className="how-we-work-hint">{t("howWeWork.clickForMore")}</p>
            <div className="how-we-work-accordion">
              {howWeWorkItems.map((item, index) => (
                <div key={index} className="how-we-work-item">
                  <button
                    type="button"
                    className={`how-we-work-trigger ${expandedHowWeWork === index ? "open" : ""}`}
                    onClick={() => setExpandedHowWeWork(expandedHowWeWork === index ? null : index)}
                    aria-expanded={expandedHowWeWork === index ? "true" : "false"}
                  >
                    <span>{item.title}</span>
                  </button>
                  {expandedHowWeWork === index && (
                    <div className="how-we-work-desc" role="region">
                      <p>{item.desc}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <p className="how-we-work-closing">{t("howWeWork.closing")}</p>
            <p className="how-we-work-cta">
              <a href="#contact">
                {t("howWeWork.cta")}
                <span className="how-we-work-cta-arrow" aria-hidden>→</span>
              </a>
            </p>
          </div>
        </section>

        <section id="who-we-work-with" className="who-we-work-with-section">
          <div className="container">
            <div className="section-header">
              <div className="section-title">
                <h2>{t("whoWeWorkWith.title")}</h2>
              </div>
              <p className="who-we-work-with-intro">{t("whoWeWorkWith.intro")}</p>
            </div>
            <p className="who-we-work-with-hint">{t("whoWeWorkWith.clickForMore")}</p>
            <div className="who-we-work-with-accordion">
              {partnerItems.map((item, index) => (
                <div key={index} className="who-we-work-with-item">
                  <button
                    type="button"
                    className={`who-we-work-with-trigger ${expandedPartner === index ? "open" : ""}`}
                    onClick={() => setExpandedPartner(expandedPartner === index ? null : index)}
                    aria-expanded={expandedPartner === index ? "true" : "false"}
                  >
                    <span>{item.title}</span>
                  </button>
                  {expandedPartner === index && (
                    <div className="who-we-work-with-desc" role="region">
                      <p>{item.desc}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <p className="who-we-work-with-closing">{t("whoWeWorkWith.closing")}</p>
            <p className="who-we-work-with-cta">
              <a href="#contact">
                {t("whoWeWorkWith.cta")}
                <span className="who-we-work-with-cta-arrow" aria-hidden>→</span>
              </a>
            </p>
          </div>
        </section>

        <section id="founders" className="founders-section">
          <div className="container">
            <div className="section-header">
              <div className="section-title">
                <h2>{t("about.teamTitle")}</h2>
              </div>
              <p className="section-subtitle">{t("about.teamSubtitle")}</p>
            </div>
            <div className="founders-content">
              <div className="founder-card">
                <div className="founder-info">
                  <h3>{t("about.teamElonaName")}</h3>
                  <div className="founder-role-wrap">
                    <p className="founder-role">{t("about.teamElonaRole")}</p>
                    <button
                      type="button"
                      className={`founder-toggle ${expandedFounder === 0 ? "open" : ""}`}
                      onClick={() => setExpandedFounder(expandedFounder === 0 ? null : 0)}
                      aria-expanded={expandedFounder === 0 ? "true" : "false"}
                    >
                      <span className="founder-toggle-label">{expandedFounder === 0 ? t("howWeWork.clickForLess") : t("howWeWork.clickForMore")}</span>
                      <span className="founder-toggle-arrow" aria-hidden>→</span>
                    </button>
                  </div>
                  {expandedFounder === 0 && (
                    <div className="founder-detail">
                      <p className="founder-bio">{t("about.teamElonaBio1")}</p>
                      <p className="founder-bio">{t("about.teamElonaBio2")}</p>
                      <a href={`mailto:${t("about.teamElonaEmail")}`} className="founder-email">{t("about.teamElonaEmail")}</a>
                    </div>
                  )}
                </div>
              </div>
              <div className="founder-card">
                <div className="founder-info">
                  <h3>{t("about.teamEdliraName")}</h3>
                  <div className="founder-role-wrap">
                    <p className="founder-role">{t("about.teamEdliraRole")}</p>
                    <button
                      type="button"
                      className={`founder-toggle ${expandedFounder === 1 ? "open" : ""}`}
                      onClick={() => setExpandedFounder(expandedFounder === 1 ? null : 1)}
                      aria-expanded={expandedFounder === 1 ? "true" : "false"}
                    >
                      <span className="founder-toggle-label">{expandedFounder === 1 ? t("howWeWork.clickForLess") : t("howWeWork.clickForMore")}</span>
                      <span className="founder-toggle-arrow" aria-hidden>→</span>
                    </button>
                  </div>
                  {expandedFounder === 1 && (
                    <div className="founder-detail">
                      <p className="founder-bio">{t("about.teamEdliraBio1")}</p>
                      <p className="founder-bio">{t("about.teamEdliraBio2")}</p>
                      <a href={`mailto:${t("about.teamEdliraEmail")}`} className="founder-email">{t("about.teamEdliraEmail")}</a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="board" className="board-section">
          <div className="container">
            <div className="section-header">
              <div className="section-title">
                <h2>{t("about.board")}</h2>
              </div>
              <p className="section-subtitle">{t("about.boardText")}</p>
            </div>
            <div className="board-content">
              <div className="board-member">
                <div className="board-member-info">
                  <img src="/OltaQejvaniIdeact.png" alt="Olta Qejvani" className="board-member-photo" width={160} height={160} />
                  <h3>PhD Olta QEJVANI</h3>
                  <p className="board-member-role">{t("about.boardMemberRole")}</p>
                  <button
                    type="button"
                    className={`board-member-toggle ${expandedBoardMember === 0 ? "open" : ""}`}
                    onClick={() => setExpandedBoardMember(expandedBoardMember === 0 ? null : 0)}
                    aria-expanded={expandedBoardMember === 0 ? "true" : "false"}
                  >
                    <span className="board-member-toggle-label">{expandedBoardMember === 0 ? t("howWeWork.clickForLess") : t("howWeWork.clickForMore")}</span>
                    <span className="board-member-toggle-arrow" aria-hidden>→</span>
                  </button>
                </div>
                {expandedBoardMember === 0 && (
                  <div className="board-member-detail">
                    <p className="board-member-bio">{t("about.boardMember1Bio")}</p>
                  </div>
                )}
              </div>
              <div className="board-member">
                <div className="board-member-info">
                  <img src="/NedaNaumiIdeact.png" alt="Neda Naumi" className="board-member-photo" width={160} height={160} />
                  <h3>Neda NAUMI</h3>
                  <p className="board-member-role">{t("about.boardMemberRole")}</p>
                  <button
                    type="button"
                    className={`board-member-toggle ${expandedBoardMember === 1 ? "open" : ""}`}
                    onClick={() => setExpandedBoardMember(expandedBoardMember === 1 ? null : 1)}
                    aria-expanded={expandedBoardMember === 1 ? "true" : "false"}
                  >
                    <span className="board-member-toggle-label">{expandedBoardMember === 1 ? t("howWeWork.clickForLess") : t("howWeWork.clickForMore")}</span>
                    <span className="board-member-toggle-arrow" aria-hidden>→</span>
                  </button>
                </div>
                {expandedBoardMember === 1 && (
                  <div className="board-member-detail">
                    <p className="board-member-bio">{t("about.boardMember2Bio")}</p>
                  </div>
                )}
              </div>
              <div className="board-member">
                <div className="board-member-info">
                  <img src="/erjonsaraciIdeact.png" alt="Erjon Saraçi" className="board-member-photo" width={160} height={160} />
                  <h3>Erjon SARAÇI</h3>
                  <p className="board-member-role">{t("about.boardMemberRole")}</p>
                  <button
                    type="button"
                    className={`board-member-toggle ${expandedBoardMember === 2 ? "open" : ""}`}
                    onClick={() => setExpandedBoardMember(expandedBoardMember === 2 ? null : 2)}
                    aria-expanded={expandedBoardMember === 2 ? "true" : "false"}
                  >
                    <span className="board-member-toggle-label">{expandedBoardMember === 2 ? t("howWeWork.clickForLess") : t("howWeWork.clickForMore")}</span>
                    <span className="board-member-toggle-arrow" aria-hidden>→</span>
                  </button>
                </div>
                {expandedBoardMember === 2 && (
                  <div className="board-member-detail">
                    <p className="board-member-bio">{t("about.boardMember3Bio")}</p>
                  </div>
                )}
              </div>
            </div>
            <div className="board-info">
              <p>{t("about.boardNote")}</p>
            </div>
          </div>
        </section>

        <section id="governance" className="governance-section">
          <div className="container">
            <div className="section-header">
              <div className="section-title">
                <h2>{t("governance.title")}</h2>
              </div>
              <p className="section-subtitle">{t("governance.subtitle")}</p>
            </div>
            <div className="governance-content">
              <div className="governance-structure">
                <div className="structure-card">
                  <h3>{t("governance.assemblyTitle")}</h3>
                  <p>{t("governance.assemblyText")}</p>
                </div>
                <div className="structure-card">
                  <h3>{t("governance.boardTitle")}</h3>
                  <p>{t("governance.boardText")}</p>
                </div>
                <div className="structure-card">
                  <h3>{t("governance.executiveTitle")}</h3>
                  <p>{t("governance.executiveText")}</p>
                </div>
                <div className="structure-card">
                  <h3>{t("governance.unitsTitle")}</h3>
                  <p>{t("governance.unitsText")}</p>
                </div>
              </div>
            </div>

            <div className="legal-framework">
              <div className="legal-card">
                <h3>{t("governance.legalTitle")}</h3>
                <p>{t("governance.legalText")}</p>
              </div>

              <div className="legal-info">
                <div className="legal-item">
                  <h4>{t("governance.headquarters")}</h4>
                  <p>{t("governance.address")}</p>
                </div>
                <div className="legal-item">
                  <h4>{t("governance.englishDesignation")}</h4>
                  <p>{t("governance.englishName")}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="container contact-section-inner">
            <div className="section-header contact-section-header">
              <div className="section-title">
                <h2>{t("contact.contactUs")}</h2>
              </div>
              <p className="section-subtitle">{t("contact.contactText")}</p>
            </div>
            <div className="contact-form-wrap">
            <form
              className="contact-form"
              name="contact"
              method="POST"
              action="/"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={async (e) => {
                e.preventDefault();
                const form = e.currentTarget;
                setContactStatus("sending");
                const formData = new FormData(form);
                formData.append("form-name", "contact");
                try {
                  const params = new URLSearchParams();
                  for (const [k, v] of formData.entries()) {
                    if (typeof v === "string") params.append(k, v);
                  }
                  const body = params.toString();
                  const res = await fetch("/", {
                    method: "POST",
                    headers: { "Content-Type": "application/x-www-form-urlencoded" },
                    body,
                  });
                  if (res.ok) {
                    setContactStatus("success");
                    form.reset();
                  } else {
                    setContactStatus("error");
                  }
                } catch {
                  setContactStatus("error");
                }
              }}
            >
              <input type="hidden" name="form-name" value="contact" />
              <p className="contact-form-honeypot">
                <label>
                  Don't fill this out: <input name="bot-field" aria-hidden="true" tabIndex={-1} />
                </label>
              </p>
              <label htmlFor="contact-name">{t("contact.contactFormName")}</label>
              <input id="contact-name" name="name" type="text" required aria-required="true" />
              <label htmlFor="contact-email">{t("contact.contactFormEmail")}</label>
              <input id="contact-email" name="email" type="email" required aria-required="true" />
              <label htmlFor="contact-org">{t("contact.contactFormOrganization")}</label>
              <input id="contact-org" name="organization" type="text" />
              <label htmlFor="contact-msg">{t("contact.contactFormMessage")}</label>
              <textarea id="contact-msg" name="message" rows={4} required aria-required="true" />
              {contactStatus === "success" && (
                <p className="contact-form-message contact-form-success" role="status">
                  {t("contact.contactFormAccepted")}
                </p>
              )}
              {contactStatus === "error" && (
                <p className="contact-form-message contact-form-error" role="alert">
                  {t("contact.contactFormError")}
                </p>
              )}
              <button type="submit" className="contact-form-submit" disabled={contactStatus === "sending"}>
                {contactStatus === "sending" ? (language === "sq" ? "Duke dërguar…" : "Sending…") : t("contact.contactCta")}
              </button>
            </form>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
