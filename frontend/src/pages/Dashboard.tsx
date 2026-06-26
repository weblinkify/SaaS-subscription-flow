import {
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

export default function Dashboard() {
  // ---------------- KPI DATA ----------------
  const mrr = 12400;
  const arr = mrr * 12;
  const revenue = 48900;
  const churn = 2.4;
  const activeUsers = 3200;

  // ---------------- CHART DATA ----------------
  const revenueData = [
    { month: "Jan", revenue: 8000 },
    { month: "Feb", revenue: 12000 },
    { month: "Mar", revenue: 10000 },
    { month: "Apr", revenue: 15000 },
    { month: "May", revenue: 18000 },
    { month: "Jun", revenue: 22000 },
  ];

  const planData = [
    { name: "Free", value: 1200 },
    { name: "Pro", value: 800 },
    { name: "Enterprise", value: 200 },
  ];

  const churnData = [
    { month: "Jan", churn: 3.2 },
    { month: "Feb", churn: 2.8 },
    { month: "Mar", churn: 2.6 },
    { month: "Apr", churn: 2.9 },
    { month: "May", churn: 2.4 },
    { month: "Jun", churn: 2.1 },
  ];

  const funnelData = [
    { stage: "Visits", value: 10000 },
    { stage: "Signups", value: 4200 },
    { stage: "Trials", value: 1800 },
    { stage: "Paid", value: 900 },
  ];

  const COLORS = ["#6366F1", "#10B981", "#F59E0B"];

  return (
    <div className="flex min-h-screen bg-slate-50">
      <main className="flex-1 px-8 space-y-6">

        {/* HEADER */}
        <div>
          <h1 className="text-3xl font-semibold">
            SaaS Finance Dashboard
          </h1>
          <p className="text-slate-500">
            Revenue, subscriptions & growth analytics
          </p>
        </div>

        {/* KPI ROW */}
        <div className="grid grid-cols-5 gap-4">

          <KPI title="MRR" value={`$${mrr}`} />
          <KPI title="ARR" value={`$${arr}`} />
          <KPI title="Revenue" value={`$${revenue}`} />
          <KPI title="Churn Rate" value={`${churn}%`} />
          <KPI title="Active Users" value={activeUsers} />

        </div>

        {/* MAIN CHART GRID */}
        <div className="grid grid-cols-3 gap-6">

          {/* REVENUE LINE */}
          <div className="bg-white border rounded-xl p-4">
            <h2 className="font-semibold mb-3">
              Revenue Growth
            </h2>

            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={revenueData}>
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#6366F1"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* PLAN DISTRIBUTION */}
          <div className="bg-white border rounded-xl p-4">
            <h2 className="font-semibold mb-3">
              Subscription Breakdown
            </h2>

            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={planData}
                  dataKey="value"
                  label
                >
                  {planData.map((_, i) => (
                    <Cell
                      key={i}
                      fill={COLORS[i % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Legend />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* CHURN TREND */}
          <div className="bg-white border rounded-xl p-4">
            <h2 className="font-semibold mb-3">
              Churn Trend
            </h2>

            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={churnData}>
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="churn"
                  stroke="#EF4444"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

        </div>

        {/* FUNNEL CHART */}
        <div className="bg-white border rounded-xl p-4">
          <h2 className="font-semibold mb-3">
            Sales Funnel
          </h2>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={funnelData}>
              <XAxis dataKey="stage" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" fill="#10B981" />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </main>
    </div>
  );
}

/* KPI COMPONENT */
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
      <h2 className="text-2xl font-semibold">{value}</h2>
    </div>
  );
}
