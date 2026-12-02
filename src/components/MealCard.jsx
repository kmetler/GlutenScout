import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import Photo from './Photo.jsx'
import { mealPhoto } from '../data/images.js'
import StarRating from './StarRating.jsx'
import PrecautionBadge from './PrecautionBadge.jsx'
import { ReviewerTag } from './ReviewCard.jsx'
import { useStore } from '../data/store.jsx'
import { useDistance } from '../screens/discover/discoverStore.js'

// Meal / restaurant card, reused on browse, detail and saved screens.
// Shows the dated evidence before the food rating, and says it can be opened ("See details").
// evidence: optional { tone: 'confirmed' | 'conflict' | 'unverified', icon, text } — one line in
//   words that replaces the plain "Last verified" line. The text must include the date.
// compact: photo, meal and restaurant only, for pick-a-meal lists.
// verifiedBy: optional { tags: [{ type, count }], none } — who confirmed the practices, as
//   reviewer-type tags (Celiac ×3). `none` is the words shown when no one counts yet.
// ingredients: optional { tone, icon, text } — "Ingredients: 2 to ask about", so diners can see
//   at a glance whether questions remain before ordering (added after user testing).
export default function MealCard({
  meal,
  to = `/meals/${meal.id}`,
  evidence,
  verifiedBy,
  ingredients,
  compact = false,
}) {
  const { rating, count } = useStore().ratingOf(meal.id)
  const distance = useDistance()
  if (compact) {
    return (
      <Link className="meal-card meal-card--compact" to={to}>
        <Photo className="meal-card__photo" src={mealPhoto(meal.id, 'thumb')} />
        <div className="meal-card__main">
          <h3 className="t-card-header">{meal.name}</h3>
          <p className="t-meta ink-secondary">{meal.restaurant}</p>
        </div>
        <span className="list-row__chevron">
          <Icon name="chevron" />
        </span>
      </Link>
    )
  }

  return (
    <Link className="meal-card" to={to}>
      <Photo className="meal-card__photo" src={mealPhoto(meal.id, 'thumb')} />
      <div className="meal-card__main">
        <h3 className="t-card-header">{meal.name}</h3>
        <p className="t-meta ink-secondary">
          {meal.restaurant} · {distance(meal)}
        </p>
        {evidence ? (
          <p className={`meal-card__evidence t-meta is-${evidence.tone}`}>
            <Icon name={evidence.icon} size={14} />
            <span>{evidence.text}</span>
          </p>
        ) : (
          <p className="meal-card__date t-meta">
            <Icon name="clock" size={14} />
            Last verified {meal.lastVerified}
          </p>
        )}
        {verifiedBy && (
          <p className="meal-card__who t-meta">
            {verifiedBy.tags.length ? (
              <>
                <span className="ink-secondary">Verified by</span>
                {verifiedBy.tags.map(({ type, count: n }) => (
                  <ReviewerTag key={type} type={`${type} ×${n}`} />
                ))}
              </>
            ) : (
              <span className="meal-card__who-none">{verifiedBy.none}</span>
            )}
          </p>
        )}
        {ingredients && (
          <p className={`meal-card__evidence meal-card__ingredients t-meta is-${ingredients.tone}`}>
            <Icon name={ingredients.icon} size={14} />
            <span>Ingredients: {ingredients.text}</span>
          </p>
        )}
        <div className="meal-card__badges">
          {meal.precautions.map((p) => (
            <PrecautionBadge key={p.label} state={p.state}>
              {p.label}
            </PrecautionBadge>
          ))}
        </div>
        <div className="meal-card__foot">
          <StarRating value={rating} count={count} size={14} />
          <span className="meal-card__more t-meta">
            See details
            <Icon name="chevron" size={16} />
          </span>
        </div>
      </div>
    </Link>
  )
}
