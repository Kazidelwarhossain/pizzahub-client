export default function OrderTimeline({ status }) {
  const done = "bg-red-600";
  const steps =
    status === "cancelled"
      ? [
          { label: "Order placed", cls: done },
          { label: "Cancelled", cls: "bg-gray-500" },
        ]
      : [
          { label: "Order placed", cls: done },
          {
            label: status === "pending" ? "Awaiting vendor" : "Vendor reviewed",
            cls: status === "pending" ? "bg-amber-400" : done,
          },
          {
            label: status === "accepted" ? "Accepted" : status === "rejected" ? "Rejected" : "Result",
            cls: status === "accepted" ? "bg-green-600" : status === "rejected" ? "bg-red-700" : "bg-gray-300",
          },
        ];

  return (
    <div className="mt-3 flex items-center">
      {steps.map((s, i) => (
        <div key={s.label} className="flex flex-1 items-center last:flex-none">
          <div className="flex flex-col items-center gap-1">
            <span className={`h-3 w-3 rounded-full ${s.cls}`} />
            <span className="whitespace-nowrap text-[11px] text-muted-foreground">{s.label}</span>
          </div>
          {i < steps.length - 1 && <span className="mx-2 mb-4 h-0.5 flex-1 bg-border" />}
        </div>
      ))}
    </div>
  );
}