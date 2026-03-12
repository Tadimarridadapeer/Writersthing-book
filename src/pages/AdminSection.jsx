import React, { useState } from 'react';
import { Settings, PlusCircle, Users, Activity, FileText } from 'lucide-react';

const AdminSection = () => {
    const [activeTab, setActiveTab] = useState('dashboard');

    return (
        <div className="page-container">
            <div className="bg-slate-900 text-white rounded-xl p-6 shadow-lg mb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold flex items-center gap-2"><Settings /> Admin Console</h1>
                    <p className="opacity-80">Manage WritersThing activities, prompts, and users.</p>
                </div>
                <div className="bg-slate-800 px-4 py-2 rounded border border-slate-700">
                    <span className="text-sm opacity-70 block">Logged in as</span>
                    <span className="font-bold">Super Admin</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {/* Sidebar Nav */}
                <div className="md:col-span-1 flex flex-col gap-2">
                    <button
                        onClick={() => setActiveTab('dashboard')}
                        className={`p-3 rounded-lg text-left font-medium transition flex items-center gap-2 ${activeTab === 'dashboard' ? 'bg-primary text-white' : 'bg-white hover:bg-slate-50 text-slate-700 border'}`}
                    >
                        <Activity size={18} /> Overview
                    </button>
                    <button
                        onClick={() => setActiveTab('activities')}
                        className={`p-3 rounded-lg text-left font-medium transition flex items-center gap-2 ${activeTab === 'activities' ? 'bg-primary text-white' : 'bg-white hover:bg-slate-50 text-slate-700 border'}`}
                    >
                        <FileText size={18} /> Manage Activities
                    </button>
                    <button
                        onClick={() => setActiveTab('students')}
                        className={`p-3 rounded-lg text-left font-medium transition flex items-center gap-2 ${activeTab === 'students' ? 'bg-primary text-white' : 'bg-white hover:bg-slate-50 text-slate-700 border'}`}
                    >
                        <Users size={18} /> Student Projects
                    </button>
                </div>

                {/* Content Area */}
                <div className="md:col-span-3 card min-h-[400px]">
                    {activeTab === 'dashboard' && (
                        <div>
                            <h2 className="text-xl font-bold mb-4 border-b pb-2">Platform Overview</h2>
                            <div className="grid grid-cols-3 gap-4 mb-6">
                                <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-100">
                                    <h4 className="text-indigo-800 text-sm font-bold uppercase">Active Students</h4>
                                    <p className="text-3xl font-black text-indigo-600 mt-1">1,204</p>
                                </div>
                                <div className="bg-purple-50 p-4 rounded-lg border border-purple-100">
                                    <h4 className="text-purple-800 text-sm font-bold uppercase">Prompts Tested</h4>
                                    <p className="text-3xl font-black text-purple-600 mt-1">8,439</p>
                                </div>
                                <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-100">
                                    <h4 className="text-emerald-800 text-sm font-bold uppercase">Projects Shared</h4>
                                    <p className="text-3xl font-black text-emerald-600 mt-1">142</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'activities' && (
                        <div>
                            <div className="flex justify-between items-center mb-4 border-b pb-2">
                                <h2 className="text-xl font-bold">Manage Activities & Prompts</h2>
                                <button className="btn-primary py-2 px-3 text-sm flex items-center gap-1">
                                    <PlusCircle size={16} /> Add New Lesson
                                </button>
                            </div>

                            <div className="space-y-3">
                                <div className="p-3 border rounded flex justify-between items-center bg-slate-50 hover:bg-slate-100 transition cursor-pointer">
                                    <div>
                                        <h4 className="font-bold text-slate-800">Math AI Practice</h4>
                                        <p className="text-sm text-slate-500">Route: /math-ai | 2 Example Prompts</p>
                                    </div>
                                    <button className="text-slate-400 hover:text-primary transition">Edit</button>
                                </div>
                                <div className="p-3 border rounded flex justify-between items-center bg-slate-50 hover:bg-slate-100 transition cursor-pointer">
                                    <div>
                                        <h4 className="font-bold text-slate-800">Science AI Practice</h4>
                                        <p className="text-sm text-slate-500">Route: /science-ai | 3 Example Prompts</p>
                                    </div>
                                    <button className="text-slate-400 hover:text-primary transition">Edit</button>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'students' && (
                        <div>
                            <div className="flex justify-between items-center mb-4 border-b pb-2">
                                <h2 className="text-xl font-bold">Student Showcase Uploads</h2>
                                <button className="btn-primary py-2 px-3 text-sm flex items-center gap-1">
                                    <PlusCircle size={16} /> Upload Example
                                </button>
                            </div>
                            <p className="text-slate-600 mb-4">Approve or reject student web app links for the home page showcase.</p>

                            <div className="border rounded-lg overflow-hidden">
                                <table className="w-full text-left bg-white">
                                    <thead className="bg-slate-50 border-b">
                                        <tr>
                                            <th className="p-3 font-medium text-slate-600">Project Name</th>
                                            <th className="p-3 font-medium text-slate-600">Student</th>
                                            <th className="p-3 font-medium text-slate-600">Status</th>
                                            <th className="p-3 font-medium text-slate-600">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y">
                                        <tr>
                                            <td className="p-3 text-primary font-medium cursor-pointer">Quiz Generator App</td>
                                            <td className="p-3">Sarah J.</td>
                                            <td className="p-3"><span className="bg-amber-100 text-amber-800 text-xs px-2 py-1 rounded-full font-bold">Pending</span></td>
                                            <td className="p-3 flex gap-2">
                                                <button className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded hover:bg-emerald-200">Approve</button>
                                                <button className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded hover:bg-slate-200">Reject</button>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminSection;
