import { useState } from "react";

export default function Settings() {
  const [tab, setTab] = useState<
    "profile" | "billing" | "team" | "security"
  >("profile");

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-semibold">
          Settings
        </h1>
        <p className="text-slate-500 mt-2">
          Manage your account, billing and team preferences
        </p>
      </div>

      {/* TABS */}
      <div className="flex gap-2">
        {["profile", "billing", "team", "security"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t as any)}
            className={`px-4 py-2 rounded-lg text-sm border ${
              tab === t
                ? "bg-slate-900 text-white"
                : "bg-white"
            }`}
          >
            {t.toUpperCase()}
          </button>
        ))}
      </div>

      {/* CONTENT */}
      <div className="bg-white border rounded-2xl p-6">

        {/* ---------------- PROFILE ---------------- */}
        {tab === "profile" && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">
              Profile Settings
            </h2>

            <input
              className="w-full border p-3 rounded-lg"
              placeholder="Full Name"
            />

            <input
              className="w-full border p-3 rounded-lg"
              placeholder="Email Address"
            />

            <input
              className="w-full border p-3 rounded-lg"
              placeholder="Company Name"
            />

            <button className="bg-slate-900 text-white px-6 py-2 rounded-lg">
              Save Changes
            </button>
          </div>
        )}

        {/* ---------------- BILLING ---------------- */}
        {tab === "billing" && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">
              Billing Settings
            </h2>

            <div className="p-4 border rounded-xl bg-slate-50">
              <p className="text-sm text-slate-500">
                Current Plan
              </p>
              <p className="text-lg font-semibold">Pro Plan</p>
            </div>

            <input
              className="w-full border p-3 rounded-lg"
              placeholder="Card Number (**** **** **** 4242)"
            />

            <button className="bg-slate-900 text-white px-6 py-2 rounded-lg">
              Update Payment Method
            </button>
          </div>
        )}

        {/* ---------------- TEAM ---------------- */}
        {tab === "team" && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">
              Team Members
            </h2>

            <div className="space-y-2">
              {["Ali - Admin", "Sara - Manager", "John - Viewer"].map(
                (member) => (
                  <div
                    key={member}
                    className="flex justify-between p-3 border rounded-lg"
                  >
                    <span>{member}</span>
                    <span className="text-slate-500 text-sm">
                      Active
                    </span>
                  </div>
                )
              )}
            </div>

            <button className="bg-slate-900 text-white px-6 py-2 rounded-lg">
              + Invite Member
            </button>
          </div>
        )}

        {/* ---------------- SECURITY ---------------- */}
        {tab === "security" && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">
              Security Settings
            </h2>

            <input
              className="w-full border p-3 rounded-lg"
              placeholder="Current Password"
              type="password"
            />

            <input
              className="w-full border p-3 rounded-lg"
              placeholder="New Password"
              type="password"
            />

            <button className="bg-red-600 text-white px-6 py-2 rounded-lg">
              Change Password
            </button>

            <div className="mt-4 p-4 border rounded-xl bg-yellow-50">
              <p className="text-sm">
                🔐 Two-factor authentication is currently disabled
              </p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
