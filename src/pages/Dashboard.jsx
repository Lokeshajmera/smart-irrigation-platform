import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
    CloudSun, Droplets, MapPin, AlertTriangle, Bug, Navigation,
    ChevronDown, Wind, Map as MapIcon, Plane, ThermometerSun, Leaf, Info,
    CheckCircle2, AlertCircle, ArrowRight, ChevronRight, ShieldAlert, CloudRain, Settings
} from 'lucide-react';

const CircularProgress = ({ value, label, subLabel, color, size = 120, strokeWidth = 8, bgColor = '#e1efe6' }) => {
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const offset = circumference - (value / 100) * circumference;

    return (
        <div className="flex flex-col items-center justify-center relative" style={{ width: size, height: size }}>
            <svg width={size} height={size} className="transform -rotate-90">
                <circle
                    cx={size / 2} cy={size / 2} r={radius}
                    stroke={bgColor} strokeWidth={strokeWidth} fill="none"
                />
                <circle
                    cx={size / 2} cy={size / 2} r={radius}
                    stroke={color} strokeWidth={strokeWidth} fill="none"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-out"
                />
            </svg>
            <div className="absolute flex flex-col items-center justify-center text-center">
                <span className="text-xl font-bold text-nature-900">{value}%</span>
                {label && <span className="text-[10px] text-nature-500 uppercase tracking-wider mt-1">{label}</span>}
                {subLabel && <span className="text-[10px] text-nature-400">{subLabel}</span>}
            </div>
        </div>
    );
};

