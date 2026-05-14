import Link from 'next/link';

const links = [
  { href: '/', label: 'Home' },
  { href: '/research/', label: 'Research' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
];

export default function Nav() {
  return (
    <header className="border-b hairline bg-paper/90 backdrop-blur sticky top-0 z-20">
      <div className="max-w-4xl mx-auto px-6 py-5 flex items-center justify-between">
        <Link href="/" className="font-serif text-lg tracking-tight">
          Nathaniel Im
        </Link>
        <nav className="flex gap-6 text-sm">
          {links.slice(1).map((l) => (
            <Link key={l.href} href={l.href} className="text-ink/80 hover:text-accent transition">
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
