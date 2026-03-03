import { services } from "@/data/services";
import { CATEGORIES } from "@/lib/constants";

export function StatsBanner() {
  const stats = [
    { value: services.length + "+", label: "Service Mappings" },
    { value: CATEGORIES.length, label: "Categories" },
    { value: 3, label: "Game Modes" },
  ];

  return (
    <div className="grid grid-cols-3 gap-4">
      {stats.map(({ value, label }) => (
        <div
          key={label}
          className="rounded-xl border border-border bg-card p-4 text-center"
        >
          <div className="text-2xl font-bold text-green-500">{value}</div>
          <div className="text-xs text-muted-foreground">{label}</div>
        </div>
      ))}
    </div>
  );
}
