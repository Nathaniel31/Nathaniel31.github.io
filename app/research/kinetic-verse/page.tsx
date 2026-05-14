import Image from 'next/image';
import Link from 'next/link';

function H2({ children, id }: { children: React.ReactNode; id: string }) {
  return (
    <h2 id={id} className="text-2xl mt-14 mb-5 scroll-mt-24">
      {children}
    </h2>
  );
}

export default function KineticVerse() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-14">
      <Link href="/research/" className="text-sm text-muted hover:text-accent">
        ← Research
      </Link>

      <header className="mt-6 mb-10 pb-10 border-b hairline">
        <p className="font-mono text-xs text-muted mb-3 uppercase tracking-wider">
          Poetry · Engineering · 2024 – Present
        </p>
        <h1 className="text-3xl md:text-4xl leading-[1.15] mb-5">
          Kinetic Verse: Language, Movement, Meaning
        </h1>
        <p className="text-muted mb-6">Nathaniel Im</p>
        <div className="flex flex-wrap gap-3 text-sm">
          <a
            href="https://www.kineticverse.org/"
            target="_blank"
            rel="noopener"
            className="px-3 py-1.5 border border-ink/20 hover:border-accent hover:text-accent transition"
          >
            kineticverse.org →
          </a>
          <a
            href="https://www.amazon.com/Kinetic-Verse-Language-Movement-Meaning-ebook/dp/B0GDSMGVBH/"
            target="_blank"
            rel="noopener"
            className="px-3 py-1.5 border border-ink/20 hover:border-accent hover:text-accent transition"
          >
            Book (Amazon) →
          </a>
        </div>
      </header>

      <figure className="my-12">
        <div className="border hairline bg-black">
          <Image
            src="/figures/writing/kinetic-verse-cover.png"
            alt="Kinetic Verse book cover — minimal black design with overlaid waveforms"
            width={1200}
            height={1800}
            className="w-full h-auto max-h-[80vh] object-contain"
          />
        </div>
        <figcaption className="mt-3 text-sm text-muted font-serif italic">
          Cover of <em>Kinetic Verse: Poems on Language, Movement, &amp; Meaning</em>. The
          waveforms on the cover are not decorative — they are the same kind of signal the
          GaitVerse web app reads from a phone&apos;s accelerometer.
        </figcaption>
      </figure>

      <section className="grid sm:grid-cols-4 gap-6 my-12 text-center">
        {[
          ['370', 'pages'],
          ['155+', 'poems'],
          ['5', 'thematic sections'],
          ['1', 'companion web app'],
        ].map(([n, label]) => (
          <div key={label} className="border hairline p-5">
            <div className="font-serif text-3xl mb-1">{n}</div>
            <div className="text-xs font-mono text-muted uppercase tracking-wider">{label}</div>
          </div>
        ))}
      </section>

      <H2 id="abstract">Abstract</H2>
      <section className="prose-serif">
        <p className="font-serif text-[1.0625rem] leading-[1.75] mb-5">
          The Latin word <em>pes</em> means both &ldquo;foot&rdquo; and &ldquo;metrical
          unit&rdquo; — Roman poets understood rhythm as something walked.{' '}
          <em>Kinetic Verse</em> explores this connection between human movement and poetic
          form.
        </p>
        <p className="font-serif text-[1.0625rem] leading-[1.75] mb-5">
          The collection includes 155+ original poems organized into five thematic sections —
          language, memory, systems, thresholds, inheritance — alongside an interactive
          digital platform where each poem is paired with movement visualizations.
        </p>
        <p className="font-serif text-[1.0625rem] leading-[1.75]">
          <em>GaitVerse</em>, the companion web application, converts smartphone accelerometer
          data into poetry in real time: stride frequency becomes meter, pauses become
          caesura, asymmetry becomes emotional tone.
        </p>
      </section>

      <H2 id="gaitverse">GaitVerse — the web app</H2>
      <section className="prose-serif">
        <p className="font-serif text-[1.0625rem] leading-[1.75] mb-5">
          The argument behind <em>Kinetic Verse</em> is that poetry is a discipline designed
          to interpret deviation — and that this interpretive framework can inform how we
          build assistive technology. Meaning lives not in averages, but in the moments a
          rhythm breaks. GaitVerse is the technical demonstration of that claim: it reads the
          subtle irregularities in someone&apos;s walk and turns them into a poem they could
          not have written themselves, but which is unmistakably theirs.
        </p>
      </section>

      <figure className="my-12">
        <div className="border hairline bg-black">
          <Image
            src="/figures/writing/kinetic-verse-gallery.png"
            alt="Kinetic Verse community gallery — poems paired with waveform visualizations"
            width={1500}
            height={870}
            className="w-full h-auto"
          />
        </div>
        <figcaption className="mt-3 text-sm text-muted font-serif italic">
          The community gallery on kineticverse.org. Each poem is paired with the waveform of
          the movement that generated or inspired it.
        </figcaption>
      </figure>

      <H2 id="prosody-lab">The Prosody Lab</H2>
      <section className="prose-serif">
        <p className="font-serif text-[1.0625rem] leading-[1.75] mb-5">
          Alongside the book, I write <em>The Prosody Lab</em> — a Substack of essays that
          bridge Latin scansion and gait analysis. It is the place where the two halves of my
          work, the classical and the technical, sit on the same page.
        </p>
      </section>

      <figure className="my-12">
        <div className="border hairline bg-black">
          <Image
            src="/figures/writing/prosody-lab.png"
            alt="The Prosody Lab — Substack home page"
            width={1100}
            height={1100}
            className="w-full h-auto max-h-[80vh] object-contain"
          />
        </div>
        <figcaption className="mt-3 text-sm text-muted font-serif italic">
          The Prosody Lab&apos;s archive — essays bridging biomechanics, classical poetry, and
          computation.
        </figcaption>
      </figure>

      <H2 id="senior-care-pilot">Senior care pilot</H2>
      <section className="prose-serif">
        <p className="font-serif text-[1.0625rem] leading-[1.75] mb-5">
          GaitVerse was piloted at a senior care facility, where residents generated visual
          poems from their own walks. The qualitative feedback from that pilot directly
          informed the design of my{' '}
          <Link href="/research/wisafe/" className="link">
            WiSafe
          </Link>
          {' '}
          fall-detection work — particularly its emphasis on dignity-preserving sensing
          (no cameras, no wearables on the body).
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
