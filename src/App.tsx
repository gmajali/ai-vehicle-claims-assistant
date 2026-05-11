import { useEffect, useMemo, useState } from 'react'
import { ActionPanel, type SettlementOption } from './components/ActionPanel'
import {
  AssessmentCard,
  type AssessmentData,
  type CostBreakdownLine,
} from './components/AssessmentCard'
import { ClaimSubmittedView } from './components/ClaimSubmittedView'
import { CashClaimReview } from './components/CashClaimReview'
import {
  PartnerGaragePicker,
  type PartnerGarage,
} from './components/PartnerGaragePicker'
import { Stepper } from './components/Stepper'

type ClaimDetails = {
  policyNumber: string
  customerName: string
  vehicleName: string
  vehicleVin: string
  licensePlate: string
  accidentDescription: string
  damageLocation: string
}

type DamageUpload = {
  id: string
  previewUrl: string
  fileName: string
  description: string
}

type DocumentSlot = {
  id: string
  previewUrl: string
  fileName: string
}

const steps = ['ID & License', 'Damage Upload', 'AI Assessment', 'Settlement Options']

const partnerGarages: PartnerGarage[] = [
  {
    id: 'garage-downtown',
    name: 'AutoCare Plus — Downtown',
    address: '1200 Commerce Blvd',
    city: 'Springfield',
    distanceMiles: '2.3',
    phone: '(555) 201-4400',
  },
  {
    id: 'garage-north',
    name: 'Precision Collision Center',
    address: '88 Industrial Parkway',
    city: 'North Springfield',
    distanceMiles: '5.1',
    phone: '(555) 310-8820',
  },
]
const assessmentDurationMs = 10000

function makeClaimReference() {
  return `CLM${Math.floor(100000 + Math.random() * 900000)}`
}

const initialClaimDetails: ClaimDetails = {
  policyNumber: '',
  customerName: '',
  vehicleName: '',
  vehicleVin: '',
  licensePlate: '',
  accidentDescription: '',
  damageLocation: '',
}

const demoClaimDetails: ClaimDetails = {
  policyNumber: 'AUTO-CA-2023-LE88291',
  customerName: 'Alexander John Smith',
  vehicleName: '2023 Toyota Camry LE',
  vehicleVin: 'JTD214K50L987654',
  licensePlate: '8TRK4829',
  accidentDescription:
    'Low-speed rear-end collision at an intersection. Front bumper made contact with the other vehicle.',
  damageLocation: 'Front',
}

const demoNationalIdDoc: DocumentSlot = {
  id: 'demo-national-id',
  previewUrl: '/demo-images/national-id-demo.png',
  fileName: 'national-id-demo.png',
}

const demoVehicleLicenseDoc: DocumentSlot = {
  id: 'demo-vehicle-license',
  previewUrl: '/demo-images/vehicle-license-demo.png',
  fileName: 'vehicle-license-demo.png',
}

const demoDamageUploads: DamageUpload[] = [
  {
    id: 'demo-front-bumper',
    previewUrl: '/demo-images/front-bumper-damage-demo.png',
    fileName: 'front-bumper-damage-demo.png',
    description: 'Close-up showing dent and paint scratches on front bumper.',
  },
  {
    id: 'demo-headlight',
    previewUrl: '/demo-images/headlight-damage-demo.png',
    fileName: 'headlight-damage-demo.png',
    description: 'Minor impact marks around front-right headlight assembly.',
  },
]