export default function Dashboard() {
    // Simulated live data
    const [liveData, setLiveData] = useState({
        temp: 26.0,
        moisture: 31,
        irrigationUsage: 78,
        humidity: 68,
        wind: 11.1,
        soilTemp: 23,
        ph: 6.2
    });

    useEffect(() => {
        const interval = setInterval(() => {
            setLiveData(prev => ({
                temp: +(prev.temp + (Math.random() > 0.5 ? 0.1 : -0.1)).toFixed(1),
                moisture: Math.max(20, Math.min(45, prev.moisture + (Math.floor(Math.random() * 3) - 1))),
                irrigationUsage: Math.max(60, Math.min(95, prev.irrigationUsage + (Math.floor(Math.random() * 3) - 1))),
                humidity: Math.max(50, Math.min(80, prev.humidity + (Math.floor(Math.random() * 3) - 1))),
                wind: +(Math.max(5, Math.min(20, prev.wind + (Math.random() > 0.5 ? 0.3 : -0.3)))).toFixed(1),
                soilTemp: prev.soilTemp + (Math.random() > 0.8 ? (Math.random() > 0.5 ? 1 : -1) : 0),
                ph: +(prev.ph + (Math.random() > 0.8 ? (Math.random() > 0.5 ? 0.1 : -0.1) : 0)).toFixed(1)
            }));
        }, 3500);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="min-h-screen bg-transparent text-nature-700 font-sans p-2">

            {/* Top Toolbar */}
            <div className="flex flex-col xl:flex-row items-center justify-between gap-4 mb-6 bg-white/60 backdrop-blur-md p-3 rounded-2xl border border-nature-200 shadow-sm">
                <div className="flex flex-wrap items-center gap-4 xl:gap-6 w-full xl:w-auto overflow-hidden">
                    <div className="flex items-center gap-2 whitespace-nowrap">
                        <CloudSun className="w-5 h-5 text-orange-400" />
                        <span className="text-nature-700 font-medium">Sunny Day</span>
                        <span className="text-nature-900 font-bold text-lg ml-2 border-r border-nature-300 pr-4 transition-all">{liveData.temp}°C</span>
                    </div>
                    <div className="flex items-center gap-2 whitespace-nowrap border-r border-nature-300 pr-4">
                        <Droplets className="w-4 h-4 text-blue-500" />
                        <span className="text-nature-700 transition-all">{liveData.humidity}%</span>
                    </div>
                    <div className="flex items-center gap-2 whitespace-nowrap border-r xl:border-none border-nature-300 pr-4 xl:pr-0">
                        <Wind className="w-4 h-4 text-nature-500" />
                        <span className="text-nature-700 transition-all">{liveData.wind} km/h</span>
                    </div>
                    <div className="flex items-center gap-2 whitespace-nowrap hidden sm:flex">
                        <CloudRain className="w-4 h-4 text-blue-400" />
                        <span className="text-nature-700">1.2 mm</span>
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full xl:w-auto justify-start xl:justify-end">
                    <Link to="/app/insights" className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border border-nature-200 whitespace-nowrap hover:bg-nature-50 cursor-pointer transition shadow-sm">
                        <Plane className="w-4 h-4 text-nature-500" />
                        <span className="text-xs text-nature-600 font-medium">1-1 recert fleet app</span>
                    </Link>
                    <Link to="/app/map" className="p-2 bg-white rounded-lg border border-nature-200 hover:bg-nature-50 cursor-pointer transition shadow-sm">
                        <MapPin className="w-5 h-5 text-nature-500 hover:text-earth-500" />
                    </Link>
                    <Link to="/app/map" className="p-2 bg-white rounded-lg border border-nature-200 hover:bg-nature-50 cursor-pointer transition shadow-sm">
                        <Navigation className="w-5 h-5 text-nature-500 hover:text-earth-500" />
                    </Link>
                    <button onClick={() => alert('Custom filter options would open here.')} className="flex items-center gap-2 bg-earth-50 text-earth-600 font-bold px-4 py-1.5 rounded-lg border border-earth-200 hover:bg-earth-100 transition whitespace-nowrap cursor-pointer shadow-sm">
                        CUSTOM <ChevronDown className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* Main Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">

                {/* COLUMN 1 (Left) */}
                <div className="md:col-span-12 lg:col-span-4 flex flex-col gap-4">

                    {/* Grivaura Farm Info */}
                    <div className="bg-white/80 backdrop-blur-md rounded-2xl p-5 border border-nature-200 shadow-md hover:shadow-lg transition relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-earth-100 rounded-bl-full blur-2xl opacity-50"></div>
                        <div className="flex justify-between items-start mb-4 relative z-10">
                            <div>
                                <h2 className="text-xl font-bold text-nature-900 flex items-center gap-2">
                                    <Leaf className="w-5 h-5 text-green-500" /> Grivaura Farm
                                </h2>
                                <p className="text-xs text-nature-500 mt-1 flex items-center gap-1">
                                    <MapPin className="w-3 h-3" /> Kamaay, Queensland
                                </p>
                            </div>
                            <div className="bg-nature-50 p-2 rounded-lg border border-nature-100 flex items-center gap-2">
                                <CloudSun className="w-5 h-5 text-orange-400" />
                                <span className="text-nature-900 font-bold transition-all">{liveData.temp}°C</span>
                            </div>
                        </div>

                        <div className="mt-6 border-t border-nature-100 pt-4">
                            <div className="flex justify-between items-center mb-2">
                                <div className="flex items-center gap-2">
                                    <Droplets className="w-4 h-4 text-blue-500" />
                                    <span className="text-sm font-medium text-nature-700">Irrigation</span>
                                </div>
                                <span className="text-xl font-bold text-nature-900 transition-all">{liveData.irrigationUsage}%</span>
                            </div>
                            <div className="w-full bg-nature-100 rounded-full h-2 mb-2 overflow-hidden">
                                <div className="bg-gradient-to-r from-earth-400 to-earth-500 h-2 rounded-full transition-all duration-1000" style={{ width: `${liveData.irrigationUsage}%` }}></div>
                            </div>
                            <div className="flex justify-between text-xs text-nature-500">
                                <span>1200 L used</span>
                                <span className="text-green-600 flex items-center gap-1"><ArrowRight className="w-3 h-3 transform -rotate-45" /> 10 mL</span>
                                <span>Root cost</span>
                            </div>
                        </div>

                        <Link to="/app/map" className="absolute inset-0 z-20" aria-label="Go to Map"></Link>

                        <div className="mt-4 bg-nature-50 rounded-xl p-3 border border-nature-100 flex justify-between items-center relative z-30 pointer-events-none">
                            <div className="flex items-center gap-2">
                                <ThermometerSun className="w-4 h-4 text-orange-500" />
                                <span className="text-sm font-medium text-nature-700">Soil Moisture</span>
                            </div>
                            <div className="text-right">
                                <span className="text-lg font-bold text-nature-900 transition-all">{liveData.moisture}%</span>
                                <p className="text-[10px] text-green-600 flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Moderate</p>
                            </div>
                        </div>
                    </div>

                    {/* Soil Condition */}
                    <div className="bg-white/80 backdrop-blur-md rounded-2xl p-5 border border-nature-200 shadow-sm relative flex flex-col items-center">
                        <div className="flex justify-between items-center mb-6 w-full">
                            <h3 className="text-base font-bold text-nature-900 flex items-center gap-2 flex-wrap">
                                Soil Condition
                            </h3>
                            <button className="text-nature-400 hover:text-nature-600 cursor-pointer p-1"><Info className="w-4 h-4" /></button>
                        </div>

                        <div className="flex justify-around items-center w-full gap-2">
                            <CircularProgress value={liveData.moisture} label="Soil Moisture" subLabel="Moderate" color="#3b82f6" bgColor="#e1efe6" size={85} strokeWidth={6} />
                            <CircularProgress value={liveData.soilTemp} label="Soil Temp" subLabel="Normal" color="#f59e0b" bgColor="#e1efe6" size={85} strokeWidth={6} />
                            <div className="flex flex-col items-center justify-center relative" style={{ width: 85, height: 85 }}>
                                <svg width="90" height="90" className="transform -rotate-90">
                                    <circle cx="45" cy="45" r="42" stroke="#e1efe6" strokeWidth="6" fill="none" />
                                    <circle cx="45" cy="45" r="42" stroke="#22c55e" strokeWidth="6" fill="none" strokeDasharray="263.8" strokeDashoffset="100" strokeLinecap="round" className="transition-all duration-1000" />
                                </svg>
                                <div className="absolute flex flex-col items-center justify-center text-center">
                                    <span className="text-lg font-bold text-nature-900 transition-all">{liveData.ph}</span>
                                    <span className="text-[9px] text-nature-500 uppercase tracking-wider mt-1">pH Level</span>
                                    <span className="text-[9px] text-green-600">Optimal</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Alerts Widget */}
                    <Link to="/app/alerts" className="bg-white/80 backdrop-blur-md rounded-2xl border border-nature-200 shadow-md hover:shadow-lg transition flex flex-col group cursor-pointer overflow-hidden max-h-[260px]">
                        <div className="px-5 py-4 border-b border-nature-100 flex justify-between items-center group-hover:bg-nature-50/50 rounded-t-2xl transition">
                            <h3 className="text-base font-bold text-nature-900 flex items-center gap-2">
                                <AlertCircle className="w-4 h-4 text-red-500" /> Alerts
                            </h3>
                            <ChevronRight className="w-4 h-4 text-nature-400 group-hover:text-nature-700 group-hover:translate-x-1 transition-transform" />
                        </div>
                        <div className="p-3 space-y-2 max-h-[220px] overflow-y-auto custom-scrollbar">
                            <div className="bg-red-50/50 border border-red-100 rounded-xl p-3 flex gap-3 hover:bg-red-50 transition">
                                <div className="mt-0.5 shrink-0 w-8 h-8 rounded-full bg-red-100 flex items-center justify-center border border-red-200">
                                    <AlertTriangle className="w-4 h-4 text-red-500" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-start">
                                        <h4 className="text-sm font-semibold text-nature-900">Soil Moisture Low</h4>
                                        <span className="text-[10px] text-nature-500">Apr 30, 2024</span>
                                    </div>
                                    <p className="text-[11px] text-nature-600 leading-tight mt-1">Zena A requires irrigation for next 2 days.</p>
                                </div>
                            </div>
                            <div className="bg-orange-50/50 border border-orange-100 rounded-xl p-3 flex gap-3 hover:bg-orange-50 transition">
                                <div className="mt-0.5 shrink-0 w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center border border-orange-200">
                                    <Bug className="w-4 h-4 text-orange-500" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-start">
                                        <h4 className="text-sm font-semibold text-nature-900">Pesticide App Needed</h4>
                                        <span className="text-[10px] text-nature-500">Apr 30, 2024</span>
                                    </div>
                                    <p className="text-[11px] text-nature-600 leading-tight mt-1">High pest probability detected in Zone C.</p>
                                </div>
                            </div>
                            <div className="bg-green-50/50 border border-green-100 rounded-xl p-3 flex gap-3 hover:bg-green-50 transition">
                                <div className="mt-0.5 shrink-0 w-8 h-8 rounded-full bg-green-100 flex items-center justify-center border border-green-200">
                                    <ShieldAlert className="w-4 h-4 text-green-600" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-start">
                                        <h4 className="text-sm font-semibold text-nature-900">Disease in Crop Area</h4>
                                        <span className="text-[10px] text-nature-500">Apr 28, 2024</span>
                                    </div>
                                    <p className="text-[11px] text-nature-600 leading-tight mt-1">Zone B shows early signs of fungal infection.</p>
                                </div>
                            </div>
                        </div>
                    </Link>

                </div>

                {/* COLUMN 2 (Center) */}
                <div className="md:col-span-12 lg:col-span-5 flex flex-col gap-4">

                    {/* Crop Health Map Image Card */}
                    <Link to="/app/map" className="bg-white/80 backdrop-blur-md rounded-2xl border border-nature-200 p-4 relative flex flex-col group shadow-md hover:shadow-lg transition cursor-pointer">
                        <div className="flex justify-between items-center mb-3">
                            <h3 className="text-lg font-bold text-nature-900 group-hover:text-earth-600 transition-colors">Crop Health Map</h3>
                            <div className="text-[10px] font-semibold tracking-wider uppercase flex items-center gap-1 text-green-700 bg-green-100 px-2 py-1 rounded-full border border-green-200">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span> Very Healthy
                            </div>
                        </div>

                        {/* Tab Headers */}
                        <div className="absolute top-4 right-4 flex gap-2 z-10 bg-white/90 backdrop-blur-md p-1.5 rounded-xl shadow-md border border-nature-200">
                            <button className="px-3 py-1.5 text-xs font-semibold text-nature-600 hover:text-nature-900 transition rounded-lg hover:bg-nature-50">3D</button>
                            <button className="px-3 py-1.5 text-xs font-semibold bg-earth-500 text-white rounded-lg border border-earth-600 shadow-sm leading-none flex items-center">30 Apr</button>
                            <button className="px-3 py-1.5 text-xs font-semibold text-nature-600 hover:text-nature-900 transition rounded-lg hover:bg-nature-50">1 May</button>
                            <button className="px-3 py-1.5 text-xs font-semibold text-nature-600 hover:text-nature-900 transition rounded-lg hover:bg-nature-50">2 May</button>
                        </div>

                        <div className="w-full h-52 rounded-xl overflow-hidden relative border border-nature-200">
                            <img src="/images/crop-health.png" alt="Crop Health Map" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                            {/* Overlay Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-nature-900/10 to-transparent"></div>
                        </div>
                    </Link>

                    {/* Automated Drone Mission */}
                    <Link to="/app/insights" className="bg-white/80 backdrop-blur-md rounded-2xl border border-nature-200 p-4 flex items-center justify-between group cursor-pointer hover:bg-nature-50 hover:shadow-md transition shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-xl bg-earth-50 border border-earth-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                                <Plane className="w-5 h-5 text-earth-500 group-hover:text-earth-600" />
                            </div>
                            <div>
                                <h4 className="text-sm font-bold text-nature-900 group-hover:text-earth-600 transition-colors">Automated Drone Mission 09</h4>
                                <p className="text-xs text-nature-500">Today at 11:45 AM</p>
                            </div>
                        </div>
                        <div className="bg-nature-50 rounded-lg py-1.5 px-3 border border-nature-200 flex items-center gap-2 group-hover:bg-white transition-colors">
                            <Plane className="w-3 h-3 text-nature-400 group-hover:text-earth-500" />
                            <span className="text-xs font-bold text-nature-700 group-hover:text-earth-600">18m 20s</span>
                        </div>
                    </Link>

                    {/* NDVI Vegetation Map (Small View) */}
                    <div className="bg-white/80 backdrop-blur-md rounded-2xl border border-nature-200 p-4 shadow-sm flex-1 flex flex-col">
                        <h3 className="text-base font-bold text-nature-900 mb-3 group-hover:text-earth-600 transition-colors">NDVI Vegetation Map</h3>
                        <div className="w-full flex-1 rounded-xl overflow-hidden relative border border-nature-200 min-h-[140px] max-h-[220px]">
                            <img src="/images/ndvi-map.png" alt="NDVI" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                            <div className="absolute inset-x-2 bottom-2 bg-white/90 backdrop-blur-sm border border-nature-200 rounded-lg p-1.5 flex gap-1 justify-center sm:justify-between overflow-x-auto scrollbar-hide flex-wrap pointer-events-none">
                                <button className="px-3 py-1 text-[10px] font-bold bg-earth-500 text-white rounded-md">NDVI</button>
                                <button className="px-3 py-1 text-[10px] font-semibold text-nature-700 hover:text-nature-900 whitespace-nowrap">Topography</button>
                                <button className="px-3 py-1 text-[10px] font-semibold text-nature-700 hover:text-nature-900 whitespace-nowrap">Crop Zones</button>
                            </div>
                        </div>
                    </div>

                    {/* Recommendations */}
                    <Link to="/app/recommendations" className="bg-white/80 backdrop-blur-md rounded-2xl border border-nature-200 shadow-md hover:shadow-lg transition flex flex-col cursor-pointer group">
                        <div className="px-5 py-3 border-b border-nature-100 flex justify-between items-center group-hover:bg-nature-50/50 rounded-t-2xl transition">
                            <h3 className="text-base font-bold text-nature-900 flex items-center gap-2 group-hover:text-earth-600 transition-colors">
                                Recommendations
                            </h3>
                            <ChevronRight className="w-4 h-4 text-nature-400 group-hover:text-nature-700 group-hover:translate-x-1 transition-transform" />
                        </div>
                        <div className="p-3 space-y-2">
                            <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-3 flex gap-3 hover:bg-blue-50 transition cursor-pointer group">
                                <div className="mt-0.5 shrink-0 w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
                                    <Droplets className="w-4 h-4" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-semibold text-nature-900">Optimize Irrigation Cycle</h4>
                                    <p className="text-[11px] text-nature-600 leading-tight mt-1">Interface irrigation duration as per guidelines in Zone A due to incoming rain.</p>
                                </div>
                            </div>
                            <div className="bg-orange-50/50 border border-orange-100 rounded-xl p-3 flex gap-3 hover:bg-orange-50 transition cursor-pointer group">
                                <div className="mt-0.5 shrink-0 w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 group-hover:scale-110 transition-transform">
                                    <AlertTriangle className="w-4 h-4" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-semibold text-nature-900">Apply Fertilizer</h4>
                                    <p className="text-[11px] text-nature-600 leading-tight mt-1">Using NPK fertilizer in Zone B based on soil condition analysis.</p>
                                </div>
                            </div>
                        </div>
                    </Link>
                </div>

                {/* COLUMN 3 (Right) */}
                <div className="md:col-span-12 lg:col-span-3 flex flex-col gap-4">

                    {/* Irrigation Control Widget */}
                    <Link to="/app/irrigation" className="bg-white/80 backdrop-blur-md rounded-2xl border border-nature-200 p-4 sm:p-5 shadow-md hover:shadow-lg transition relative flex flex-col group cursor-pointer w-full mb-4">
                        <div className="flex justify-between items-center mb-4 sm:mb-6">
                            <h3 className="text-lg font-bold text-nature-900 group-hover:text-earth-600 transition-colors">Irrigation Control</h3>
                            <button className="text-nature-400 hover:text-earth-500 p-1"><Settings className="w-4 h-4" /></button>
                        </div>

                        <div className="flex justify-center mb-4 sm:mb-6 relative items-center py-4">
                            {/* Outer decorative ring */}
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                <div className="w-[140px] h-[140px] rounded-full border border-nature-100"></div>
                            </div>
                            <CircularProgress value={liveData.moisture} color="#c38d4e" bgColor="#e1efe6" size={120} strokeWidth={8} />

                            <div className="absolute right-0 sm:right-0 top-0 bg-white/95 backdrop-blur-md border border-nature-200 shadow-md p-2 rounded-xl text-right z-10 hidden sm:block">
                                <span className="text-[10px] text-nature-500 uppercase tracking-wider block">Next irrigation</span>
                                <span className="text-xs font-bold text-nature-900 flex items-center gap-1 justify-end"><Droplets className="w-3 h-3 text-blue-500" /> 3 hours</span>
                            </div>
                            <div className="absolute right-0 sm:right-0 bottom-0 bg-white/95 backdrop-blur-md border border-nature-200 shadow-md p-2 rounded-xl text-right z-10 hidden sm:block">
                                <span className="text-[10px] text-nature-500 uppercase tracking-wider block">Available</span>
                                <span className="text-xs font-bold text-nature-900 flex items-center gap-1 justify-end text-green-600"><Wind className="w-3 h-3" /> 600 L/hr</span>
                            </div>
                        </div>

                        <div className="space-y-2 mt-auto">
                            <div className="flex justify-between items-center text-sm border-b border-nature-100 pb-2">
                                <span className="text-nature-500">Soil Moisture</span>
                                <span className="text-nature-900 font-semibold flex items-center gap-2">
                                    <Leaf className="w-4 h-4 text-green-500" /> 108 %
                                    <div className="w-16 h-2 bg-nature-100 rounded-full overflow-hidden ml-2">
                                        <div className="bg-earth-500 h-full w-[31%]"></div>
                                    </div>
                                </span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-nature-500">Valves Open</span>
                                <span className="text-nature-900 font-bold">600 L/hr</span>
                            </div>
                        </div>

                        <div className="w-full mt-6 bg-earth-500 group-hover:bg-earth-600 text-white font-bold py-3 rounded-xl shadow-[0_4px_10px_rgba(195,141,78,0.3)] transition-all uppercase tracking-wider text-sm flex items-center justify-center gap-2 relative z-30 pointer-events-none">
                            CONTROL PANEL
                        </div>
                    </Link>

                    {/* Detailed NDVI Map */}
                    <Link to="/app/insights" className="bg-white/80 backdrop-blur-md rounded-2xl border border-nature-200 p-4 shadow-md hover:shadow-lg transition flex w-full flex-col min-h-[260px] cursor-pointer group">
                        <h3 className="text-base font-bold text-nature-900 mb-3 group-hover:text-earth-600 transition-colors">NDVI Vegetation Map</h3>
                        <div className="w-full rounded-xl overflow-hidden relative border border-nature-200 mb-3 flex-1 min-h-[140px]">
                            <img src="/images/ndvi-map.png" alt="NDVI Detailed" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                        </div>

                        <div className="flex items-center gap-2 mb-3">
                            <span className="text-xs text-nature-500 font-medium w-8">1-0</span>
                            <div className="flex-1 h-3 rounded-full flex overflow-hidden border border-nature-200">
                                <div className="bg-red-500 w-[12.2%] relative group">
                                    <span className="opacity-0 group-hover:opacity-100 absolute -top-6 left-1/2 -translate-x-1/2 bg-nature-800 text-[10px] px-2 py-1 rounded text-white transition">12.2%</span>
                                </div>
                                <div className="bg-orange-500 w-[60%] flex items-center justify-center text-[9px] font-bold text-orange-50">60%</div>
                                <div className="bg-yellow-400 w-[9%] flex items-center justify-center text-[9px] font-bold text-yellow-900">9%</div>
                                <div className="bg-green-500 flex-1"></div>
                            </div>
                            <span className="text-xs text-nature-500 font-medium">10-D</span>
                        </div>

                        <div className="flex justify-between items-center sm:grid sm:grid-cols-3 gap-2 mt-auto">
                            <button className="flex-1 sm:flex-none bg-green-50 text-green-700 text-[10px] sm:text-xs font-bold py-2 px-1 rounded-lg border border-green-200 hover:bg-green-100 transition flex items-center justify-center gap-1 mt-0 relative z-30 cursor-pointer pointer-events-auto shadow-sm">
                                <span className="w-2 h-2 rounded-sm bg-green-500 inline-block shrink-0"></span> HEPS
                            </button>
                            <button className="flex-1 sm:flex-none bg-nature-50 text-nature-700 text-[10px] sm:text-xs font-bold py-2 px-1 rounded-lg border border-nature-200 hover:bg-nature-100 transition relative z-30 cursor-pointer pointer-events-auto shadow-sm">
                                Chronology
                            </button>
                            <button className="flex-1 sm:flex-none bg-nature-50 text-nature-700 text-[10px] sm:text-xs font-bold py-2 px-1 rounded-lg border border-nature-200 hover:bg-nature-100 transition relative z-30 cursor-pointer pointer-events-auto shadow-sm">
                                Crop Zones
                            </button>
                        </div>
                    </Link>

                </div>

            </div>
        </div >
    );
}
