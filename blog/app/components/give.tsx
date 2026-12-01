'use client'

import { useState, type FormEvent } from 'react'

const GOAL = 1800
const MIN = 1
const MAX = 10000
const PRESETS = [5, 25, 50, 150, 300, 600]

const fmt = (v: number) => `$${v.toLocaleString('en-US')}`
const pctOf = (v: number) => Math.min(100, (v / GOAL) * 100)

function impactFor(amount: number) {
  if (amount < 25) return 'Helps cover printing campaign stickers, buttons, and palm cards'
  if (amount < 50) return 'Helps cover 1 hour of work for our new manager.'
  if (amount < 150) return 'Helps cover 2 hours of work for our new manager.'
  if (amount < 300) return 'Helps cover 1 week of work for our new manager.'
  if (amount < 600) return 'Helps cover 2 weeks of work for our new manager.'
  return 'Helps cover 1 month of work, and more!, for our new manager.'
}

const STEPS = [
  {
    title: 'Today: pick your amount',
    body: 'Slide to what you can give. It takes a minute and no payment details.',
    badge: 'bg-sun text-deepnavy border-2 border-deepnavy',
  },
  {
    title: 'December 15: approval date',
    body: "That's when we plan to receive final federal and state approval to accept donations.",
    badge: 'bg-deepnavy text-white',
  },
  {
    title: 'We email you a link to give',
    body: "You'll get a secure link to complete your gift. If approval comes later than planned, we'll let you know before asking for anything.",
    badge: 'bg-flameink text-white',
  },
]

