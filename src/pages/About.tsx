import { useI18n } from '../i18n/useI18n'
import Head from '../components/Head'
import Hero from '../components/Hero'
import '../styles/About.css'

export default function About() {
  const { t } = useI18n()

  const focusAreas = [
    {
      title: "Zhvillimi Ekonomik",
      description: "IDEACT LAB kontribuon në hartimin e politikave ekonomike që nxisin konkurrueshmërinë, investimet e qëndrueshme dhe zhvillimin rajonal. Përmes kërkimeve empirike, analizon strukturën ekonomike kombëtare dhe ofron rekomandime për reforma efektive.",
      color: "teal"
    },
    {
      title: "Kohezioni Social",
      description: "Promovon politika gjithëpërfshirëse për integrimin social dhe fuqizimin e grupeve vulnerabël. Qasja e saj bazohet në barazi, solidaritet dhe pjesëmarrje aktive në proceset publike.",
      color: "green"
    },
    {
      title: "Qeverisja e Mirë",
      description: "Mbështet transparencën, përgjegjshmërinë dhe efikasitetin institucional përmes analizave të politikave, matjes së performancës dhe nxitjes së integritetit publik. Përfshin edhe zhvillimin e mekanizmave për monitorim dhe pjesëmarrje qytetare.",
      color: "orange"
    },
    {
      title: "Arsimi dhe Punësimi",
      description: "Analizon sistemin arsimor dhe tregun e punës, duke propozuar politika për përmirësimin e cilësisë së arsimit, trajnimit profesional dhe zhvillimit të kapitalit njerëzor.",
      color: "yellow"
    },
    {
      title: "Mjedisi dhe Inovacioni",
      description: "Promovon politika të qëndrueshme mjedisore dhe projekte inovative për mbrojtjen e burimeve natyrore. Fokusohet në menaxhimin e mbetjeve, energjinë e rinovueshme dhe zhvillimin e gjelbër.",
      color: "green"
    },
    {
      title: "Digjitalizimi",
      description: "Kërkon të integrojë teknologjinë në qeverisje përmes transformimit digjital, të dhënave të hapura dhe inovacionit publik. Synon që institucionet publike të bëhen më efikase dhe më të qasshme për qytetarët.",
      color: "teal"
    }
  ]

  const boardMembers = [
    { name: "Olta QEJVANI" },
    { name: "Neda NAUMI" },
    { name: "Erjon SARAÇI" }
  ]


  return (
    <>
      <Head 
        title={`${t('about.title')} — IDEACT LAB`}
        description={t('about.mission.text')}
      />
      
      <Hero 
        title={t('about.title')}
      />

      <main className="container about-page">
        <div className="about-content">
          <section className="about-section">
            <h2>{t('about.overviewTitle')}</h2>
            <div className="logo-section">
              <img src="/Logo1.png" alt="IDEACT LAB Logo" className="about-logo" />
            </div>
            <p className="lead-text">
              {t('about.overviewText1')}
            </p>
            <p>
              {t('about.overviewText2')}
            </p>
            
            <div className="vision-objectives">
              <div className="vision-card">
                <h3>{t('about.mission')}</h3>
                <p>{t('about.missionText')}</p>
              </div>
              
              <div className="vision-card">
                <h3>{t('about.vision')}</h3>
                <p>{t('about.visionText')}</p>
              </div>
            </div>
            
            <div className="objectives-card">
              <h3>{t('about.objectives')}</h3>
              <ul>
                <li>{t('about.objective1')}</li>
                <li>{t('about.objective2')}</li>
                <li>{t('about.objective3')}</li>
                <li>{t('about.objective4')}</li>
                <li>{t('about.objective5')}</li>
              </ul>
            </div>
          </section>

          <section className="about-section">
            <h2>{t('about.focusAreasTitle')}</h2>
            <div className="focus-areas-grid">
              {focusAreas.map((area, index) => (
                <div key={index} className={`focus-area-card focus-area-card--${area.color}`}>
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="about-section">
            <h2>{t('about.founders')}</h2>
            <div className="founders-grid">
              <div className="founder-card">
                <h3>Elona Gjika</h3>
                <p className="email">elona.gjika01@gmail.com</p>
              </div>
              <div className="founder-card">
                <h3>Edlira Shima</h3>
                <p className="email">engjeci@yahoo.com</p>
              </div>
            </div>
          </section>

          <section className="about-section">
            <h2>{t('about.board')}</h2>
            <p className="lead-text">
              {t('about.boardText')}
            </p>
            <div className="board-grid">
              {boardMembers.map((member, index) => (
                <div key={index} className="board-member-card">
                  <h3>{member.name}</h3>
                  <p>{t('about.boardMemberRole')}</p>
                </div>
              ))}
            </div>
            <p className="board-note">
              {t('about.boardNote')}
            </p>
          </section>

          <section className="about-section">
            <h2>{t('about.legal')}</h2>
            <p>{t('governance.legalText')}</p>
            <div className="legal-info">
              <div className="legal-item">
                <h4>{t('governance.headquarters')}</h4>
                <p>{t('governance.address')}</p>
              </div>
              <div className="legal-item">
                <h4>{t('governance.englishDesignation')}</h4>
                <p>{t('governance.englishName')}</p>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  )
}
