import React from "react";

const Dashboard = () => {
  const stats = [
    { label: "Mental Health", value: "82%", color: "bg-violet-600" },
    { label: "Physical Health", value: "76%", color: "bg-fuchsia-600" },
    { label: "Meditation Progress", value: "65%", color: "bg-violet-400" },
  ];

  const activities = [
    "🧘 Completed 3 meditation sessions this week",
    "💬 Had 5 AI wellness chats",
    "🍎 Logged physical symptoms 2 times",
  ];

  return (
    <div className="flex flex-col items-center p-6 md:p-8">
      <div className="w-full max-w-5xl rounded-2xl p-8 md:p-10 bg-white/5 border border-white/10 backdrop-blur shadow-xl">
        <h1 className="text-3xl md:text-4xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-indigo-400">
          📊 Your LiveWell Dashboard
        </h1>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-xl p-6 text-center shadow-md bg-white/5 border border-white/10">
              <h2 className="text-lg font-semibold text-sky-300 mb-2">{stat.label}</h2>
              <div className="relative w-full h-3 bg-white/10 rounded-full">
                <div className={`absolute top-0 left-0 h-3 rounded-full ${stat.color}`} style={{ width: stat.value }}></div>
              </div>
              <p className="mt-3 text-lg font-bold text-slate-100">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="p-6 rounded-xl shadow-md bg-white/5 border border-white/10">
          <h2 className="text-2xl font-semibold text-sky-300 mb-4">Recent Activity</h2>
          <ul className="list-disc ml-6 space-y-2 text-slate-200">
            {activities.map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
