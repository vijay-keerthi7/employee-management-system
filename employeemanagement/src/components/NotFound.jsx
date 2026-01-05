import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, ArrowLeft, Ghost } from 'lucide-react';

const NotFound = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
            <div className="max-w-2xl w-full text-center">

                <div className="relative mb-8">
                    <div className="absolute inset-0 bg-indigo-200 blur-3xl rounded-full opacity-30 scale-150 animate-pulse" />
                    <div className="relative flex justify-center">
                        <div className="bg-white p-8 rounded-[3rem] shadow-2xl shadow-slate-200 border border-slate-100">
                            <Ghost size={80} className="text-indigo-600 animate-bounce" />
                        </div>
                    </div>
                </div>

                <h1 className="text-9xl font-black text-slate-900 tracking-tighter mb-4">
                    404
                </h1>
                <h2 className="text-3xl font-bold text-slate-800 mb-4">
                    Lost in Space?
                </h2>
                <p className="text-slate-500 font-medium text-lg max-w-md mx-auto mb-10 leading-relaxed">
                    The page you are looking for doesn't exist or has been moved to another coordinate.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button
                        onClick={() => navigate(-1)}
                        className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-white text-slate-700 font-bold rounded-2xl border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all active:scale-95 shadow-sm"
                    >
                        <ArrowLeft size={20} />
                        Go Back
                    </button>

                    <button
                        onClick={() => navigate('/dashboard')}
                        className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 transition-all active:scale-95 shadow-xl shadow-indigo-100"
                    >
                        <Home size={20} />
                        Return Dashboard
                    </button>
                </div>

                <p className="mt-16 text-slate-400 text-sm font-bold uppercase tracking-widest">
                    Employee Management System
                </p>
            </div>
        </div>
    );
};

export default NotFound;