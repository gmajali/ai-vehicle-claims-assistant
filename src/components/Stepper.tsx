type StepperProps = {
  steps: string[]
  currentStep: number
}

export function Stepper({ steps, currentStep }: StepperProps) {
  return (
    <div className="app-card px-5 py-5 sm:px-6">
      <ol className="grid gap-4 md:grid-cols-4 md:gap-3">
        {steps.map((step, index) => {
          const stepNumber = index + 1
          const isActive = currentStep === stepNumber
          const isComplete = currentStep > stepNumber

          return (
            <li key={step} className="relative flex items-center gap-3">
              <span
                className={[
                  'inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-sm font-medium transition',
                  isComplete
                    ? 'bg-genesis-success text-white'
                    : isActive
                      ? 'bg-genesis-primary text-white ring-[3px] ring-[rgb(99_102_241/0.12)]'
                      : 'border border-genesis-border bg-genesis-bg text-genesis-text-secondary',
                ].join(' ')}
              >
                {stepNumber}
              </span>
              <div className="min-w-0">
                <p
                  className={[
                    'truncate text-sm leading-snug',
                    isActive ? 'font-medium text-genesis-text' : 'font-normal text-genesis-text-secondary',
                  ].join(' ')}
                >
                  {step}
                </p>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
