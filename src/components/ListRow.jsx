import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import Photo from './Photo.jsx'

// Tappable row: section links, settings, help topics.
// image: optional photo URL shown as a small thumbnail instead of the icon (null shows the
//   gray placeholder, so rows in one list stay lined up).
export default function ListRow({ to, icon, image, title, detail }) {
  return (
    <Link className="list-row" to={to}>
      {image !== undefined ? (
        <Photo className="list-row__photo" src={image} />
      ) : icon && (
        <span className="list-row__icon">
          <Icon name={icon} size={22} />
        </span>
      )}
      <span className="list-row__main">
        <span className="list-row__title t-card-header">{title}</span>
        {detail && <span className="list-row__detail t-meta ink-secondary">{detail}</span>}
      </span>
      <span className="list-row__chevron">
        <Icon name="chevron" />
      </span>
    </Link>
  )
}
