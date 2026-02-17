import '../styles/NewsCard.css'

interface NewsCardProps {
  title: string
  excerpt: string
  category: string
  date: string
  color?: 'green' | 'teal' | 'orange' | 'yellow' | 'purple' | 'blue'
  image?: string
}

export default function NewsCard({ 
  title, 
  excerpt, 
  category, 
  date,
  color = 'teal',
  image
}: NewsCardProps) {
  return (
    <article className={`news-card news-card--${color}`}>
      <div className="news-stripe"></div>
      {image && (
        <div className="news-thumbnail">
          <img src={image} alt={title} loading="lazy" />
        </div>
      )}
      <div className="news-content">
        <div className="news-header">
          <span className="news-category">{category}</span>
          <span className="news-date">{date}</span>
        </div>
        <h3 className="news-title">{title}</h3>
        <p className="news-excerpt">{excerpt}</p>
      </div>
    </article>
  )
}

