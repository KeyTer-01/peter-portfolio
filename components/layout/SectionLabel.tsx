export default function SectionLabel({ n, children }: { n: string; children: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="eyebrow text-main">{n}</span>
      <span className="h-px w-[30px] bg-accent/70" />
      <span className="eyebrow text-muted">{children}</span>
    </div>
  );
}
