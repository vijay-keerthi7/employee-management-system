import React from 'react';
import {
  CheckCircle, XCircle, Edit3, Trash2,
  ToggleLeft, ToggleRight, Mail, MapPin
} from "lucide-react";

const EmployeeTable = ({ data, onToggle, onEdit, onDelete }) => {
  return (
    <div className="w-full bg-white/70 backdrop-blur-md rounded-[2rem] border border-slate-200 shadow-xl shadow-slate-200/50 overflow-x-auto">
      <table className="w-full text-left border-collapse min-w-[800px] print:min-w-full">
        <thead className="bg-slate-50/80 border-b border-slate-100">
          <tr>
            <th className="px-8 py-5 text-[11px] font-black text-slate-400 uppercase tracking-[0.15em]">Employee</th>
            <th className="px-8 py-5 text-[11px] font-black text-slate-400 uppercase tracking-[0.15em]">Information</th>
            <th className="px-8 py-5 text-[11px] font-black text-slate-400 uppercase tracking-[0.15em]">Status</th>
            <th className="px-8 py-5 text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] text-right no-print">Manage</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {data.map(emp => (
            <tr key={emp.id} className="hover:bg-indigo-50/30 transition-all duration-300 group print:break-inside-avoid">
              <td className="px-8 py-6">
                <div className="flex items-center gap-4">
                  <div className="relative flex-shrink-0">
                    <img
                      src={emp.image}
                      alt={emp.name}
                      className="w-16 h-16 rounded-[1.25rem] object-cover shadow-lg border-2 border-white group-hover:scale-105 transition-transform duration-300 flex-shrink-0"
                    />
                    <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${emp.isActive ? 'bg-green-500' : 'bg-slate-300'}`}></div>
                  </div>
                  <div className="min-w-0">
                    <p className="font-extrabold text-slate-800 text-lg tracking-tight leading-none mb-1 truncate print:text-sm">{emp.name}</p>
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      ID: {emp.id.toString().slice(-5)}
                    </span>
                  </div>
                </div>
              </td>

              <td className="px-8 py-6">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-2 text-slate-600 font-semibold text-sm">
                    <Mail size={14} className="text-indigo-400 flex-shrink-0" />
                    <span className="truncate">{emp.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-500 font-bold text-[11px]">
                    <MapPin size={14} className="text-slate-400 flex-shrink-0" />
                    <span>{emp.state}, {emp.gender}</span>
                  </div>
                </div>
              </td>

              <td className="px-8 py-6">
                <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full font-black text-[10px] uppercase tracking-widest ${emp.isActive
                  ? 'bg-green-100 text-green-700'
                  : 'bg-rose-100 text-rose-700'
                  }`}>
                  <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${emp.isActive ? 'bg-green-600' : 'bg-rose-600'}`}></span>
                  {emp.isActive ? 'Active' : 'Inactive'}
                </div>
              </td>

              <td className="px-8 py-6 text-right no-print">
                <div className="flex justify-end gap-3 items-center">
                  <button
                    onClick={() => onToggle(emp)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl transition-all font-bold text-[11px] ${emp.isActive
                      ? 'text-green-600 bg-green-50 hover:bg-green-100'
                      : 'text-slate-400 bg-slate-100 hover:bg-slate-200'
                      }`}
                  >
                    {emp.isActive ? <ToggleRight size={20} /> : <ToggleLeft size={20} />}
                    <span className="hidden xl:block">{emp.isActive ? 'ON' : 'OFF'}</span>
                  </button>

                  <div className="h-8 w-[1px] bg-slate-200 mx-1"></div>

                  <button
                    onClick={() => onEdit(emp)}
                    className="p-2.5 text-indigo-500 bg-indigo-50 hover:bg-indigo-600 hover:text-white rounded-xl transition-all duration-300"
                  >
                    <Edit3 size={18} />
                  </button>

                  <button
                    onClick={() => onDelete(emp.id)}
                    className="p-2.5 text-rose-500 bg-rose-50 hover:bg-rose-600 hover:text-white rounded-xl transition-all duration-300"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeTable;