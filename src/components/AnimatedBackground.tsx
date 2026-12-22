export function AnimatedBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden ambient-bg-container"
    >
      {/* Dois brilhos ambiente sutis para profundidade sem poluir a leitura */}
      <div className="ambient-aurora ambient-aurora-1" />
      <div className="ambient-aurora ambient-aurora-2" />

      {/* Malha de pontos quase imperceptível */}
      <div className="ambient-grid absolute inset-0" />

      {/* Vinheta suave para contraste dos textos */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/25 to-background/60" />
    </div>
  );
}
