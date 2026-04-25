import { useState } from 'react'
import {
  ArrowRight,
  BrainCircuit,
  Clapperboard,
  Disc3,
  Palette,
  PenSquare,
  Sparkles,
  WandSparkles,
} from 'lucide-react'

const painPoints = [
  {
    title: 'Brilliant fragments vanish',
    body: 'Voice notes, lyrics, sketches, references live in five different apps and none of them connect.',
  },
  {
    title: 'Writing steals creation time',
    body: 'You spend hours forcing ideas into proposals, grant decks, and briefs instead of making work.',
  },
  {
    title: 'Momentum dies in the gap',
    body: 'Without structure, your strongest concepts stay unfinished because the next step stays blurry.',
  },
]

const steps = [
  {
    title: 'Dump',
    body: 'Drop raw thoughts, references, and loose notes in one place without cleaning them up first.',
  },
  {
    title: 'Connect',
    body: 'Muse maps themes, intent, and strategy into a coherent creative direction you can trust.',
  },
  {
    title: 'Ship',
    body: 'Generate polished briefs, proposals, and visual references that move ideas into funded work.',
  },
]

const stack = [
  {
    icon: BrainCircuit,
    model: 'Claude Opus',
    role: 'Creative Director',
    body: 'Deep concept refinement, critique, narrative strategy, and high-level artistic thinking.',
  },
  {
    icon: PenSquare,
    model: 'Minimax',
    role: 'Drafting Producer',
    body: 'Heavy drafting for treatments, pitch docs, proposals, and project-ready creative briefs.',
  },
  {
    icon: Sparkles,
    model: 'Image AI',
    role: 'Visual Stylist',
    body: 'Moodboards and reference generations that turn abstract tone into visible direction.',
  },
]

const creators = [
  {
    icon: Disc3,
    title: 'Musician',
    body: 'From rough voice memo to release concept, rollout brief, and collab-ready deck.',
  },
  {
    icon: Palette,
    title: 'Visual Artist',
    body: 'Translate intuition into residency statements, project proposals, and thematic series plans.',
  },
  {
    icon: Clapperboard,
    title: 'Filmmaker',
    body: 'Connect scenes, references, and intent into treatments, lookbooks, and production briefs.',
  },
  {
    icon: WandSparkles,
    title: 'Designer',
    body: 'Turn scattered inspiration into clear concepts, rationale, and client-facing direction.',
  },
]

function WaitlistForm({ placeholder, buttonLabel, compact = false }) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!email.trim()) {
      setStatus('Enter an email to join the waitlist.')
      return
    }

    setStatus(`Thanks, ${email.trim()} is on the Muse waitlist.`)
    setEmail('')
  }

  return (
    <form onSubmit={handleSubmit} className={`w-full ${compact ? 'max-w-xl' : 'max-w-2xl'}`}>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder={placeholder}
          className="w-full border border-bone/30 bg-black/40 px-4 py-3 text-sm text-bone placeholder:text-bone/50 outline-none transition focus:border-accent focus:ring-1 focus:ring-accent"
          aria-label="Email address"
          required
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 border border-accent bg-accent px-5 py-3 text-xs uppercase tracking-[0.2em] text-black transition hover:bg-transparent hover:text-accent"
        >
          {buttonLabel}
          <ArrowRight size={14} />
        </button>
      </div>
      {status && <p className="mt-3 text-xs text-accent/90">{status}</p>}
    </form>
  )
}

function App() {
  return (
    <main className="relative isolate overflow-hidden bg-ink text-bone grain-layer">
      <section className="relative border-b border-bone/15">
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(200,255,0,0.2)_0%,_rgba(10,10,10,0.4)_45%,_rgba(6,6,6,1)_100%)] bg-[length:220%_220%] animate-gradient-drift"
          aria-hidden
        />
        <div className="relative mx-auto flex min-h-[92vh] w-full max-w-6xl flex-col justify-center px-6 py-20 md:px-10">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-bone/75">Muse / Creative OS</p>
          <h1 className="max-w-4xl font-display text-5xl leading-[0.98] text-bone sm:text-6xl md:text-7xl">
            Your ideas, connected. Your briefs, written. Your vision, launched.
          </h1>
          <p className="mt-8 max-w-2xl text-sm leading-relaxed text-bone/75 sm:text-base">
            Muse is the creative brief library for artists, musicians, filmmakers, and designers.
            Drop fragments, notes, and references. Get strategic direction, draft-ready briefs, and
            visual moodboards that help your best concepts actually ship.
          </p>
          <div className="mt-10">
            <WaitlistForm placeholder="Email for early access" buttonLabel="Join waitlist" />
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl border-b border-bone/15 px-6 py-20 md:px-10">
        <p className="mb-3 text-xs uppercase tracking-[0.3em] text-bone/65">Problem</p>
        <h2 className="max-w-3xl font-display text-4xl leading-tight sm:text-5xl">
          You have the vision. You&apos;re losing the words.
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {painPoints.map((item) => (
            <article key={item.title} className="border border-bone/20 bg-black/35 p-6">
              <h3 className="font-display text-3xl">{item.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-bone/70">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl border-b border-bone/15 px-6 py-20 md:px-10">
        <p className="mb-3 text-xs uppercase tracking-[0.3em] text-bone/65">How It Works</p>
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <article key={step.title} className="border border-bone/20 bg-black/35 p-6">
              <p className="text-xs tracking-[0.25em] text-accent">0{index + 1}</p>
              <h3 className="mt-3 font-display text-4xl">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-bone/70">{step.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl border-b border-bone/15 px-6 py-20 md:px-10">
        <p className="mb-3 text-xs uppercase tracking-[0.3em] text-bone/65">The Stack</p>
        <h2 className="max-w-2xl font-display text-4xl leading-tight sm:text-5xl">
          Behind the scenes, your AI creative crew.
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {stack.map((item) => {
            const Icon = item.icon
            return (
              <article key={item.model} className="border border-bone/20 bg-black/35 p-6">
                <Icon className="text-accent" size={20} />
                <p className="mt-4 text-xs uppercase tracking-[0.2em] text-bone/60">{item.role}</p>
                <h3 className="mt-2 font-display text-4xl">{item.model}</h3>
                <p className="mt-4 text-sm leading-relaxed text-bone/70">{item.body}</p>
              </article>
            )
          })}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl border-b border-bone/15 py-20">
        <div className="px-6 md:px-10">
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-bone/65">For Who</p>
          <h2 className="max-w-3xl font-display text-4xl leading-tight sm:text-5xl">
            Built for creators whose ideas move faster than admin.
          </h2>
        </div>
        <div className="mt-10 flex snap-x gap-4 overflow-x-auto px-6 pb-2 md:px-10">
          {creators.map((item) => {
            const Icon = item.icon
            return (
              <article
                key={item.title}
                className="min-w-[280px] snap-start border border-bone/20 bg-black/35 p-6 sm:min-w-[340px]"
              >
                <Icon size={18} className="text-accent" />
                <h3 className="mt-4 font-display text-4xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-bone/70">{item.body}</p>
              </article>
            )
          })}
        </div>
      </section>

      <section className="bg-bone px-6 py-24 text-ink md:px-10">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-ink/65">Waitlist</p>
            <h2 className="mt-3 max-w-xl font-display text-5xl leading-[1.03] sm:text-6xl">
              Stop losing ideas. Start launching.
            </h2>
          </div>
          <WaitlistForm
            placeholder="you@studio.com"
            buttonLabel="Get early access"
            compact
          />
        </div>
      </section>
    </main>
  )
}

export default App
