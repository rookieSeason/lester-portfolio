export default function ClosingSection() {
  return (
    <section className="relative overflow-hidden min-h-screen py-32">
      <div className="mx-auto max-w-5xl px-6">
        <p className="mb-10 text-sm uppercase tracking-[0.3em] text-muted-foreground">
          A story still unfolding
        </p>

        <h2 className="text-5xl font-semibold leading-[1.15] tracking-tight sm:text-7xl">
          Learning from yesterday.
          <br />
          Building for tomorrow.
          <br />
          <span className="text-primary">Becoming better.</span>
        </h2>

        <div className="mt-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-md text-base leading-relaxed text-muted-foreground">
            Not every day is easy, and not every plan works out. But every
            experience has something to teach me. I'm learning to accept what I
            cannot change, appreciate what I have, and trust the process.
          </p>

          <span className="text-sm text-muted-foreground">
            — End of page, not the journey.
          </span>
        </div>
      </div>
    </section>
  );
}
