import { Link } from 'react-router-dom'
import { Button, Icon, Illustration, Photo, ScreenHeader } from '../../components'
import { mealPhoto, uiImage } from '../../data/images.js'
import { findMeal } from '../../data/sample.js'
import { useAccount } from './accountStore.js'
import { daysSince } from './data.js'

// Evidence older than this is flagged on saved meals (research insight #2: recency matters).
export const STALE_AFTER_DAYS = 90

// Saved meals are ones a diner already decided on, so the tab is just the meals: photo and
// name, tap for everything else. The one thing kept is a small flag when the evidence has
// changed since (old, or reports now disagree), so a saved meal never looks fine when it isn't.
export function needsCheck(meal) {
  const age = daysSince(meal.lastVerified)
  return (age != null && age > STALE_AFTER_DAYS) || meal.precautions.some((p) => p.state === 'conflict')
}

export default function SavedMeals() {
  const { account } = useAccount()
  const meals = account.saved.map(findMeal).filter(Boolean)

  return (
    <>
      <ScreenHeader title="Saved" back={false} />

      {meals.length > 0 ? (
        <ul className="saved-grid" aria-label="Saved meals">
          {meals.map((meal) => {
            const flag = needsCheck(meal)
            return (
              <li key={meal.id}>
                <Link className="saved-tile" to={`/meals/${meal.id}`}>
                  <span className="saved-tile__media">
                    <Photo className="saved-tile__photo" src={mealPhoto(meal.id, 'thumb')} />
                    {flag && (
                      <span className="saved-tile__flag">
                        <Icon name="triangle" size={14} />
                        Check again
                      </span>
                    )}
                  </span>
                  <span className="saved-tile__name t-card-header">{meal.name}</span>
                  <span className="t-meta ink-secondary">{meal.restaurant}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      ) : (
        <div className="section stack-4">
          <Illustration src={uiImage('empty-saved')}>No saved meals yet.</Illustration>
          <Button variant="primary" block to="/discover">
            Find meals
          </Button>
        </div>
      )}
    </>
  )
}
