/**
 * Faixa contínua (marquee) com golpes e jogadas do tênis.
 * Reutiliza a animação CSS .marquee-track já existente (prefers-reduced-motion pausa).
 */

const TENNIS_SHOTS = [
  'Forehand',
  'Backhand',
  'Saque',
  'Ace',
  'Slice',
  'Topspin',
  'Voleio',
  'Smash',
  'Drop Shot',
  'Lob',
  'Devolução',
  'Passing Shot',
  'Approach',
  'Half Volley',
  'Winner',
  'Dupla Falta',
] as const;

function ShotPill({ label }: { label: string }) {
  return (
    <span className="mx-5 inline-flex items-center gap-2.5 whitespace-nowrap font-mono text-xs font-medium uppercase tracking-widest text-telemetry-text-muted">
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-telemetry-volt opacity-70" />
      {label}
    </span>
  );
}

export function ShotsMarquee() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y border-telemetry-border/10 bg-telemetry-card/50 py-3 backdrop-blur-sm"
    >
      <div className="marquee-track flex w-max">
        {[...TENNIS_SHOTS, ...TENNIS_SHOTS].map((shot, index) => (
          <ShotPill key={`${shot}-${index}`} label={shot} />
        ))}
      </div>
    </div>
  );
}
