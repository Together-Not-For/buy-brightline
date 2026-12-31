// components/plan.tsx — "Our plan" as a rail line with three stops
const steps = [
  {
    title: 'Study buying Brightline',
    blurb: "Get Florida Senate President Jim Boyd or House Speaker Garrison to direct OPPAGA to study buying Brightline's rail, and other rail governance issues to support regional public transit efforts.",
  },
  {
    title: 'Pass the Buy Brightline Act',
    blurb: "The law would direct the state use its reserves to buy Brightline's rail.",
  },
  {
    title: 'Operate rail like our roads',
    blurb: 'Fund and maintain the rail as public infrastructure, just like our highways, with fares working Floridians can afford. Integrate the rail with Amtrak, Tri-Rail, and SunRail, and eventually expand it, to run from Pensacola to the Keys.',
  },
]

export function PlanSection() {
  return (
    <section id="plan" className="bb-sec bg-cream text-deepnavy scroll-mt-20">
      <div className="bb-wrap">
        <h2 className="bb-h2 text-center text-flameink">Our plan</h2>

        <ol className="bb-line mt-[clamp(40px,6vw,80px)]">
          {steps.map((s, i) => (
            <li key={s.title} className="bb-stop">
              <span className="bb-dot" aria-hidden="true">{i + 1}</span>
              <div className="min-w-0">
                <p className="text-[15px] font-extrabold uppercase tracking-[0.12em] text-flameink">
                  Step {i + 1}
                </p>
                <p className="mt-1.5 font-display font-black uppercase text-[clamp(22px,2.4vw,32px)] leading-[1.05]">
                  {s.title}
                </p>
                <p className="bb-stop-blurb mt-2.5 text-[clamp(16px,1.4vw,18px)] leading-normal">
                  {s.blurb}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

// 'use client'

// // components/plan.tsx — "Our plan" as a winding rail line with a back-up route.
// // Wide screens: the snake-shaped route, with details behind "i" buttons.
// // Below 1040px: one straight line, with all details shown.
// // Styles live in global.css under "Our plan: winding route".
// import { useEffect, useRef, useState, type ReactNode } from 'react'

// type Step = {
//   id: string
//   title: string
//   note: ReactNode
//   /** Shows the "We are here" tag. Move this as the campaign progresses. */
//   current?: boolean
//   /** Small italic line under the title (wide screens only) */
//   aside?: string
// }

// const firstStep: Step = {
//   id: '1',
//   title: 'Introduce legislation',
//   current: true,
//   note: (
//     <>
//       <p>
//         We&apos;re securing sponsors in the Senate and the House to file matching bills to study buying
//         Brightline&apos;s rail. The filing deadline is noon on March&nbsp;2.
//       </p>
//       <p>
//         <strong>Target Bill Sponsors:</strong> Sen. Corey Simon, Sen. Carlos Guillermo Smith, Rep. Kyandra
//         Darling, Rep. Gallop Franklin
//       </p>
//     </>
//   ),
// }

// const backupSteps: Step[] = [
//   {
//     id: 'A',
//     title: 'Secure study endorsements',
//     current: true,
//     aside: '(our back-up plan)',
//     note: (
//       <p>
//         Lawmakers sign <a href="/lawmakers">our letter</a> calling for a study of whether the state should buy
//         Brightline&apos;s rail.
//       </p>
//     ),
//   },
//   {
//     id: 'B',
//     title: 'Present letter to\u00a0leadership',
//     note: (
//       <p>
//         We take the signed letter to the Senate president and House speaker, who can direct state agencies to do
//         the study.
//       </p>
//     ),
//   },
// ]

// const laterSteps: Step[] = [
//   {
//     id: '2',
//     title: 'Pass the Senate &\u00a0House',
//     note: (
//       <p>
//         The bill has to win votes in committee and on the floor in both the Senate and the House. Both chambers
//         have to pass the same wording before session ends April&nbsp;30.
//       </p>
//     ),
//   },
//   {
//     id: '3',
//     title: 'Sign into law',
//     note: (
//       <p>
//         The bill lands on Governor Byron Donalds&apos; desk. He has 7 days to act on it, or 15 if session has
//         ended.
//       </p>
//     ),
//   },
//   {
//     id: '4',
//     title: 'State conducts study',
//     note: (
//       <p>
//         The state studies how buying Brightline&apos;s rail would work and support regional public transit plans.
//       </p>
//     ),
//   },
//   {
//     id: '5',
//     title: 'Pass the Buy Brightline\u00a0Act',
//     note: <p>The law would direct the state to use its reserves to buy Brightline&apos;s rail.</p>,
//   },
//   {
//     id: '6',
//     title: 'Operate rail like\u00a0our\u00a0roads',
//     note: (
//       <p>
//         Fund and maintain the rail as public infrastructure, just like our highways, with fares working Floridians
//         can afford. Integrate the rail with Amtrak, Tri-Rail, and SunRail, and eventually expand it to run from
//         Pensacola to the Keys.
//       </p>
//     ),
//   },
// ]

// export function PlanSection() {
//   const [openId, setOpenId] = useState<string | null>(null)
//   const routeRef = useRef<HTMLDivElement>(null)

//   // Close an open note with Escape or a click anywhere outside it
//   useEffect(() => {
//     if (!openId) return
//     const onKey = (e: KeyboardEvent) => {
//       if (e.key === 'Escape') setOpenId(null)
//     }
//     const onPointer = (e: PointerEvent) => {
//       const stop = routeRef.current?.querySelector(`[data-step="${openId}"]`)
//       if (!stop?.contains(e.target as Node)) setOpenId(null)
//     }
//     document.addEventListener('keydown', onKey)
//     document.addEventListener('pointerdown', onPointer)
//     return () => {
//       document.removeEventListener('keydown', onKey)
//       document.removeEventListener('pointerdown', onPointer)
//     }
//   }, [openId])

//   const renderStep = (step: Step, backup = false) => {
//     const open = openId === step.id
//     const noteId = `plan-note-${step.id}`
//     return (
//       <li
//         key={step.id}
//         data-step={step.id}
//         className={`bb-plan-stop${backup ? ' bb-plan-stop-backup' : ''}`}
//         aria-current={step.current ? 'step' : undefined}
//       >
//         <span className="bb-plan-dot" aria-hidden="true">
//           {step.id}
//         </span>
//         <div className="bb-plan-label">
//           {step.current && <p className="bb-plan-here">We are here</p>}
//           <div className="bb-plan-heading">
//             <h3 className="bb-plan-title">
//               <span className="sr-only">
//                 {backup ? 'Back-up step' : 'Step'} {step.id}:{' '}
//               </span>
//               {step.title}
//             </h3>{' '}
//             <button
//               type="button"
//               className="bb-plan-info"
//               aria-label={`More about step ${step.id}`}
//               aria-expanded={open}
//               aria-controls={noteId}
//               onClick={() => setOpenId(open ? null : step.id)}
//             >
//               i
//             </button>
//           </div>
//           {step.aside && <p className="bb-plan-aside">{step.aside}</p>}
//           <div id={noteId} className="bb-plan-note" data-open={open}>
//             {step.note}
//           </div>
//         </div>
//       </li>
//     )
//   }

//   return (
//     <section id="plan" className="bb-sec bb-plan-sec bg-cream text-deepnavy scroll-mt-20">
//       <div className="bb-wrap">
//         <h2 className="bb-h2 text-center text-flameink">Our roadmap</h2>

//         <div ref={routeRef} className="bb-plan">
//           <svg className="bb-plan-road" viewBox="0 0 1120 480" preserveAspectRatio="none" aria-hidden="true">
//             <path
//               className="bb-plan-road-backup"
//               d="M440 32H72C-17 32-17 166 72 166H400C465 166 480 186 480 222"
//               vectorEffect="non-scaling-stroke"
//             />
//             <path
//               className="bb-plan-road-main"
//               d="M480 32H1010C1150 32 1150 256 1010 256H300C212 256 212 388 300 388H810"
//               vectorEffect="non-scaling-stroke"
//             />
//           </svg>

//           <ol className="bb-plan-list">
//             {renderStep(firstStep)}
//             <li className="bb-plan-fork">
//               <div className="bb-plan-panel">
//                 <p className="bb-plan-caption">At the same time, our back-up plan</p>
//                 <ol className="bb-plan-list">{backupSteps.map((s) => renderStep(s, true))}</ol>
//                 <p className="bb-plan-skip">
//                   <svg width="36" height="28" viewBox="0 0 36 28" aria-hidden="true">
//                     <path d="M18 3V24M10 16L18 24L26 16" />
//                   </svg>
//                   Skips ahead to step 4
//                 </p>
//               </div>
//             </li>
//             {laterSteps.map((s) => renderStep(s))}
//           </ol>
//         </div>
//       </div>
//     </section>
//   )
// }