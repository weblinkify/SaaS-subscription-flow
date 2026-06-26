import { useMemo, useState } from "react";

type InvoiceStatus = "paid" | "pending" | "overdue";

type Invoice = {
  id: string;
  client: string;
  amount: number;
  status: InvoiceStatus;
  date: string;
};

export default function Billing() {
  const [filter, setFilter] = useState<InvoiceStatus | "all">("all");

  const invoices: Invoice[] = useMemo(
    () => [
      { id: "INV-1001", client: "Acme Corp", amount: 1200, status: "paid", date: "2026-01-10" },
      { id: "INV-1002", client: "StartupX", amount: 800, status: "pending", date: "2026-01-12" },
      { id: "INV-1003", client: "FinTech Ltd", amount: 1500, status: "overdue", date: "2026-01-05" },
      { id: "INV-1004", client: "Design Studio", amount: 600, status: "paid", date: "2026-01-08" },
      { id: "INV-1005", client: "Retail Co", amount: 2200, status: "pending", date: "2026-01-15" },
    ],
    []
  );

  // ---------------- KPI ----------------
  const totalRevenue = invoices
    .filter((i) => i.status === "paid")
    .reduce((s, i) => s + i.amount, 0);

  const pending = invoices.filter((i) => i.status === "pending").length;
  const overdue = invoices.filter((i) => i.status === "overdue").length;

  const filtered =
    filter === "all"
      ? invoices
      : invoices.filter((i) => i.status === filter);

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-semibold">
          Billing & Invoices
        </h1>
        <p className="text-slate-500 mt-2">
          Manage payments, invoices & revenue tracking
        </p>
      </div>

      {/* KPI CARDS */}
      <div className="grid grid-cols-3 gap-4">

        <KPI title="Revenue Collected" value={`$${totalRevenue}`} />
        <KPI title="Pending Invoices" value={pending} />
        <KPI title="Overdue Invoices" value={overdue} />

      </div>

      {/* FILTER BAR */}
      <div className="flex gap-2">
        {["all", "paid", "pending", "overdue"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f as any)}
            className={`px-4 py-2 rounded-lg text-sm border ${
              filter === f
                ? "bg-slate-900 text-white"
                : "bg-white"
            }`}
          >
            {f.toUpperCase()}
          </button>
        ))}
      </div>

      {/* INVOICE TABLE */}
      <div className="bg-white border rounded-2xl overflow-hidden">

        <div className="grid grid-cols-5 bg-slate-50 p-4 text-sm font-semibold text-slate-600">
          <div>Invoice</div>
          <div>Client</div>
          <div>Date</div>
          <div>Amount</div>
          <div>Status</div>
        </div>

        {filtered.map((inv) => (
          <div
            key={inv.id}
            className="grid grid-cols-5 p-4 border-t text-sm items-center hover:bg-slate-50"
          >
            <div className="font-medium">{inv.id}</div>
            <div>{inv.client}</div>
            <div className="text-slate-500">{inv.date}</div>
            <div className="font-semibold">${inv.amount}</div>

            <div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  inv.status === "paid"
                    ? "bg-green-100 text-green-700"
                    : inv.status === "pending"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {inv.status}
              </span>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}

/* ---------------- KPI ---------------- */
function KPI({
  title,
  value,
}: {
  title: string;
  value: string | number;
}) {
  return (
    <div className="bg-white border rounded-xl p-4">
      <p className="text-xs text-slate-500">{title}</p>
      <h2 className="text-2xl font-semibold mt-1">{value}</h2>
    </div>
  );
}
