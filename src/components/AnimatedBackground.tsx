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

      {/* Véu claro no rodapé para o texto continuar legível sobre o detalhe do fundo */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/70" />
    </div>
  );
}
