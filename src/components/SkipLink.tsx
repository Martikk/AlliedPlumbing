export default function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:z-[100] focus:top-2 focus:left-2 focus:inline-flex focus:min-h-11 focus:items-center rounded border border-[var(--line-strong)] bg-white px-4 py-2 font-semibold"
    >
      Skip to content
    </a>
  );
}