export function BrandLine() {
  return (
    <section className="border-t border-line py-20 md:py-24" aria-labelledby="brand-line">
      <div className="site-container text-center">
        <h2 id="brand-line" className="display mx-auto max-w-3xl text-4xl md:text-6xl">
          soft on skin, steady on the move
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-ink-soft">
          Cut close, finished clean and made in colours you&rsquo;ll want to wear past the studio. Pick a set, or mix a
          bra and a bottom across colours.
        </p>
        {/* TODO-confirm: performance claims with Ben before publishing. */}
        <ul className="mx-auto mt-10 flex max-w-2xl flex-wrap justify-center gap-x-8 gap-y-3">
          {["four-way stretch", "squat-proof", "soft-touch finish"].map((v) => (
            <li key={v} className="label-caps flex items-center gap-3">
              <span aria-hidden className="size-1.5 rounded-full bg-rose-deep" />
              {v}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