const mockedAssessment: AssessmentData = {
  detectedDamage: [
    {
      label: 'Front bumper dent',
      subtitle: 'Visible dent, scuffing, and paint transfer on the front bumper near the grill.',
      imageSrc: '/demo-images/assessment-bumper-dent.png',
    },
    {
      label: 'Paint scratches',
      subtitle:
        'Multiple surface scratches and abrasion marks across the front bumper corner toward the wheel arch.',
      imageSrc: '/demo-images/assessment-paint-headlight.png',
    },
    {
      label: 'Minor headlight-area damage',
      subtitle:
        'Light scuffing or possible minor edge damage around the right headlight and adjacent body panel.',
      imageSrc: '/demo-images/assessment-headlight-minor.png',
    },
  ],
  confidence: 'High',
  estimatedRepairRange: '$1,400-$1,600',
  estimatedCostBreakdown: [
    {
      item: 'Front bumper repair and refinish',
      amount: '$650',
      note: 'Dent reshaping, sanding, prep, and repaint on front bumper area.',
    },
    {
      item: 'Headlight trim and bracket adjustment',
      amount: '$280',
      note: 'Minor alignment correction and replacement of impacted mounting hardware.',
    },
    {
      item: 'Paint blending and materials',
      amount: '$310',
      note: 'Color blend into adjacent panel for finish consistency.',
    },
    {
      item: 'Labor and quality inspection',
      amount: '$260',
      note: 'Repair labor, calibration check, and post-repair inspection.',
    },
  ],
  reasoning: [
    'The uploaded vehicle image shows visible damage concentrated on the front-right area of the car.',
    'The front bumper has a clear dent with scuffing and paint transfer near the grill area, indicating a direct impact to the bumper surface.',
    'Additional dark scratches and abrasion marks are visible across the front bumper corner, extending toward the wheel arch, suggesting scraping along the panel.',
    'The right headlight area shows minor visible impact signs near the outer edge of the assembly, with scuffing around the body line close to the bumper and fender connection.',
  ],
}

function costBreakdownLinesFromMock(): CostBreakdownLine[] {
  return mockedAssessment.estimatedCostBreakdown.map((entry) => ({
    id: crypto.randomUUID(),
    ...entry,
  }))
}

const assessmentCardBase: Omit<AssessmentData, 'estimatedCostBreakdown'> = {
  detectedDamage: mockedAssessment.detectedDamage,
  confidence: mockedAssessment.confidence,
  estimatedRepairRange: mockedAssessment.estimatedRepairRange,
  reasoning: mockedAssessment.reasoning,
}

