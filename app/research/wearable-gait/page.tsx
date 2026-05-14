import Link from 'next/link';

function H2({ children, id }: { children: React.ReactNode; id: string }) {
  return (
    <h2 id={id} className="text-2xl mt-14 mb-5 scroll-mt-24">
      {children}
    </h2>
  );
}

export default function WearableGait() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-14">
      <Link href="/research/" className="text-sm text-muted hover:text-accent">
        ← Research
      </Link>

      <header className="mt-6 mb-10 pb-10 border-b hairline">
        <p className="font-mono text-xs text-muted mb-3 uppercase tracking-wider">
          Robotics · Biomechanics · 2024 – 2025
        </p>
        <h1 className="text-3xl md:text-4xl leading-[1.15] mb-5">
          Multisensor Wearable System for Proactive Fall Risk Assessment
        </h1>
        <p className="text-muted">
          Nathaniel Im · in collaboration with Georgia Tech mentors
        </p>
        <div className="mt-6 flex flex-wrap gap-2 text-xs font-mono">
          <span className="px-2 py-1 border hairline">ICRA — Late Breaking Results poster</span>
          <span className="px-2 py-1 border hairline">ASB — accepted abstract</span>
        </div>
      </header>

      <section className="prose-serif">
        <p className="font-serif text-[1.0625rem] leading-[1.75] mb-5">
          Falls are the leading cause of injury-related death in older adults, and most fall
          detectors only react <em>after</em> a fall has already happened. This project asks a
          different question: can a wearable system see a fall <em>coming</em> — by reading the
          slow changes in gait that precede instability — and intervene before the ground does?
        </p>
        <p className="font-serif text-[1.0625rem] leading-[1.75] mb-5">
          Working under mentorship from Georgia Tech, I developed a multisensor wearable that
          combines inertial measurements with deep learning over gait patterns to produce a
          continuous, individualized estimate of fall risk. The system was presented as a Late
          Breaking Results poster at the IEEE International Conference on Robotics and
          Automation (ICRA), and an accompanying abstract was accepted at the American
          Society of Biomechanics (ASB) annual meeting.
        </p>
      </section>

      <H2 id="motivation">Why proactive, not reactive</H2>
      <section className="prose-serif">
        <p className="font-serif text-[1.0625rem] leading-[1.75] mb-5">
          Reactive fall detection — accelerometer-based wearables, ambient sensors like my own{' '}
          <Link href="/research/wisafe/" className="link">
            WiSafe
          </Link>
          {' '}
          system — is necessary but, by definition, late. The clinical literature is clear that
          fall risk shows up in subtle, measurable changes to gait long before a fall: shorter
          stride length, increased step variability, altered double-support time, asymmetric
          loading. A wearable that watches these signals over weeks, not seconds, can move the
          intervention upstream.
        </p>
      </section>

      <H2 id="approach">Approach</H2>
      <section className="prose-serif">
        <p className="font-serif text-[1.0625rem] leading-[1.75] mb-5">
          The system fuses signals from multiple body-worn sensors and feeds them to a deep
          learning model trained to recognize gait patterns associated with elevated fall risk.
          Rather than producing a single binary classification, the model outputs a continuous
          risk score that adapts to the wearer&apos;s baseline — so &ldquo;risky&rdquo; is
          defined relative to the individual, not a population average.
        </p>
        <p className="font-serif text-[1.0625rem] leading-[1.75] mb-5">
          Full technical details — sensor placement, model architecture, dataset, and
          validation methodology — are in the ICRA Late Breaking Results poster and ASB
          abstract linked below.
        </p>
      </section>

      <H2 id="publications">Conference presentations</H2>
      <section className="prose-serif">
        <ul className="font-serif text-[1.0625rem] leading-[1.75] space-y-3 list-disc pl-5">
          <li>
            Late Breaking Results poster, IEEE International Conference on Robotics and
            Automation (ICRA).
            <span className="text-muted"> Citation and PDF link to be added.</span>
          </li>
          <li>
            Accepted abstract, American Society of Biomechanics (ASB) annual meeting.
            <span className="text-muted"> Citation and PDF link to be added.</span>
          </li>
        </ul>
      </section>

      <H2 id="continuity">Where this leads</H2>
      <section className="prose-serif">
        <p className="font-serif text-[1.0625rem] leading-[1.75] mb-5">
          This project, together with{' '}
          <Link href="/research/wisafe/" className="link">
            WiSafe
          </Link>
          , forms a two-part argument: that sensing for human safety should span the full
          timeline — proactive risk estimation on the body, ambient detection in the
          environment. The shared thread is the same one that drew me to robotics: the loop
          between sensor, model, and decision, in physical contact with a human.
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
