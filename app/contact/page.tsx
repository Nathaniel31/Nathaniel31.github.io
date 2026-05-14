export default function Contact() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-14">
      <p className="text-sm uppercase tracking-[0.18em] text-muted mb-4">Contact</p>
      <h1 className="text-4xl mb-8">Get in touch</h1>

      <section className="prose-serif max-w-prose mb-10">
        <p className="font-serif text-[1.0625rem] leading-[1.7]">
          If you run a robotics or sensing lab and are considering summer research students
          for 2026, I&apos;d love to hear about your group&apos;s work. I&apos;m also happy to
          talk with other students working on Wi-Fi sensing, embedded ML, or low-cost
          perception hardware.
        </p>
      </section>

      <dl className="border-t hairline pt-8 grid grid-cols-[110px_1fr] gap-y-4 font-serif text-[1.0625rem]">
        <dt className="font-mono text-sm text-muted pt-1">Email</dt>
        <dd>
          <a href="mailto:Nathanielim1234@gmail.com" className="link">
            Nathanielim1234@gmail.com
          </a>
        </dd>

        <dt className="font-mono text-sm text-muted pt-1">GitHub</dt>
        <dd>
          {/* TODO: add GitHub */}
          <span className="text-muted italic">[github.com/username]</span>
        </dd>

        <dt className="font-mono text-sm text-muted pt-1">LinkedIn</dt>
        <dd>
          {/* TODO: add LinkedIn */}
          <span className="text-muted italic">[linkedin.com/in/username]</span>
        </dd>

        <dt className="font-mono text-sm text-muted pt-1">School</dt>
        <dd>Portsmouth Abbey School</dd>
      </dl>
    </div>
  );
}
