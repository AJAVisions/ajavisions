/** Shared layout for the privacy, terms and cookies pages. */
export function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <article className="container-x legal">
      <h1 className="heading heading-1">{title}</h1>
      <p className="mt-4 text-muted">Last updated {updated}</p>
      <div className="legal-body">{children}</div>
    </article>
  );
}
