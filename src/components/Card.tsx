import { ReactNode } from 'react'
import '../styles/Card.css'

interface CardProps {
  title: string
  excerpt?: string
  children?: ReactNode
  className?: string
}

export default function Card({ title, excerpt, children, className = '' }: CardProps) {
  return (
    <div className={`card-component ${className}`}>
      <h3 className="card-title">{title}</h3>
      {excerpt && <p className="card-excerpt">{excerpt}</p>}
      {children}
    </div>
  )
}

