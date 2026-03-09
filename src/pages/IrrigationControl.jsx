import React, { useState } from 'react';
import { Droplets, Settings2, Power, AlertCircle, Clock } from 'lucide-react';

export default function IrrigationControl() {
    const [systemAuto, setSystemAuto] = useState(true);
    const [valves, setValves] = useState([
        { id: 1, name: 'Zone 1 (North Field)', status: 'closed', moisture: '42%' },
        { id: 2, name: 'Zone 2 (East Field)', status: 'open', moisture: '28%' },
        { id: 3, name: 'Zone 3 (South Field)', status: 'closed', moisture: '39%' },
        { id: 4, name: 'Zone 4 (West Field)', status: 'closed', moisture: '41%' },
    ]);

    const toggleValve = (id) => {
        if (systemAuto) return;
        setValves(valves.map(v => v.id === id ? { ...v, status: v.status === 'open' ? 'closed' : 'open' } : v));
    };

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-nature-900 tracking-tight">Irrigation Control</h1>
                    <p className="text-nature-500 mt-1">Manage pumps, smart valves, and automation settings.</p>
                </div>
                <button
                    onClick={() => setSystemAuto(!systemAuto)}
                    className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${systemAuto ? 'bg-blue-100 text-blue-700 border border-blue-200' : 'bg-nature-100 text-nature-700 border border-nature-200'}`}
                >
                    <Settings2 className="w-4 h-4" />
                    {systemAuto ? 'Auto Mode Active' : 'Manual Mode Active'}
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Pump Status */}
                <div className="bg-nature-900 text-white p-6 rounded-2xl shadow-lg lg:col-span-1 relative overflow-hidden">
                    <div className="absolute right-0 bottom-0 w-32 h-32 bg-blue-500/20 rounded-tl-full blur-2xl"></div>
                    <div className="flex items-center justify-between mb-8 relative z-10">
                        <div className="flex items-center gap-3">
                            <div className="p-3 bg-blue-500/20 rounded-xl text-blue-400">
                                <Power className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">Main Pump</h3>
                                <p className="text-nature-400 text-sm">Status: Normal</p>
                            </div>
                        </div>
                        <div className={`px-3 py-1 rounded-full text-xs font-bold ${valves.some(v => v.status === 'open') ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' : 'bg-nature-800 text-nature-400 border border-nature-700'}`}>
                            {valves.some(v => v.status === 'open') ? 'RUNNING' : 'STANDBY'}
                        </div>
                    </div>

                    <div className="space-y-4 relative z-10">
                        <div>
                            <div className="flex justify-between text-sm mb-1">
                                <span className="text-nature-400">Flow Rate</span>
                                <span className="font-bold">45 L/min</span>
                            </div>
                            <div className="w-full bg-nature-800 rounded-full h-2">
                                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '60%' }}></div>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between text-sm mb-1">
                                <span className="text-nature-400">Pressure</span>
                                <span className="font-bold">2.4 Bar</span>
                            </div>
                            <div className="w-full bg-nature-800 rounded-full h-2">
                                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '80%' }}></div>
                            </div>
                        </div>
                        <div className="pt-4 mt-4 border-t border-nature-800">
                            <p className="text-sm text-nature-400 flex items-center gap-2">
                                <Clock className="w-4 h-4" /> Next auto cycle: 18:00
                            </p>
                        </div>
                    </div>
                </div>

                {/* Valve Controls */}
                <div className="bg-white p-6 rounded-2xl border border-nature-200 shadow-sm lg:col-span-2">
                    <h3 className="text-lg font-bold text-nature-900 mb-6">Zone Valves</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {valves.map(valve => (
                            <div key={valve.id} className={`p-4 rounded-xl border transition-all ${valve.status === 'open' ? 'border-blue-300 bg-blue-50' : 'border-nature-200 bg-white hover:bg-nature-50'}`}>
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h4 className="font-bold text-nature-900">{valve.name}</h4>
                                        <p className="text-sm text-nature-500 mt-1">Moisture: <span className={valve.moisture < '30%' ? 'text-orange-500 font-bold' : 'text-nature-700'}>{valve.moisture}</span></p>
                                    </div>
                                    <button
                                        onClick={() => toggleValve(valve.id)}
                                        disabled={systemAuto}
                                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${valve.status === 'open' ? 'bg-blue-600' : 'bg-nature-300'} ${systemAuto ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                                    >
                                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${valve.status === 'open' ? 'translate-x-6' : 'translate-x-1'}`} />
                                    </button>
                                </div>
                                {valve.status === 'open' && (
                                    <div className="flex items-center gap-2 text-xs font-bold text-blue-700 bg-blue-100/50 p-2 rounded-lg">
                                        <Droplets className="w-3.5 h-3.5" /> Watering in progress...
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {systemAuto && (
                        <div className="mt-6 p-4 bg-orange-50 text-orange-800 rounded-xl text-sm flex items-start gap-3 border border-orange-100">
                            <AlertCircle className="w-5 h-5 shrink-0" />
                            <p>Manual valve control is disabled while Auto Mode is active. Switch to Manual Mode to override AI schedules.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
