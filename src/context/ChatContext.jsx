import React, { createContext, useState, useCallback, useContext } from 'react';
import { promptResponseBody } from '../contracts/prompt';
import { GoogleGenAI } from '@google/genai/web';

const ChatContext = createContext();

export function ChatProvider({ children }) {
    const [messages, setMessages] = useState([]); // { role: "user" | "system", content: string }
    const [currentMessage, setCurrentMessage] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState(null);
    const [response, setResponse] = useState(null);

    const appendMessage = useCallback((role, content) => {
        setMessages((prev) => [...prev, { role, content }]);
    }, []);

    const editLastMessage = useCallback((content) => {
        setMessages((prev) => {
            const updated = [...prev];
            updated[updated.length - 1].content = content;
            return updated;
        })
    }, []);

    const sendMessage = useCallback(async (e) => {
        e.preventDefault();
        if (!currentMessage) return;

        appendMessage("user", currentMessage);
        setCurrentMessage("");

        await new Promise((resolve) => setTimeout(resolve, 1000));
        appendMessage("system", "Thinking...");

        setIsLoading(true);
        // Clear previous errors/responses if desired, or keep history
        setErrorMessage(null);
        setResponse(null);

        const ai = new GoogleGenAI({
            apiKey: ""
        });

        try {
            const response = await ai.models.generateContent({
                model: "gemini-3.5-flash",
                contents: currentMessage
            });

            editLastMessage(response.text);
        } catch (error) {
            setErrorMessage(error.message || "An error occurred");
            editLastMessage("An error occured. Please try again later.")
        } finally {
            setIsLoading(false);
        }
    }, [currentMessage]);

    const value = {
        messages,
        currentMessage,
        setCurrentMessage,
        appendMessage,
        editLastMessage,
        isLoading,
        errorMessage,
        response,
        sendMessage
    };

    return (
        <ChatContext.Provider value={value}>
            {children}
        </ChatContext.Provider>
    );
}

export function useChat() {
    const context = useContext(ChatContext);
    if (!context) {
        throw new Error('useChat must be used within a ChatProvider');
    }
    return context;
}
