import Image from 'next/image';
import Link from 'next/link';

function Figure({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption: string;
}) {
  return (
    <figure className="my-10">
      <div className="border hairline bg-white">
        <Image src={src} alt={alt} width={1200} height={800} className="w-full h-auto" />
      </div>
      <figcaption className="mt-3 text-sm text-muted font-serif italic">{caption}</figcaption>
    </figure>
  );
}

function H2({ children, id }: { children: React.ReactNode; id: string }) {
  return (
    <h2 id={id} className="text-2xl mt-14 mb-5 scroll-mt-24">
      {children}
    </h2>
  );
}

export default function WiSafe() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-14">
      <Link href="/research/" className="text-sm text-muted hover:text-accent">
        ← Research
      </Link>

      <header className="mt-6 mb-10 pb-10 border-b hairline">
        <p className="font-mono text-xs text-muted mb-3 uppercase tracking-wider">
          Engineering Technology · RISEF 2026
        </p>
        <h1 className="text-3xl md:text-4xl leading-[1.15] mb-5">
          WiSafe: A Low-Cost, Privacy-Preserving Fall Detection System Using Wi-Fi Channel
          State Information
        </h1>
        <p className="text-muted">Nathaniel Im · 2025 – 2026</p>
        <div className="mt-6 flex flex-wrap gap-3 text-sm">
          <a
            href="/documents/wisafe_paper.pdf"
            target="_blank"
            rel="noopener"
            className="px-3 py-1.5 border border-ink/20 hover:border-accent hover:text-accent transition"
          >
            Paper (PDF)
          </a>
          <a
            href="/documents/wisafe_poster.pdf"
            target="_blank"
            rel="noopener"
            className="px-3 py-1.5 border border-ink/20 hover:border-accent hover:text-accent transition"
          >
            Poster (PDF)
          </a>
          {/* TODO: GitHub link when repo is ready */}
        </div>
      </header>

      <section className="prose-serif">
        <div className="bg-rule/40 border-l-4 border-accent p-6 my-8">
          <p className="font-mono text-xs uppercase tracking-wider text-muted mb-2">Result</p>
          <p className="font-serif text-[1.0625rem] leading-[1.7]">
            <strong>89.7%</strong> overall accuracy · <strong>88%</strong> fall recall ·{' '}
            <strong>0.99</strong> ROC AUC for falls · <strong>&lt; 3 s</strong> detection
            latency · <strong>$15</strong> total hardware cost.
          </p>
        </div>

        <H2 id="abstract">Abstract</H2>
        <p className="font-serif text-[1.0625rem] leading-[1.7]">
          Falls are the leading cause of injury-related death among adults aged 65 and older,
          yet current detection technologies force a trade-off between cost, privacy, and
          usability. WiSafe asks whether two commodity ESP32 microcontrollers — $15 of
          hardware — can detect falls using only Wi-Fi Channel State Information, without
          cameras, microphones, or wearables. A transmitter–receiver pair captures CSI across
          52 OFDM subcarriers at ~370 Hz; 64,700 raw frames from three activity classes are
          segmented into 500-sample windows and reduced to eight scale-invariant statistical
          features. An RBF-kernel SVM, tuned by 5-fold stratified cross-validation, reaches
          89.7% accuracy and 88% fall recall. A hybrid runtime detector adds a frame-level
          spike-and-calm stage to handle the post-fall stillness ambiguity inherent in
          amplitude-only CSI.
        </p>

        <H2 id="problem">The problem</H2>
        <p className="font-serif text-[1.0625rem] leading-[1.7]">
          Every 11 seconds, an older adult is treated in the emergency room for a fall. Every
          19 minutes, one dies. The existing response technologies all fail on at least one
          dimension: cameras are accurate but invasive; wearables solve privacy but have a
          well-documented compliance problem (up to 80% of falls happen when the device
          isn&apos;t being worn); radar works passively but costs $500+ per unit. I wanted to
          find out whether commodity Wi-Fi radios could close that gap.
        </p>

        <Figure
          src="/figures/cost_comparison.png"
          alt="Cost comparison across fall-detection technologies"
          caption="Figure 1. Fall-detection technologies compared on unit cost, privacy, and user burden. WiSafe targets the empty corner: low cost, fully private, zero user interaction."
        />

        <H2 id="approach">Approach</H2>
        <p className="font-serif text-[1.0625rem] leading-[1.7]">
          The system is two ESP32-WROOM-32 modules — one Wi-Fi access point sending unicast
          UDP at ~370 Hz, one station capturing CSI through the ESP-IDF callback API. Early
          on I discovered that broadcast packets use 802.11b/CCK and yield no usable CSI; the
          transmitter had to be configured to unicast to force OFDM modulation. Of the 52
          subcarriers, six were excluded as unreliable (DC, 2–5, null-32), leaving 46.
        </p>

        <Figure
          src="/figures/system_architecture.png"
          alt="WiSafe system architecture"
          caption="Figure 2. System architecture: two ESP32s, a Python capture-and-classification pipeline, and a real-time dashboard."
        />

        <p className="font-serif text-[1.0625rem] leading-[1.7]">
          Raw CSI amplitudes run through a 4th-order Butterworth low-pass filter (5 Hz
          cutoff, zero-phase) applied to the mean-subcarrier time series, then a frame-to-frame
          absolute difference to emphasize motion onset. The stream is windowed at 500
          samples with a stride of 100 (~1.35 s, 73% overlap). Each window becomes eight
          features:
        </p>

        <ul className="mt-4 mb-8 space-y-1 font-serif text-[1.0625rem] leading-[1.7] list-disc pl-6">
          <li>Coefficient of variation (most discriminative by permutation importance)</li>
          <li>Normalized range</li>
          <li>Diff variance &amp; diff energy</li>
          <li>Max frame-to-frame difference</li>
          <li>Excess kurtosis</li>
          <li>Peak-to-average ratio</li>
          <li>Zero-crossing rate</li>
        </ul>

        <Figure
          src="/figures/feature_distributions.png"
          alt="Feature distributions across activity classes"
          caption="Figure 3. Distributions of the eight statistical features by class (empty, walk, fall). Falls cluster at high CV, high normalized range, and long-tailed kurtosis."
        />

        <H2 id="results">Results</H2>
        <p className="font-serif text-[1.0625rem] leading-[1.7]">
          An RBF-kernel SVM (C = 100, balanced class weights), selected by 5-fold stratified
          CV on macro-recall, reaches 89.7% accuracy on the held-out test set. Fall recall is
          88% — above the 85% clinical threshold I set a priori — and fall precision is 96%.
          All three one-vs-rest ROC AUCs exceed 0.98.
        </p>

        <Figure
          src="/figures/confusion_matrix_3class.png"
          alt="Confusion matrix for the 3-class SVM classifier"
          caption="Figure 4. Confusion matrix for the SVM. The dominant error is 12% of fall windows misclassified as empty — physically intuitive, since a person lying still post-fall produces a CSI profile close to an unoccupied room."
        />

        <Figure
          src="/figures/roc_curves.png"
          alt="ROC curves for each activity class"
          caption="Figure 5. One-vs-rest ROC curves. AUC ≥ 0.98 across all classes indicates strong separability across thresholds, not just at the default operating point."
        />

        <H2 id="hybrid">Hybrid runtime detector</H2>
        <p className="font-serif text-[1.0625rem] leading-[1.7]">
          The confusion matrix revealed a real limitation: amplitude-only CSI cannot tell a
          motionless fallen person apart from an empty room. The fix is temporal. At runtime
          I run the SVM on sliding windows every ~0.5 s and, in parallel, a frame-level spike
          detector at the full 370 Hz. The spike detector uses an adaptive threshold at 6×
          the running median (floor of 10.0 amplitude units) and requires two spikes within
          10 frames. After a spike, a 1-second &quot;calm verification&quot; checks whether
          the median difference drops below 3.0 for the next 200 frames. That pair — sudden
          impact followed by sustained stillness — is the signature WiSafe fires on. Glitches
          above 30.0 (antenna vibration, electrical artifacts) are rejected outright. End-to-end
          latency sits at ~1.5 s.
        </p>

        <H2 id="limitations">Limitations &amp; what comes next</H2>
        <p className="font-serif text-[1.0625rem] leading-[1.7]">
          The ESP32 gives amplitude only — no phase. A Raspberry Pi with the Nexmon patch
          would unlock 256 subcarriers plus phase, likely resolving the post-fall ambiguity.
          Training data came from a single 4 × 4 m room, so generalization across layouts and
          occupants is open. Everything was done with hand-crafted features; a CNN or LSTM
          over raw CSI sequences is the obvious next step.
        </p>

        <p className="font-serif text-[1.0625rem] leading-[1.7] mt-4">
          More broadly, I want to bring this kind of ambient, low-cost sensing into robotics —
          giving robots an awareness of humans around them without requiring cameras or
          instrumenting the environment. That&apos;s the direction I&apos;d like to pursue
          this summer.
        </p>

        <H2 id="stack">Stack</H2>
        <div className="font-mono text-sm grid grid-cols-1 sm:grid-cols-2 gap-y-1 gap-x-6">
          <div>
            <span className="text-muted">hardware</span> · ESP32-WROOM-32 × 2
          </div>
          <div>
            <span className="text-muted">firmware</span> · ESP-IDF (C)
          </div>
          <div>
            <span className="text-muted">capture</span> · PySerial, 921 600 baud
          </div>
          <div>
            <span className="text-muted">dsp</span> · SciPy Butterworth
          </div>
          <div>
            <span className="text-muted">ml</span> · scikit-learn SVM / k-NN
          </div>
          <div>
            <span className="text-muted">viz</span> · Matplotlib live dashboard
          </div>
        </div>
      </section>
    </div>
  );
}
