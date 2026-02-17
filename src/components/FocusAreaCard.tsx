import '../styles/FocusAreaCard.css';

interface FocusAreaCardProps {
  title: string;
  description: string;
  image: string;
  alt?: string;
}

export default function FocusAreaCard({ 
  title, 
  description, 
  image, 
  alt = "" 
}: FocusAreaCardProps) {
  return (
    <article className="focus-card">
      <div className="img-wrap">
        <img src={image} alt={alt} loading="lazy" />
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}
