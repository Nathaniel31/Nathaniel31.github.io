export default function Footer() {
  return (
    <footer className="border-t hairline mt-24">
      <div className="max-w-4xl mx-auto px-6 py-8 flex flex-col sm:flex-row justify-between items-start sm:items-center text-sm text-muted gap-2">
        <div>© {new Date().getFullYear()} Nathaniel Im</div>
        <div className="font-mono text-xs">
          Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}
        </div>
      </div>
    </footer>
  );
}
