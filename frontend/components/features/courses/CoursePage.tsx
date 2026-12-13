export function CoursePage({
  title,
  eyebrow = "Course & Curriculum",
  children,
}: {
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
}) {
  return (
    <main id="main" className="min-h-[70svh] pt-(--nav-h)">
      <div className="px-(--gutter) py-16">
        <header className="mb-12 border-b border-line pb-6">
          <p className="mb-3 font-heading text-eyebrow font-semibold uppercase tracking-[0.2em] text-fg-muted">
            {eyebrow}
          </p>
          <h1 className="font-heading text-h2 font-light uppercase">{title}</h1>
        </header>
        {children}
      </div>
    </main>
  );
}

export function ComingSoon({ items }: { items: string[] }) {
  return (
    <div className="max-w-2xl border border-line bg-surface-1 p-7">
      <p className="mb-4 font-heading text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-fg-muted">
        Content coming soon
      </p>
      <ul className="divide-y divide-line-faint">
        {items.map((item) => (
          <li key={item} className="py-3 text-fg-2">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
