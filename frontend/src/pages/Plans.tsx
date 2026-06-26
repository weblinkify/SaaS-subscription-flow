import { useState } from "react";

export default function Plans() {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");

  const plans = [
    {
      name: "Free",
      priceMonthly: 0,
      priceYearly: 0,
      description: "Basic access for individuals",
      features: [
        "1 Project",
        "Basic analytics",
        "Community support",
      ],
      cta: "Get Started",
      highlight: false,
    },
    {
      name: "Pro",
      priceMonthly: 19,
      priceYearly: 190,
      description: "For freelancers & small teams",
      features: [
        "Unlimited projects",
        "Advanced analytics",
        "Priority support",
        "Team collaboration",
      ],
      cta: "Start Free Trial",
      highlight: true,
    },
    {
      name: "Business",
      priceMonthly: 49,
      priceYearly: 490,
      description: "For growing companies",
      features: [
        "Everything in Pro",
        "Role-based access",
        "Billing automation",
        "API access",
      ],
      cta: "Upgrade Now",
      highlight: false,
    },
    {
      name: "Enterprise",
      priceMonthly: 99,
      priceYearly: 990,
      description: "For large organizations",
      features: [
        "Dedicated support",
        "Custom integrations",
        "SLA guarantee",
        "Advanced security",
      ],
      cta: "Contact Sales",
      highlight: false,
    },
  ];

  return (
    <div className="space-y-8">

      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-semibold">
          Choose Your Plan
        </h1>
        <p className="text-slate-500 mt-2">
          Upgrade anytime. Cancel anytime.
        </p>
      </div>

      {/* BILLING TOGGLE */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setBilling("monthly")}
          className={`px-4 py-2 rounded-lg text-sm ${
            billing === "monthly"
              ? "bg-slate-900 text-white"
              : "bg-slate-100"
          }`}
        >
          Monthly
        </button>

        <button
          onClick={() => setBilling("yearly")}
          className={`px-4 py-2 rounded-lg text-sm ${
            billing === "yearly"
              ? "bg-slate-900 text-white"
              : "bg-slate-100"
          }`}
        >
          Yearly (Save 20%)
        </button>
      </div>

      {/* PLANS GRID */}
      <div className="grid grid-cols-4 gap-6">

        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`rounded-2xl border p-6 bg-white relative ${
              plan.highlight
                ? "border-indigo-500 shadow-lg scale-105"
                : "border-slate-200"
            }`}
          >

            {/* BADGE */}
            {plan.highlight && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-xs px-3 py-1 rounded-full">
                Most Popular
              </div>
            )}

            {/* NAME */}
            <h2 className="text-xl font-semibold">
              {plan.name}
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              {plan.description}
            </p>

            {/* PRICE */}
            <div className="mt-4">
              <span className="text-3xl font-bold">
                ${billing === "monthly"
                  ? plan.priceMonthly
                  : plan.priceYearly}
              </span>
              <span className="text-slate-500 text-sm">
                /{billing === "monthly" ? "mo" : "yr"}
              </span>
            </div>

            {/* FEATURES */}
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {plan.features.map((f) => (
                <li key={f}>✔ {f}</li>
              ))}
            </ul>

            {/* CTA */}
            <button
              className={`w-full mt-6 py-2 rounded-lg text-sm font-medium ${
                plan.highlight
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-900 text-white"
              }`}
            >
              {plan.cta}
            </button>
          </div>
        ))}

      </div>
    </div>
  );
}
