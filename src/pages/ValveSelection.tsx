import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  BookOpen,
  Check,
  ClipboardCheck,
  FlaskConical,
  Quote,
  RefreshCw,
  Ruler,
  Settings2,
  Thermometer,
  type LucideIcon,
} from 'lucide-react'
import { Seo, SITE_URL, breadcrumbSchema } from '../components/Seo'
import PageHero from '../components/PageHero'
import { CornerTicks, Glow, GridBackdrop, Img, SectionHeading } from '../components/ui'
import { TiltCard, Layer } from '../components/ui/TiltCard'
import { Reveal, rowDirection, Stagger, StaggerItem } from '../lib/motion'
import { categoryByKey, productsByCategory } from '../data/categories'
import { valveSelection as vs } from '../data/valveSelection'
import CtaBand from '../sections/CtaBand'

const TRAIL = [
  { name: 'Home', path: '/' },
  { name: 'Products', path: '/products' },
  { name: 'Valve Selection & Application Engineering', path: vs.path },
]

/** One icon per service, in the order of `valveSelection.services`. */
const SERVICE_ICONS: LucideIcon[] = [
  ClipboardCheck,
  BookOpen,
  FlaskConical,
  Thermometer,
  Ruler,
  Settings2,
  RefreshCw,
]

/**
 * The six valve families the document names for technical guidance, each shown
 * by a KONIN product of that type and linked to the catalogue pre-filtered to
 * its group. Blurbs and product counts come from the catalogue itself, so this
 * page cannot drift from it.
 */
const FAMILIES = [
  {
    group: 'Ball Valves',
    label: 'Ball valves',
    image: '/img/cutout/products/two-piece-ball-valve-flanged-konin.webp',
    alt: 'A KONIN two piece flanged ball valve with lever',
  },
  {
    group: 'Butterfly Valves',
    label: 'Butterfly valves',
    image: '/img/cutout/products/double-flanged-butterfly-valve-gear-konin.webp',
    alt: 'A KONIN double flanged butterfly valve with gear operator',
  },
  {
    group: 'Gate Valves',
    label: 'Gate valves',
    image: '/img/cutout/products/cast-gate-valve-flanged-konin.webp',
    alt: 'A KONIN cast steel flanged gate valve with handwheel',
  },
  {
    group: 'Globe Valves',
    label: 'Globe valves',
    image: '/img/cutout/products/cast-globe-valve-flanged-konin.webp',
    alt: 'A KONIN cast flanged globe valve with handwheel',
  },
  {
    group: 'Check Valves',
    label: 'Check valves',
    image: '/img/cutout/gallery/swing-check-valve-flanged-konin.webp',
    alt: 'A KONIN cast steel flanged swing check valve',
  },
  {
    group: 'Automatic Control Valves',
    label: 'Control valves',
    image: '/img/cutout/products/pressure-reducing-valve-konin.webp',
    alt: 'A KONIN pilot operated pressure reducing valve',
  },
] as const

const valveCategory = categoryByKey.valves

/* ------------------------------------------------------------------ */
/* Selection sheet                                                     */
/* ------------------------------------------------------------------ */

/**
 * The six decisions, set out as the datasheet they end up on. Each line ticks
 * as it arrives, so the card reads as a specification being completed.
 */
function SelectionSheet() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-steel-150 bg-white shadow-e4">
      <div className="relative overflow-hidden bg-linear-to-r from-brand-800 via-brand-700 to-brand-500 px-6 py-5 sm:px-7">
        <span aria-hidden="true" className="bg-grid-light absolute inset-0 opacity-50" />
        <span
          aria-hidden="true"
          className="absolute -top-16 -right-10 size-48 rounded-full bg-[radial-gradient(circle,rgba(23,171,223,0.45),transparent_65%)]"
        />
        <div className="relative flex items-center justify-between gap-4">
          <div>
            <p className="mono-label text-white/65">KONIN · Application engineering</p>
            <h3 className="mt-2 font-display text-xl leading-tight font-bold text-white sm:text-2xl">
              Valve selection sheet
            </h3>
          </div>
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-white/25 bg-white/12 text-white backdrop-blur-sm">
            <ClipboardCheck className="size-5" aria-hidden="true" />
          </span>
        </div>
      </div>

      <Stagger as="ol" className="divide-y divide-dashed divide-steel-150" step={0.09}>
        {vs.parameters.map((p, i) => (
          <StaggerItem
            key={p.label}
            as="li"
            direction="from-right"
            className="group/row grid grid-cols-[auto_1fr_auto] items-center gap-4 px-6 py-4 transition-colors duration-300 hover:bg-brand-50/60 sm:px-7"
          >
            <span className="font-display text-[15px] font-bold text-brand-600 tabular-nums">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className="min-w-0">
              <span className="block text-[15px] font-semibold text-ink-900 transition-colors group-hover/row:text-brand-700">
                {p.label}
              </span>
              <span className="mt-0.5 block text-[13px] leading-snug text-steel-500">{p.note}</span>
            </span>
            <span className="grid size-7 place-items-center rounded-full bg-linear-to-br from-brand-600 to-aqua-500 text-white shadow-brand">
              <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
            </span>
          </StaggerItem>
        ))}
      </Stagger>

      <p className="flex items-center gap-2.5 border-t border-steel-150 bg-steel-50 px-6 py-4 text-[13px] text-steel-600 sm:px-7">
        <Thermometer className="size-4 shrink-0 text-brand-600" aria-hidden="true" />
        Based on process conditions and application needs.
      </p>
      <CornerTicks />
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Service cards                                                       */
/* ------------------------------------------------------------------ */

