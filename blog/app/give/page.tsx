import { Navbar } from '../components/nav'
import { AnnouncementBanner } from '../components/announcements'
import { Footer } from '../components/footer'
import GivingTuesday from '../components/give'
import { getGivingTotal } from '../lib/giving-total'

const description = 'Help us reach $1,800 to hire a campaign manager.'
// Refresh the goal bar from Airtable at most every 5 minutes
export const revalidate = 300

export const metadata = {
  title: "Giving Tuesday | Let's Buy Brightline",
  description,
  openGraph: {
    title: 'Giving Tuesday: Commit now. Give later.',
    description,
    url: '/give',
    images: [{ url: '/give-og.png', width: 1200, height: 630, alt: 'Giving Tuesday: Commit now. Give later. $1,800 to help hire a campaign manager.' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/give-og.png'],
  },
}

export default async function GivePage() {
  const raised = await getGivingTotal()

  return (
    <div className="flex flex-col min-h-screen overflow-x-clip text-deepnavy bg-cream">
      <AnnouncementBanner />
      <Navbar />

      {/* Header band */}
      <section className="bb-halftone bb-gutter pt-[clamp(24px,4vw,48px)] pb-[clamp(48px,6vw,80px)] text-center">
        <p className="font-script text-[clamp(40px,5vw,56px)] leading-none -rotate-[4deg]">Giving Tuesday</p>
        <h1 className="mt-3.5 mx-auto max-w-[980px] font-display font-black uppercase text-[clamp(40px,6.4vw,88px)] leading-[0.95] -rotate-2 [text-shadow:5px_5px_0_#fff]">
          Commit now. Give later.
        </h1>
        <p className="mt-7 mx-auto max-w-[620px] text-[clamp(18px,2vw,22px)] leading-normal">
          Pick an amount to commit. No card needed today. We'll collect your gift in two weeks.
        </p>
      </section>

      <GivingTuesday raised={raised} />

      <Footer />
    </div>
  )
}