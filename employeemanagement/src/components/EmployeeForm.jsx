import React, { useState, useEffect, useContext } from 'react';
import { EmployeeContext } from '../context/EmployeeContext';
import { Image as ImageIcon } from "lucide-react";

const EmployeeForm = ({ initialData, onClose }) => {
  const { addEmployee, updateEmployee } = useContext(EmployeeContext);
  const [formData, setFormData] = useState({
    name: "", email: "", gender: "", dob: "", state: "", isActive: true, image: null
  });

  useEffect(() => {
    if (initialData) setFormData(initialData);
  }, [initialData]);

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setFormData({ ...formData, image: reader.result });
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.image) return alert("Image is mandatory!");

    if (initialData) updateEmployee(initialData.id, formData);
    else addEmployee(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-md flex items-center justify-center z-50 p-6">
      <div className="bg-white rounded-[3rem] shadow-2xl w-full max-w-xl p-10">
        <h2 className="text-3xl font-black mb-8 text-slate-800">{initialData ? "Edit Profile" : "New Staff"}</h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="flex items-center gap-6 p-5 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
            <div className="w-20 h-20 bg-white rounded-2xl border flex items-center justify-center overflow-hidden">
              {formData.image ? <img src={formData.image} alt="preview" className="w-full h-full object-cover" /> : <ImageIcon className="text-slate-200" size={30} />}
            </div>
            <input type="file" accept="image/*" onChange={handleImage} required={!initialData} className="text-xs font-bold text-indigo-600" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <input required placeholder="Name" className="p-4 bg-slate-50 rounded-2xl font-bold" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
            <input required type="email" placeholder="Email" className="p-4 bg-slate-50 rounded-2xl font-bold" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <select required className="p-4 bg-slate-50 rounded-2xl font-bold" value={formData.gender} onChange={e => setFormData({ ...formData, gender: e.target.value })}>
              <option value="">Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
            <input required type="date" className="p-4 bg-slate-50 rounded-2xl font-bold" value={formData.dob} onChange={e => setFormData({ ...formData, dob: e.target.value })} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <select required className="p-4 bg-slate-50 rounded-2xl font-bold" value={formData.state} onChange={e => setFormData({ ...formData, state: e.target.value })}>
              <option value="">State</option>
              <option value="California">California</option>
              <option value="Texas">Texas</option>
              <option value="New York">New York</option>
            </select>
            <label className="flex items-center gap-3 bg-slate-50 px-5 rounded-2xl cursor-pointer">
              <input type="checkbox" checked={formData.isActive} onChange={e => setFormData({ ...formData, isActive: e.target.checked })} />
              <span className="text-xs font-black uppercase text-slate-500">Active</span>
            </label>
          </div>
          <div className="flex gap-4 pt-4">
            <button type="submit" className="flex-[2] bg-indigo-600 text-white py-4 rounded-2xl font-black uppercase tracking-widest">Save Record</button>
            <button type="button" onClick={onClose} className="flex-1 bg-slate-100 text-slate-400 py-4 rounded-2xl font-black uppercase">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EmployeeForm;