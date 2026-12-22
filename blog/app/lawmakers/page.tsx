import Image from 'next/image'
import { Navbar } from '../components/nav'
import { AnnouncementBanner } from '../components/announcements'
import { Footer } from '../components/footer'
import LawmakerSignon from '../components/signon-letter'
import { endorsers } from './endorsers'

export const metadata = {
  title: "Study Sign-on Letter",
  description: 'Add your name to the lawmaker requesting Senate President Boyd and House Speaker Garrison directing FDOT and OPPAGA to conduct the Brightline rail study.',
}

// Empty "Your organization here" tiles fill the wall until it has this many endorsers
const MIN_TILES = 0

export default function OrganizationsPage() {
  const emptyTiles = Math.max(0, MIN_TILES - endorsers.length)

  return (
    <div className="flex flex-col min-h-screen overflow-x-clip text-deepnavy">
      <AnnouncementBanner />
      <Navbar />

      {/* Header */}
      <section className="bb-halftone bb-gutter pt-[clamp(24px,5vw,64px)] pb-[clamp(56px,7vw,96px)] text-center">
        <p className="font-script text-[clamp(36px,5vw,60px)] leading-none -rotate-[4deg]">Sign the letter!</p>
        <h1 className="mt-3.5 font-display font-black uppercase text-[clamp(44px,7.4vw,104px)] leading-[0.92] -rotate-3 [text-shadow:5px_5px_0_#fff]">
          Asking for a Brightline rail study
        </h1>
        <p className="mt-8 mx-auto max-w-[680px] text-[clamp(18px,2vw,22px)] leading-normal">
          Senate President Boyd and House Speaker Garrison have the authority to direct state agencies to study whether the State of Florida should acquire Brightline's rail assets. Sign this letter to secure the study, if legislation fails to advance.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-x-4 gap-y-3">
          <a href="#sign-on" className="bb-pill">Sign on</a>
          <a href="/pdfs/Sign-on-lawmaker-letter.pdf" className="bb-pill bb-pill-ghost">
            Read the letter
          </a>
        </div>
      </section>

      {/* Sign-on form */}
      <section id="sign-on" className="bb-sec bg-cream scroll-mt-2">
        <div className="bb-wrap max-w-[960px]">
          <h2 className="bb-h2 text-center">Sign on</h2>
          <div className="bb-r mt-[clamp(32px,4vw,48px)] bg-white border-[3px] border-deepnavy shadow-[10px_10px_0_#0c2342] p-[clamp(24px,4vw,48px)]">
            <LawmakerSignon />
          </div>
        </div>
      </section>

      {/* Organizations on board */}
      <section className="bb-sec bg-cream">
        <div className="bb-wrap">
          <h2 className="bb-h2 text-flameink text-center">Lawmakers on board</h2>
          <p className="mt-5 mx-auto max-w-[620px] text-center text-[clamp(18px,1.6vw,21px)] leading-relaxed">
            Join the signatories calling for the Brightline rail study.
          </p>
          <ul className="mt-[clamp(32px,4vw,48px)] grid grid-cols-2 min-[860px]:grid-cols-4 gap-[clamp(12px,2vw,24px)] list-none p-0">
            {endorsers.map((e) => {
              const tile = e.logo ? (
                <span className="relative block w-full h-full">
                  <Image src={e.logo} alt={e.name} fill sizes="(max-width: 860px) 45vw, 260px" className="object-contain" />
                </span>
              ) : (
                <span className="font-display font-black uppercase text-[clamp(16px,1.6vw,20px)] leading-[1.1]">{e.name}</span>
              )
              const cls =
                'bb-r flex items-center justify-center text-center aspect-[3/2] p-4 bg-white border-[3px] border-deepnavy text-deepnavy no-underline'
              return (
                <li key={e.name}>
                  {e.url ? (
                    <a href={e.url} target="_blank" rel="noopener noreferrer" className={cls} title={e.name}>
                      {tile}
                    </a>
                  ) : (
                    <div className={cls}>{tile}</div>
                  )}
                </li>
              )
            })}
            {Array.from({ length: emptyTiles }).map((_, i) => (
              <li key={`empty-${i}`}>
                <a
                  href="#sign-on"
                  className="bb-r flex items-center justify-center text-center aspect-[3/2] p-3 border-[3px] border-dashed border-deepnavy/35 text-slate font-bold text-[15px] no-underline hover:border-deepnavy hover:text-deepnavy"
                >
                  Your name here
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Footer />
    </div>
  )
}