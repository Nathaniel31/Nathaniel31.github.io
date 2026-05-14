import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto px-6">
      {/* Hero */}
      <section className="pt-16 pb-14 border-b hairline">
        <p className="text-sm uppercase tracking-[0.18em] text-muted mb-4">
          High-school researcher
        </p>
        <h1 className="text-4xl md:text-5xl leading-[1.1] mb-6">Nathaniel Im</h1>
        <p className="prose-serif text-ink/90 max-w-prose">
          <span className="font-serif text-[1.0625rem] leading-[1.7]">
            I build sensing systems that read human movement — wearable devices that predict
            fall risk from gait, and ambient Wi-Fi radios that detect falls without cameras.
            My work has been presented as a Late Breaking Results poster at IEEE ICRA and
            accepted as an abstract at the American Society of Biomechanics. I&apos;m now
            looking to extend it toward robotics, where the same signals could let machines
            perceive the humans moving around them.
          </span>
        </p>
        <div className="mt-8 flex flex-wrap gap-3 text-sm">
          <Link
            href="/research/"
            className="px-4 py-2 bg-ink text-paper hover:bg-accent transition"
          >
            Read the research →
          </Link>
          <Link
            href="/contact/"
            className="px-4 py-2 border border-ink/20 hover:border-accent hover:text-accent transition"
          >
            Get in touch
          </Link>
        </div>
      </section>

      {/* Research interests */}
      <section className="py-14 border-b hairline">
        <h2 className="text-sm uppercase tracking-[0.18em] text-muted mb-6">Research interests</h2>
        <div className="grid sm:grid-cols-2 gap-x-10 gap-y-4 font-serif text-[1.05rem]">
          <div>· Wearable sensing &amp; gait analysis</div>
          <div>· Robotic perception of humans</div>
          <div>· Biomechanics &amp; rehabilitation</div>
          <div>· Wi-Fi / RF sensing</div>
          <div>· Embedded ML &amp; TinyML</div>
          <div>· Privacy-preserving sensor design</div>
        </div>
      </section>

      {/* Featured: Wearable */}
      <section className="py-14 border-b hairline">
        <div className="flex items-baseline justify-between mb-8">
          <h2 className="text-sm uppercase tracking-[0.18em] text-muted">Featured project</h2>
          <Link href="/research/" className="text-sm link">
            All research
          </Link>
        </div>

        <article>
          <p className="font-mono text-xs text-muted mb-2">
            2024 – 2025 · ICRA LBR · ASB (abstract)
          </p>
          <h3 className="text-2xl md:text-3xl mb-4 leading-tight">
            Multisensor Wearable System for Proactive Fall Risk Assessment
          </h3>
          <p className="prose-serif max-w-prose">
            <span className="font-serif text-[1.0625rem] leading-[1.7]">
              A body-worn system that fuses inertial signals with deep learning over gait
              patterns to produce a continuous, individualized estimate of fall risk — moving
              the intervention upstream of the fall itself. Developed under Georgia Tech
              mentorship; presented as a <strong>Late Breaking Results poster at IEEE
              ICRA</strong>, with an abstract accepted at the{' '}
              <strong>American Society of Biomechanics</strong>.
            </span>
          </p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs font-mono">
            {['Wearable sensors', 'Deep learning', 'Gait analysis', 'Biomechanics'].map(
              (t) => (
                <span key={t} className="px-2 py-1 border hairline">
                  {t}
                </span>
              )
            )}
          </div>
          <div className="mt-6">
            <Link href="/research/wearable-gait/" className="link text-sm">
              Read the project page →
            </Link>
          </div>
        </article>
      </section>

      {/* Second project: WiSafe */}
      <section className="py-14 border-b hairline">
        <h2 className="text-sm uppercase tracking-[0.18em] text-muted mb-8">Also recent</h2>
        <article className="grid md:grid-cols-[1.2fr_1fr] gap-10 items-start">
          <div>
            <p className="font-mono text-xs text-muted mb-2">
              2025 – 2026 · RISEF First Place (Senior Div.) &amp; Ricoh Sustainable Development Award
            </p>
            <h3 className="text-2xl mb-4 leading-tight">
              WiSafe: Privacy-preserving fall detection with $15 of Wi-Fi hardware
            </h3>
            <p className="prose-serif max-w-prose">
              <span className="font-serif text-[1.0625rem] leading-[1.7]">
                Two ESP32 microcontrollers extract Channel State Information across 52 OFDM
                subcarriers. A hybrid pipeline — statistical features into an SVM, plus an
                adaptive spike-and-calm detector — reaches <strong>89.7% accuracy</strong> and{' '}
                <strong>88% fall recall</strong> with sub-3-second latency. Piloted with a
                senior care facility and redesigned around resident feedback on dignity.
              </span>
            </p>
            <div className="mt-6">
              <Link href="/research/wisafe/" className="link text-sm">
                Read the full write-up →
              </Link>
            </div>
          </div>
          <div className="border hairline">
            <Image
              src="/figures/system_architecture.png"
              alt="WiSafe system architecture diagram"
              width={800}
              height={600}
              className="w-full h-auto"
            />
          </div>
        </article>
      </section>

      {/* Why robotics */}
      <section className="py-14">
        <h2 className="text-sm uppercase tracking-[0.18em] text-muted mb-6">
          Why robotics, next
        </h2>
        <div className="prose-serif max-w-prose">
          <p className="font-serif text-[1.0625rem] leading-[1.7] mb-4">
            Building these two systems taught me that the hardest parts of a sensing pipeline
            are rarely the algorithm — they&apos;re the physics of the signal, the noise
            model, and the loop between sensor and decision. Robotics is the place where those
            three tensions meet most directly.
          </p>
          <p className="font-serif text-[1.0625rem] leading-[1.7]">
            For summer 2026 I&apos;m looking for a lab where I can contribute to robotic
            perception, human-robot interaction, biomechanics, or rehabilitation robotics —
            especially work that uses wearable, ambient, or otherwise non-traditional sensing
            modalities. If that sounds like your group, I&apos;d love to talk.
          </p>
        </div>
      </section>
    </div>
  );
}
