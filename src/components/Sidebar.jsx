import React from 'react';
import { PanelLeft, Plus, Search, Store, Settings, Moon } from 'lucide-react';

export default function Sidebar() {
    return (
        <aside className="w-64 bg-gray-50 flex flex-col h-screen border-r border-gray-100">
            {/* Header */}
            <div className="p-4 flex items-center justify-between">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-green-300 to-green-500"></div>
                <button className="p-1 hover:bg-gray-200 rounded text-gray-500">
                    <PanelLeft size={20} />
                </button>
            </div>

            {/* Main Nav */}
            <div className="px-3 flex flex-col gap-1 mt-2">
                <button className="flex items-center gap-3 px-3 py-2 text-green-600 font-medium hover:bg-gray-100 rounded-lg text-sm mb-2">
                    <Plus size={18} />
                    New Chat
                </button>

                <button className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg text-sm">
                    <Search size={18} />
                    Search Chats
                </button>

                <button className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg text-sm">
                    <Store size={18} />
                    Marketplace
                </button>
            </div>

            {/* Chat List */}
            <div className="mt-8 px-3 flex-1 overflow-y-auto">
                <h3 className="text-xs font-medium text-gray-400 px-3 mb-2">All chats</h3>
                <button className="w-full text-left px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg text-sm truncate">
                    Casual Greeting Response
                </button>
            </div>

            {/* Footer */}
            <div className="p-3 mt-auto border-t border-gray-100">
                <button className="w-full flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg text-sm">
                    <Settings size={18} />
                    Settings
                </button>
                <div className="absolute bottom-5 right-5 text-gray-500">
                    <Moon size={18} />
                </div>
            </div>
        </aside>
    );
}
