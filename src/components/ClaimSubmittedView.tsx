import type { SettlementOption } from './ActionPanel'

type ClaimSubmittedViewProps = {
  claimNumber: string
  settlement: SettlementOption
  onSubmitAnother: () => void
  onBack: () => void
}

const nextStepsBySettlement: Record<
  SettlementOption,
  Array<{ title: string; description: string }>
> = {
  cash_payout: [
    {
      title: 'Contact the customer',
      description:
        'Reach out to confirm the cash settlement amount, payout method, and any remaining questions before you move to approval.',
    },
    {
      title: 'Approve the payout',
      description:
        'Complete the approval path for the cash amount, then release payment according to carrier policy and limits.',
    },
    {
      title: 'Complete or close the claim',
      description:
        'Document the payment reference, finalize notes for audit, and close the claim once everything is settled.',
    },
  ],
  partner_garage: [
    {
      title: 'Contact the customer',
      description:
        'Confirm the selected shop with the policyholder, and inform them that they should bring the vehicle to that location for repair.',
    },
    {
      title: 'Approve the payout',
      description:
        'Approve payment to the partner garage for the authorized repair amount, including supplements handled under your authority.',
    },
    {
      title: 'Complete or close the claim',
      description:
        'Close the claim once repairs are finished and post-repair inspection meets your carrier standards.',
    },
  ],
}

export function ClaimSubmittedView({
  claimNumber,
  settlement,
  onSubmitAnother,
  onBack,
}: ClaimSubmittedViewProps) {
  const steps = nextStepsBySettlement[settlement]

  return (
    <section className="app-card w-full space-y-6 p-6 sm:p-8">
      <div className="flex gap-4">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-genesis-success text-white"
          aria-hidden
        >
          <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <div className="space-y-1">
          <p className="app-overline text-genesis-success">Success</p>
          <h2 className="app-heading-section">Claim submitted</h2>
          <p className="text-sm text-genesis-text-secondary">Claim has been processed successfully.</p>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="app-panel p-4">
          <h3 className="text-sm font-medium text-genesis-text">Claim reference</h3>
          <p className="mt-2 font-mono text-lg font-normal tracking-wide text-genesis-text">{claimNumber}</p>
          <p className="mt-2 text-xs text-genesis-text-secondary">
            Use this ID in your claim platform and in notes when you contact the policyholder or a partner shop.
          </p>
        </div>

        <div className="app-panel p-4">
          <h3 className="mb-3 text-sm font-medium text-genesis-text">Suggested agent next steps</h3>
          <ol className="space-y-3">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-3 text-sm">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-genesis-border bg-genesis-surface text-xs font-medium text-genesis-text">
                  {index + 1}
                </span>
                <div>
                  <p className="font-medium text-genesis-text">{step.title}</p>
                  <p className="mt-0.5 text-genesis-text-secondary">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="app-panel px-4 py-3 text-sm text-genesis-text-secondary">
        <p>
          <span className="font-medium text-genesis-text">Tool or workflow support?</span>{' '}
          <a href="tel:+962796664442" className="app-link">
            +962796664442
          </a>
        </p>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <button type="button" onClick={onBack} className="app-btn-secondary">
          Back
        </button>
        <button type="button" onClick={onSubmitAnother} className="app-btn-primary">
          Open another claim
        </button>
      </div>
    </section>
  )
}
