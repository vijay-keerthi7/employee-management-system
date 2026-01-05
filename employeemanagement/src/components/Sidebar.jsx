import React from 'react';
import { LayoutDashboard, Users, Settings, LogOut, X } from "lucide-react";

const Sidebar = ({ user, onLogout, isOpen, setIsOpen }) => {
  return (
    <aside className={`
      fixed inset-y-0 left-0 z-50 w-72 bg-slate-900 text-white flex flex-col transition-transform duration-300 ease-in-out
      ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      lg:relative lg:translate-x-0 lg:flex no-print
    `}>
      <div className="p-8 flex items-center justify-between flex-shrink-0">
        <h2 className="text-3xl font-black tracking-tighter text-indigo-400">EMS</h2>
        <button onClick={() => setIsOpen(false)} className="lg:hidden text-slate-400">
          <X size={24} />
        </button>
      </div>

      <nav className="flex-1 px-4 space-y-2 overflow-y-auto scrollbar-hide">
        <div className="flex items-center gap-3 px-4 py-3 bg-indigo-600 rounded-2xl text-white font-bold cursor-pointer" onClick={() => setIsOpen(false)}>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </div>
        <div className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white transition-colors font-bold cursor-pointer" onClick={() => setIsOpen(false)}>
          <Users size={20} />
          <span>Employees</span>
        </div>
        <div className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white transition-colors font-bold cursor-pointer" onClick={() => setIsOpen(false)}>
          <Settings size={20} />
          <span>Settings</span>
        </div>
      </nav>

      <div className="p-6 mt-auto flex-shrink-0 border-t border-slate-800/50">
        <div className="bg-slate-800/50 p-4 rounded-3xl mb-4">
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">Logged in as</p>
          <p className="font-bold text-sm truncate text-indigo-300">{user}</p>
        </div>
        <button
          onClick={() => {
            setIsOpen(false);
            onLogout();
          }}
          className="flex items-center gap-3 w-full p-4 text-rose-400 hover:bg-rose-500/10 rounded-2xl transition-all font-bold group"
        >
          <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;