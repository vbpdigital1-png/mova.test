export function ContentPage({ eyebrow, title, children }: { eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <div className="site-container max-w-3xl py-16 md:py-24">
      <p className="label-caps text-ink-soft">{eyebrow}</p>
      <h1 className="display mt-3 text-5xl md:text-7xl">{title}</h1>
      <div className="mt-10 space-y-5 text-ink-soft [&_h2]:mt-10 [&_h2]:text-lg [&_h2]:font-medium [&_h2]:text-ink">{children}</div>
    </div>
  );
}
