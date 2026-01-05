import React, { useContext, useState, useMemo } from 'react';
import { AuthContext } from '../context/AuthContext';
import { EmployeeContext } from '../context/EmployeeContext';
import { Search, UserPlus, Printer, Filter, Users, Menu, CheckCircle2, XCircle } from "lucide-react"; // Added new icons

import Sidebar from '../components/Sidebar';
import EmployeeForm from '../components/EmployeeForm';
import EmployeeTable from '../components/EmployeeTable';

const Dashboard = () => {
  const { employees, updateEmployee, deleteEmployee } = useContext(EmployeeContext);
  const { user, logout } = useContext(AuthContext);

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [genderFilter, setGenderFilter] = useState("all");

  // Real-time Stats Calculation
  const stats = useMemo(() => {
    return {
      total: employees.length,
      active: employees.filter(emp => emp.isActive).length,
      inactive: employees.filter(emp => !emp.isActive).length
    };
  }, [employees]);

  const filteredEmployees = useMemo(() => {
    let result = [...employees];
    if (search) {
      result = result.filter(emp =>
        (emp.name || "").toLowerCase().includes(search.toLowerCase()) ||
        (emp.email || "").toLowerCase().includes(search.toLowerCase())
      );
    }
    if (genderFilter !== "all") result = result.filter(emp => emp.gender === genderFilter);
    if (statusFilter !== "all") {
      const targetStatus = statusFilter === "active";
      result = result.filter(emp => emp.isActive === targetStatus);
    }
    return result.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
  }, [employees, search, statusFilter, genderFilter]);

  return (
    <div className="flex min-h-screen bg-slate-50 relative">
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/40 z-40 lg:hidden backdrop-blur-sm" 
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <Sidebar 
        user={user?.name || user?.email || "Admin"} 
        onLogout={logout} 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
      />

      <main className="flex-1 p-4 md:p-8 min-w-0">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 no-print">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2.5 bg-white border border-slate-200 rounded-xl text-slate-600 shadow-sm"
            >
              <Menu size={24} />
            </button>
            <div>
              <h1 className="text-3xl font-black text-slate-800">Staff Directory</h1>
              <p className="text-slate-400 font-bold text-sm tracking-wide uppercase">
                Management Console
              </p>
            </div>
          </div>
          <button
            onClick={() => { setEditingItem(null); setShowModal(true); }}
            className="w-full md:w-auto bg-indigo-600 text-white px-8 py-3.5 rounded-2xl font-bold shadow-xl shadow-indigo-100 hover:bg-indigo-700 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
          >
            <UserPlus size={20} /> Add Member
          </button>
        </header>

        {/* Real-time Stats Cards - New Section */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 no-print">
          <div className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl">
              <Users size={24} />
            </div>
            <div>
              <p className="text-xs font-black text-slate-400 uppercase tracking-wider">Total Staff</p>
              <h3 className="text-2xl font-black text-slate-800">{stats.total}</h3>
            </div>
          </div>

          <div className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl">
              <CheckCircle2 size={24} />
            </div>
            <div>
              <p className="text-xs font-black text-slate-400 uppercase tracking-wider">Active</p>
              <h3 className="text-2xl font-black text-emerald-600">{stats.active}</h3>
            </div>
          </div>

          <div className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-rose-50 text-rose-600 rounded-2xl">
              <XCircle size={24} />
            </div>
            <div>
              <p className="text-xs font-black text-slate-400 uppercase tracking-wider">Inactive</p>
              <h3 className="text-2xl font-black text-rose-600">{stats.inactive}</h3>
            </div>
          </div>
        </div>

        {/* Filters Section */}
        <div className="bg-white p-4 rounded-[2rem] border border-slate-200 mb-8 flex flex-wrap gap-4 no-print items-center shadow-sm">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
            <input
              className="w-full pl-12 pr-4 py-3 bg-slate-50 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 font-medium border-none"
              placeholder="Search directory..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-2 bg-slate-50 px-4 rounded-2xl border border-slate-100">
            <Users size={16} className="text-slate-400" />
            <select
              className="bg-transparent py-3 font-bold text-sm outline-none cursor-pointer text-slate-600"
              value={genderFilter}
              onChange={(e) => setGenderFilter(e.target.value)}
            >
              <option value="all">Genders</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          <div className="flex items-center gap-2 bg-slate-50 px-4 rounded-2xl border border-slate-100">
            <Filter size={16} className="text-slate-400" />
            <select
              className="bg-transparent py-3 font-bold text-sm outline-none cursor-pointer text-slate-600"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          <button
            onClick={() => window.print()}
            className="bg-slate-900 text-white p-3.5 rounded-2xl hover:bg-slate-800 transition-colors shadow-lg"
          >
            <Printer size={20} />
          </button>
        </div>

        <EmployeeTable
          data={filteredEmployees}
          onToggle={(emp) => updateEmployee(emp.id, { ...emp, isActive: !emp.isActive })}
          onEdit={(emp) => { setEditingItem(emp); setShowModal(true); }}
          onDelete={(id) => window.confirm("Delete this employee?") && deleteEmployee(id)}
        />

        {showModal && (
          <EmployeeForm
            initialData={editingItem}
            onClose={() => { setShowModal(false); setEditingItem(null); }}
          />
        )}
      </main>
    </div>
  );
};

export default Dashboard;