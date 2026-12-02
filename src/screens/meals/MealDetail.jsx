import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import {
  FilterChip,
  FilterChips,
  Icon,
  Photo,
  ScreenHeader,
  StarRating,
} from '../../components'
import { mealPhoto } from '../../data/images.js'
import { REVIEWER_TYPES } from '../../data/practices.js'
import { findRestaurant } from '../../data/sample.js'
import { useAccount } from '../account/accountStore.js'
import { applyReportOrder } from '../account/shared.jsx'
import { useDistance } from '../discover/discoverStore.js'
import { openDirections } from '../discover/shared.jsx'
import { useStore } from '../../data/store.jsx'
import { NAMES_TYPES } from '../../data/variant.js'
import SafetyCheck from './SafetyCheck.jsx'
import Ingredients from './Ingredients.jsx'
import { mealIngredients } from '../../data/ingredients.js'
import StrictnessFilter from '../discover/StrictnessFilter.jsx'
import { useStrictness, withStrictness } from '../../data/verifiers.js'
import { ReportItem, useMeal } from './shared.jsx'

const PREVIEW_REPORTS = 3

// The core screen, in the order a diner decides: the meal, then the safety check (status,
// one row per kitchen practice, call ahead if anything is open), then ingredients and hidden
// gluten (added after user testing), then the reports behind it.
// Writing a report sits in the action row under the title, next to Save and Directions.
export default function MealDetail() {
  const { meal: rawMeal, reports, votes } = useMeal()
  const level = useStrictness()
  const meal = withStrictness(rawMeal, level)
  const { account, toggleSaved } = useAccount()
  const { ratingOf } = useStore()
  const distance = useDistance()
  const [type, setType] = useState('All')
  const [showAll, setShowAll] = useState(false)
  if (!meal) return <Navigate to="/discover" replace />

  const { rating, count } = ratingOf(meal.id)
  const saved = account.saved.includes(meal.id)
  const restaurant = findRestaurant(meal.restaurantId)
  const visible = applyReportOrder(reports, account.reportOrder)
  const hidden = reports.length - visible.length
  const types = [...REVIEWER_TYPES, 'Restaurant'].filter((t) =>
    visible.some((r) => r.reviewerType === t),
  )
  const filtered = type === 'All' ? visible : visible.filter((r) => r.reviewerType === type)
  const shown = showAll ? filtered : filtered.slice(0, PREVIEW_REPORTS)

  return (
    <>
      <ScreenHeader title={meal.restaurant} fallbackTo="/discover" />

      <Photo className="meal-photo" src={mealPhoto(meal.id)} alt={meal.name} iconSize={28} eager />

      <div className="section stack-2">
        <h2 className="t-business-name">{meal.name}</h2>
        <p className="t-meta ink-secondary">
          {meal.restaurant} · {distance(meal)}
        </p>
        <StarRating value={rating} count={count} />

        {/* What you can do with this meal, in one row. Write report is tinted green so it
            reads as an invitation, without competing with the page's green Call ahead. */}
        <div className="meal-actions">
          <button
            type="button"
            className={`btn meal-action${saved ? ' is-selected' : ''}`}
            aria-pressed={saved}
            onClick={() => toggleSaved(meal.id)}
          >
            <Icon name="bookmark" />
            {saved ? 'Saved' : 'Save'}
          </button>
          {restaurant && (
            <button
              type="button"
              className="btn meal-action"
              aria-label={`Directions to ${meal.restaurant} (opens maps)`}
              onClick={() => openDirections(restaurant)}
            >
              <Icon name="directions" />
              Directions
            </button>
          )}
          <Link className="btn meal-action meal-action--report" to={`/contribute/report/meal?meal=${meal.id}`}>
            <Icon name="edit" />
            Write report
          </Link>
        </div>
      </div>

      <div className="band" />

      <div className="section stack-3">
        <StrictnessFilter />
        <SafetyCheck meal={meal} reports={reports} votes={votes} />
      </div>

      <div className="band" />

      {/* Only some example meals have ingredient data yet; skip the section, not leave a gap. */}
      {mealIngredients(meal.id) && (
        <>
          <div className="section">
            <Ingredients meal={meal} />
          </div>

          <div className="band" />
        </>
      )}

      <div className="section stack-3">
        <h2 className="t-section-header">Reports · {visible.length}</h2>
        {NAMES_TYPES && types.length > 1 && (
          <FilterChips label="Reviewer type">
            <FilterChip selected={type === 'All'} onClick={() => setType('All')}>
              All
            </FilterChip>
            {types.map((t) => (
              <FilterChip key={t} selected={type === t} onClick={() => setType(t)}>
                {t}
              </FilterChip>
            ))}
          </FilterChips>
        )}

        {shown.length > 0 ? (
          <div>
            {shown.map((report) => (
              <ReportItem key={report.id} report={report} />
            ))}
          </div>
        ) : (
          <p className="t-body ink-secondary">No reports yet.</p>
        )}
        {hidden > 0 && (
          <p className="t-caption ink-secondary">{hidden} hidden by your settings</p>
        )}

        {!showAll && filtered.length > PREVIEW_REPORTS && (
          <button type="button" className="text-btn" onClick={() => setShowAll(true)}>
            Show all {filtered.length} reports
          </button>
        )}
      </div>


    </>
  )
}
