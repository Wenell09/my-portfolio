export default function Loading() {
  return (
    <div
      className="min-h-screen flex items-center justify-center bg-background"
      aria-label="Memuat halaman"
      role="status"
    >
      <div className="flex flex-col items-center gap-4">
        {/* Simple spinner — no full-screen block, no fake progress */}
        <div className="w-10 h-10 rounded-full border-4 border-border border-t-primary animate-spin" />
        <p className="text-sm text-muted-foreground font-medium tracking-wide">Memuat…</p>
      </div>
    </div>
  );
}
