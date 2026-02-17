import { useI18n } from '../i18n/useI18n'
import '../styles/Footer.css'

export default function Footer() {
  const { t } = useI18n()
  const currentYear = new Date().getFullYear()

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-main">
            <div className="footer-brand">
              <div className="footer-badge">IDEACT LAB</div>
              <p className="footer-tagline">{t('footer.tagline')}</p>
            </div>
            
            <div className="footer-links">
              <div className="footer-column footer-nav-column">
                <h4 className="footer-column-title">{t('footer.navTitle')}</h4>
                <nav className="footer-nav">
                  <div className="footer-nav-group">
                    <button type="button" className="footer-nav-link" onClick={() => scrollToSection('hero')}>
                      {t('footer.navHero')}
                    </button>
                    <button type="button" className="footer-nav-link" onClick={() => scrollToSection('about-us')}>
                      {t('footer.navMission')}
                    </button>
                    <button type="button" className="footer-nav-link" onClick={() => scrollToSection('rreth-nesh')}>
                      {t('footer.navAbout')}
                    </button>
                    <button type="button" className="footer-nav-link" onClick={() => scrollToSection('what-we-do')}>
                      {t('footer.navWhatWeDo')}
                    </button>
                    <button type="button" className="footer-nav-link" onClick={() => scrollToSection('how-we-work')}>
                      {t('footer.navHowWeWork')}
                    </button>
                  </div>
                  <div className="footer-nav-group">
                    <button type="button" className="footer-nav-link" onClick={() => scrollToSection('who-we-work-with')}>
                      {t('footer.navWhoWeWorkWith')}
                    </button>
                    <button type="button" className="footer-nav-link" onClick={() => scrollToSection('founders')}>
                      {t('footer.navTeam')}
                    </button>
                    <button type="button" className="footer-nav-link" onClick={() => scrollToSection('board')}>
                      {t('footer.navBoard')}
                    </button>
                    <button type="button" className="footer-nav-link" onClick={() => scrollToSection('governance')}>
                      {t('footer.navGovernance')}
                    </button>
                    <button type="button" className="footer-nav-link" onClick={() => scrollToSection('contact')}>
                      {t('footer.navContact')}
                    </button>
                  </div>
                </nav>
              </div>
              
              <div className="footer-column">
                <h4 className="footer-column-title">{t('footer.contactTitle')}</h4>
                <div className="footer-contact">
                  <div className="footer-contact-item">
                    <div className="footer-contact-icon">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" fill="currentColor"/>
                      </svg>
                    </div>
                    <div>
                      <h5>{t('footer.addressLabel')}</h5>
                      <p className="footer-address-value">{t('footer.addressValue')}</p>
                    </div>
                  </div>
                  <div className="footer-contact-item">
                    <div className="footer-contact-icon">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                        <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5" fill="currentColor"/>
                      </svg>
                    </div>
                    <div>
                      <h5>Email</h5>
                      <p><a href="mailto:info@ideactlab.org">info@ideactlab.org</a></p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="footer-column footer-map-column">
                <h4 className="footer-column-title">{t('footer.locationTitle')}</h4>
                <div className="footer-map-wrap">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d749.1412637929183!2d19.830763708067916!3d41.31832470704447!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x13503120337e1b53%3A0x4a5348f50426797c!2sRruga%20e%20Elbasanit%2089%2C%20Tiran%C3%AB%2C%20Albania!5e0!3m2!1sen!2s!4v1770633618146!5m2!1sen!2s"
                    width="100%"
                    height="160"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="IDEACT LAB – Rruga e Elbasanit 89, Tiranë"
                  />
                  <a
                    href="https://maps.app.goo.gl/JGkbU5k4dHnXHWxf9"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-map-open-link"
                  >
                    {t('footer.viewOnMaps')}
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>© {currentYear} IDEACT LAB. {t('footer.rights')}.</p>
          </div>
        </div>

      </div>
    </footer>
  )
}
