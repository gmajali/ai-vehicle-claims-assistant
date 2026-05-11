# Build ClaimAssist AI Prototype

Build a simple React + Tailwind prototype for an AI-powered car insurance claims experience.

## Goal

The prototype should demonstrate the core flow for a claims agent:
1. Initiate a claim
2. Upload an image of vehicle damage
3. Run a simulated AI assessment
4. Review the AI-generated response
5. Take a human action

Do not build authentication, backend, database, or real AI integration. Use mocked AI responses.

## Screens

### Screen 1: Start Claim

Create a form with:
- Policy Number
- Customer Name
- Vehicle Make / Model / Year
- Accident Description
- Damage Location dropdown:
  - Front
  - Rear
  - Left Side
  - Right Side
  - Multiple Areas

CTA button:
- Continue to Upload

### Screen 2: Upload Damage Image

Include:
- Image upload area
- Image preview after upload
- Optional notes field

CTA button:
- Run AI Assessment

When clicked, show loading state for 1–2 seconds:
- “Analyzing vehicle damage…”
- “Estimating repair cost…”
- “Generating next steps…”

### Screen 3: AI Assessment Result

Show a structured AI-generated response card:

- Detected Damage:
  - Front bumper dent
  - Paint scratches
  - Minor headlight damage

- Severity:
  - Moderate

- Estimated Repair Range:
  - $1,200–$1,800

- Confidence:
  - 86%
  - Include confidence progress bar

- Recommended Next Step:
  - Human review required before approval

- AI Reasoning:
  - Damage appears localized to the front bumper and headlight assembly.
  - No visible structural damage detected.
  - Additional side-angle image recommended for validation.

Also include a responsible AI note:
“AI recommendations are assistive and subject to human validation before final approval.”

### Screen 4: Agent Action

Show 3 action buttons:
- Approve Preliminary Estimate
- Escalate to Senior Adjuster
- Request More Photos

After clicking an action, show a confirmation state:
- Approve: “Claim submitted for authorization.”
- Escalate: “Claim escalated to senior adjuster.”
- Request photos: “Additional photo request sent to policyholder.”

## Design Direction

Use clean enterprise SaaS UI:
- White/light gray background
- Cards
- Clear progress steps
- Status badges
- Minimal styling
- Strong UX clarity

## Important UX Requirement

Use a stepper at the top:
1. Claim Details
2. Damage Upload
3. AI Assessment
4. Agent Decision

The prototype should clearly show how AI integrates into the claims process without pretending the system is fully autonomous.