import { useI18n } from "../i18n/useI18n";
import Head from "../components/Head";
import Map from "../components/Map";
import "../styles/Contact.css";

export default function Contact() {
  const { t } = useI18n();

  return (
    <>
      <Head 
        title={`${t('contact.title')} — IDEACT LAB`}
        description="Kontaktoni IDEACT LAB për kërkime, konsulencë dhe bashkëpunime në politika publike."
      />
      
      <main className="container contact-page">
        <h1 className="page-title">{t("contact.title")}</h1>

        <div className="contact-grid">
          <section className="card contact-info-card">
            <h2>{t("contact.infoTitle")}</h2>

            <div className="contact-item">
              <div className="contact-icon-box">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" fill="currentColor"/>
                </svg>
              </div>
              <div>
                <strong>{t("contact.address")}</strong>
                <p>Rr. e Elbasanit, P.89, Ap.22<br/>Tiranë, Albania</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon-box">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5" fill="currentColor"/>
                </svg>
              </div>
              <div>
                <strong>{t("contact.email")}</strong>
                <p><a className="contact-link" href="mailto:info@ideactlab.org">info@ideactlab.org</a></p>
              </div>
            </div>
          </section>

          <section className="map-section">
            <Map height={400} />
          </section>
        </div>
      </main>
    </>
  );
}