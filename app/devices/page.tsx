"use client";

export default function DevicesPage() {
  const devices = [
    {
      id: 1,
      name: "Smart Thermostat",
      status: "online",
      power: "2.5 kWh",
      icon: "🌡️",
    },
    {
      id: 2,
      name: "LED Lighting System",
      status: "online",
      power: "1.2 kWh",
      icon: "💡",
    },
    {
      id: 3,
      name: "HVAC System",
      status: "offline",
      power: "0 kWh",
      icon: "❄️",
    },
    {
      id: 4,
      name: "Water Heater",
      status: "online",
      power: "3.8 kWh",
      icon: "🔥",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="animate-fade-in">
        <div className="mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold mb-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Connected Devices
          </h1>
          <p className="text-gray-600">Manage and monitor your energy devices</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {devices.map((device) => (
            <div
              key={device.id}
              className="glass-effect rounded-2xl p-6 border border-white/20 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-16 h-16 gradient-primary rounded-xl flex items-center justify-center text-3xl shadow-md">
                  {device.icon}
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    device.status === "online"
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {device.status}
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {device.name}
              </h3>
              <div className="flex items-center space-x-2 text-gray-600">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
                <span className="font-semibold">{device.power}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

