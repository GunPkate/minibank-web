/** Example page. Replace it with the first real page. */
export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-screen-2xl p-4 md:p-6">
      <section className="flex flex-col gap-1 rounded-2xl border border-line bg-surface-card p-5 md:p-6">
        <h1 className="text-page font-semibold text-ink-strong">
          The project is ready
        </h1>
        <p className="text-body text-ink-muted">
          Fill in section 1 of REQUIREMENTS.md, then run /start-project.
        </p>
      </section>
    </main>
  );
}
