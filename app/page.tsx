
"use client";

import { useState, useEffect } from "react";

const navItems = [
  "Overview",
  "Workload Advisor",
  "Cost Comparison",
  "Elasticity Simulator",
  "Saved Scenarios",
  "How We Decide",
];

export default function Home() {
  const [active, setActive] = useState("Overview");

  return (
    <div className="min-h-screen bg-[#f5f7fb] text-slate-800 md:flex">

      {/* Sidebar */}
      <aside className="w-full bg-[#101a32] p-4 text-white md:sticky md:top-0 md:h-screen md:w-64 md:shrink-0 md:overflow-y-auto md:p-6">
        <div className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight">
            Cloud<span className="text-blue-400">Wise</span>
          </h1>
          <p className="mt-1 text-xs text-slate-400">
            CLOUD INTELLIGENCE PLATFORM
          </p>
        </div>

        <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-500">
          Main Menu
        </p>

        <nav className="flex gap-2 overflow-x-auto pb-3 md:flex-col md:space-y-2 md:overflow-visible md:pb-0">
          {navItems.map((item, index) => (
            <button
              key={item}
              onClick={() => setActive(item)}
              className={`flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-left text-sm transition md:w-full ${
                active === item
                  ? "bg-blue-600 text-white shadow-lg"
                  : "text-slate-300 hover:bg-slate-800"
              }`}
            >
              <span>{["▦", "◈", "₹", "⌁", "▤", "ⓘ"][index]}</span>
              {item}
            </button>
          ))}
        </nav>

        <div className="mt-12 rounded-xl border border-slate-700 bg-slate-800/60 p-4">
          <p className="text-sm font-semibold">CloudWise Free</p>
          <p className="mt-1 text-xs text-slate-400">
            Hackathon Edition 2026
          </p>
          <div className="mt-3 h-1.5 rounded-full bg-slate-700">
            <div className="h-1.5 w-2/3 rounded-full bg-blue-400" />
          </div>
        </div>
      </aside>

      {/* Main content */}
     <main className="min-w-0 w-full flex-1 overflow-x-hidden p-4 sm:p-5 md:p-9">

        {/* Header */}
        <header className="mb-9 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-slate-500">
              CloudWise / {active}
            </p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900 md:text-3xl">
              {active === "Overview" ? "Dashboard Overview" : active}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Monitor, analyze and optimize your cloud infrastructure.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="rounded-full bg-green-100 px-3 py-2 text-xs font-semibold text-green-700">
              ● Demo Environment
            </span>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
              CW
            </div>
          </div>
        </header>

        {active === "Overview" ? (
          <>
            {/* Welcome */}
            <div className="mb-7 rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-600 p-7 text-white shadow-lg">
              <p className="text-sm text-blue-100">
                CLOUD COST INTELLIGENCE
              </p>
              <h3 className="mt-3 text-2xl font-bold md:text-3xl">
                Make smarter cloud decisions.
              </h3>
              <p className="mt-2 max-w-xl text-sm text-blue-100">
                Analyze your workload, compare cloud costs and discover
                the most efficient infrastructure for your startup.
              </p>
              <button
                onClick={() => setActive("Workload Advisor")}
                className="mt-6 rounded-lg bg-white px-5 py-3 text-sm font-bold text-blue-700 hover:bg-blue-50"
              >
                Analyze My Workload →
              </button>
            </div>

            {/* Statistics */}
            <div className="mb-7 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { title: "Estimated Monthly Cost", value: "₹12,480", icon: "₹", color: "blue" },
                { title: "Potential Savings", value: "32%", icon: "↘", color: "green" },
                { title: "Active Instances", value: "08", icon: "▦", color: "purple" },
                { title: "SLA Breach Hours", value: "02", icon: "⚠", color: "orange" },
              ].map((stat) => (
                <div key={stat.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-slate-500">{stat.title}</p>
                    <span className="text-xl text-blue-600">{stat.icon}</span>
                  </div>
                  <h3 className="mt-4 text-3xl font-bold text-slate-900">
                    {stat.value}
                  </h3>
                  <p className="mt-2 text-xs text-slate-400">
                    Sample dashboard data
                  </p>
                </div>
              ))}
            </div>

            {/* Middle section */}
            <div className="mb-7 grid grid-cols-1 gap-5 xl:grid-cols-3">

              {/* Chart */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-2">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-slate-900">
                      Traffic Monitoring
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      Sample requests per second
                    </p>
                  </div>
                  <span className="rounded-lg bg-blue-50 px-3 py-2 text-xs text-blue-700">
                    24 Hours
                  </span>
                </div>

                <div className="mt-8 flex h-48 items-end justify-between gap-2 border-b border-l border-slate-200 px-2">
                  {[20, 30, 25, 40, 55, 45, 65, 85, 70, 55, 90, 100, 75, 60, 45, 65, 80, 55, 40, 30, 45, 35, 25, 20].map((height, i) => (
                    <div
                      key={i}
                      title={`${height * 4} requests`}
                      className="w-full rounded-t-sm bg-blue-500 transition hover:bg-indigo-600"
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>

                <div className="mt-3 flex justify-between text-xs text-slate-400">
                  <span>12 AM</span>
                  <span>6 AM</span>
                  <span>12 PM</span>
                  <span>6 PM</span>
                  <span>11 PM</span>
                </div>
              </div>

              {/* Recommendation */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="font-bold text-slate-900">
                  Cloud Recommendation
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Sample recommendation
                </p>

                <div className="mt-6 rounded-xl bg-blue-50 p-5">
                  <span className="text-xs font-semibold uppercase text-blue-600">
                    Recommended Model
                  </span>
                  <h4 className="mt-2 text-2xl font-bold text-blue-900">
                    PaaS
                  </h4>
                  <p className="mt-2 text-sm text-slate-600">
                    Simplified infrastructure management with automatic scaling.
                  </p>
                </div>

                <div className="mt-4">
                  <p className="text-xs text-slate-500">Deployment Model</p>
                  <p className="mt-1 font-bold">Public Cloud</p>
                </div>

                <button
                  onClick={() => setActive("Workload Advisor")}
                  className="mt-5 w-full rounded-lg bg-blue-600 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  Get My Recommendation →
                </button>
              </div>
            </div>

            {/* Cost table */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-bold text-slate-900">
                    Cloud Cost Comparison
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Sample monthly estimates
                  </p>
                </div>
                <button
                  onClick={() => setActive("Cost Comparison")}
                  className="text-sm font-semibold text-blue-600"
                >
                  View Details →
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[450px] text-left text-sm">
                  <thead>
                    <tr className="border-b text-xs text-slate-500">
                      <th className="pb-4">Cloud Service</th>
                      <th className="pb-4">Monthly Cost</th>
                      <th className="pb-4">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["On-demand IaaS", "₹15,000", "Flexible"],
                      ["Reserved IaaS", "₹9,000", "Cost Saving"],
                      ["PaaS", "₹12,480", "Recommended"],
                      ["SaaS", "₹18,000", "Managed"],
                      ["On-premise", "₹9,667", "Fixed Cost"],
                    ].map((row) => (
                      <tr key={row[0]} className="border-b last:border-0">
                        <td className="py-4 font-medium">{row[0]}</td>
                        <td className="py-4 font-semibold">{row[1]}</td>
                        <td className="py-4">
                          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs text-blue-700">
                            {row[2]}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
      ) : active === "Workload Advisor" ? (
  <WorkloadAdvisor />
) : active === "Cost Comparison" ? (
  <CostComparison />
) : active === "Elasticity Simulator" ? (
  <ElasticitySimulator />
) : active === "Saved Scenarios" ? (
  <SavedScenarios />
) : active === "How We Decide" ? (
  <HowWeDecide />
) : (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
            <div className="text-4xl text-blue-600">☁</div>
            <h3 className="mt-4 text-xl font-bold">{active}</h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
              This module will be implemented in the upcoming development steps.
            </p>
            <button
              onClick={() => setActive("Overview")}
              className="mt-6 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white"
            >
              Back to Dashboard
            </button>
          </div>
        )}

        <footer className="mt-8 border-t border-slate-200 pt-5 text-center text-xs text-slate-400">
          © 2026 CloudWise | Cloud Intelligence & Cost Optimization
        </footer>
      </main>
    </div>
  );
}

function WorkloadAdvisor() {
  const [name, setName] = useState("My Startup");
  const [users, setUsers] = useState("800");
  const [template, setTemplate] = useState("college");
  const [customTraffic, setCustomTraffic] = useState("");
  const [storage, setStorage] = useState("100");
  const [dataOut, setDataOut] = useState("200");
  const [osControl, setOsControl] = useState("no");
  const [campusData, setCampusData] = useState("no");
  const [ownApp, setOwnApp] = useState("yes");
  const [result, setResult] = useState(false);
  const [error, setError] = useState("");

  const templates: Record<string, number[]> = {
    college: [
      20, 15, 10, 10, 15, 30, 60, 100,
      150, 200, 250, 300, 350, 300, 250, 200,
      180, 150, 120, 100, 80, 60, 40, 25
    ],
    food: [
      20, 15, 10, 10, 15, 20, 40, 60,
      80, 100, 120, 150, 180, 130, 100, 90,
      120, 180, 250, 300, 250, 180, 100, 50
    ],
  };

  const traffic = template === "custom"
    ? customTraffic.split(",").map(Number)
    : templates[template];

  const validTraffic =
    traffic.length === 24 &&
    traffic.every(n => Number.isFinite(n) && n >= 0);

  function generateRecommendation() {
    if (!name.trim() || Number(users) < 1 ||
        Number(storage) < 0 || Number(dataOut) < 0) {
      setError("Please enter valid workload details.");
      setResult(false);
      return;
    }

    if (!validTraffic) {
      setError("Enter exactly 24 valid hourly traffic values.");
      setResult(false);
      return;
    }

    setError("");
    setResult(true);
  }

  const service = ownApp === "no"
    ? "SaaS"
    : osControl === "yes" ? "IaaS" : "PaaS";

  const deployment = campusData === "yes"
    ? osControl === "yes" ? "Private Cloud" : "Hybrid Cloud"
    : "Public Cloud";

  const serviceReason = service === "SaaS"
    ? "You need a ready-made application instead of building and managing your own."
    : service === "IaaS"
      ? "You require OS-level control, so virtual machines offer the necessary flexibility."
      : "You are building your own application but do not need OS-level control.";

  const deploymentReason = deployment === "Public Cloud"
    ? "There is no campus-only data restriction, so public cloud is suitable."
    : deployment === "Private Cloud"
      ? "Your data must stay on campus and you require infrastructure-level control."
      : "Your data must stay on campus, while a hybrid approach can support additional cloud resources.";

  const maxTraffic = validTraffic ? Math.max(...traffic) : 0;

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold text-slate-900">
          Tell us about your workload
        </h3>
        <p className="mt-2 text-sm text-slate-500">
          Enter your startup requirements to receive a cloud recommendation.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <h3 className="mb-5 font-bold">01. Workload Details</h3>

          <label className="mb-2 block text-sm font-medium">
            Workload / Startup Name
          </label>
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            className="mb-5 w-full rounded-lg border p-3 text-sm"
            placeholder="Enter startup name"
          />

          <label className="mb-2 block text-sm font-medium">
            Expected Number of Users
          </label>
          <input
            type="number"
            min="1"
            value={users}
            onChange={e => setUsers(e.target.value)}
            className="mb-5 w-full rounded-lg border p-3 text-sm"
          />

          <label className="mb-2 block text-sm font-medium">
            24-Hour Traffic Template
          </label>
          <select
            value={template}
            onChange={e => setTemplate(e.target.value)}
            className="mb-5 w-full rounded-lg border bg-white p-3 text-sm"
          >
            <option value="college">College ERP</option>
            <option value="food">Food Delivery</option>
            <option value="custom">Custom Traffic</option>
          </select>

          {template === "custom" && (
            <>
              <label className="mb-2 block text-sm font-medium">
                24 hourly requests/second values
              </label>
              <textarea
                value={customTraffic}
                onChange={e => setCustomTraffic(e.target.value)}
                placeholder="10,20,30,... Enter exactly 24 comma-separated numbers"
                className="mb-5 w-full rounded-lg border p-3 text-sm"
                rows={3}
              />
              <p className="mb-5 text-xs text-slate-500">
                Enter one traffic value for each hour, from 12 AM to 11 PM.
              </p>
            </>
          )}

          <label className="mb-2 block text-sm font-medium">
            Storage Required (GB)
          </label>
          <input
            type="number"
            min="0"
            value={storage}
            onChange={e => setStorage(e.target.value)}
            className="mb-5 w-full rounded-lg border p-3 text-sm"
          />

          <label className="mb-2 block text-sm font-medium">
            Monthly Data Transfer Out (GB)
          </label>
          <input
            type="number"
            min="0"
            value={dataOut}
            onChange={e => setDataOut(e.target.value)}
            className="mb-5 w-full rounded-lg border p-3 text-sm"
          />
        </div>

        <div className="space-y-5">
          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <h3 className="mb-5 font-bold">02. Infrastructure Needs</h3>

            <label className="mb-2 block text-sm font-medium">
              Do you need OS-level control?
            </label>
            <select
              value={osControl}
              onChange={e => setOsControl(e.target.value)}
              className="mb-5 w-full rounded-lg border bg-white p-3 text-sm"
            >
              <option value="no">No</option>
              <option value="yes">Yes</option>
            </select>

            <label className="mb-2 block text-sm font-medium">
              Must your data stay on campus?
            </label>
            <select
              value={campusData}
              onChange={e => setCampusData(e.target.value)}
              className="mb-5 w-full rounded-lg border bg-white p-3 text-sm"
            >
              <option value="no">No</option>
              <option value="yes">Yes</option>
            </select>

            <label className="mb-2 block text-sm font-medium">
              Are you building your own application?
            </label>
            <select
              value={ownApp}
              onChange={e => setOwnApp(e.target.value)}
              className="w-full rounded-lg border bg-white p-3 text-sm"
            >
              <option value="yes">Yes, custom application</option>
              <option value="no">No, ready-made application</option>
            </select>
          </div>

          <div className="rounded-2xl bg-blue-50 p-6">
            <h3 className="font-bold text-blue-900">
              Traffic Preview
            </h3>
            <p className="mt-2 text-sm text-blue-800">
              Maximum traffic: {validTraffic ? maxTraffic : "Invalid values"} requests/second
            </p>
            <p className="mt-2 text-xs text-blue-700">
              {validTraffic
                ? "24 hourly traffic values loaded successfully."
                : "Select a template or enter 24 valid values."}
            </p>
          </div>
        </div>
      </div>

      {error && (
        <p className="rounded-lg bg-red-50 p-4 text-sm text-red-700">
          {error}
        </p>
      )}

      <button
        onClick={generateRecommendation}
        className="w-full rounded-xl bg-blue-600 p-4 font-bold text-white hover:bg-blue-700"
      >
        Generate Cloud Recommendation →
      </button>

      {result && (
        <div className="space-y-5 rounded-2xl border border-blue-200 bg-white p-6 shadow-sm">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              Analysis Result
            </span>
            <h3 className="mt-2 text-2xl font-bold">
              {name}
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-blue-50 p-5">
              <p className="text-sm text-blue-700">Service Model</p>
              <h4 className="mt-2 text-3xl font-bold text-blue-900">
                {service}
              </h4>
              <p className="mt-3 text-sm text-slate-600">
                {serviceReason}
              </p>
            </div>

            <div className="rounded-xl bg-indigo-50 p-5">
              <p className="text-sm text-indigo-700">Deployment Model</p>
              <h4 className="mt-2 text-2xl font-bold text-indigo-900">
                {deployment}
              </h4>
              <p className="mt-3 text-sm text-slate-600">
                {deploymentReason}
              </p>
            </div>
          </div>

          <div className="rounded-xl border p-5">
            <h4 className="font-bold">Workload Summary</h4>
            <div className="mt-4 grid grid-cols-2 gap-4 text-sm sm:grid-cols-3">
              <div>
                <p className="text-slate-500">Users</p>
                <p className="mt-1 font-bold">{users}</p>
              </div>
              <div>
                <p className="text-slate-500">Storage</p>
                <p className="mt-1 font-bold">{storage} GB</p>
              </div>
              <div>
                <p className="text-slate-500">Data Out</p>
                <p className="mt-1 font-bold">{dataOut} GB</p>
              </div>
              <div>
                <p className="text-slate-500">Peak Traffic</p>
                <p className="mt-1 font-bold">{maxTraffic} req/s</p>
              </div>
              <div>
                <p className="text-slate-500">Traffic Hours</p>
                <p className="mt-1 font-bold">24</p>
              </div>
              <div>
                <p className="text-slate-500">Data Location</p>
                <p className="mt-1 font-bold">
                  {campusData === "yes" ? "Campus" : "No restriction"}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function CostComparison() {
  const [users, setUsers] = useState("800");
  const [peak, setPeak] = useState("250");
  const [storage, setStorage] = useState("100");
  const [dataOut, setDataOut] = useState("200");
  const [calculated, setCalculated] = useState(false);
  const [error, setError] = useState("");

  const HOURS = 720;
  const UTILISATION = 0.70;

  const userCount = Number(users);
  const peakTraffic = Number(peak);
  const storageGB = Number(storage);
  const dataGB = Number(dataOut);

  const valid =
    users.trim() !== "" &&
    peak.trim() !== "" &&
    storage.trim() !== "" &&
    dataOut.trim() !== "" &&
    Number.isInteger(userCount) &&
    userCount >= 1 &&
    Number.isFinite(peakTraffic) &&
    peakTraffic >= 0 &&
    Number.isFinite(storageGB) &&
    storageGB >= 0 &&
    Number.isFinite(dataGB) &&
    dataGB >= 0;

  const storageCost = storageGB * 2;
  const transferCost = dataGB * 5;
  const sharedCost = storageCost + transferCost;

  const vmOptions = [
    { name: "Small VM", capacity: 100, rate: 4 },
    { name: "Medium VM", capacity: 200, rate: 8 },
    { name: "Large VM", capacity: 400, rate: 16 },
  ];

  const iaasOptions = vmOptions.map(vm => {
    const instances = Math.max(
      1,
      Math.ceil(peakTraffic / (vm.capacity * UTILISATION))
    );

    return {
      ...vm,
      instances,
      compute: instances * vm.rate * HOURS,
    };
  });

  const bestIaas = [...iaasOptions].sort(
    (a, b) => a.compute - b.compute
  )[0];

  const reservedCompute = bestIaas.compute * 0.60;

  const paasInstances = Math.max(
    1,
    Math.ceil(peakTraffic / (150 * UTILISATION))
  );

  const paasCompute = paasInstances * 6 * HOURS;

  const onPremInstances = Math.max(
    1,
    Math.ceil(peakTraffic / (400 * UTILISATION))
  );

  const onPremCompute =
    onPremInstances * (240000 / 36 + 3000);

  const options = [
    {
      name: "On-demand IaaS",
      detail: `${bestIaas.instances} × ${bestIaas.name}`,
      compute: bestIaas.compute,
    },
    {
      name: "Reserved IaaS",
      detail: `${bestIaas.instances} × ${bestIaas.name} (40% off)`,
      compute: reservedCompute,
    },
    {
      name: "PaaS",
      detail: `${paasInstances} app instances`,
      compute: paasCompute,
    },
    {
      name: "SaaS",
      detail: `${userCount} user subscriptions`,
      compute: userCount * 150,
    },
    {
      name: "On-premise",
      detail: `${onPremInstances} physical server(s), amortised`,
      compute: onPremCompute,
    },
  ].map(option => ({
    ...option,
    storage: storageCost,
    transfer: transferCost,
    total: option.compute + sharedCost,
  }));

  const cheapest = [...options].sort(
    (a, b) => a.total - b.total
  )[0];

  const money = (value: number) =>
    "₹" + value.toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    });

  function calculate() {
    if (!valid) {
      setError("Please enter valid numbers. Users must be at least 1; other values cannot be negative.");
      setCalculated(false);
      return;
    }

    setError("");
    setCalculated(true);
  }

  return (
    <div className="space-y-6">

      <div>
        <h3 className="text-xl font-bold text-slate-900">
          Cloud Cost Calculator
        </h3>
        <p className="mt-2 text-sm text-slate-500">
          Compare five infrastructure options using the official ABES fictional rate card.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 rounded-2xl border bg-white p-6 shadow-sm sm:grid-cols-2">

        <div>
          <label className="mb-2 block text-sm font-medium">
            Expected Users
          </label>
          <input
            type="number"
            min="1"
            value={users}
            onChange={e => setUsers(e.target.value)}
            className="w-full rounded-lg border p-3"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Peak Traffic (requests/second)
          </label>
          <input
            type="number"
            min="0"
            value={peak}
            onChange={e => setPeak(e.target.value)}
            className="w-full rounded-lg border p-3"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Storage Required (GB)
          </label>
          <input
            type="number"
            min="0"
            value={storage}
            onChange={e => setStorage(e.target.value)}
            className="w-full rounded-lg border p-3"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Monthly Data Transfer Out (GB)
          </label>
          <input
            type="number"
            min="0"
            value={dataOut}
            onChange={e => setDataOut(e.target.value)}
            className="w-full rounded-lg border p-3"
          />
        </div>

        <div className="sm:col-span-2">
          <button
            onClick={calculate}
            className="w-full rounded-xl bg-blue-600 p-4 font-bold text-white hover:bg-blue-700"
          >
            Calculate Monthly Costs →
          </button>
        </div>
      </div>

      {error && (
        <p className="rounded-lg bg-red-50 p-4 text-sm text-red-700">
          {error}
        </p>
      )}

      {calculated && (
        <>
          <div className="rounded-2xl border border-green-200 bg-green-50 p-6">
            <p className="text-sm font-semibold text-green-700">
              LOWEST ESTIMATED MONTHLY COST
            </p>
            <h3 className="mt-2 text-3xl font-bold text-green-900">
              {money(cheapest.total)}
            </h3>
            <p className="mt-2 text-sm text-green-800">
              Cheapest option: {cheapest.name}
            </p>
            <p className="mt-1 text-xs text-green-700">
              Based on the entered workload and fictional ABES rates.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border bg-white p-5 shadow-sm">
            <h3 className="mb-5 font-bold text-slate-900">
              Monthly Cost Breakdown
            </h3>

            <table className="w-full min-w-[650px] text-left text-sm">
              <thead>
                <tr className="border-b text-xs text-slate-500">
                  <th className="pb-4">Option</th>
                  <th className="pb-4">Compute</th>
                  <th className="pb-4">Storage</th>
                  <th className="pb-4">Transfer</th>
                  <th className="pb-4">Total</th>
                </tr>
              </thead>

              <tbody>
                {options.map(option => (
                  <tr
                    key={option.name}
                    className="border-b last:border-0"
                  >
                    <td className="py-4">
                      <p className="font-semibold">{option.name}</p>
                      <p className="mt-1 text-xs text-slate-400">
                        {option.detail}
                      </p>
                    </td>
                    <td className="py-4">{money(option.compute)}</td>
                    <td className="py-4">{money(option.storage)}</td>
                    <td className="py-4">{money(option.transfer)}</td>
                    <td className="py-4 font-bold">
                      {money(option.total)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <h3 className="font-bold">Calculation Rules</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              <li>• Billing period: 30 days = 720 hours.</li>
              <li>• Target utilisation: 70% per instance.</li>
              <li>• Minimum instances: 1.</li>
              <li>• Reserved IaaS: 40% discount on compute.</li>
              <li>• Storage: ₹2 per GB per month.</li>
              <li>• Data transfer out: ₹5 per GB.</li>
              <li>• On-premise: ₹2,40,000 / 36 + ₹3,000 per server per month.</li>
            </ul>
            <p className="mt-4 text-xs text-slate-400">
              Assumption: storage and transfer charges are added separately
              to all five options. The IaaS comparison selects the lowest-cost
              single VM size configuration for peak traffic.
            </p>
          </div>
        </>
      )}
    </div>
  );
}

function ElasticitySimulator() {
  const [profile, setProfile] = useState("college");
  const [capacity, setCapacity] = useState("100");
  const [rate, setRate] = useState("4");
  const [utilisation, setUtilisation] = useState("70");
  const [simulated, setSimulated] = useState(false);

  const profiles: Record<string, number[]> = {
    college: [
      20, 15, 10, 10, 15, 30, 60, 100,
      150, 200, 250, 300, 350, 300, 250, 200,
      180, 150, 120, 100, 80, 60, 40, 25,
    ],
    food: [
      20, 15, 10, 10, 15, 20, 40, 60,
      80, 100, 120, 150, 180, 130, 100, 90,
      120, 180, 250, 300, 250, 180, 100, 50,
    ],
    ecommerce: [
      10, 10, 10, 10, 15, 20, 30, 50,
      80, 100, 120, 150, 180, 200, 220, 250,
      280, 320, 400, 450, 400, 300, 150, 60,
    ],
  };

  const traffic = profiles[profile];
  const vmCapacity = Number(capacity);
  const vmRate = Number(rate);
  const target = Number(utilisation);

  const valid =
    capacity.trim() !== "" &&
    rate.trim() !== "" &&
    vmCapacity > 0 &&
    vmRate >= 0 &&
    target > 0 &&
    target <= 100;

  const safeCapacity = vmCapacity * target / 100;

  const hourlyInstances = traffic.map(value =>
    Math.max(1, Math.ceil(value / safeCapacity))
  );

  const peakTraffic = Math.max(...traffic);
  const averageTraffic =
    traffic.reduce((sum, value) => sum + value, 0) / 24;

  const peakInstances = Math.max(...hourlyInstances);
  const totalHourlyInstances = hourlyInstances.reduce(
    (sum, value) => sum + value, 0
  );

  const baselineCost = vmRate * 720;
  const baselineBreaches = traffic.filter(
    value => value > safeCapacity
  ).length;

  const fixedCost = peakInstances * vmRate * 720;
  const autoCost = totalHourlyInstances * vmRate * 30;

  const savings = fixedCost - autoCost;
  const savingsPercent = fixedCost > 0
    ? savings / fixedCost * 100
    : 0;

  const money = (value: number) =>
    "₹" + value.toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    });

  return (
    <div className="space-y-6">

      <div>
        <h3 className="text-xl font-bold text-slate-900">
          Elasticity Simulator
        </h3>
        <p className="mt-2 text-sm text-slate-500">
          Simulate changing workloads and compare fixed infrastructure with automatic scaling.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 rounded-2xl border bg-white p-6 shadow-sm sm:grid-cols-3">

        <div>
          <label className="mb-2 block text-sm font-medium">
            Traffic Profile
          </label>
          <select
            value={profile}
            onChange={e => {
              setProfile(e.target.value);
              setSimulated(false);
            }}
            className="w-full rounded-lg border bg-white p-3 text-sm"
          >
            <option value="college">College ERP</option>
            <option value="food">Food Delivery</option>
            <option value="ecommerce">E-commerce</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            VM Capacity (requests/sec)
          </label>
          <input
            type="number"
            min="1"
            value={capacity}
            onChange={e => {
              setCapacity(e.target.value);
              setSimulated(false);
            }}
            className="w-full rounded-lg border p-3 text-sm"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            VM Rate (₹/hour)
          </label>
          <input
            type="number"
            min="0"
            value={rate}
            onChange={e => {
              setRate(e.target.value);
              setSimulated(false);
            }}
            className="w-full rounded-lg border p-3 text-sm"
          />
        </div>

        <div className="sm:col-span-3">
          <label className="mb-2 block text-sm font-medium">
            Target Utilisation: {utilisation}%
          </label>
          <input
            type="range"
            min="10"
            max="100"
            step="5"
            value={utilisation}
            onChange={e => {
              setUtilisation(e.target.value);
              setSimulated(false);
            }}
            className="w-full accent-blue-600"
          />
          <div className="flex justify-between text-xs text-slate-400">
            <span>10%</span>
            <span>100%</span>
          </div>
        </div>

        {!valid && (
          <p className="text-sm text-red-600 sm:col-span-3">
            Please enter valid capacity, rate and utilisation.
          </p>
        )}

        <button
          disabled={!valid}
          onClick={() => setSimulated(true)}
          className="w-full rounded-xl bg-blue-600 p-4 font-bold text-white hover:bg-blue-700 disabled:opacity-50 sm:col-span-3"
        >
          Run Elasticity Simulation →
        </button>
      </div>

      {simulated && (
        <>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">

            <div className="rounded-2xl border bg-white p-5 shadow-sm">
              <p className="text-sm text-slate-500">Peak Traffic</p>
              <h3 className="mt-3 text-3xl font-bold">{peakTraffic}</h3>
              <p className="text-xs text-slate-400">Requests per second</p>
            </div>

            <div className="rounded-2xl border bg-white p-5 shadow-sm">
              <p className="text-sm text-slate-500">Peak Instances</p>
              <h3 className="mt-3 text-3xl font-bold">{peakInstances}</h3>
              <p className="text-xs text-slate-400">Required servers</p>
            </div>

            <div className="rounded-2xl border bg-white p-5 shadow-sm">
              <p className="text-sm text-slate-500">Average Traffic</p>
              <h3 className="mt-3 text-3xl font-bold">
                {averageTraffic.toFixed(1)}
              </h3>
              <p className="text-xs text-slate-400">Requests per second</p>
            </div>

          </div>

          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <h3 className="font-bold">24-Hour Traffic Pattern</h3>
            <p className="mt-1 text-xs text-slate-500">
              Number above each bar = required VM instances.
            </p>

            <div className="mt-8 flex h-52 items-end gap-1 border-b border-l px-2">
              {traffic.map((value, index) => (
                <div
                  key={index}
                  className="flex h-full flex-1 flex-col items-center justify-end"
                  title={`${index}:00 - ${value} requests/sec`}
                >
                  <span className="mb-1 text-[9px] text-slate-500">
                    {hourlyInstances[index]}
                  </span>
                  <div
                    className="w-full rounded-t-sm bg-blue-500"
                    style={{
                      height: `${Math.max(2, value / Math.max(peakTraffic, 1) * 85)}%`,
                    }}
                  />
                </div>
              ))}
            </div>

            <div className="mt-3 flex justify-between text-xs text-slate-400">
              <span>12 AM</span>
              <span>6 AM</span>
              <span>12 PM</span>
              <span>6 PM</span>
              <span>11 PM</span>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border bg-white p-6 shadow-sm">
            <h3 className="mb-5 font-bold">Infrastructure Comparison</h3>

            <table className="w-full min-w-[550px] text-left text-sm">
              <thead>
                <tr className="border-b text-xs text-slate-500">
                  <th className="pb-4">Strategy</th>
                  <th className="pb-4">Instances</th>
                  <th className="pb-4">Monthly Cost</th>
                  <th className="pb-4">SLA Breaches</th>
                </tr>
              </thead>

              <tbody>
                <tr className="border-b">
                  <td className="py-4 font-semibold">Single Fixed VM</td>
                  <td className="py-4">1</td>
                  <td className="py-4">{money(baselineCost)}</td>
                  <td className="py-4 text-red-600">
                    {baselineBreaches} hours
                  </td>
                </tr>

                <tr className="border-b">
                  <td className="py-4 font-semibold">Peak-sized Fixed</td>
                  <td className="py-4">{peakInstances}</td>
                  <td className="py-4">{money(fixedCost)}</td>
                  <td className="py-4 text-green-700">0 hours</td>
                </tr>

                <tr>
                  <td className="py-4 font-semibold text-blue-700">
                    Auto-scaling
                  </td>
                  <td className="py-4">1–{peakInstances}</td>
                  <td className="py-4 font-bold text-blue-700">
                    {money(autoCost)}
                  </td>
                  <td className="py-4 text-green-700">0 hours</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="rounded-2xl border border-green-200 bg-green-50 p-6">
            <p className="text-sm font-semibold text-green-800">
              ESTIMATED MONTHLY SAVINGS WITH AUTO-SCALING
            </p>
            <h3 className="mt-3 text-3xl font-bold text-green-900">
              {money(savings)}
            </h3>
            <p className="mt-2 text-sm text-green-800">
              {savingsPercent.toFixed(1)}% lower cost compared with peak-sized fixed infrastructure.
            </p>
          </div>

          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <h3 className="font-bold">Simulation Assumptions</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              <li>• Target utilisation determines safe capacity.</li>
              <li>• Traffic profile repeats for 30 days.</li>
              <li>• Auto-scaling responds immediately each hour.</li>
              <li>• Storage and network charges are excluded.</li>
              <li>• Billing uses instance-hours.</li>
            </ul>
          </div>
        </>
      )}
    </div>
  );
}

function SavedScenarios() {
  const [scenarios, setScenarios] = useState<
    { id: number; name: string; type: string; cost: string; notes: string }[]
  >([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const [name, setName] = useState("");
  const [type, setType] = useState("Workload Advisor");
  const [cost, setCost] = useState("");
  const [notes, setNotes] = useState("");

useEffect(() => {
  const savedScenarios = localStorage.getItem("cloudwise-scenarios");

  if (savedScenarios) {
    try {
      setScenarios(JSON.parse(savedScenarios));
    } catch {
      console.error("Could not load saved scenarios");
    }
  }

  setIsLoaded(true);
}, []);

useEffect(() => {
  if (isLoaded) {
    localStorage.setItem(
      "cloudwise-scenarios",
      JSON.stringify(scenarios)
    );
  }
}, [scenarios, isLoaded]);


  function saveScenario() {
    if (!name.trim() || !cost.trim()) {
      alert("Please enter scenario name and monthly cost.");
      return;
    }

    setScenarios([
      ...scenarios,
      {
        id: Date.now(),
        name,
        type,
        cost,
        notes,
      },
    ]);

    setName("");
    setCost("");
    setNotes("");
  }

  function deleteScenario(id: number) {
    setScenarios(scenarios.filter((item) => item.id !== id));
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">
          Saved Scenarios
        </h2>
        <p className="mt-1 text-slate-500">
          Save and manage your cloud infrastructure scenarios.
        </p>
      </div>

      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <h3 className="mb-5 text-lg font-bold text-slate-800">
          Save New Scenario
        </h3>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium">
              Scenario Name
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. College ERP Setup"
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">
              Scenario Type
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full rounded-lg border p-3"
            >
              <option>Workload Advisor</option>
              <option>Cost Comparison</option>
              <option>Elasticity Simulator</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">
              Monthly Cost (₹)
            </label>
            <input
              value={cost}
              onChange={(e) => setCost(e.target.value)}
              placeholder="e.g. 6720"
              type="number"
              min="0"
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">
              Notes
            </label>
            <input
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add scenario details"
              className="w-full rounded-lg border p-3"
            />
          </div>
        </div>

        <button
          onClick={saveScenario}
          className="mt-5 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
        >
          + Save Scenario
        </button>
      </div>

      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <h3 className="mb-4 text-lg font-bold text-slate-800">
          Your Saved Scenarios ({scenarios.length})
        </h3>

        {scenarios.length === 0 ? (
          <div className="rounded-xl bg-slate-50 p-8 text-center">
            <div className="text-4xl">📁</div>
            <p className="mt-3 font-semibold text-slate-700">
              No scenarios saved yet
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Create your first scenario using the form above.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {scenarios.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border p-4"
              >
                <div>
                  <h4 className="font-bold text-slate-800">
                    {item.name}
                  </h4>
                  <p className="text-sm text-slate-500">{item.type}</p>
                  <p className="mt-1 font-semibold text-blue-700">
                    ₹{Number(item.cost).toLocaleString("en-IN")} / month
                  </p>
                  {item.notes && (
                    <p className="mt-1 text-sm text-slate-500">
                      {item.notes}
                    </p>
                  )}
                </div>

                <button
                  onClick={() => deleteScenario(item.id)}
                  className="rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-100"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function HowWeDecide() {
  const steps = [
    {
      number: "01",
      title: "Understand the Workload",
      description:
        "We evaluate the application type, number of users, traffic, storage, and performance requirements.",
      icon: "📊",
    },
    {
      number: "02",
      title: "Evaluate Cloud Models",
      description:
        "We compare IaaS, PaaS, SaaS, and on-premise infrastructure based on the workload requirements.",
      icon: "☁️",
    },
    {
      number: "03",
      title: "Calculate Infrastructure Costs",
      description:
        "We estimate compute, storage, networking, and infrastructure expenses to identify cost-effective options.",
      icon: "💰",
    },
    {
      number: "04",
      title: "Check Scalability and Reliability",
      description:
        "We analyze traffic patterns, peak demand, instance requirements, and possible SLA breaches.",
      icon: "📈",
    },
    {
      number: "05",
      title: "Generate the Recommendation",
      description:
        "We present the recommended cloud approach with estimated costs, benefits, and important trade-offs.",
      icon: "🎯",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">
          How We Decide
        </h2>
        <p className="mt-1 text-slate-500">
          Understand how CloudWise evaluates workloads and recommends
          cloud infrastructure.
        </p>
      </div>

      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <div className="mb-6">
          <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
            CloudWise Decision Process
          </span>
          <h3 className="mt-4 text-xl font-bold text-slate-800">
            From workload analysis to cloud recommendation
          </h3>
          <p className="mt-2 text-slate-500">
            Our decision process follows five evaluation stages.
          </p>
        </div>

        <div className="space-y-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className="flex gap-4 rounded-xl border border-slate-200 p-5"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-2xl">
                {step.icon}
              </div>

              <div className="flex-1">
                <div className="text-sm font-bold text-blue-600">
                  STEP {step.number}
                </div>
                <h4 className="mt-1 font-bold text-slate-800">
                  {step.title}
                </h4>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-blue-200 bg-blue-50 p-6">
        <h3 className="text-lg font-bold text-blue-900">
          Our Goal
        </h3>
        <p className="mt-2 leading-7 text-blue-800">
          CloudWise aims to help organizations make informed cloud
          infrastructure decisions by balancing cost, performance,
          scalability, and reliability.
        </p>
      </div>

      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <h3 className="text-lg font-bold text-slate-800">
          Important Note
        </h3>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          CloudWise uses simplified estimation models and configurable
          assumptions. Actual cloud prices and performance may vary
          depending on the provider, region, workload, and usage.
        </p>
      </div>
    </div>
  );
}

