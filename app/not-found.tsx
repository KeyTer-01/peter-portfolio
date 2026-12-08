import Link from "next/link";

export default function NotFound() {
  return (
    <section className="pad-x grid min-h-screen place-content-center gap-8 py-24">
      <p className="eyebrow text-main">404</p>
      <h1 className="t-display">
        Nothing <em className="text-secondary">here</em>
        <span className="text-accent">.</span>
      </h1>
      <Link href="/" className="w-fit rounded-full bg-main px-6 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-on-main">
        Back home
      </Link>
    </section>
  );
}
