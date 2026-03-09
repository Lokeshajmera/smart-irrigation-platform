import React, { useState, useRef, useEffect } from 'react';
import { Bell, User, Menu, Settings, LogOut, Map, AlertTriangle, Droplets, ThermometerSun } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Navbar({ setIsMobileMenuOpen }) {
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const [showNotifications, setShowNotifications] = useState(false);
    const menuRef = useRef(null);
    const notifRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setShowProfileMenu(false);
            }
            if (notifRef.current && !notifRef.current.contains(event.target)) {
                setShowNotifications(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);
    return (
        <header className="bg-white/80 backdrop-blur-md border-b border-nature-200 h-20 flex items-center justify-between px-6 lg:px-8 shrink-0 relative z-40">
            <div className="flex items-center gap-4 lg:hidden">
                <button
                    onClick={() => setIsMobileMenuOpen?.(prev => !prev)}
                    className="text-nature-600 hover:text-nature-900 transition-colors cursor-pointer p-1"
                >
                    <Menu className="w-6 h-6" />
                </button>
                <div className="font-bold text-lg text-nature-800 flex items-center gap-2 tracking-tight">
                    Smart<span className="text-earth-500 font-light">FarmX</span>
                </div>
            </div>

            <div className="hidden lg:flex flex-1 items-center">
                <h1 className="text-xl text-nature-600 tracking-wide">
                    AI Precision Agriculture <span className="font-bold text-nature-900">Dashboard</span>
                </h1>
            </div>

            <div className="flex items-center gap-3">
                <Link to="/app/alerts" className="relative flex items-center gap-2 bg-red-50 text-red-600 px-3 py-1.5 rounded-lg border border-red-200 hover:bg-red-100 transition-colors shadow-sm cursor-pointer group" title="Active Alerts">
                    <AlertTriangle className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    <span className="font-bold text-sm">Alerts</span>
                    <span className="absolute -top-1 -right-1 flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500 border border-white"></span>
                    </span>
                </Link>

                <div className="relative" ref={notifRef}>
                    <button
                        onClick={() => setShowNotifications(!showNotifications)}
                        className="relative p-2 text-nature-600 hover:bg-nature-50 rounded-full transition-colors cursor-pointer"
                    >
                        <Bell className="w-5 h-5" />
                        <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-earth-500 rounded-full border border-white"></span>
                    </button>

                    {showNotifications && (
                        <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-nature-200 py-2 z-50 animate-in fade-in slide-in-from-top-2">
                            <div className="px-4 py-3 border-b border-nature-100 flex justify-between items-center bg-nature-50 rounded-t-xl">
                                <span className="font-bold text-nature-900">Notifications</span>
                                <span className="text-xs bg-earth-100 text-earth-700 px-2 py-0.5 rounded-full font-medium">3 New</span>
                            </div>
                            <div className="max-h-80 overflow-y-auto">
                                <div className="px-4 py-3 hover:bg-nature-50 hover:cursor-pointer border-b border-nature-100 flex gap-3 transition-colors">
                                    <div className="shrink-0 p-2 bg-orange-100 text-orange-600 rounded-lg h-fit"><AlertTriangle className="w-4 h-4" /></div>
                                    <div>
                                        <p className="text-sm font-medium text-nature-900">Low Moisture Alert</p>
                                        <p className="text-xs text-nature-500 mt-0.5">Zone B sensor detecting 18% moisture. Irrigation required.</p>
                                        <p className="text-xs text-earth-600 mt-1 font-medium">Just now</p>
                                    </div>
                                </div>
                                <div className="px-4 py-3 hover:bg-nature-50 hover:cursor-pointer border-b border-nature-100 flex gap-3 transition-colors">
                                    <div className="shrink-0 p-2 bg-blue-100 text-blue-600 rounded-lg h-fit"><Droplets className="w-4 h-4" /></div>
                                    <div>
                                        <p className="text-sm font-medium text-nature-900">Irrigation Sequence Completed</p>
                                        <p className="text-xs text-nature-500 mt-0.5">Automated drip-line sequence finished in Zone A (45 mins).</p>
                                        <p className="text-xs text-nature-400 mt-1">2 hours ago</p>
                                    </div>
                                </div>
                                <div className="px-4 py-3 hover:bg-nature-50 hover:cursor-pointer flex gap-3 transition-colors">
                                    <div className="shrink-0 p-2 bg-earth-100 text-earth-600 rounded-lg h-fit"><ThermometerSun className="w-4 h-4" /></div>
                                    <div>
                                        <p className="text-sm font-medium text-nature-900">Heat Stress Warning</p>
                                        <p className="text-xs text-nature-500 mt-0.5">Predicted high temperatures tomorrow (38°C). Pre-water advised.</p>
                                        <p className="text-xs text-nature-400 mt-1">5 hours ago</p>
                                    </div>
                                </div>
                            </div>
                            <div className="px-4 py-2 border-t border-nature-100 text-center">
                                <Link to="/app/alerts" className="text-sm text-earth-600 font-bold hover:text-earth-700 transition-colors">
                                    View all alerts
                                </Link>
                            </div>
                        </div>
                    )}
                </div>

                <div className="relative ml-2" ref={menuRef}>
                    <button
                        onClick={() => setShowProfileMenu(!showProfileMenu)}
                        className="flex items-center gap-3 pl-4 border-l border-nature-200 hover:bg-nature-50 rounded-xl py-1.5 pr-2 transition-colors cursor-pointer"
                    >
                        <div className="hidden md:block text-right">
                            <p className="text-sm font-medium text-nature-900">Vaishnavi Stringer</p>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-nature-100 overflow-hidden border border-nature-200 flex items-center justify-center text-nature-500">
                            <img src="https://i.pravatar.cc/150?u=a042581f4e29026024d" alt="Profile" className="w-full h-full object-cover" />
                        </div>
                        <Settings className="w-4 h-4 text-nature-400 ml-1 hidden lg:block" />
                    </button>

                    {showProfileMenu && (
                        <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-nature-200 py-2 z-50 animate-in fade-in slide-in-from-top-2">
                            <div className="px-4 py-3 border-b border-nature-100 md:hidden">
                                <p className="text-sm font-medium text-nature-900">Rajesh Kumar</p>
                                <p className="text-xs text-nature-500 truncate">rajesh.kumar@gmail.com</p>
                            </div>
                            <div className="py-1">
                                <Link to="/app/settings" className="flex items-center gap-2 px-4 py-2 text-sm text-nature-700 hover:bg-nature-50 hover:text-earth-600">
                                    <User className="w-4 h-4" /> My Profile
                                </Link>
                                <Link to="/app/settings" className="flex items-center gap-2 px-4 py-2 text-sm text-nature-700 hover:bg-nature-50 hover:text-earth-600">
                                    <Map className="w-4 h-4" /> Manage Farms
                                </Link>
                                <Link to="/app/settings" className="flex items-center gap-2 px-4 py-2 text-sm text-nature-700 hover:bg-nature-50 hover:text-earth-600">
                                    <Settings className="w-4 h-4" /> Settings
                                </Link>
                            </div>
                            <div className="border-t border-nature-100 py-1">
                                <Link to="/login" className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                                    <LogOut className="w-4 h-4" /> Sign out
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
