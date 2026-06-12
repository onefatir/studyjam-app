import React from 'react';
import { XCircle } from 'lucide-react';

export default function Toast() {
    return (
        <div className="absolute top-10 left-1/2 transform -translate-x-1/2 z-50 animate-in fade-in slide-in-from-top-5 duration-300">
            <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-3 flex items-start gap-3 min-w-[320px]">
                <div className="text-red-500 mt-0.5">
                    <XCircle size={20} fill="currentColor" className="text-white bg-red-500 rounded-full" />
                </div>
                <div>
                    <h4 className="font-semibold text-gray-800 text-sm">Waduh, Error Nih</h4>
                    <p className="text-gray-400 text-xs mt-0.5">Opera Passage station reserved successfully.</p>
                </div>
            </div>
        </div>
    );
}
