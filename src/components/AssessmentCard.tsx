export type CostBreakdownLine = {
  id: string
  item: string
  amount: string
  note: string
}

export type DetectedDamageEntry = {
  label: string
  subtitle?: string
  imageSrc?: string
}

export type AssessmentData = {
  detectedDamage: DetectedDamageEntry[]
  confidence: 'Low' | 'Moderate' | 'High'
  estimatedRepairRange: string
  estimatedCostBreakdown: Array<{
    item: string
    amount: string
    note: string
  }>
  reasoning: string[]
}

type AssessmentCardProps = {
  assessment: Omit<AssessmentData, 'estimatedCostBreakdown'>
  costBreakdown: CostBreakdownLine[]
  onCostBreakdownChange: (lines: CostBreakdownLine[]) => void
  /** When set with `onContinue`, renders Genesis-styled actions inside the same card. */
  onBack?: () => void
  onContinue?: () => void
  continueLabel?: string
}

function parseAmountToNumber(amount: string): number {
  const numeric = Number.parseFloat(amount.replace(/[^0-9.]/g, ''))
  return Number.isNaN(numeric) ? 0 : numeric
}

function formatBreakdownTotal(lines: CostBreakdownLine[]): string {
  const total = lines.reduce((sum, line) => sum + parseAmountToNumber(line.amount), 0)
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(total)
}

function confidenceClasses(level: AssessmentData['confidence']) {
  if (level === 'High') {
    return 'bg-[rgb(16_185_129/0.12)] text-genesis-success'
  }
  if (level === 'Moderate') {
    return 'bg-[rgb(245_158_11/0.15)] text-genesis-text'
  }
  return 'bg-genesis-bg text-genesis-text-secondary ring-1 ring-genesis-border'
}

