import Link from 'next/link';
import Image from 'next/image';

export default function ResearchIndex() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-14">
      <p className="text-sm uppercase tracking-[0.18em] text-muted mb-4">Research</p>
      <h1 className="text-4xl mb-10">Projects &amp; publications</h1>

      {/* Wearable — ICRA LBR */}
      <article className="border-t hairline pt-10">
        <p className="font-mono text-xs text-muted mb-2">
          2024 – 2025 · ICRA LBR · ASB (abstract)
        </p>
        <h2 className="text-2xl mb-3">
          <Link href="/research/wearable-gait/" className="hover:text-accent transition">
            Multisensor Wearable System for Proactive Fall Risk Assessment
          </Link>
        </h2>
        <p className="prose-serif max-w-prose">
          <span className="font-serif text-[1.0625rem] leading-[1.7]">
            A body-worn system fusing inertial signals with deep learning over gait patterns
            to produce a continuous, individualized estimate of fall risk. Developed under
            Georgia Tech mentorship; presented as a Late Breaking Results poster at IEEE
            ICRA, with an abstract accepted at the American Society of Biomechanics.
          </span>
        </p>
        <div className="mt-4 flex flex-wrap gap-3 text-xs font-mono">
          <Link href="/research/wearable-gait/" className="link">
            Write-up
          </Link>
          <span className="text-muted">Poster (ICRA LBR) — link forthcoming</span>
          <span className="text-muted">Abstract (ASB) — link forthcoming</span>
        </div>
      </article>

      {/* WiSafe */}
      <article className="grid md:grid-cols-[1fr_220px] gap-8 items-start border-t hairline pt-10 mt-12">
        <div>
          <p className="font-mono text-xs text-muted mb-2">
            2025 – 2026 · RISEF 2026 First Place &amp; Ricoh Sustainable Development Award
          </p>
          <h2 className="text-2xl mb-3">
            <Link href="/research/wisafe/" className="hover:text-accent transition">
              WiSafe: A Low-Cost, Privacy-Preserving Fall Detection System Using Wi-Fi Channel
              State Information
            </Link>
          </h2>
          <p className="prose-serif">
            <span className="font-serif text-[1.0625rem] leading-[1.7]">
              A two-node ESP32 system ($15 total hardware) that detects falls from Wi-Fi CSI
              alone. An SVM over scale-invariant statistical features reaches 89.7% accuracy
              with 88% fall recall; a hybrid frame-level spike-and-calm detector brings
              latency under 3 seconds. Piloted with a senior care facility.
            </span>
          </p>
          <div className="mt-4 flex flex-wrap gap-3 text-xs font-mono">
            <Link href="/research/wisafe/" className="link">
              Write-up
            </Link>
            <a
              href="/documents/wisafe_paper.pdf"
              className="link"
              target="_blank"
              rel="noopener"
            >
              Paper (PDF)
            </a>
            <a
              href="/documents/wisafe_poster.pdf"
              className="link"
              target="_blank"
              rel="noopener"
            >
              Poster (PDF)
            </a>
            {/* TODO: add GitHub link when repo is public */}
          </div>
        </div>
        <div className="border hairline">
          <Image
            src="/figures/confusion_matrix_3class.png"
            alt="WiSafe confusion matrix"
            width={400}
            height={400}
            className="w-full h-auto"
          />
        </div>
      </article>

      {/* Writing — embodied poetics through-line */}
      <section className="mt-20 pt-10 border-t hairline">
        <h2 className="text-sm uppercase tracking-[0.18em] text-muted mb-3">Writing</h2>
        <p className="prose-serif max-w-prose mb-10">
          <span className="font-serif text-[1.0625rem] leading-[1.7] text-ink/80">
            The Latin word <em>pes</em> means both &ldquo;foot&rdquo; and &ldquo;metrical
            unit&rdquo; — Roman poets understood rhythm as something walked. My writing
            projects sit on the same axis as the research above: how movement becomes
            measurable, and how measurable patterns become meaning.
          </span>
        </p>

        <Link
          href="/research/rhythm-of-grief/"
          className="block group border-t hairline pt-8 mb-12 hover:bg-rule/40 -mx-4 px-4 transition"
        >
          <article className="grid md:grid-cols-[1fr_180px] gap-8 items-start">
            <div>
              <p className="font-mono text-xs text-muted mb-2">Classics · 2025 – 2026</p>
              <h3 className="text-xl mb-3 leading-snug group-hover:text-accent transition">
                The Rhythm of Grief: Metrical Disruption as Embodied Poetics in Latin Elegy
              </h3>
              <p className="prose-serif max-w-prose">
                <span className="font-serif text-[1.0625rem] leading-[1.7]">
                  An independent essay arguing that Catullus and Ovid encoded grief in prosody
                  itself — heavy spondees, irregular caesurae, the structural fall of the
                  elegiac pentameter — and that the metrical patterns they used correspond
                  precisely to measurable gait alterations documented in modern biomechanics.
                </span>
              </p>
              <p className="mt-4 text-xs font-mono link">Read more →</p>
            </div>
            <div className="border hairline bg-white">
              <Image
                src="/figures/writing/rhythm-of-grief.png"
                alt="Scansion of elegiac couplets showing spondee distribution"
                width={600}
                height={750}
                className="w-full h-auto"
              />
            </div>
          </article>
        </Link>

        <Link
          href="/research/kinetic-verse/"
          className="block group border-t hairline pt-8 hover:bg-rule/40 -mx-4 px-4 transition"
        >
          <article className="grid md:grid-cols-[1fr_180px] gap-8 items-start">
            <div>
              <p className="font-mono text-xs text-muted mb-2">
                Poetry · Engineering · 2024 – Present
              </p>
              <h3 className="text-xl mb-3 leading-snug group-hover:text-accent transition">
                Kinetic Verse: Language, Movement, Meaning
              </h3>
              <p className="prose-serif max-w-prose">
                <span className="font-serif text-[1.0625rem] leading-[1.7]">
                  A 370-page poetry collection (155+ poems) paired with <em>GaitVerse</em>, a
                  web app that converts smartphone accelerometer data into poetry in real time
                  — stride frequency becomes meter, pauses become caesura, asymmetry becomes
                  emotional tone. The argument: poetry is a discipline designed to interpret
                  deviation, and that framework can inform how we build assistive technology.
                </span>
              </p>
              <p className="mt-4 text-xs font-mono link">Read more →</p>
            </div>
            <div className="border hairline">
              <Image
                src="/figures/writing/kinetic-verse-cover.png"
                alt="Kinetic Verse book cover by Nate Im"
                width={600}
                height={900}
                className="w-full h-auto"
              />
            </div>
          </article>
        </Link>
      </section>
    </div>
  );
}
