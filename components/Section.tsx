export default function Section({
  title, subtitle, children, id,
}: { title: string; subtitle?: string; children: React.ReactNode; id?: string }) {
  return (
    <section id={id} className="container-x py-14 sm:py-20">
      <div className="mb-10 max-w-2xl">
        <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
        {subtitle ? <p className="mt-3 text-muted leading-relaxed">{subtitle}</p> : null}
      </div>
      {children}
    </section>
  );
}
