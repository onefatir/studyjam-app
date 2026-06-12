import React, { useState } from 'react';
import Layout from './components/Layout';
import Sidebar from './components/Sidebar';
import ChatInput from './components/ChatInput';
import Toast from './components/Toast';
import { ChevronDown } from 'lucide-react';
import { MessageBox } from './components/MessageBox';
import { useChat } from './context/ChatContext';

function App() {
  // const [showToast, setShowToast] = useState(true);
  const { messages } = useChat();
  return (
    <Layout>
      {/* {showToast && <Toast />} */}

      <div className="flex flex-col h-full bg-[#fcfdfc]">
        {/* Top Header */}
        <div className="p-6 flex justify-between items-center bg-transparent">
          <button className="flex items-center gap-2 text-gray-700 font-medium hover:bg-gray-100 px-3 py-1.5 rounded-lg transition-colors">
            Scan3-Max <ChevronDown size={16} />
          </button>
          <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden border-2 border-white shadow-sm">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col justify-center items-center px-4 -mt-20">
          <div className="w-full max-w-3xl">
            <h2 className="text-2xl text-gray-400 font-medium mb-1 flex items-center gap-2">
              Hello Setiady, <span className="text-2xl">👋</span>
            </h2>
            <h1 className="text-5xl font-bold text-gray-900 mb-12 tracking-tight leading-tight">
              Crafting waste into treasures.
            </h1>

            <section className='flex flex-col w-full max-h-2xl overflow-y-scroll'>
              {messages.map((m, i) => (
                <MessageBox key={i} {...m} className={m.role === "user" ? "ml-auto mr-4" : "ml-4 mr-auto"} />
              ))}
            </section>
            <ChatInput />
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default App;