function App() {
  const [currentStep, setCurrentStep] = useState(0)
  const [claimDetails, setClaimDetails] = useState<ClaimDetails>(initialClaimDetails)
  const [nationalIdDoc, setNationalIdDoc] = useState<DocumentSlot | null>(null)
  const [vehicleLicenseDoc, setVehicleLicenseDoc] = useState<DocumentSlot | null>(null)
  const [damageNotes, setDamageNotes] = useState('')
  const [damageUploads, setDamageUploads] = useState<DamageUpload[]>([])
  const [isAssessing, setIsAssessing] = useState(false)
  const [assessmentProgress, setAssessmentProgress] = useState(0)
  const [settlementOption, setSettlementOption] = useState<SettlementOption | null>(null)
  const [selectedGarageId, setSelectedGarageId] = useState<string | null>(null)
  const [claimSuccess, setClaimSuccess] = useState<{
    reference: string
    settlement: SettlementOption
  } | null>(null)
  const [costBreakdown, setCostBreakdown] = useState<CostBreakdownLine[]>(() => costBreakdownLinesFromMock())

  const startNewClaim = () => {
    setCurrentStep(0)
    setClaimDetails(initialClaimDetails)
    setNationalIdDoc(null)
    setVehicleLicenseDoc(null)
    setDamageNotes('')
    setDamageUploads([])
    setSettlementOption(null)
    setSelectedGarageId(null)
    setClaimSuccess(null)
    setIsAssessing(false)
    setAssessmentProgress(0)
    setCostBreakdown(costBreakdownLinesFromMock())
  }

  const documentsComplete = nationalIdDoc !== null && vehicleLicenseDoc !== null

  const onUploadDocument = (kind: 'national_id' | 'vehicle_license', file: File | undefined) => {
    if (!file) {
      return
    }

    const reader = new FileReader()
    reader.onloadend = () => {
      const previewUrl = reader.result
      if (typeof previewUrl !== 'string') {
        return
      }

      const slot: DocumentSlot = {
        id: crypto.randomUUID(),
        previewUrl,
        fileName: file.name,
      }

      if (kind === 'national_id') {
        setNationalIdDoc(slot)
      } else {
        setVehicleLicenseDoc(slot)
      }
    }
    reader.readAsDataURL(file)
  }

  const removeDocument = (kind: 'national_id' | 'vehicle_license') => {
    if (kind === 'national_id') {
      setNationalIdDoc(null)
    } else {
      setVehicleLicenseDoc(null)
    }
  }

  useEffect(() => {
    if (!isAssessing) {
      return
    }

    const startedAt = Date.now()
    const progressInterval = window.setInterval(() => {
      const elapsedMs = Date.now() - startedAt
      const nextProgress = Math.min(100, Math.round((elapsedMs / assessmentDurationMs) * 100))
      setAssessmentProgress(nextProgress)
    }, 100)

    const assessmentTimer = window.setTimeout(() => {
      setIsAssessing(false)
      setAssessmentProgress(100)
      setCostBreakdown(costBreakdownLinesFromMock())
      setCurrentStep(3)
    }, assessmentDurationMs)

    return () => {
      window.clearInterval(progressInterval)
      window.clearTimeout(assessmentTimer)
    }
  }, [isAssessing])

  const onUploadImage = (file: File | undefined) => {
    if (!file) {
      return
    }

    const reader = new FileReader()
    reader.onloadend = () => {
      const previewUrl = reader.result
      if (typeof previewUrl !== 'string') {
        return
      }

      setDamageUploads((previous) => [
        ...previous,
        {
          id: crypto.randomUUID(),
          previewUrl,
          fileName: file.name,
          description: '',
        },
      ])
    }
    reader.readAsDataURL(file)
  }

  const updateUploadDescription = (uploadId: string, description: string) => {
    setDamageUploads((previous) =>
      previous.map((upload) =>
        upload.id === uploadId
          ? {
              ...upload,
              description,
            }
          : upload,
      ),
    )
  }

  const removeUpload = (uploadId: string) => {
    setDamageUploads((previous) => previous.filter((upload) => upload.id !== uploadId))
  }

  const processingImagesDone = assessmentProgress >= 34
  const identifyingDamageDone = assessmentProgress >= 67
  const calculatingCostsDone = assessmentProgress >= 100
  const settlementBreakdown = useMemo(
    () => costBreakdown.map(({ item, amount, note }) => ({ item, amount, note })),
    [costBreakdown],
  )

  const cashPayoutTotal = useMemo(() => {
    const total = costBreakdown.reduce((sum, entry) => {
      const numeric = Number.parseFloat(entry.amount.replace(/[^0-9.]/g, ''))
      return sum + (Number.isNaN(numeric) ? 0 : numeric)
    }, 0)

    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(total)
  }, [costBreakdown])

  return (
    <main className="app-shell px-6 py-10 sm:py-12">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-8 md:gap-10">
        <header className="space-y-2">
          <p className="app-overline">ClaimAssist AI</p>
          {currentStep === 0 ? (
            <>
              <h1 className="app-heading-page">Open a claim</h1>
              <p className="max-w-2xl text-sm leading-relaxed text-genesis-text-secondary">
                Start a new vehicle damage claim in a few guided steps. Upload national ID and vehicle license, add
                damage photos, review an assistive assessment, then choose a settlement option.
              </p>
            </>
          ) : (
            <>
              <h1 className="app-heading-page">Insurance Claims Agent Prototype</h1>
              <p className="text-sm leading-relaxed text-genesis-text-secondary">
                Demonstrates human-in-the-loop AI support for vehicle damage claim assessment.
              </p>
            </>
          )}
        </header>

        {currentStep >= 1 ? <Stepper steps={steps} currentStep={currentStep} /> : null}

        {currentStep === 0 ? (
          <section className="app-card p-8 sm:p-10">
            <h2 className="app-heading-section">Start here</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-genesis-text-secondary">
              This flow is a prototype: there is no real policy lookup or payment. Use it to walk through how
              customers and agents could open and settle a claim with AI support.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-genesis-text-secondary">
              <li className="flex gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-genesis-primary text-xs font-medium text-white">
                  1
                </span>
                <span>
                  <span className="font-medium text-genesis-text">ID &amp; license</span> — Upload national ID and
                  vehicle registration; claim details pre-fill is simulated in this prototype.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-genesis-primary text-xs font-medium text-white">
                  2
                </span>
                <span>
                  <span className="font-medium text-genesis-text">Damage photos</span> — Upload images and run a
                  simulated assessment.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-genesis-primary text-xs font-medium text-white">
                  3
                </span>
                <span>
                  <span className="font-medium text-genesis-text">Review & settle</span> — See the estimate,
                  then pick cash payout or a partner garage.
                </span>
              </li>
            </ul>
            <div className="mt-10">
              <button type="button" className="app-btn-primary px-6 py-3 text-base" onClick={() => setCurrentStep(1)}>
                Open a claim
              </button>
            </div>
          </section>
        ) : null}

        {currentStep === 1 ? (
          <section className="app-card space-y-6 p-6 sm:p-8">
            <div>
              <h2 className="app-heading-section">Verify identity &amp; vehicle</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-genesis-text-secondary">
                Upload a clear photo or scan of the{' '}
                <span className="font-medium text-genesis-text">national ID</span> and{' '}
                <span className="font-medium text-genesis-text">vehicle license / registration</span>. In this prototype
                there is no real OCR—continuing applies demo claim details as if they were extracted from those documents.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="app-panel space-y-3 p-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-medium text-genesis-text">National ID</h3>
                  {nationalIdDoc ? (
                    <button type="button" className="app-btn-destructive" onClick={() => removeDocument('national_id')}>
                      Remove
                    </button>
                  ) : null}
                </div>
                {nationalIdDoc ? (
                  <div className="aspect-video overflow-hidden rounded-lg border border-genesis-border bg-genesis-bg">
                    <img
                      src={nationalIdDoc.previewUrl}
                      alt="National ID preview"
                      className="h-full w-full object-contain"
                    />
                  </div>
                ) : (
                  <label className="flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-genesis-border bg-genesis-surface px-4 py-8 text-center transition hover:border-genesis-primary/40 hover:bg-genesis-bg">
                    <span className="text-sm font-medium text-genesis-text">Upload national ID</span>
                    <span className="mt-1 text-xs text-genesis-text-secondary">PNG, JPG, or JPEG</span>
                    <input
                      className="hidden"
                      type="file"
                      accept="image/*"
                      onChange={(event) => onUploadDocument('national_id', event.target.files?.[0])}
                    />
                  </label>
                )}
                {nationalIdDoc ? (
                  <p className="truncate text-xs text-genesis-text-secondary">{nationalIdDoc.fileName}</p>
                ) : null}
              </div>

              <div className="app-panel space-y-3 p-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-medium text-genesis-text">Vehicle license / registration</h3>
                  {vehicleLicenseDoc ? (
                    <button
                      type="button"
                      className="app-btn-destructive"
                      onClick={() => removeDocument('vehicle_license')}
                    >
                      Remove
                    </button>
                  ) : null}
                </div>
                {vehicleLicenseDoc ? (
                  <div className="aspect-video overflow-hidden rounded-lg border border-genesis-border bg-genesis-bg">
                    <img
                      src={vehicleLicenseDoc.previewUrl}
                      alt="Vehicle license preview"
                      className="h-full w-full object-contain"
                    />
                  </div>
                ) : (
                  <label className="flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-genesis-border bg-genesis-surface px-4 py-8 text-center transition hover:border-genesis-primary/40 hover:bg-genesis-bg">
                    <span className="text-sm font-medium text-genesis-text">Upload vehicle license</span>
                    <span className="mt-1 text-xs text-genesis-text-secondary">Registration card or equivalent</span>
                    <input
                      className="hidden"
                      type="file"
                      accept="image/*"
                      onChange={(event) => onUploadDocument('vehicle_license', event.target.files?.[0])}
                    />
                  </label>
                )}
                {vehicleLicenseDoc ? (
                  <p className="truncate text-xs text-genesis-text-secondary">{vehicleLicenseDoc.fileName}</p>
                ) : null}
              </div>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <button type="button" className="app-btn-secondary" onClick={() => setCurrentStep(0)}>
                Back
              </button>
              <div className="flex flex-col gap-2 sm:flex-row sm:gap-2">
                <button
                  type="button"
                  className="app-btn-secondary"
                  onClick={() => {
                    setNationalIdDoc(demoNationalIdDoc)
                    setVehicleLicenseDoc(demoVehicleLicenseDoc)
                    setClaimDetails(demoClaimDetails)
                  }}
                >
                  Fill demo documents
                </button>
                <button
                  type="button"
                  disabled={!documentsComplete}
                  className="app-btn-primary"
                  onClick={() => {
                    setClaimDetails(demoClaimDetails)
                    setCurrentStep(2)
                  }}
                >
                  Continue to damage photos
                </button>
              </div>
            </div>
          </section>
        ) : null}

        {currentStep === 2 ? (
          isAssessing ? (
            <section className="app-card flex min-h-[70vh] flex-col justify-center space-y-8 px-6 py-12 sm:px-10">
              <div className="space-y-3 text-center">
                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-xl border border-genesis-border bg-genesis-bg">
                  <div className="h-10 w-10 animate-spin rounded-full border-[3px] border-genesis-border border-t-genesis-primary" />
                </div>
                <h3 className="font-display text-[clamp(1.5rem,4vw,2.25rem)] text-genesis-text">Analyzing damage…</h3>
                <p className="text-lg text-genesis-text-secondary sm:text-xl">
                  Our AI is assessing the damage from your photos.
                </p>
              </div>

              <div className="mx-auto w-full max-w-3xl space-y-3">
                <div className="h-3 overflow-hidden rounded-full bg-genesis-border">
                  <div
                    className="h-full rounded-full bg-genesis-primary transition-all duration-100"
                    style={{ width: `${assessmentProgress}%` }}
                  />
                </div>
                <p className="text-center text-5xl font-medium tabular-nums text-genesis-text-secondary">
                  {assessmentProgress}%
                </p>
              </div>

              <ul className="mx-auto w-full max-w-md space-y-3 text-2xl text-genesis-text-secondary">
                <li>{processingImagesDone ? '✓' : '○'} Processing images</li>
                <li>{identifyingDamageDone ? '✓' : '○'} Identifying damage areas</li>
                <li>{calculatingCostsDone ? '✓' : '○'} Calculating repair costs</li>
              </ul>
            </section>
          ) : (
            <section className="app-card space-y-6 p-6 sm:p-8">
              <div>
                <h2 className="app-heading-section">Upload damage photos</h2>
                <p className="mt-1 max-w-2xl text-sm text-genesis-text-secondary">
                  Add one or more images of the damage. Thumbnails stay compact; use the description so reviewers know
                  what each photo shows.
                </p>
              </div>

              <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-genesis-border bg-genesis-bg px-4 py-8 text-center transition hover:border-genesis-primary/50 hover:bg-genesis-surface sm:flex-row sm:gap-4 sm:py-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[rgb(99_102_241/0.12)] text-genesis-primary">
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <path strokeLinecap="round" d="M12 8v8M8 12h8" />
                  </svg>
                </span>
                <span className="min-w-0 sm:text-left">
                  <span className="block text-sm font-medium text-genesis-text">Add photos</span>
                  <span className="mt-0.5 block text-xs text-genesis-text-secondary">
                    Click to browse — PNG, JPG, or JPEG. You can add multiple.
                  </span>
                </span>
                <input
                  className="hidden"
                  type="file"
                  accept="image/*"
                  onChange={(event) => onUploadImage(event.target.files?.[0])}
                />
              </label>

              {damageUploads.length > 0 ? (
                <ul className="space-y-3">
                  {damageUploads.map((upload, index) => (
                    <li
                      key={upload.id}
                      className="flex flex-col gap-4 rounded-xl border border-genesis-border bg-genesis-surface p-4 sm:flex-row sm:items-stretch"
                    >
                      <div className="mx-auto h-28 w-full max-w-[200px] shrink-0 overflow-hidden rounded-lg border border-genesis-border bg-genesis-bg sm:mx-0 sm:w-40 sm:max-w-none">
                        <img
                          src={upload.previewUrl}
                          alt={`Vehicle damage preview ${index + 1}`}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col gap-3">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-[11px] font-medium uppercase tracking-wide text-genesis-text-secondary">
                              Photo {index + 1}
                            </p>
                            <p className="truncate font-mono text-xs text-genesis-text-secondary">{upload.fileName}</p>
                          </div>
                          <button
                            type="button"
                            className="app-btn-destructive shrink-0"
                            onClick={() => removeUpload(upload.id)}
                          >
                            Remove
                          </button>
                        </div>
                        <label className="space-y-1.5 text-sm">
                          <span className="text-xs font-medium text-genesis-text-secondary">Short description</span>
                          <input
                            className="app-input"
                            placeholder="e.g. Close-up of front bumper dent"
                            maxLength={120}
                            value={upload.description}
                            onChange={(event) => updateUploadDescription(upload.id, event.target.value)}
                          />
                        </label>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : null}

              <label className="space-y-1.5 text-sm">
                <span className="text-xs font-medium text-genesis-text-secondary">Optional notes</span>
                <textarea
                  className="app-input min-h-24"
                  value={damageNotes}
                  onChange={(event) => setDamageNotes(event.target.value)}
                />
              </label>

              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  className="app-btn-secondary"
                  onClick={() => setCurrentStep(1)}
                >
                  Back
                </button>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    className="app-btn-secondary"
                    onClick={() => {
                      setDamageUploads(demoDamageUploads)
                      setDamageNotes(
                        'Low-speed front-impact collision at intersection. Primary visible damage on front bumper and headlight.',
                      )
                    }}
                  >
                    Fill Demo Uploads
                  </button>
                  <button
                    type="button"
                    disabled={damageUploads.length === 0 || isAssessing}
                    className="app-btn-primary"
                    onClick={() => {
                      setAssessmentProgress(0)
                      setIsAssessing(true)
                    }}
                  >
                    Run AI Assessment
                  </button>
                </div>
              </div>
            </section>
          )
        ) : null}

        {currentStep === 3 ? (
          <AssessmentCard
            assessment={assessmentCardBase}
            costBreakdown={costBreakdown}
            onCostBreakdownChange={setCostBreakdown}
            onBack={() => setCurrentStep(2)}
            onContinue={() => setCurrentStep(4)}
          />
        ) : null}

        {currentStep === 4 && claimSuccess ? (
          <ClaimSubmittedView
            claimNumber={claimSuccess.reference}
            settlement={claimSuccess.settlement}
            onSubmitAnother={startNewClaim}
            onBack={() => setClaimSuccess(null)}
          />
        ) : null}

        {currentStep === 4 && !claimSuccess && settlementOption === null ? (
          <div className="space-y-4">
            <ActionPanel
              selectedOption={settlementOption}
              onSelectOption={(option) => {
                setSettlementOption(option)
                setSelectedGarageId(null)
                setClaimSuccess(null)
              }}
              cashPayoutTotal={cashPayoutTotal}
              cashPayoutBreakdown={settlementBreakdown}
              customerPreference="partner_garage"
            />
            <div className="flex items-center">
              <button
                type="button"
                className="app-btn-secondary"
                onClick={() => {
                  setSettlementOption(null)
                  setSelectedGarageId(null)
                  setClaimSuccess(null)
                  setCurrentStep(3)
                }}
              >
                Back
              </button>
            </div>
          </div>
        ) : null}

        {currentStep === 4 && !claimSuccess && settlementOption === 'cash_payout' ? (
          <CashClaimReview
            claimDetails={claimDetails}
            cashPayoutTotal={cashPayoutTotal}
            cashPayoutBreakdown={settlementBreakdown}
            onBack={() => {
              setSettlementOption(null)
              setClaimSuccess(null)
            }}
            onConfirmSubmit={() =>
              setClaimSuccess({ reference: makeClaimReference(), settlement: 'cash_payout' })
            }
          />
        ) : null}

        {currentStep === 4 && !claimSuccess && settlementOption === 'partner_garage' ? (
          <PartnerGaragePicker
            garages={partnerGarages}
            selectedGarageId={selectedGarageId}
            onSelectGarage={(id) => setSelectedGarageId(id)}
            onBack={() => {
              setSettlementOption(null)
              setSelectedGarageId(null)
              setClaimSuccess(null)
            }}
            onConfirm={() =>
              setClaimSuccess({ reference: makeClaimReference(), settlement: 'partner_garage' })
            }
          />
        ) : null}
      </div>
    </main>
  )
}

export default App
