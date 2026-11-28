export function ChartCard({ title, children }) {
  return (
    <section className="rounded-xl border border-hireflow-border bg-hireflow-surface p-4 sm:p-5 animate-[fade-in_200ms_ease-out] motion-reduce:animate-none">
      <h2 className="font-semibold text-hireflow-text">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  )
}
