import CTA from '../components/buttons/Button'
import { Reveal } from '../components/animations'
import { Bow, FlashDoodle, Sparkle } from '../components/illustrations'

export default function FinalCTA({ title = 'Good times don’t need a filter.', copy = 'Let’s make something worth remembering.', label = 'Let’s make it Kandid', to = '/contact#book' }) {
  return (
    <section className="paper relative overflow-hidden bg-rose py-28 text-center md:py-40">
      <FlashDoodle className="absolute left-[6%] top-10 w-20 text-red md:w-32" />
      <Bow className="absolute bottom-8 right-[5%] w-24 rotate-12 text-red md:w-40" />
      <Sparkle className="absolute left-[18%] bottom-16 h-6 w-6 text-red" />
      <Sparkle className="absolute right-[18%] top-14 h-9 w-9 text-red" delay={1} />
      <Reveal className="wrap">
        <h2 className="mx-auto max-w-5xl text-[clamp(2.6rem,7vw,6.5rem)] uppercase text-red">{title}</h2>
        <p className="mt-6 font-script text-4xl text-ink md:text-5xl">{copy}</p>
        <div className="mt-10"><CTA to={to}>{label}</CTA></div>
      </Reveal>
    </section>
  )
}