export function AssessmentCard({
  assessment,
  costBreakdown,
  onCostBreakdownChange,
  onBack,
  onContinue,
  continueLabel = 'Continue to settlement options',
}: AssessmentCardProps) {
  const updateLine = (lineId: string, patch: Partial<Omit<CostBreakdownLine, 'id'>>) => {
    onCostBreakdownChange(
      costBreakdown.map((line) => (line.id === lineId ? { ...line, ...patch } : line)),
    )
  }

  const removeLine = (lineId: string) => {
    if (costBreakdown.length <= 1) {
      return
    }
    onCostBreakdownChange(costBreakdown.filter((line) => line.id !== lineId))
  }

  const addLine = () => {
    onCostBreakdownChange([
      ...costBreakdown,
      {
        id: crypto.randomUUID(),
        item: 'Additional repair line',
        amount: '$0',
        note: 'Describe work and adjust amount.',
      },
    ])
  }

  const breakdownTotal = formatBreakdownTotal(costBreakdown)

  return (
    <section className="app-card overflow-hidden p-0">
      <header className="border-b border-genesis-border px-6 py-5 sm:px-8 sm:py-6">
        <h2 className="app-heading-section">AI Assessment Result</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-genesis-text-secondary">
          Model-generated analysis for agent review before final determination.
        </p>
      </header>

      <div className="space-y-8 px-6 py-6 sm:px-8 sm:py-8">
        {/* Summary */}
        <div>
          <h3 className="mb-3 text-xs font-medium uppercase tracking-wide text-genesis-text-secondary">
            Summary
          </h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
            <div className="flex flex-col justify-between rounded-lg border border-genesis-border bg-genesis-bg px-4 py-4">
              <p className="text-xs font-medium text-genesis-text-secondary">Confidence</p>
              <span
                className={`mt-3 inline-flex w-fit rounded-full px-3 py-1 text-xs font-medium ${confidenceClasses(assessment.confidence)}`}
              >
                {assessment.confidence}
              </span>
            </div>
            <div className="flex flex-col justify-between rounded-lg border border-genesis-border bg-genesis-bg px-4 py-4">
              <p className="text-xs font-medium text-genesis-text-secondary">Estimated repair range</p>
              <p className="mt-2 font-display text-xl tabular-nums tracking-tight text-genesis-text sm:text-2xl">
                {assessment.estimatedRepairRange}
              </p>
            </div>
          </div>
        </div>

        {/* Reasoning */}
        <div>
          <h3 className="mb-3 text-xs font-medium uppercase tracking-wide text-genesis-text-secondary">
            AI reasoning
          </h3>
          <ul className="space-y-2.5 border-l-2 border-genesis-border pl-4 text-sm leading-relaxed text-genesis-text-secondary">
            {assessment.reasoning.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Detected damage */}
        <div>
          <h3 className="mb-3 text-xs font-medium uppercase tracking-wide text-genesis-text-secondary">
            Detected damage
          </h3>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {assessment.detectedDamage.map((entry) => (
              <li
                key={entry.label}
                className="flex flex-col overflow-hidden rounded-lg border border-genesis-border bg-genesis-surface"
              >
                {entry.imageSrc ? (
                  <div className="aspect-[4/3] w-full overflow-hidden bg-genesis-bg">
                    <img
                      src={entry.imageSrc}
                      alt={`Detected damage: ${entry.label}`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[4/3] w-full items-center justify-center bg-genesis-bg text-xs text-genesis-neutral">
                    No image
                  </div>
                )}
                <div className="border-t border-genesis-border px-3 py-2.5">
                  <p className="text-sm font-medium leading-snug text-genesis-text">{entry.label}</p>
                  {entry.subtitle ? (
                    <p className="mt-1.5 text-xs leading-relaxed text-genesis-text-secondary">{entry.subtitle}</p>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Breakdown */}
        <div className="rounded-lg border border-genesis-border bg-genesis-bg/40 p-4 sm:p-5">
          <div className="mb-4 flex flex-col gap-3 border-b border-genesis-border pb-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0">
              <h3 className="text-sm font-medium text-genesis-text">Estimated repair cost breakdown</h3>
              <p className="mt-1 text-xs leading-relaxed text-genesis-text-secondary">
                Edit line items before settlement. Totals carry through to cash payout.
              </p>
            </div>
            <div className="shrink-0 rounded-md border border-genesis-border bg-genesis-surface px-3 py-2 text-right">
              <p className="text-[10px] font-medium uppercase tracking-wide text-genesis-text-secondary">Total</p>
              <p className="font-display text-lg tabular-nums text-genesis-text">{breakdownTotal}</p>
            </div>
          </div>

          <div className="hidden gap-3 border-b border-genesis-border pb-2 text-[11px] font-medium uppercase tracking-wide text-genesis-text-secondary md:grid md:grid-cols-12">
            <span className="md:col-span-5">Line item</span>
            <span className="md:col-span-2">Amount</span>
            <span className="md:col-span-4">Note</span>
            <span className="md:col-span-1 text-right"> </span>
          </div>

          <ul className="mt-3 space-y-3">
            {costBreakdown.map((line) => (
              <li
                key={line.id}
                className="rounded-lg border border-genesis-border bg-genesis-surface p-3 md:grid md:grid-cols-12 md:items-start md:gap-3 md:p-3"
              >
                <div className="space-y-3 md:col-span-11 md:grid md:grid-cols-11 md:gap-3 md:space-y-0">
                  <label className="block space-y-1 md:col-span-5">
                    <span className="text-[11px] font-medium uppercase tracking-wide text-genesis-text-secondary md:hidden">
                      Line item
                    </span>
                    <input
                      className="app-input py-2 text-sm"
                      value={line.item}
                      onChange={(event) => updateLine(line.id, { item: event.target.value })}
                    />
                  </label>
                  <label className="block space-y-1 md:col-span-2">
                    <span className="text-[11px] font-medium uppercase tracking-wide text-genesis-text-secondary md:hidden">
                      Amount
                    </span>
                    <input
                      className="app-input py-2 text-sm tabular-nums"
                      inputMode="decimal"
                      placeholder="$0"
                      value={line.amount}
                      onChange={(event) => updateLine(line.id, { amount: event.target.value })}
                    />
                  </label>
                  <label className="block space-y-1 md:col-span-4">
                    <span className="text-[11px] font-medium uppercase tracking-wide text-genesis-text-secondary md:hidden">
                      Note
                    </span>
                    <input
                      className="app-input py-2 text-sm"
                      value={line.note}
                      onChange={(event) => updateLine(line.id, { note: event.target.value })}
                    />
                  </label>
                </div>
                <div className="mt-3 flex justify-end md:col-span-1 md:mt-0 md:flex md:justify-end">
                  <button
                    type="button"
                    disabled={costBreakdown.length <= 1}
                    className="app-btn-destructive"
                    onClick={() => removeLine(line.id)}
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex justify-end border-t border-genesis-border pt-4">
            <button type="button" className="app-btn-secondary" onClick={addLine}>
              Add line item
            </button>
          </div>
        </div>

        <p className="rounded-lg border border-genesis-border bg-genesis-surface px-4 py-3 text-xs leading-relaxed text-genesis-text-secondary">
          AI recommendations are assistive and subject to human validation before final approval.
        </p>
      </div>

      {onBack && onContinue ? (
        <footer className="border-t border-genesis-border bg-genesis-bg px-6 py-4 sm:px-8 sm:py-5">
          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button type="button" className="app-btn-secondary w-full min-w-0 sm:w-auto" onClick={onBack}>
              Back
            </button>
            <button type="button" className="app-btn-primary w-full min-w-0 sm:w-auto" onClick={onContinue}>
              {continueLabel}
            </button>
          </div>
        </footer>
      ) : null}
    </section>
  )
}
