import { Navigate, useSearchParams } from 'react-router-dom'
import { ActionBar, Button, Icon, Illustration, ReportStatus, ScreenHeader } from '../../components'
import { uiImage } from '../../data/images.js'
import { findMeal } from '../../data/sample.js'
import { MATCHES_NEEDED, useStore } from '../../data/store.jsx'
import { ReportClaims } from './shared.jsx'

// Shown after a visit report or a call-ahead report is saved.
export default function ReportSubmitted() {
  const { findReport, statusOf } = useStore()
  const [params] = useSearchParams()
  const report = findReport(params.get('id'))
  if (!report) return <Navigate to="/contribute/mine" replace />

  const meal = findMeal(report.mealId)
  const { status, matches, matchVotes } = statusOf(report)

  return (
    <>
      <ScreenHeader title="Report submitted" backTo="/contribute" />
      <div className="section stack-4">
        <Illustration src={uiImage('report-submitted')} size="sm" />
        <div className="stack-2">
          <h2 className="success-title t-section-header">
            <Icon name="check" size={22} />
            Thanks — your report is in
          </h2>
          <p className="t-body">
            {meal.name} · {meal.restaurant} · {report.date}
          </p>
          <ReportStatus status={status} matches={matches} matchVotes={matchVotes} />
        </div>
        <ReportClaims claims={report.claims} />
      </div>

      <div className="band" />

      <div className="section stack-2">
        <h2 className="t-section-header">What happens next</h2>
        <p className="t-body">
          Once {MATCHES_NEEDED} celiac or strict gluten-free verifiers say it matches their visit,
          it shows as Confirmed.
        </p>
      </div>

      {/* A clear next step, so the flow doesn't end here. */}
      <ActionBar>
        <Button variant="primary" block to={`/meals/${meal.id}`}>
          See it on the meal
        </Button>
        <Button block to="/contribute">
          Back to Contribute
        </Button>
      </ActionBar>
    </>
  )
}