function ServiceCard({ index }: { index: number }) {
  const s = vs.services[index]
  const Icon = SERVICE_ICONS[index]
  return (
    <StaggerItem as="li" direction={rowDirection((index - 1) % 2, 2)} className="h-full">
      <TiltCard className="h-full" max={6} lift={6}>
        <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-steel-150 bg-white p-6 shadow-e2 transition-shadow duration-500 group-hover:border-brand-200 group-hover:shadow-e4">
          <Layer z={24} className="flex items-start justify-between gap-4">
            <span className="grid size-11 place-items-center rounded-xl border border-brand-100 bg-linear-to-b from-brand-50 to-white text-brand-700 shadow-e1 transition-all duration-500 ease-out-expo group-hover:border-transparent group-hover:from-brand-600 group-hover:to-brand-500 group-hover:text-white group-hover:shadow-brand">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <span className="font-display text-3xl leading-none font-bold text-steel-150 tabular-nums transition-colors duration-500 group-hover:text-brand-100">
              {String(index + 1).padStart(2, '0')}
            </span>
          </Layer>
          <Layer z={18} className="mt-6">
            <h3 className="h-card text-ink-900 transition-colors duration-400 group-hover:text-brand-700">
              {s.title}
            </h3>
            <p className="mt-2.5 text-[14px] leading-relaxed text-steel-600">{s.body}</p>
          </Layer>
          {/* Brand rule that draws in along the foot on hover. */}
          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-linear-to-r from-brand-600 to-aqua-400 transition-transform duration-600 ease-out-expo group-hover:scale-x-100"
          />
          <span aria-hidden="true" className="sheen z-10" />
        </div>
      </TiltCard>
    </StaggerItem>
  )
}

/** The first service leads the grid as a photograph of KONIN valves in service. */
function LeadServiceCard() {
  const s = vs.services[0]
  const Icon = SERVICE_ICONS[0]
  return (
    <StaggerItem
      as="li"
      direction="from-left"
      className="h-full sm:col-span-2 lg:col-span-1 lg:row-span-3"
    >
      <TiltCard className="h-full" max={4} lift={6} radius="rounded-3xl">
        <div className="relative flex h-full min-h-88 flex-col justify-end overflow-hidden rounded-3xl border border-steel-150 shadow-e3 transition-shadow duration-500 group-hover:shadow-e5 sm:min-h-104">
          <Img
            src="/img/gallery/konin-valves-plant-installation.webp"
            alt="KONIN gate valves installed on process pipework beside a row of pumps"
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 92vw, 31vw"
            className="absolute inset-0 size-full object-cover object-[50%_35%] transition-transform duration-1100 ease-out-expo group-hover:scale-105"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-ink-950/92 via-ink-950/45 to-transparent transition-colors duration-700 group-hover:from-brand-950/92"
          />
          <Layer z={26} className="relative p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-xl border border-white/25 bg-white/12 text-white backdrop-blur-md">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span className="mono-label text-aqua-300">01 · Where it starts</span>
            </div>
            <h3 className="mt-5 font-display text-2xl leading-tight font-bold text-white sm:text-[1.75rem]">
              {s.title}
            </h3>
            <p className="mt-3 max-w-sm text-[14.5px] leading-relaxed text-white/80">{s.body}</p>
            <span
              aria-hidden="true"
              className="mt-5 block h-px w-full origin-left scale-x-0 bg-linear-to-r from-aqua-400 to-transparent transition-transform duration-700 ease-out-expo group-hover:scale-x-100"
            />
          </Layer>
        </div>
      </TiltCard>
    </StaggerItem>
  )
}

/* ------------------------------------------------------------------ */
/* Valve family cards                                                  */
/* ------------------------------------------------------------------ */

