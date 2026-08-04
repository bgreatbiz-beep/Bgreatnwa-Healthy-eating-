export default function FAQ({ items, title = "Common questions" }: { items: [string, string][]; title?: string }) {
  return (
    <section id="faq" className="bg-white px-6 py-24 dark:bg-[#182620]">
      <div className="mx-auto max-w-3xl">
        <p className="eyebrow mb-3 text-center">FAQ</p>
        <h2 className="mb-12 text-center text-3xl font-semibold">{title}</h2>
        <div className="space-y-3">
          {items.map(([q, a]) => (
            <details key={q} className="border-b border-black/10 pb-4 dark:border-white/10">
              <summary className="flex cursor-pointer list-none items-center justify-between py-2 font-medium marker:content-['']">
                {q}
                <span className="text-xl">+</span>
              </summary>
              <p className="mt-2 text-sm leading-relaxed opacity-70">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
