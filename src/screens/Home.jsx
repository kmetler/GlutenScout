import { Link } from 'react-router-dom'
import { Button, Icon, Photo } from '../components'
import { brandMark, mealPhoto, uiImage } from '../data/images.js'
import { useStrictness } from '../data/verifiers.js'
import { NO_FILTERS, useDiscover } from './discover/discoverStore.js'
import { ageText, evidenceOf, findMeals } from './discover/evidence.js'
import './home.css'

const RECENT_COUNT = 6

// Landing screen: says what GlutenScout does and leads to the main task, browsing meals.
// The photo strip shows a few recently verified meals nearby, so there's real food to tap
// straight away. The other sections are one tap away in the tab bar.
export default function Home({ onShowDisclosure, onToggleTheme }) {
  const { discover, finishTour, restartTour } = useDiscover()
  const level = useStrictness()
  // Only meals with a photo: the strip is a showcase, and a row of gray boxes isn't.
  const recent = findMeals(NO_FILTERS, 'recent', discover.location, level)
    .filter((meal) => mealPhoto(meal.id))
    .slice(0, RECENT_COUNT)
  const hero = uiImage('home-hero')

  return (
    <>
      <button type="button" className="lofi-note t-caption" onClick={onShowDisclosure}>
        <Icon name="info" />
        Prototype — example data only. Tap for details.
      </button>

      <div className="home-bar">
        <span className="home-brand">
          {brandMark && <img className="home-brand__mark" src={brandMark} alt="" aria-hidden="true" />}
          <span className="wordmark">GlutenScout</span>
        </span>
        <button
          type="button"
          className="icon-btn"
          aria-label="Switch between light and dark theme"
          onClick={onToggleTheme}
        >
          <Icon name="theme" size={22} />
        </button>
      </div>

      <div className={`home-hero${hero ? '' : ' home-hero--plain'}`}>
        {hero && <Photo className="home-hero__img" src={hero} eager />}
        <h1 className="home-hero__title t-screen-title">Confidence in every meal</h1>
      </div>

      <div className="section stack-3">
        <p className="t-body ink-secondary">
          Gluten-free meals near you, checked by people who eat gluten-free.
        </p>
        <Button variant="primary" block to="/discover">
          <Icon name="search" />
          Browse meals
        </Button>
      </div>

      {recent.length > 0 && (
        <>
          <div className="band" />
          <div className="section stack-3">
            <div className="row row--between">
              <h2 className="t-section-header">Recently verified near {discover.location}</h2>
              <Link className="text-btn" to="/discover">
                See all
              </Link>
            </div>
          </div>
          <ul className="home-strip" aria-label="Recently verified meals">
            {recent.map((meal) => (
              <li key={meal.id}>
                <Link className="home-tile" to={`/meals/${meal.id}`}>
                  <Photo className="home-tile__photo" src={mealPhoto(meal.id, 'thumb')} />
                  <span className="home-tile__name t-card-header">{meal.name}</span>
                  <span className="t-meta ink-secondary">{meal.restaurant}</span>
                  <span className="home-tile__date t-meta">
                    <Icon name="clock" size={14} />
                    Verified {ageText(evidenceOf(meal).age) || meal.lastVerified}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}

      <div className="band" />

      <div className="section">
        {discover.tourDone ? (
          <Link className="text-btn" to="/discover/welcome" onClick={restartTour}>
            Take the quick tour again
          </Link>
        ) : (
          <div className="notice t-body">
            <Icon name="info" />
            <div className="grow stack-2">
              <p>
                <b>New here?</b> Take the 3-screen tour.
              </p>
              <div className="row row--wrap">
                <Button to="/discover/welcome">Take the tour</Button>
                <button type="button" className="text-btn" onClick={finishTour}>
                  Not now
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
