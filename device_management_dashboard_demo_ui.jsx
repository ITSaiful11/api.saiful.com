export default function DeviceDashboard() {
  const devices = [
    {
      id: 'DV-1001',
      name: 'Office Device',
      status: 'Online',
      battery: '82%',
      location: 'Dhaka',
    },
    {
      id: 'DV-1002',
      name: 'Field Device',
      status: 'Offline',
      battery: '24%',
      location: 'Chattogram',
    },
    {
      id: 'DV-1003',
      name: 'Support Team',
      status: 'Online',
      battery: '63%',
      location: 'Sylhet',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-black text-white p-6">
        <h1 className="text-2xl font-bold mb-10">Microlink Portal</h1>

        <nav className="space-y-4">
          <div className="bg-gray-800 p-3 rounded-xl cursor-pointer">
            Dashboard
          </div>
          <div className="hover:bg-gray-800 p-3 rounded-xl cursor-pointer transition">
            Devices
          </div>
          <div className="hover:bg-gray-800 p-3 rounded-xl cursor-pointer transition">
            Live Tracking
          </div>
          <div className="hover:bg-gray-800 p-3 rounded-xl cursor-pointer transition">
            Geo Fence
          </div>
          <div className="hover:bg-gray-800 p-3 rounded-xl cursor-pointer transition">
            Alerts
          </div>
          <div className="hover:bg-gray-800 p-3 rounded-xl cursor-pointer transition">
            Settings
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold">Device Management Dashboard</h2>
            <p className="text-gray-500 mt-2">
              Safe & Authorized Tracking System
            </p>
          </div>

          <button className="bg-black text-white px-5 py-3 rounded-2xl shadow-lg hover:scale-105 transition">
            + Add Device
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          <div className="bg-white rounded-3xl p-6 shadow-md">
            <h3 className="text-gray-500">Total Devices</h3>
            <p className="text-4xl font-bold mt-3">24</p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-md">
            <h3 className="text-gray-500">Online</h3>
            <p className="text-4xl font-bold mt-3">18</p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-md">
            <h3 className="text-gray-500">Offline</h3>
            <p className="text-4xl font-bold mt-3">6</p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-md">
            <h3 className="text-gray-500">Alerts</h3>
            <p className="text-4xl font-bold mt-3">2</p>
          </div>
        </div>

        {/* Device Table */}
        <div className="bg-white rounded-3xl shadow-md overflow-hidden">
          <div className="p-6 border-b">
            <h3 className="text-2xl font-bold">Registered Devices</h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className="p-4">Device ID</th>
                  <th className="p-4">Device Name</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Battery</th>
                  <th className="p-4">Location</th>
                  <th className="p-4">Action</th>
                </tr>
              </thead>

              <tbody>
                {devices.map((device) => (
                  <tr key={device.id} className="border-t hover:bg-gray-50 transition">
                    <td className="p-4 font-medium">{device.id}</td>
                    <td className="p-4">{device.name}</td>
                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm ${
                          device.status === 'Online'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {device.status}
                      </span>
                    </td>
                    <td className="p-4">{device.battery}</td>
                    <td className="p-4">{device.location}</td>
                    <td className="p-4">
                      <button className="bg-black text-white px-4 py-2 rounded-xl hover:scale-105 transition">
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="bg-white rounded-3xl shadow-md mt-10 p-6">
          <h3 className="text-2xl font-bold mb-4">Live Tracking Map</h3>

          <div className="h-96 rounded-3xl bg-gradient-to-r from-gray-200 to-gray-300 flex items-center justify-center text-gray-600 text-xl font-semibold">
            Live Map Preview Area
          </div>
        </div>
      </main>
    </div>
  );
}
