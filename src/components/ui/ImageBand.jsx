import { Link } from 'react-router-dom'

export default function ImageBand({
  eyebrow,
  title,
  text,
  image,
  imageAlt = '',
  sliderImages = [],
  className = '',
  contentClassName = '',
  primaryLabel,
  primaryTo = '/contact',
  secondaryLabel,
  secondaryTo,
  titleTag = 'h2',
  children,
}) {
  const slides = sliderImages.length ? [...sliderImages, ...sliderImages] : []
  const TitleTag = titleTag

  return (
    <div className={`image-band ${slides.length ? 'is-slider' : 'is-static'} ${className}`.trim()}>
      <div className="image-band-media" aria-hidden="true">
        {slides.length ? (
          <div className="image-band-slider-track">
            {slides.map((slide, index) => (
              <div key={`${slide.src}-${index}`} className="image-band-slide">
                <img src={slide.src} alt="" className="image-band-image" loading="lazy" />
              </div>
            ))}
          </div>
        ) : (
          <img src={image} alt={imageAlt} className="image-band-image" loading="lazy" />
        )}
        <div className="image-band-overlay" />
      </div>

      <div className={`image-band-content ${contentClassName}`.trim()}>
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        {title ? <TitleTag>{title}</TitleTag> : null}
        {text ? <p className="section-text">{text}</p> : null}

        {primaryLabel || secondaryLabel ? (
          <div className="actions image-band-actions">
            {primaryLabel ? (
              <Link to={primaryTo} className="btn btn-primary">
                {primaryLabel}
              </Link>
            ) : null}
            {secondaryLabel ? (
              <Link to={secondaryTo} className="btn btn-secondary">
                {secondaryLabel}
              </Link>
            ) : null}
          </div>
        ) : null}

        {children}
      </div>
    </div>
  )
}
