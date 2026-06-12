import React from 'react';
import Sidebar from './Sidebar';

export default function Layout({ children }) {
    return (
        <div className="flex h-screen w-full bg-white overflow-hidden font-sans text-gray-900">
            <Sidebar />
            <main className="flex-1 relative overflow-y-auto bg-white">
                {children}
            </main>
        </div>
    );
}
