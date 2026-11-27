export function GridBackground() {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="absolute -inset-16 z-10 animate-move-bg motion-reduce:animate-none bg-[length:64px_64px] bg-repeat [background-image:linear-gradient(to_right,hsl(var(--border)_/_0.45)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)_/_0.45)_1px,transparent_1px)]"
        style={{ willChange: 'transform' }}
      />
      <div
        className="absolute inset-0 z-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at center, hsl(var(--primary)/0.05) 0%, transparent 45%)',
        }}
      />
      <div
        className="absolute inset-0 z-30"
        style={{
          backgroundImage:
            'radial-gradient(circle at center, transparent, hsl(var(--background)))',
        }}
      />
    </div>
  );
}
