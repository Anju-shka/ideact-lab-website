import { useI18n } from '../i18n/useI18n'
import '../styles/PublicationCard.css'

interface PublicationCardProps {
  titleSq: string
  titleEn: string
  date: string
  pages: number
  thumbnail?: string
  pdfUrl?: string
  excerpt?: string
  category?: string
  authors?: string
  languageInfo?: string
}

export default function PublicationCard({ 
  titleSq, 
  titleEn, 
  date, 
  pages, 
  thumbnail, 
  excerpt,
  category,
  authors,
  languageInfo
}: PublicationCardProps) {
  const { language } = useI18n()
  const title = language === 'sq' ? titleSq : titleEn

  return (
    <article className="pub">
      <div className="pub-thumbnail">
        <img 
          src={thumbnail || "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=240&h=160&fit=crop&crop=center"} 
          alt={title} 
          loading="lazy" 
        />
      </div>
      <div className="pub-content">
        {category && <div className="pub-category">{category}</div>}
        <h3>{title}</h3>
        {titleEn && language === 'sq' && (
          <p className="muted">{titleEn}</p>
        )}
        <div className="pub-meta">
          <p className="meta">{date} • {pages} faqe</p>
          {authors && <p className="authors">Autorë: {authors}</p>}
          {languageInfo && <p className="language">Gjuhë: {languageInfo}</p>}
        </div>
        {excerpt && <p className="excerpt">{excerpt}</p>}
      </div>
    </article>
  )
}

