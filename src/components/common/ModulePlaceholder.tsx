type ModulePlaceholderProps = {
  moduleId: string;
  title: string;
  route: string;
  description?: string;
};

export function ModulePlaceholder({
  moduleId,
  title,
  route,
  description,
}: ModulePlaceholderProps) {
  return (
    <section className="rounded-2xl border border-dashed border-border bg-muted/20 p-8">
      <p className="text-xs font-medium uppercase tracking-wide text-accent">{moduleId}</p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight">{title}</h1>
      <p className="mt-1 font-mono text-sm text-foreground/70">{route}</p>
      {description ? (
        <p className="mt-4 max-w-2xl text-sm leading-6 text-foreground/80">{description}</p>
      ) : null}
      <p className="mt-6 text-xs text-foreground/60">
        Scaffold page — implement per <code className="font-mono">docs/MODULE-CATALOG.md</code>
      </p>
    </section>
  );
}
