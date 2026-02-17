import { useEffect } from 'react'

interface HeadProps {
  title?: string
  description?: string
}

export default function Head({ title, description }: HeadProps) {
  useEffect(() => {
    if (title) {
      document.title = title
    }
    
    if (description) {
      const metaDescription = document.querySelector('meta[name="description"]')
      if (metaDescription) {
        metaDescription.setAttribute('content', description)
      }
      
      const ogDescription = document.querySelector('meta[property="og:description"]')
      if (ogDescription) {
        ogDescription.setAttribute('content', description)
      }
    }
  }, [title, description])

  return null
}
