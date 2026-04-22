import React, { useState } from 'react';
import { Activity, Shield, Users, Search, FileText, Calendar, Heart, Lock } from 'lucide-react';
import { motion } from 'framer-motion';

function App() {
  const [patientId, setPatientId] = useState('');
  const [record, setRecord] = useState({
    id: "P-101",
    name: "Anand Gupta",
    blood: "B+",
    history: ["Post-Op Recovery", "Dental Consultation"],
    lastVisit: "2026-03-22"
  });

  return (
    <div className="min-h-screen bg-[#fdfdfd] text-slate-800 font-sans flex">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-slate-100 flex flex-col p-8 gap-8">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-blue-600 rounded-2xl shadow-lg shadow-blue-600/20">
            <Activity className="text-white" size={24} />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">MediSync</span>
        </div>

        <nav className="flex flex-col gap-2">
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-2">Hospital Network</span>
          <button className="flex items-center gap-3 p-3 bg-slate-50 text-blue-600 rounded-xl font-bold text-sm">
            <Users size={18} /> Patient Database
          </button>
          <button className="flex items-center gap-3 p-3 text-slate-500 hover:bg-slate-50 rounded-xl transition font-medium text-sm">
            <Calendar size={18} /> Appointments
          </button>
          <button className="flex items-center gap-3 p-3 text-slate-500 hover:bg-slate-50 rounded-xl transition font-medium text-sm">
            <FileText size={18} /> Lab Reports
          </button>
        </nav>

        <div className="mt-auto p-5 bg-blue-50 rounded-3xl border border-blue-100">
          <div className="flex items-center gap-2 mb-2 text-blue-700">
            <Shield size={16} />
            <span className="text-xs font-bold uppercase">SafeSync Active</span>
          </div>
          <p className="text-[10px] text-blue-600/70 leading-relaxed">
            Your connection to the health network is encrypted with 256-bit AES protocol.
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 bg-[#f8fafc] flex flex-col overflow-hidden">
        <header className="h-24 bg-white border-b border-slate-100 px-10 flex items-center justify-between">
          <div className="relative w-96">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"><Search size={18} /></div>
            <input 
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-sm focus:ring-2 ring-blue-500/20 outline-none transition"
              placeholder="Search Patient ID or Name..."
              value={patientId}
              onChange={(e) => setPatientId(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-xs font-bold text-slate-900">Dr. Sarah Jenkins</p>
              <p className="text-[10px] text-slate-400">Chief Resident</p>
            </div>
            <div className="w-10 h-10 bg-slate-200 rounded-full border-2 border-white shadow-sm"></div>
          </div>
        </header>

        <section className="p-10 flex-1 overflow-y-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto flex flex-col gap-8">
            <div className="flex justify-between items-end">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Patient Profile</h2>
                <p className="text-sm text-slate-500">Record ID: {record.id}</p>
              </div>
              <button className="bg-blue-600 text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition">
                Update Record
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-50">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Full Name</span>
                <p className="text-lg font-bold text-slate-800">{record.name}</p>
              </div>
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-50">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Blood Group</span>
                <p className="text-lg font-bold text-red-500">{record.blood}</p>
              </div>
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-50">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Last Sync</span>
                <p className="text-lg font-bold text-slate-800">{record.lastVisit}</p>
              </div>
            </div>

            <div className="bg-white rounded-[40px] shadow-sm border border-slate-50 p-10 flex flex-col gap-8">
              <div>
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2 mb-6">
                  <Heart size={20} className="text-red-500" /> Medical History
                </h3>
                <div className="space-y-4">
                  {record.history.map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-5 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-blue-200 transition">
                      <div className="flex items-center gap-4">
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        <span className="text-sm font-medium text-slate-700">{item}</span>
                      </div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Verified</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-8 border-t border-slate-100 flex justify-between items-center">
                <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs">
                  <Lock size={14} /> Cryptographic Integrity Verified
                </div>
                <div className="text-[10px] font-mono text-slate-300">Hash: 8a4f...2d11</div>
              </div>
            </div>
          </motion.div>
        </section>
      </main>
    </div>
  );
}

export default App;
