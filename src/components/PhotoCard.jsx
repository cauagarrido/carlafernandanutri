export default function PhotoCard({ photo, className = '', eager = false }) {
  return <a className={`photo-card ${photo.variant} ${className}`} href={photo.href} target="_blank" rel="noreferrer" aria-label="Ver fotografia original de Carla no Instagram">
    <img src={photo.src} alt={photo.alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} />
    <span className="photo-card__label">Carla Fernanda <span aria-hidden="true">↗</span></span>
  </a>;
}
