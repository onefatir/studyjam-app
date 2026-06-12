import React, { useCallback } from 'react';
import { Camera, Paperclip, Send, ScanLine, Origami, Store } from 'lucide-react';
import { useChat } from '../context/ChatContext';

export default function ChatInput() {
    const { currentMessage, setCurrentMessage, sendMessage, isLoading } = useChat();

    const onMessageChange = useCallback((e) => {
        setCurrentMessage(e.target.value);
    }, [setCurrentMessage]);

    return (
        <div className="w-full max-w-3xl mx-auto mt-8">
            {/* Input Box */}
            <form className="bg-gray-50 rounded-2xl p-2 relative" onSubmit={sendMessage}>
                <input
                    value={currentMessage}
                    onChange={onMessageChange}
                    type="text"
                    placeholder="Give me an idea to recycle...."
                    className="w-full bg-transparent p-3 outline-none text-gray-600 placeholder-gray-400 text-lg"
                />

                <div className="flex items-center justify-between p-2">
                    <div className="flex gap-2">
                        <button className="p-2 bg-gray-200 rounded-full text-gray-500 hover:bg-gray-300">
                            <Camera size={20} />
                        </button>
                        <button className="p-2 bg-gray-200 rounded-full text-gray-500 hover:bg-gray-300">
                            <Paperclip size={20} />
                        </button>
                    </div>

                    <button type="submit" disabled={isLoading} className="px-6 py-2 bg-[#5F8C4A] hover:bg-[#4d733c] text-white rounded-full flex items-center gap-2 font-medium disabled:opacity-50">
                        {isLoading ? 'Sending...' : 'Send'} <Send size={18} />
                    </button>
                </div>
            </form>

            {/* Chips */}
            <div className="flex gap-3 mt-4 flex-wrap">
                <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl border border-transparent hover:border-gray-300 transition-colors text-gray-800 text-sm font-medium">
                    <Camera size={18} />
                    Scan Sampah
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl border border-transparent hover:border-gray-300 transition-colors text-gray-800 text-sm font-medium">
                    <Origami size={18} />
                    Innovative craft ideas
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl border border-transparent hover:border-gray-300 transition-colors text-gray-800 text-sm font-medium">
                    <Store size={18} />
                    Marketplace
                </button>
            </div>
        </div>
    );
}
