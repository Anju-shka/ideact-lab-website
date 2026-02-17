import { ReactNode } from 'react'
import '../styles/Hero.css'

interface HeroProps {
  title: string
  subtitle?: string
  description?: string
  cta?: ReactNode
}

export default function Hero({ title, subtitle, description, cta }: HeroProps) {
  return (
    <section className="hero">
      <div className="hero-background">
        <div className="hero-overlay"></div>
      </div>
      <div className="hero-content">
        <div className="hero-text">
          <div className="hero-badge">IDEACT LAB</div>
          <h1 className="hero-title">{title}</h1>
          {subtitle && <p className="hero-subtitle">{subtitle}</p>}
          {description && (
            <div className="hero-description">
              {description.split(/\n\n+/).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          )}
          {cta && <div className="hero-cta">{cta}</div>}
        </div>
        <div className="hero-visual">
        </div>
      </div>
    </section>
  )
}

