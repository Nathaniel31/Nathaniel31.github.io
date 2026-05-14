import Image from 'next/image';
import Link from 'next/link';

function H2({ children, id }: { children: React.ReactNode; id: string }) {
  return (
    <h2 id={id} className="text-2xl mt-14 mb-5 scroll-mt-24">
      {children}
    </h2>
  );
}

export default function RhythmOfGrief() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-14">
      <Link href="/research/" className="text-sm text-muted hover:text-accent">
        ← Research
      </Link>

      <header className="mt-6 mb-10 pb-10 border-b hairline">
        <p className="font-mono text-xs text-muted mb-3 uppercase tracking-wider">
          Classics · 2025 – 2026
        </p>
        <h1 className="text-3xl md:text-4xl leading-[1.15] mb-5">
          The Rhythm of Grief: Metrical Disruption as Embodied Poetics in Latin Elegy
        </h1>
        <p className="text-muted">Nathaniel Im · submitted to <em>The Schola</em></p>
      </header>

      <section className="prose-serif">
        <p className="font-serif text-[1.0625rem] leading-[1.75] mb-5">
          Latin elegy has long been studied for its imagery of mourning, but its prosody has
          received comparatively less attention as a vehicle of grief in its own right. This
          essay argues that the elegiac poets Catullus and Ovid employed metrical disruption
          not merely as formal backdrop to emotional content, but as the content itself,
          encoded in rhythm.
        </p>
        <p className="font-serif text-[1.0625rem] leading-[1.75] mb-5">
          Through close analysis of Catullus 101 and selected passages from Ovid&apos;s{' '}
          <em>Tristia</em>, the essay demonstrates that deliberate prosodic choices — heavy
          spondaic accumulation, irregular caesurae, and the structural fall of the elegiac
          pentameter — function as an &ldquo;embodied poetics&rdquo;: verse that does not
          describe mourning but performs it through the felt duration of sound.
        </p>
      </section>

      <H2 id="argument">Argument</H2>
      <section className="prose-serif">
        <p className="font-serif text-[1.0625rem] leading-[1.75] mb-5">
          The argument proceeds in four stages:
        </p>
        <ol className="font-serif text-[1.0625rem] leading-[1.75] space-y-3 list-decimal pl-6 mb-5">
          <li>
            An examination of the ancient vocabulary of meter, in which the Latin{' '}
            <em>pes</em> (foot) links verse rhythm to physical movement.
          </li>
          <li>
            An analysis of Roman medical theory&apos;s conceptualization of grief as a bodily
            condition.
          </li>
          <li>
            A survey of funerary epigraphy as evidence of a culturally shared vocabulary of
            metrical lamentation.
          </li>
          <li>
            A close reading of Catullus and Ovid in which these frameworks converge.
          </li>
        </ol>
        <p className="font-serif text-[1.0625rem] leading-[1.75]">
          The essay further brings this ancient evidence into dialogue with modern
          biomechanical research on grief-related gait alterations, finding that the prosodic
          features identified in the poetry — slowed cadence, irregular intervals, a
          characteristic terminal fall — correspond precisely to measurable patterns of
          depressive movement.
        </p>
      </section>

      <figure className="my-12">
        <div className="border hairline bg-white">
          <Image
            src="/figures/writing/rhythm-of-grief.png"
            alt="Scansion of elegiac couplets showing spondee accumulation across hexameter and pentameter lines"
            width={1400}
            height={1750}
            className="w-full h-auto"
          />
        </div>
        <figcaption className="mt-3 text-sm text-muted font-serif italic">
          Scansion of six elegiac lines, with spondee count per foot. The pentameter
          consistently carries heavier spondaic loading than its paired hexameter — a metrical
          fall that mirrors the structural collapse the form itself enacts.
        </figcaption>
      </figure>

      <H2 id="methodological-claim">Methodological claim</H2>
      <section className="prose-serif">
        <p className="font-serif text-[1.0625rem] leading-[1.75] mb-5">
          The convergence of ancient and modern evidence supports a methodological claim: that
          metrical analysis can recover dimensions of affective experience unavailable to
          purely semantic or imagistic readings. The same diagnostic lens that biomechanics
          uses to read grief out of a gait signal can be turned on a poem — and the patterns
          line up.
        </p>
      </section>

      <H2 id="connection">Connection to my research</H2>
      <section className="prose-serif">
        <p className="font-serif text-[1.0625rem] leading-[1.75] mb-5">
          This essay is the philosophical complement to my{' '}
          <Link href="/research/wearable-gait/" className="link">
            wearable fall-risk work
          </Link>
          : both treat a body&apos;s rhythm as a legible signal of its interior state, and
          both ask what we can learn by reading deviation rather than dismissing it as noise.
        </p>
      </section>

      <footer className="mt-16 pt-10 border-t hairline text-sm text-muted">
        <Link href="/research/" className="link">
          ← Back to research
        </Link>
      </footer>
    </div>
  );
}
