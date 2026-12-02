import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button, Illustration, ListRow, ScreenHeader } from '../../components'
import { uiImage } from '../../data/images.js'
import { findMeal } from '../../data/sample.js'
import { useStore } from '../../data/store.jsx'
import { ReportRow } from './shared.jsx'

const PREVIEW_REPORTS = 3

// Everything a diner gives back lives here: writing reports, the reports you wrote, and
// checking other people's. Calling ahead lives on the meal page, where the question comes up.
export default function ContributeHub() {
  const { state, actions, statusOf } = useStore()
  const [confirmDiscard, setConfirmDiscard] = useState(false)
  const { draft, reports, currentUser } = state
  const draftMeal = draft && findMeal(draft.mealId)

  const waiting = reports.filter(
    (r) => r.author !== 'me' && r.claims.length > 0 && statusOf(r).status !== 'confirmed',
  ).length
  const mine = reports.filter((r) => r.author === 'me')

  return (
    <>
      <ScreenHeader title="Contribute" back={false} />

      <div className="section stack-3">
        <Illustration src={uiImage('contribute-hero')} size="sm" />
        <h2 className="t-section-header">Help others eat out with confidence</h2>

        {draftMeal ? (
          <div className="notice t-body">
            <div className="grow stack-2">
              <p>
                <b>Unfinished report</b> · {draftMeal.name}
              </p>
              {confirmDiscard ? (
                <div className="row row--wrap">
                  <span className="t-meta">Discard your answers?</span>
                  <button
                    type="button"
                    className="text-btn"
                    onClick={() => {
                      actions.discardDraft()
                      setConfirmDiscard(false)
                    }}
                  >
                    Yes, discard
                  </button>
                  <button type="button" className="text-btn" onClick={() => setConfirmDiscard(false)}>
                    Keep it
                  </button>
                </div>
              ) : (
                <div className="row row--wrap">
                  <Button variant="primary" to="/contribute/report/practices">
                    Continue report
                  </Button>
                  <button type="button" className="text-btn" onClick={() => setConfirmDiscard(true)}>
                    Discard
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          <Button variant="primary" block to="/contribute/report/meal">
            Write a report
          </Button>
        )}
      </div>

      <div className="band" />

      <div className="section stack-2">
        <div className="row row--between">
          <h2 className="t-section-header">Your reports</h2>
          {mine.length > PREVIEW_REPORTS && (
            <Link className="text-btn" to="/contribute/mine">
              See all {mine.length}
            </Link>
          )}
        </div>
        {mine.length > 0 ? (
          <div>
            {mine.slice(0, PREVIEW_REPORTS).map((r) => (
              <ReportRow key={r.id} report={r} />
            ))}
          </div>
        ) : (
          <p className="t-body ink-secondary">No reports yet.</p>
        )}
      </div>

      <div className="band" />

      <div className="section">
        <nav aria-label="Check reports">
          <ListRow
            to="/contribute/review"
            icon="check"
            title="Review reports"
            detail={`${waiting} waiting`}
          />
          <ListRow
            to="/contribute/verifier"
            icon="person"
            title={currentUser.isVerifier ? 'Verifier' : 'Become a verifier'}
            detail={currentUser.isVerifier ? `You're a verifier (${currentUser.reviewerType})` : null}
          />
        </nav>
      </div>
    </>
  )
}
