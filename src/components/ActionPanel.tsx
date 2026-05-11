export type SettlementOption = 'cash_payout' | 'partner_garage'

type ActionPanelProps = {
  selectedOption: SettlementOption | null
  onSelectOption: (option: SettlementOption) => void
  cashPayoutTotal: string
  cashPayoutBreakdown: Array<{
    item: string
    amount: string
    note?: string
  }>
  /** When set, shows customer preference copy and highlights the matching option. */
  customerPreference?: SettlementOption | null
}

const customerChoiceLabel: Record<NonNullable<ActionPanelProps['selectedOption']>, string> = {
  cash_payout: 'Cash payout',
  partner_garage: 'Repair via partner garage',
}

export function ActionPanel({
  selectedOption,
  onSelectOption,
  cashPayoutTotal,
  cashPayoutBreakdown,
  customerPreference = 'partner_garage',
}: ActionPanelProps) {
  const preferenceCopy: Record<SettlementOption, { title: string; body: string }> = {
    partner_garage: {
      title: 'Repair via partner garage',
      body: 'The customer has indicated they want the vehicle repaired at a partner garage. Confirm this path below or choose another option if the claim file supports it.',
    },
    cash_payout: {
      title: 'Cash payout',
      body: 'The customer has indicated they prefer a cash settlement. Confirm below or choose another option if appropriate.',
    },
  }

  const pref = customerPreference ? preferenceCopy[customerPreference] : null

  return (
    <section className="app-card space-y-4 p-6 sm:p-8">
      <div className="space-y-1">
        <h2 className="app-heading-section">Settlement Options</h2>
        <p className="text-sm text-genesis-text-secondary">
          Choose how the customer would like to settle this claim.
        </p>
      </div>

      {pref ? (
        <div className="rounded-lg border border-genesis-border bg-genesis-bg px-4 py-3">
          <p className="text-[11px] font-medium uppercase tracking-wide text-genesis-text-secondary">
            Customer preference
          </p>
          <p className="mt-1 text-sm font-medium text-genesis-text">{pref.title}</p>
          <p className="mt-1 text-xs leading-relaxed text-genesis-text-secondary">{pref.body}</p>
        </div>
      ) : null}

      <div
        className="rounded-lg border border-genesis-border bg-genesis-bg px-4 py-3 text-sm"
        role="status"
        aria-live="polite"
      >
        {selectedOption ? (
          <p className="text-genesis-text">
            <span className="font-medium text-genesis-text-secondary">Customer choice</span>
            <span className="mx-2 text-genesis-text-secondary">·</span>
            <span className="font-medium">{customerChoiceLabel[selectedOption]}</span>
          </p>
        ) : (
          <p className="text-genesis-text-secondary">No option selected yet — tap a card below to record the customer&apos;s choice.</p>
        )}
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <button
          type="button"
          className={[
            'relative rounded-xl border px-4 py-3 text-left text-sm font-medium transition',
            selectedOption === 'cash_payout'
              ? 'border-genesis-success/60 bg-[rgb(16_185_129/0.18)] ring-2 ring-genesis-success/40'
              : 'border-genesis-success/25 bg-[rgb(16_185_129/0.1)] hover:border-genesis-success/45 hover:bg-[rgb(16_185_129/0.14)]',
          ].join(' ')}
          onClick={() => onSelectOption('cash_payout')}
        >
          <span className="absolute left-3 top-3 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[rgb(16_185_129/0.12)] text-genesis-success">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="6" width="18" height="12" rx="2" />
              <circle cx="12" cy="12" r="2.5" />
              <path d="M7 10h.01M17 14h.01" />
            </svg>
          </span>
          <div className="pl-11">
            <span className="block text-sm font-medium text-genesis-text">Cash payout</span>
            <span className="mt-1 block text-xs text-genesis-text-secondary">
              Customer receives {cashPayoutTotal}
            </span>
            <span className="mt-3 block text-xs font-medium text-genesis-text">
              Estimated repair cost breakdown
            </span>
            <span className="mt-2 block space-y-2">
              {cashPayoutBreakdown.map((entry) => (
                <span
                  key={entry.item}
                  className="block rounded-lg border border-genesis-border bg-genesis-surface px-2 py-2 text-xs text-genesis-text"
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="font-medium">{entry.item}</span>
                    <span className="font-medium">{entry.amount}</span>
                  </span>
                  {entry.note ? (
                    <span className="mt-1 block text-[11px] text-genesis-text-secondary">{entry.note}</span>
                  ) : null}
                </span>
              ))}
            </span>
          </div>
        </button>
        <button
          type="button"
          className={[
            'relative flex min-h-[5.5rem] items-center justify-center rounded-xl border px-4 py-4 text-sm font-medium transition',
            selectedOption === 'partner_garage'
              ? 'border-genesis-primary/55 bg-[rgb(99_102_241/0.18)] ring-2 ring-[rgb(99_102_241/0.35)]'
              : customerPreference === 'partner_garage'
                ? 'border-genesis-primary/40 bg-[rgb(99_102_241/0.12)] ring-1 ring-dashed ring-genesis-primary/35 hover:border-genesis-primary/45 hover:bg-[rgb(99_102_241/0.14)]'
                : 'border-genesis-primary/25 bg-[rgb(99_102_241/0.1)] hover:border-genesis-primary/45 hover:bg-[rgb(99_102_241/0.14)]',
          ].join(' ')}
          onClick={() => onSelectOption('partner_garage')}
        >
          {customerPreference === 'partner_garage' && selectedOption !== 'partner_garage' ? (
            <span className="absolute right-3 top-3 rounded-full border border-genesis-primary/30 bg-genesis-surface px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-genesis-primary">
              Preference
            </span>
          ) : null}
          <span className="absolute left-3 top-3 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[rgb(99_102_241/0.12)] text-genesis-primary">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14.5 5.5 18.5 9.5" />
              <path d="m13 7 4 4" />
              <path d="M4 20l6.5-6.5" />
              <path d="M9 15l3-3" />
              <path d="M3 7l4 4 3-3-4-4z" />
              <path d="M14 11l3 3 4-4-3-3z" />
            </svg>
          </span>
          <div className="w-full text-center">
            <span className="block text-sm font-medium text-genesis-text">Repair via partner garage</span>
            <span className="mt-1 block text-xs text-genesis-text-secondary">
              Arrange repairs at trusted partner garages
            </span>
          </div>
        </button>
      </div>
    </section>
  )
}
