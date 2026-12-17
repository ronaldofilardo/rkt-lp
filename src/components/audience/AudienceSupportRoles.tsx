import { AUDIENCE_SUPPORT_ROLES } from '@/data/audience-roles.data';

export function AudienceSupportRoles() {
  return (
    <div className="reveal reveal-delay-2 space-y-4">
      <p className="font-mono text-xs uppercase tracking-widest text-telemetry-volt">
        Papéis operacionais e de governança
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {AUDIENCE_SUPPORT_ROLES.map((role) => (
          <article
            key={role.id}
            className="rounded-2xl border border-telemetry-border/10 bg-telemetry-card p-5"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-sm font-semibold text-telemetry-text-primary">
                {role.title}
              </h3>
              <span className="font-mono text-xs-extra uppercase tracking-widest text-telemetry-volt">
                {role.badge}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-telemetry-text-muted">
              {role.description}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