export default function GivingTuesday({ raised }: { raised: number }) {
  const [amount, setAmount] = useState(50)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'done'>('idle')
  const [error, setError] = useState('')
  
  const [custom, setCustom] = useState(false)
  const [customText, setCustomText] = useState('')

  const done = status === 'done'
  const raisedShown = done ? raised + amount : raised
  const withYours = raised + amount
  const sliderPct = ((amount - MIN) / (MAX - MIN)) * 100

  const goalNote = done
    ? `Thanks! Your ${fmt(amount)} is counted. ${raisedShown >= GOAL ? 'We hit the goal!' : `${fmt(GOAL - raisedShown)} to go.`}`
    : withYours >= GOAL
      ? `Your ${fmt(amount)} gift would get us to the goal.`
      : `Your ${fmt(amount)} gift would bring us to ${fmt(withYours)}, ${Math.round(pctOf(withYours))}% of the goal.`

  async function handleSubmit(ev: FormEvent) {
    ev.preventDefault()
    if (status === 'loading') return
    if (!Number.isInteger(amount) || amount < MIN || amount > MAX) {
    setError(`Enter an amount from ${fmt(MIN)} to ${fmt(MAX)}.`)
    return
    }
    try {
      const res = await fetch('/api/request_giving_submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, amount }),
      })
      const result = await res.json().catch(() => null)
      if (result?.data === 'ok') {
        setStatus('done')
      } else {
        setStatus('idle')
        setError('Your gift didn’t go through. Check your name and email, then try again.')
      }
    } catch {
      setStatus('idle')
      setError('Your gift didn’t go through. Check your connection and try again.')
    }
  }

  return (
    <section className="bb-sec bg-cream">
      {/* Goal */}
      <div className="bb-wrap mb-10 bb-r bg-deepnavy text-white shadow-[8px_8px_0_#c9520f] p-[clamp(22px,3vw,32px)]">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <div className="min-w-0">
            <p className="text-sm font-bold uppercase tracking-[0.12em] text-sun">Giving Tuesday goal</p>
            <p className="mt-1.5 font-display font-black text-[clamp(26px,3vw,34px)] leading-[1.1]">
              $1,800 to help hire a campaign manager
            </p>
          </div>
          <p className="text-lg font-semibold">
            <span className="font-display font-black text-[28px]">{fmt(raisedShown)}</span> committed of {fmt(GOAL)}
          </p>
        </div>
        <div
          role="progressbar"
          aria-label="Giving Tuesday goal progress"
          aria-valuemin={0}
          aria-valuemax={GOAL}
          aria-valuenow={raisedShown}
          aria-valuetext={`${fmt(raisedShown)} committed of ${fmt(GOAL)}`}
          className="relative mt-[18px] h-[26px] rounded-full bg-cream border-[3px] border-cream overflow-hidden"
        >
          {!done && (
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-sun transition-[width] duration-200"
              style={{ width: `${pctOf(withYours)}%` }}
            />
          )}
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-flameink transition-[width] duration-200"
            style={{ width: `${pctOf(raisedShown)}%` }}
          />
        </div>
        <p aria-live="polite" className="mt-3 text-base text-white/85">
          {goalNote}
        </p>
      </div>

      <div className="bb-wrap flex flex-wrap gap-12 items-start">
        {/* Story + how it works (after the pledge card on phones) */}
        <div className="flex-[999_1_480px] min-w-0 flex flex-col gap-7 max-[899px]:order-1">
          <div className="text-[19px] leading-relaxed">
            <h2 className="font-display font-black uppercase text-[30px] leading-[1.05] mb-3">Why give now?</h2>
            <p className="mb-3.5">
                We're organizing Floridians to push lawmakers to pass legislation this session to study buying Brightline's rail,
                before the window closes.
            </p>
            <p>
                As a new campaign, we're awaiting final federal and state charitable approval to accept donations, so your
                commitment tells us what we can count on as we plan our next push and scale up.
            </p>
            </div>

          <div className="bb-r bg-white border-[3px] border-deepnavy shadow-[6px_6px_0_#0c2342] px-[30px] py-7">
            <h2 className="text-[15px] font-bold uppercase tracking-[0.12em] mb-[18px]">How it works</h2>
            <ol className="list-none m-0 p-0 flex flex-col gap-[18px]">
              {STEPS.map((s, i) => (
                <li key={s.title} className="flex gap-4 items-start">
                  <span
                    aria-hidden="true"
                    className={`flex-none w-11 h-11 rounded-full flex items-center justify-center font-display font-black text-xl ${s.badge}`}
                  >
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-bold text-lg">{s.title}</p>
                    <p className="mt-0.5 text-base leading-normal">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* <p className="text-sm leading-normal opacity-80">
            [TAX STATUS NOTE] · Questions? <a href="mailto:hello@buybrightline.com">hello@buybrightline.com</a>
          </p> */}
        </div>

        {/* Pledge card */}
        <aside id="give" className="flex-[1_1_400px] min-w-0 scroll-mt-24">
          {!done ? (
            <form
              onSubmit={handleSubmit}
              className="bb-r bg-white border-[3px] border-deepnavy shadow-[10px_10px_0_#0c2342] p-[clamp(24px,3vw,36px)]"
            >
              <h2 className="font-script font-normal text-[54px] leading-none -rotate-3 mb-1">I'll give…</h2>

              {/* <label htmlFor="pledge-amount" className="block mt-[18px] mb-1.5 font-bold">
                Your pledge
              </label> */}
              <p aria-live="polite" className="mb-[18px] font-display font-black text-[72px] leading-none">
                {fmt(amount)}
              </p>

              {/* <input
                id="pledge-amount"
                type="range"
                min={MIN}
                max={MAX}
                step={5}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                aria-valuetext={fmt(amount)}
                className="bb-range"
                style={{
                  background: `linear-gradient(to right, #c9520f 0%, #c9520f ${sliderPct}%, #fffdf6 ${sliderPct}%, #fffdf6 100%)`,
                }}
              /> */}
              {/* <div aria-hidden="true" className="flex justify-between mt-2 text-sm font-semibold">
                <span>{fmt(MIN)}</span>
                <span>{fmt(MAX)}</span>
              </div> */}

              <div className="flex flex-wrap gap-2 mt-[18px]">
                {PRESETS.map((v) => {
                    const on = !custom && v === amount
                    return (
                    <button
                        key={v}
                        type="button"
                        aria-pressed={on}
                        onClick={() => {
                        setCustom(false)
                        setAmount(v)
                        setError('')
                        }}
                        className={`min-h-11 px-4 rounded-full border-2 font-bold focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-flame ${
                        on ? 'bg-deepnavy text-white border-deepnavy' : 'bg-[#fffdf6] text-deepnavy border-[#7a8698] hover:border-deepnavy'
                      }`}
                    >
                        {fmt(v)}
                    </button>
                    )
                })}
                <button
                    type="button"
                    aria-pressed={custom}
                    onClick={() => {
                    setCustom(true)
                    setCustomText(String(amount))
                    setError('')
                    }}
                    className={`min-h-11 px-4 rounded-full border-2 font-bold focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-flame ${
                        custom ? 'bg-deepnavy text-white border-deepnavy' : 'bg-[#fffdf6] text-deepnavy border-[#7a8698] hover:border-deepnavy'
                      }`}
                >
                    Other
                </button>
                </div>

                {custom && (
                <label className="block mt-4">
                    <span className="block text-[15px] font-bold mb-1.5">Your amount</span>
                    <span className="relative block">
                    <span aria-hidden="true" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[17px] font-bold">$</span>
                    <input
                        autoFocus
                        inputMode="numeric"
                        pattern="[0-9]*"
                        value={customText}
                        onChange={(e) => {
                        const digits = e.target.value.replace(/\D/g, '').slice(0, 5)
                        setCustomText(digits)
                        setAmount(Number(digits) || 0)
                        setError('')
                        }}
                        className="w-full min-h-[50px] rounded-[10px] border-2 border-deepnavy bg-[#fffdf6] pl-8 pr-3.5 py-2.5 text-[17px] focus:outline focus:outline-[3px] focus:outline-flame focus:outline-offset-2"
                    />
                    </span>
                    <span className="block text-sm mt-1.5 opacity-80">Whole dollars, ${MIN} minimum.</span>
                </label>
                )}

              <p className="mt-[18px] px-4 py-3.5 rounded-xl bg-cream leading-normal">{impactFor(amount)}</p>

              <div className="flex flex-col gap-3.5 mt-[22px] mb-[18px]">
                <label className="block">
                  <span className="block text-[15px] font-bold mb-1.5">Name</span>
                  <input
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full min-h-[50px] rounded-[10px] border-2 border-deepnavy bg-[#fffdf6] px-3.5 py-2.5 text-[17px] focus:outline focus:outline-[3px] focus:outline-flame focus:outline-offset-2"
                  />
                </label>
                <label className="block">
                  <span className="block text-[15px] font-bold mb-1.5">Email</span>
                  <input
                    required
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full min-h-[50px] rounded-[10px] border-2 border-deepnavy bg-[#fffdf6] px-3.5 py-2.5 text-[17px] focus:outline focus:outline-[3px] focus:outline-flame focus:outline-offset-2"
                  />
                  <span className="block text-sm mt-1.5 opacity-80">We'll send your giving link here on December 15.</span>
                </label>
              </div>

              {error && (
                <p role="alert" className="mb-4 font-semibold text-coral">
                  {error}
                </p>
              )}

              <button type="submit" disabled={status === 'loading'} className="bb-pill w-full">
                {status === 'loading' ? 'Saving…' : `Commit ${fmt(amount)}`}
              </button>
              <p className="mt-3 text-center text-sm">Nothing is charged today.</p>
            </form>
          ) : (
            <div
              role="status"
              className="bb-r bg-white border-[3px] border-deepnavy shadow-[10px_10px_0_#0c2342] p-[clamp(24px,3vw,36px)]"
            >
              <p className="font-script text-[58px] leading-none text-flameink mb-2.5">Thank you!</p>
              <p className="font-display font-black text-[30px] leading-[1.1]">You pledged {fmt(amount)}.</p>
              <p className="mt-3.5 text-lg leading-relaxed">
                On December 15, once we've received final approval to accept donations, we'll email you a link to complete your gift.
                Nothing has been charged.
              </p>
            </div>
          )}
        </aside>
      </div>
    </section>
  )
}