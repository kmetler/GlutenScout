import Icon from './Icon.jsx'

// A photo that fills its box (cropped to fit), or the gray placeholder with an image icon when
// there's no file yet. Size and shape come from `className`.
// alt: '' (the default) when the photo is decorative and the words next to it already say
//   what it shows; otherwise a short description.
export default function Photo({ src, alt = '', className = '', iconSize = 22, eager = false }) {
  if (!src) {
    return (
      <div className={`photo photo--empty ${className}`} aria-hidden="true">
        <Icon name="image" size={iconSize} />
      </div>
    )
  }
  return (
    <img
      className={`photo ${className}`}
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      aria-hidden={alt ? undefined : 'true'}
    />
  )
}

// A centered illustration with a line of words under it, for empty lists and confirmations.
export function Illustration({ src, children, size = 'md' }) {
  return (
    <div className={`illustration illustration--${size}`}>
      {src && <img src={src} alt="" aria-hidden="true" />}
      {children && <p className="t-body ink-secondary">{children}</p>}
    </div>
  )
}
