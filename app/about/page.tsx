export default function About() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-14">
      <p className="text-sm uppercase tracking-[0.18em] text-muted mb-4">About</p>
      <h1 className="text-4xl mb-10">Nathaniel Im</h1>

      <section className="prose-serif max-w-prose">
        <p className="font-serif text-[1.0625rem] leading-[1.7] mb-5">
          I&apos;m a high school student interested in how physical signals can be turned into
          reliable machine perception. My recent work spans two complementary sensing systems
          for fall prevention — a body-worn{' '}
          <a href="/research/wearable-gait/" className="link">
            wearable that estimates fall risk from gait patterns
          </a>{' '}
          (Late Breaking Results poster at IEEE ICRA; accepted abstract at the American
          Society of Biomechanics), and{' '}
          <a href="/research/wisafe/" className="link">
            WiSafe
          </a>
          , a $15 ambient Wi-Fi detector that triggers after a fall has occurred.
        </p>
        <p className="font-serif text-[1.0625rem] leading-[1.7]">
          I&apos;m especially drawn to robotics — to the moment where sensing, models, and
          control have to close a loop in the real world. I&apos;m looking for a summer 2026
          research experience where I can contribute to that loop, particularly in human-aware
          perception, biomechanics, or rehabilitation robotics.
        </p>
      </section>

      {/* Education */}
      <section className="mt-16 border-t hairline pt-10">
        <h2 className="text-sm uppercase tracking-[0.18em] text-muted mb-4">Education</h2>
        <div className="font-serif text-[1.0625rem] leading-[1.7]">
          <p className="mb-2">
            <strong>Portsmouth Abbey School</strong> — Class of 2027
          </p>
          <p className="text-muted text-[0.95rem] mb-4">Currently 11th grade (junior).</p>
          <p className="mt-4">
            <span className="text-muted font-mono text-sm">Relevant coursework · </span>
            AP Physics, AP Chemistry, AP Calculus BC, Linear Algebra
          </p>
        </div>
      </section>

      {/* Awards */}
      <section className="mt-10 border-t hairline pt-10">
        <h2 className="text-sm uppercase tracking-[0.18em] text-muted mb-4">Honors &amp; awards</h2>
        <ul className="font-serif text-[1.0625rem] leading-[1.7] space-y-2.5">
          <li>
            <strong>Ricoh Sustainable Development Award</strong> &amp;{' '}
            <strong>First Place, Senior Division</strong> — RISEF 2026
          </li>
          <li>
            <strong>IEEE ICRA</strong> — Late Breaking Results poster (International Conference
            on Robotics and Automation)
          </li>
          <li>
            <strong>American Society of Biomechanics</strong> — accepted conference abstract
          </li>
          <li>
            <strong>USACO Gold Division</strong> (promoted from Silver) &amp;{' '}
            <strong>AIME Qualifier</strong>
          </li>
          <li>
            National Latin Exam Medal · Scholastic Art &amp; Writing Silver Medal · Write
            Launch &amp; The Howl publication credits
          </li>
        </ul>
      </section>

      {/* Leadership */}
      <section className="mt-10 border-t hairline pt-10">
        <h2 className="text-sm uppercase tracking-[0.18em] text-muted mb-4">
          Leadership &amp; initiatives
        </h2>
        <ul className="font-serif text-[1.0625rem] leading-[1.7] space-y-4">
          <li>
            <strong>Founder &amp; Director</strong>,{' '}
            <a
              href="https://velumlit.org/"
              className="link"
              target="_blank"
              rel="noopener"
            >
              Velum Literary Magazine
            </a>{' '}
            — digital magazine featuring computational poetry; donations directed to the
            National Council on Aging&apos;s falls-prevention program.
          </li>
          <li>
            <strong>President</strong>, Portsmouth Abbey Robotics Club — lead weekly build
            sessions, mentor members on mechanical design and programming, coordinate
            competition strategy.
          </li>
          <li>
            <strong>Creator</strong>,{' '}
            <a
              href="https://www.kineticverse.org/"
              className="link"
              target="_blank"
              rel="noopener"
            >
              Kinetic Verse
            </a>{' '}
            &amp; The Prosody Lab — interactive website and GaitVerse web app converting
            accelerometer data to poetry; Substack bridging Latin scansion and gait analysis.
            Piloted with a senior care facility.
          </li>
          <li>
            <strong>Founder</strong>, Portsmouth Abbey Latin Club &amp; Certamen Team — built
            a custom Certamen trivia website; teach younger students Latin through games.
          </li>
        </ul>
      </section>

      {/* Skills */}
      <section className="mt-10 border-t hairline pt-10">
        <h2 className="text-sm uppercase tracking-[0.18em] text-muted mb-4">Technical skills</h2>
        <div className="grid sm:grid-cols-2 gap-x-10 gap-y-2 font-serif text-[1.0625rem]">
          <div>
            <span className="text-muted font-mono text-sm">Languages · </span>
            Python, C, C++, JavaScript
          </div>
          <div>
            <span className="text-muted font-mono text-sm">ML · </span>
            scikit-learn, PyTorch, deep learning, gait analysis
          </div>
          <div>
            <span className="text-muted font-mono text-sm">Embedded · </span>
            ESP-IDF, Arduino, FreeRTOS basics
          </div>
          <div>
            <span className="text-muted font-mono text-sm">Signal processing · </span>
            NumPy, SciPy, filter design, feature engineering
          </div>
          <div>
            <span className="text-muted font-mono text-sm">Hardware · </span>
            ESP32, IMU sensors, soldering, breadboarding
          </div>
          <div>
            <span className="text-muted font-mono text-sm">Tools · </span>
            Git, Linux, Matplotlib, Jupyter, web development
          </div>
        </div>
        <p className="mt-6 font-serif text-[1.0625rem]">
          <span className="text-muted font-mono text-sm">Spoken languages · </span>
          Bilingual Korean &amp; English; Latin (reading)
        </p>
      </section>

      {/* Resume */}
      <section className="mt-10 border-t hairline pt-10">
        <h2 className="text-sm uppercase tracking-[0.18em] text-muted mb-4">Resume</h2>
        <p className="font-serif text-[1.0625rem] leading-[1.7]">
          <a
            href="/documents/Nathaniel_Im_Resume.pdf"
            className="link"
            target="_blank"
            rel="noopener"
          >
            Download resume (PDF) →
          </a>
        </p>
      </section>
    </div>
  );
}
