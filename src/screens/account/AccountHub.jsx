import { Button, ListRow, ScreenHeader } from '../../components'
import { useStore } from '../../data/store.jsx'
import { useAccount } from './accountStore.js'
import { isActiveVerifier, PersonHeader } from './shared.jsx'

export default function AccountHub() {
  const { state } = useStore()
  const { account } = useAccount()
  const { following } = account
  const { currentUser } = state
  const hasProfile = Boolean(currentUser.reviewerType)

  return (
    <>
      <ScreenHeader title="Account" back={false} />

      <div className="section stack-3">
        {hasProfile ? (
            <PersonHeader
              name={currentUser.name}
              reviewerType={currentUser.reviewerType}
              detail={currentUser.location}
              isVerifier={isActiveVerifier(currentUser)}
            />
        ) : (
          <>
            <h2 className="t-section-header">How do you eat gluten-free?</h2>
            <Button variant="primary" block to="/account/setup">
              Set up profile
            </Button>
          </>
        )}
      </div>

      <div className="band" />

      <div className="section">
        <nav aria-label="Account">
          <ListRow
            to="/account/community"
            icon="person"
            title="Community"
            detail={following.length ? `Following ${following.length}` : null}
          />
          <ListRow
            to="/account/settings"
            icon="grid"
            title="Settings"
          />
          <ListRow
            to="/account/help"
            icon="info"
            title="Help and FAQ"
          />
        </nav>
      </div>
    </>
  )
}
