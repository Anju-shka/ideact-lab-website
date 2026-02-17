import { Link } from 'react-router-dom'
import { useI18n } from '../i18n/useI18n'
import '../styles/Sidebar.css'

export default function Sidebar() {
  const { t } = useI18n()
  
  const focusAreas = [
    'focus.econDev',
    'focus.socialCohesion',
    'focus.governance',
    'focus.education',
    'focus.environment',
    'focus.digitalization',
    'focus.humanRights'
  ]
  
  const quickLinks = [
    { to: '/rreth-nesh', label: 'nav.about' }
  ]

  return (
    <aside className="sidebar">
      <div className="sidebar-section">
        <h3 className="sidebar-title">{t('home.focusAreas')}</h3>
        <div className="focus-pills">
          {focusAreas.map(area => (
            <span key={area} className="focus-pill">
              {t(area)}
            </span>
          ))}
        </div>
      </div>
      
      <div className="sidebar-section">
        <h3 className="sidebar-title">{t('home.quickLinks')}</h3>
        <nav className="quick-links">
          {quickLinks.map(link => (
            <Link key={link.to} to={link.to} className="quick-link">
              {t(link.label)}
            </Link>
          ))}
        </nav>
      </div>
    </aside>
  )
}

