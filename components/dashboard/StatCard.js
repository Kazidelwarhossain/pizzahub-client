export default function StatCard({ label, value, icon }) {
  return (
    <div className="flex h-full items-center gap-4 rounded-2xl border bg-card p-5 shadow-sm">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-2xl">
        {icon}
      </span>
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="text-2xl font-bold capitalize">{value}</p>
      </div>
    </div>
  );
}