type ClaimDetails = {
  policyNumber: string
  customerName: string
  vehicleName: string
  vehicleVin: string
  licensePlate: string
  accidentDescription: string
  damageLocation: string
}

type CashClaimReviewProps = {
  claimDetails: ClaimDetails
  cashPayoutTotal: string
  cashPayoutBreakdown: Array<{
    item: string
    amount: string
    note: string
  }>
  onBack: () => void
  onConfirmSubmit: () => void
}

export function CashClaimReview({
  claimDetails,
  cashPayoutTotal,
  cashPayoutBreakdown,
  onBack,
  onConfirmSubmit,
}: CashClaimReviewProps) {
  return (
    <section className="app-card flex min-h-[70vh] flex-col space-y-6 p-6 sm:p-8">
      <div className="space-y-1">
        <h2 className="app-heading-section">Review claim details</h2>
        <p className="text-sm text-genesis-text-secondary">
          Confirm your cash payout and claim information before submitting.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="app-panel p-4">
          <h3 className="mb-3 text-sm font-medium text-genesis-text">Claim information</h3>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between gap-2">
              <dt className="text-genesis-text-secondary">Policy number</dt>
              <dd className="font-medium text-genesis-text">{claimDetails.policyNumber}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-genesis-text-secondary">Customer</dt>
              <dd className="font-medium text-genesis-text">{claimDetails.customerName}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-genesis-text-secondary">Vehicle</dt>
              <dd className="text-right font-medium text-genesis-text">{claimDetails.vehicleName}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-genesis-text-secondary">VIN</dt>
              <dd className="break-all text-right font-medium text-genesis-text">{claimDetails.vehicleVin}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-genesis-text-secondary">License plate</dt>
              <dd className="text-right font-medium uppercase tracking-wide text-genesis-text">
                {claimDetails.licensePlate}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-genesis-text-secondary">Damage location</dt>
              <dd className="font-medium text-genesis-text">{claimDetails.damageLocation}</dd>
            </div>
          </dl>
          <p className="mt-3 border-t border-genesis-border pt-3 text-sm text-genesis-text-secondary">
            {claimDetails.accidentDescription}
          </p>
        </div>

        <div className="rounded-xl border border-genesis-success/60 bg-[rgb(16_185_129/0.18)] p-4 ring-2 ring-genesis-success/40">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h3 className="text-sm font-medium text-genesis-text">Settlement: Cash payout</h3>
            <span className="rounded-full bg-[rgb(16_185_129/0.15)] px-2 py-0.5 text-xs font-medium text-genesis-success">
              Selected
            </span>
          </div>
          <p className="mb-3 text-sm text-genesis-text-secondary">
            Total amount to be deposited to your account after approval:
          </p>
          <p className="text-2xl font-display text-genesis-text">{cashPayoutTotal}</p>
          <h4 className="mb-2 mt-4 text-xs font-medium uppercase tracking-wide text-genesis-text-secondary">
            Payout breakdown
          </h4>
          <ul className="space-y-2">
            {cashPayoutBreakdown.map((entry) => (
              <li
                key={entry.item}
                className="rounded-lg border border-genesis-border bg-genesis-surface px-3 py-2 text-sm text-genesis-text"
              >
                <div className="flex justify-between gap-2">
                  <span className="font-medium">{entry.item}</span>
                  <span className="font-medium">{entry.amount}</span>
                </div>
                <p className="mt-1 text-xs text-genesis-text-secondary">{entry.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-auto flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <button type="button" className="app-btn-secondary" onClick={onBack}>
          Back
        </button>
        <button type="button" className="app-btn-primary" onClick={onConfirmSubmit}>
          Confirm and submit claim
        </button>
      </div>
    </section>
  )
}
