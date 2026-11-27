export function GridBackground() {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Static grid — no continuous animation to spare GPU */}
      <div
        className="absolute inset-0 motion-reduce:hidden bg-[length:64px_64px] bg-repeat [background-image:linear-gradient(to_right,hsl(var(--border)_/_0.35)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)_/_0.35)_1px,transparent_1px)]"
      />
      {/* Subtle radial glow */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at center, hsl(var(--primary)/0.04) 0%, transparent 60%)',
        }}
      />
      {/* Edge fade to background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at center, transparent 50%, hsl(var(--background)) 100%)',
        }}
      />
    </div>
  );
}
