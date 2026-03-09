import React from 'react';
import { User, Bell, Shield, Smartphone } from 'lucide-react';

export default function Settings() {
    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
            <div>
                <h1 className="text-2xl font-bold text-nature-900 tracking-tight">Farm Profile & Settings</h1>
                <p className="text-nature-500 mt-1">Manage your account, devices, and notification preferences.</p>
            </div>

            <div className="bg-white rounded-2xl border border-nature-200 shadow-sm overflow-hidden">
                <div className="flex border-b border-nature-200">
                    <button className="flex-1 py-4 text-sm font-bold border-b-2 border-earth-500 text-earth-600">Profile Details</button>
                    <button className="flex-1 py-4 text-sm font-medium text-nature-500 hover:text-nature-800 transition-colors">Notifications</button>
                    <button className="flex-1 py-4 text-sm font-medium text-nature-500 hover:text-nature-800 transition-colors">IoT Devices</button>
                </div>

                <div className="p-6 md:p-8">
                    <div className="flex items-center gap-6 mb-8 pb-8 border-b border-nature-100">
                        <div className="w-20 h-20 rounded-full bg-nature-100 flex items-center justify-center text-nature-400 border border-nature-200">
                            <User className="w-10 h-10" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-nature-900">Rajesh Kumar</h3>
                            <p className="text-nature-500 text-sm mb-2">rajesh.kumar@example.com</p>
                            <button className="text-sm border border-nature-300 px-3 py-1.5 rounded-lg hover:bg-nature-50 transition-colors font-medium">Change Avatar</button>
                        </div>
                    </div>

                    <form className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-nature-700 mb-2">Farm Name</label>
                                <input type="text" defaultValue="Green Acres Farm" className="w-full border border-nature-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-earth-500 focus:outline-none" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-nature-700 mb-2">Location</label>
                                <input type="text" defaultValue="Punjab, India" className="w-full border border-nature-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-earth-500 focus:outline-none" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-nature-700 mb-2">Total Area (Acres)</label>
                                <input type="number" defaultValue="45" className="w-full border border-nature-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-earth-500 focus:outline-none" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-nature-700 mb-2">Primary Crop</label>
                                <select className="w-full border border-nature-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-earth-500 focus:outline-none bg-white">
                                    <option>Wheat</option>
                                    <option>Rice</option>
                                    <option>Mustard</option>
                                </select>
                            </div>
                        </div>
                        <div className="flex justify-end pt-4">
                            <button type="button" className="bg-earth-500 text-white font-bold px-6 py-2.5 rounded-lg hover:bg-earth-600 transition-colors shadow-sm">
                                Save Changes
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
