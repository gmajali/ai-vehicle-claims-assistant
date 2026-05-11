export type PartnerGarage = {
  id: string
  name: string
  address: string
  city: string
  distanceMiles: string
  phone: string
}

type PartnerGaragePickerProps = {
  garages: PartnerGarage[]
  selectedGarageId: string | null
  onSelectGarage: (id: string) => void
  onBack: () => void
  onConfirm: () => void
}

export function PartnerGaragePicker({
  garages,
  selectedGarageId,
  onSelectGarage,
  onBack,
  onConfirm,
}: PartnerGaragePickerProps) {
  return (
    <section className="app-card flex min-h-[70vh] flex-col space-y-6 p-6 sm:p-8">
      <div className="space-y-1">
        <h2 className="app-heading-section">Choose a partner garage</h2>
        <p className="text-sm text-genesis-text-secondary">
          Select a preferred repair location from our trusted network.
        </p>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {garages.map((garage) => {
          const isSelected = selectedGarageId === garage.id
          return (
            <button
              key={garage.id}
              type="button"
              onClick={() => onSelectGarage(garage.id)}
              className={[
                'rounded-xl border p-4 text-left transition',
                isSelected
                  ? 'border-genesis-primary/50 bg-genesis-surface ring-2 ring-[rgb(99_102_241/0.25)]'
                  : 'border-genesis-border bg-genesis-surface hover:border-genesis-neutral/50 hover:bg-genesis-bg',
              ].join(' ')}
            >
              <p className="font-medium text-genesis-text">{garage.name}</p>
              <p className="mt-1 text-sm text-genesis-text-secondary">
                {garage.address}, {garage.city}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-genesis-neutral">
                <span>{garage.distanceMiles} mi away</span>
                <span>{garage.phone}</span>
              </div>
            </button>
          )
        })}
      </div>

      <div className="mt-auto flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button type="button" className="app-btn-secondary" onClick={onBack}>
          Back
        </button>
        <button
          type="button"
          disabled={!selectedGarageId}
          className="app-btn-primary"
          onClick={onConfirm}
        >
          Confirm garage and submit
        </button>
      </div>
    </section>
  )
}
