import { Link } from 'react-router-dom'
import { useI18n } from '../i18n/useI18n'

export default function NotFound() {
  const { } = useI18n()

  return (
    <div className="container" style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      minHeight: '60vh',
      textAlign: 'center'
    }}>
      <h1 style={{ fontSize: '4rem', color: 'var(--navy)', marginBottom: '1rem' }}>404</h1>
      <h2 style={{ color: 'var(--muted)', marginBottom: '2rem' }}>Faqja nuk u gjet</h2>
      <p style={{ marginBottom: '2rem', maxWidth: '500px' }}>
        Faqja që po kërkoni nuk ekziston ose është zhvendosur. 
        Kthehuni në faqen kryesore për të vazhduar.
      </p>
      <Link to="/" className="btn btn-primary">
        Kthehu në Ballinë
      </Link>
    </div>
  )
}