function FamilyCard({ family, index }: { family: (typeof FAMILIES)[number]; index: number }) {
  const blurb = valveCategory.groups.find((g) => g.name === family.group)?.blurb
  const count = productsByCategory.valves.filter((p) => p.group === family.group).length
  const href = `${valveCategory.path}?group=${encodeURIComponent(family.group)}`

  return (
    <StaggerItem as="li" direction={rowDirection(index % 3, 3)} className="h-full">
      <TiltCard className="h-full" max={7} lift={8} scale={1.012}>
        <Link
          to={href}
          className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-steel-150 bg-white shadow-e2 transition-shadow duration-500 ease-out-expo group-hover:border-brand-200 group-hover:shadow-e4"
        >
          <div className="relative h-52 shrink-0 overflow-hidden border-b border-steel-150 bg-linear-to-b from-white via-steel-50 to-brand-50 sm:h-56">
            <span
              aria-hidden="true"
              className="bg-grid-fine absolute inset-0 opacity-70 mask-fade-radial"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 size-40 -translate-x-1/2 -translate-y-1/2 scale-75 rounded-full bg-brand-300/0 blur-3xl transition-all duration-700 ease-out-expo group-hover:scale-100 group-hover:bg-brand-300/45"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-5 left-1/2 h-4 w-2/5 -translate-x-1/2 rounded-[50%] bg-ink-900/30 blur-lg transition-all duration-700 ease-out-expo group-hover:h-5 group-hover:w-1/2 group-hover:bg-ink-900/40"
            />
            <Layer
              z={46}
              className="pointer-events-none absolute inset-0 flex items-center justify-center p-6 pb-9"
            >
              <Img
                src={family.image}
                alt={family.alt}
                sizes="(max-width: 640px) 86vw, (max-width: 1024px) 44vw, 29vw"
                className="max-h-full w-auto object-contain drop-shadow-[0_14px_20px_rgba(10,23,37,0.22)] transition-transform duration-900 ease-out-expo group-hover:-translate-y-1.5 group-hover:scale-107"
              />
            </Layer>
            <span className="absolute top-3.5 left-3.5 z-10 rounded-full border border-steel-200 bg-white/90 px-2.5 py-1 font-medium text-[10.5px] tracking-[0.14em] text-steel-600 uppercase shadow-e1 backdrop-blur-sm">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>

          <Layer z={22} className="flex flex-1 flex-col p-6">
            <h3 className="h-card text-ink-900 transition-colors duration-400 group-hover:text-brand-700">
              {family.label}
            </h3>
            {blurb && <p className="mt-2.5 text-[13.5px] leading-relaxed text-steel-600">{blurb}</p>}
            <span className="mt-auto flex items-center justify-between gap-3 pt-5">
              <span className="text-[13px] font-semibold text-brand-700">
                View {count} {count === 1 ? 'product' : 'products'}
              </span>
              <span className="grid size-9 place-items-center rounded-full border border-brand-100 bg-brand-50 text-brand-700 transition-all duration-400 ease-out-expo group-hover:border-transparent group-hover:bg-brand-600 group-hover:text-white group-hover:shadow-brand">
                <ArrowUpRight
                  className="size-4 transition-transform duration-400 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </span>
          </Layer>
          <span aria-hidden="true" className="sheen z-10" />
        </Link>
      </TiltCard>
    </StaggerItem>
  )
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function ValveSelection() {
  return (
    <>
      <Seo
        title="Valve Selection & Application Engineering | KONIN Valves"
        description="Expert help choosing valve type, design, material, size, pressure rating and end connection for ball, butterfly, gate, globe, check and control valves."
        path={vs.path}
        image="/img/company/plant-4.webp"
        schema={[
          breadcrumbSchema(TRAIL),
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: vs.name,
            serviceType: 'Industrial valve selection and application engineering',
            description: vs.intro,
            url: `${SITE_URL}${vs.path}`,
            provider: { '@id': `${SITE_URL}/#organization` },
          },
        ]}
      />

      <PageHero
        eyebrow="Valve selection & application engineering"
        title="The right valve for the right application"
        lead={vs.heroLead}
        image="/img/company/plant-4.webp"
        imageAlt=""
      />

      {/* ---------------- What we help you specify ---------------- */}
      <section className="relative overflow-hidden bg-white section-y">
        <GridBackdrop variant="fine" className="opacity-50" mask={false} />
        <Glow className="-top-24 -left-32" size="40rem" intensity={0.1} drift />
        <Glow className="right-0 bottom-0" color="aqua" size="34rem" intensity={0.1} />

        <div className="relative container-k">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-5">
              <Reveal direction="from-left">
                <SectionHeading
                  eyebrow="Application engineering"
                  title={
                    <>
                      Six decisions behind <span className="text-gradient">every valve.</span>
                    </>
                  }
                  lead={vs.assist}
                />
              </Reveal>

              <Reveal direction="from-left" delay={0.12}>
                <p className="mt-6 text-[15px] leading-relaxed text-steel-600">{vs.support}</p>
                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {vs.outcomes.map((o) => (
                    <li
                      key={o}
                      className="flex items-center gap-3 rounded-xl border border-steel-150 bg-steel-50 px-3.5 py-3 text-[13.5px] font-semibold text-ink-900 transition-all duration-400 hover:-translate-y-0.5 hover:border-brand-200 hover:bg-white hover:shadow-e2"
                    >
                      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700">
                        <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                      </span>
                      {o}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/industries"
                  className="link-slide mt-6 inline-flex min-h-7 items-center gap-1.5 text-[13.5px] font-semibold text-brand-700"
                >
                  Industries we serve
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal direction="from-right" delay={0.08}>
                <SelectionSheet />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Consultation services ---------------- */}
      <section className="tone-tint relative overflow-hidden section-y">
        <GridBackdrop />
        <Glow className="top-0 -right-32" size="42rem" intensity={0.13} drift />

        <div className="relative container-k">
          <Reveal>
            <SectionHeading
              eyebrow="Consultation services"
              title={
                <>
                  Our consultation <span className="text-gradient">services include</span>
                </>
              }
              lead="Technical consultation and application-based guidance, for your specific operating requirements."
            />
          </Reveal>

          <Stagger
            as="ul"
            className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5"
            step={0.07}
          >
            <LeadServiceCard />
            {vs.services.slice(1).map((s, i) => (
              <ServiceCard key={s.title} index={i + 1} />
            ))}
          </Stagger>
        </div>
      </section>

      {/* ---------------- Valve families ---------------- */}
      <section className="relative bg-white section-y">
        <div className="relative container-k">
          <Reveal>
            <SectionHeading
              eyebrow="Valve families"
              align="center"
              title={
                <>
                  Guidance across <span className="text-gradient">six valve families.</span>
                </>
              }
              lead="Technical guidance on ball, butterfly, gate, globe, check and control valves. Open any family to see the KONIN range."
            />
          </Reveal>

          <Stagger as="ul" className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" step={0.07}>
            {FAMILIES.map((f, i) => (
              <FamilyCard key={f.group} family={f} index={i} />
            ))}
          </Stagger>
        </div>
      </section>

      {/* ---------------- Commitment ---------------- */}
      <section
        aria-labelledby="commitment-title"
        className="tone-tint-deep relative overflow-hidden section-y"
      >
        <GridBackdrop variant="dots" className="opacity-60" />
        <Glow className="-top-40 left-1/2 -translate-x-1/2" size="46rem" intensity={0.16} drift />

        <div className="relative container-k">
          <Reveal direction="scale" className="mx-auto max-w-4xl text-center">
            <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-linear-to-br from-brand-600 to-aqua-500 text-white shadow-brand">
              <Quote className="size-7" aria-hidden="true" />
            </span>
            <p className="eyebrow mt-8 justify-center">Our commitment</p>
            <h2
              id="commitment-title"
              className="mt-6 font-display text-[clamp(1.8rem,3.6vw,3rem)] leading-[1.08] font-bold tracking-[-0.02em] text-balance text-ink-900"
            >
              {vs.commitment.lead}{' '}
              <span className="text-gradient">{vs.commitment.rest}</span>
            </h2>
          </Reveal>

          <Stagger
            as="ul"
            className="mx-auto mt-12 grid max-w-3xl gap-3 sm:grid-cols-3"
            step={0.1}
          >
            {vs.commitment.pillars.map((p, i) => (
              <StaggerItem
                key={p}
                as="li"
                direction={rowDirection(i, vs.commitment.pillars.length)}
                className="group rounded-2xl border border-steel-150 bg-white/80 px-5 py-5 text-center shadow-e1 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-brand-200 hover:shadow-e3"
              >
                <span className="block font-display text-sm font-bold text-brand-600 tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="mt-2 block font-display text-lg leading-tight font-bold text-ink-900 transition-colors group-hover:text-brand-700">
                  {p}
                </span>
                <span
                  aria-hidden="true"
                  className="mx-auto mt-3 block h-0.5 w-8 rounded-full bg-linear-to-r from-brand-600 to-aqua-400 transition-all duration-500 group-hover:w-16"
                />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBand
        titleLines={['Share your process conditions.', 'We will help you', 'select the valve.']}
        lead="Send the media, line size, pressure, temperature and flow, and our team will recommend the valve type, material, size, pressure rating and end connection for the duty."
      />
    </>
  )
}
