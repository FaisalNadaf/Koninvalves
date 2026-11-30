import { Btn, Eyebrow, Glow, GridBackdrop } from '../../components/ui'
import VideoPlayer from '../../components/VideoPlayer'
import { LineReveal, Reveal, Stagger, StaggerItem } from '../../lib/motion'

/**
 * Two short films of KONIN actuated ball valves, side by side.
 *
 * The copy on each card is what the film itself labels — the pneumatic film
 * calls out the actuator, solenoid valve and manual override; the electric film
 * its on/off operation, position indicator, OPEN/CLOSE feedback and PLC & SCADA
 * compatibility — so nothing here goes beyond what is shown on screen and in
 * the actuated-valves catalogue entry the section links to.
 */
const FILMS = [
  {
    src: '/video/konin-pneumatic-ball-valve.mp4',
    poster: '/video/konin-pneumatic-ball-valve-poster.webp',
    label: 'KONIN flanged ball valve with a pneumatic actuator, solenoid valve and manual override',
    kicker: 'Pneumatic actuation',
    title: 'Pneumatic actuated ball valve',
    body: 'A KONIN 100 mm flanged ball valve with a pneumatic actuator, solenoid valve and a handwheel manual override.',
    tags: ['Pneumatic actuator', 'Solenoid valve', 'Manual override'],
  },
  {
    src: '/video/konin-electric-ball-valve.mp4',
    poster: '/video/konin-electric-ball-valve-poster.webp',
    label: 'KONIN flanged ball valve with an electric on/off actuator and visual position indicator',
    kicker: 'Electric actuation',
    title: 'Electric actuated ball valve',
    body: 'Electric on/off operation with a visual position indicator, OPEN/CLOSE feedback and a manual override, ready for PLC and SCADA control.',
    tags: ['Electric on/off', 'Position feedback', 'PLC & SCADA'],
  },
] as const

export default function ValveAutomationFilms() {
  return (
    <section
      aria-labelledby="automation-films-title"
      className="tone-tint-deep relative overflow-hidden section-y"
    >
      <GridBackdrop variant="fine" className="opacity-50" mask={false} />
      <Glow className="-top-40 right-0" size="40rem" intensity={0.12} drift />

      <div className="relative container-k">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow>Valve automation</Eyebrow>
            </Reveal>
            <LineReveal
              as="h2"
              id="automation-films-title"
              className="h-section mt-5 text-ink-900"
              lines={['Actuated valves,', 'seen working.']}
              accentClassName="text-gradient"
            />
          </div>
          <Reveal direction="from-right" className="lg:col-span-5">
            <p className="lead text-steel-600">
              Valves are supplied fully assembled and function tested with pneumatic or electric
              actuators.
            </p>
          </Reveal>
        </div>

        <Stagger className="mt-12 grid gap-6 md:grid-cols-2" step={0.12}>
          {FILMS.map((f, i) => (
            <StaggerItem
              key={f.src}
              as="article"
              direction={i === 0 ? 'from-left' : 'from-right'}
              className="h-full"
            >
              <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-steel-150 bg-white shadow-e3 transition-shadow duration-500 hover:border-brand-200 hover:shadow-e5">
                <VideoPlayer src={f.src} poster={f.poster} label={f.label} />

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="mono-label text-brand-600">{f.kicker}</p>
                  <h3 className="h-card mt-3 text-ink-900 transition-colors duration-400 group-hover:text-brand-700">
                    {f.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-steel-600">{f.body}</p>
                  <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">
                    {f.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-md border border-steel-150 bg-steel-50 px-2 py-1 font-medium text-[11px] tracking-wide text-steel-600 transition-colors duration-400 group-hover:border-brand-100 group-hover:bg-brand-50 group-hover:text-brand-700"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-10 flex justify-center">
          <Btn to="/products/valves/actuated-valves" variant="primary" size="lg">
            Explore actuated valves
          </Btn>
        </Reveal>
      </div>
    </section>
  )
}
