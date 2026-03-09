import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ThermometerSun, Droplets, Activity, Wind } from 'lucide-react';

const timeData = [
    { time: '00:00', moist: 42, temp: 22, ph: 6.8 },
    { time: '04:00', moist: 40, temp: 21, ph: 6.8 },
    { time: '08:00', moist: 38, temp: 24, ph: 6.7 },
    { time: '12:00', moist: 35, temp: 28, ph: 6.7 },
    { time: '16:00', moist: 33, temp: 30, ph: 6.6 },
    { time: '20:00', moist: 45, temp: 26, ph: 6.8 }, // Irrigation
    { time: '24:00', moist: 43, temp: 23, ph: 6.8 },
];

export default function SensorMonitoring() {
    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-nature-900 tracking-tight">Sensor Network</h1>
                    <p className="text-nature-500 mt-1">Live telemetry from all deployed IoT devices.</p>
                </div>
                <button className="bg-earth-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-earth-600 transition-colors shadow-sm flex items-center gap-2">
                    <Activity className="w-4 h-4" /> Export Data
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: 'Soil Moisture 1', stat: '42%', desc: 'Zone A - Status Normal', icon: Droplets, clr: 'text-blue-500' },
                    { label: 'Soil Moisture 2', stat: '28%', desc: 'Zone B - Low Moisture', icon: Droplets, clr: 'text-orange-500' },
                    { label: 'Ambient Temp', stat: '28°C', desc: 'Sector 1 - Rising', icon: ThermometerSun, clr: 'text-red-500' },
                    { label: 'Soil pH Level', stat: '6.8', desc: 'Sector 1 - Optimal', icon: Wind, clr: 'text-green-500' },
                ].map((sensor, i) => (
                    <div key={i} className="bg-white p-5 rounded-xl border border-nature-200 shadow-sm flex flex-col justify-between">
                        <div className="flex items-start justify-between mb-4">
                            <div className={`p-2 rounded-lg bg-nature-50 ${sensor.clr}`}>
                                <sensor.icon className="w-5 h-5" />
                            </div>
                            <div className="flex items-center gap-1.5">
                                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                                <span className="text-xs font-semibold text-green-700">Online</span>
                            </div>
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-nature-900">{sensor.stat}</p>
                            <h4 className="text-sm font-bold text-nature-600 mt-1">{sensor.label}</h4>
                            <p className="text-xs text-nature-400 mt-1">{sensor.desc}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-nature-200 shadow-sm">
                    <h3 className="text-lg font-bold text-nature-900 mb-6">Multi-sensor Timeline (24h)</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={timeData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e1efe6" />
                                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: '#6da793', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6da793', fontSize: 12 }} />
                                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }} />
                                <Area type="monotone" dataKey="moist" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} name="Moisture %" />
                                <Area type="monotone" dataKey="temp" stackId="2" stroke="#ef4444" fill="#ef4444" fillOpacity={0.2} name="Temp °C" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-nature-200 shadow-sm overflow-hidden flex flex-col">
                    <h3 className="text-lg font-bold text-nature-900 mb-4">Device Roster</h3>
                    <div className="flex-1 overflow-y-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="text-xs text-nature-500 uppercase bg-nature-50">
                                <tr>
                                    <th className="px-4 py-3 rounded-tl-lg">Device ID</th>
                                    <th className="px-4 py-3">Type</th>
                                    <th className="px-4 py-3">Battery</th>
                                    <th className="px-4 py-3 rounded-tr-lg">Last Ping</th>
                                </tr>
                            </thead>
                            <tbody>
                                {[
                                    { id: 'SENS-001', type: 'Soil Moisture', bat: '88%', ping: '1m ago' },
                                    { id: 'SENS-002', type: 'Soil Moisture', bat: '42%', ping: '1m ago' },
                                    { id: 'SENS-003', type: 'Temperature', bat: '95%', ping: '5m ago' },
                                    { id: 'SENS-004', type: 'pH Sensor', bat: '12%', ping: 'Warning' },
                                    { id: 'VALV-001', type: 'Smart Valve', bat: 'Mains', ping: '1m ago' },
                                ].map((row, i) => (
                                    <tr key={i} className="border-b border-nature-100 last:border-0 hover:bg-nature-50/50 transition-colors">
                                        <td className="px-4 py-3 font-medium text-nature-900">{row.id}</td>
                                        <td className="px-4 py-3 text-nature-600">{row.type}</td>
                                        <td className={`px-4 py-3 font-medium ${row.bat === '12%' ? 'text-red-500' : 'text-nature-600'}`}>{row.bat}</td>
                                        <td className={`px-4 py-3 ${row.ping === 'Warning' ? 'text-red-500 font-bold' : 'text-nature-500'}`}>{row.ping}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
