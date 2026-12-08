import type { Service } from "@/domain/entities/service";

export function ServiceList({ services }: { services: readonly Service[] }) {
  return (
    <ul className="divide-y divide-foreground/15">
      {services.map((s) => (
        <li key={s.id} className="py-4">
          <h2 className="text-lg font-medium">{s.name}</h2>
          <p className="text-foreground/70">{s.summary}</p>
        </li>
      ))}
    </ul>
  );
}
