import { Illustration, MealCard, ScreenHeader } from '../../components'
import { uiImage } from '../../data/images.js'
import { meals } from '../../data/sample.js'

// Entry to the call-ahead script from the Contribute hub: the script is always about one meal.
export default function CallPick() {
  return (
    <>
      <ScreenHeader title="Call ahead" fallbackTo="/contribute" />
      <div className="section stack-4">
        <Illustration src={uiImage('call-ahead')} size="sm" />
        <h2 className="t-section-header">Which meal are you calling about?</h2>
        <div>
          {meals.map((meal) => (
            <MealCard key={meal.id} meal={meal} to={`/contribute/call/${meal.id}`} compact />
          ))}
        </div>
      </div>
    </>
  )
}
