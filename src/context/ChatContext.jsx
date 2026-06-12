import React, { createContext, useState, useCallback, useContext } from 'react';
import { promptResponseBody } from '../contracts/prompt';

const ChatContext = createContext();

export function ChatProvider({ children }) {
    const [message, setMessage] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState(null);
    const [response, setResponse] = useState(null);

    const sendMessage = useCallback(() => {
        if (!message) return;

        setIsLoading(true);
        // Clear previous errors/responses if desired, or keep history
        setErrorMessage(null);
        setResponse(null);

        // Simulated API call
        setTimeout(() => {
            setIsLoading(false);

            const result = promptResponseBody.safeParse({
                result: `Ini result dari API dengan request: ${message}`
            });

            if (result.error) {
                setErrorMessage("Something went wrong");
            } else {
                setResponse(result.data.result);
            }
        }, 5000); // 5 seconds delay as in original code
    }, [message]);

    const value = {
        message,
        setMessage,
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
