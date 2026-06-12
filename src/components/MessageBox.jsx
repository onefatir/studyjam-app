import { useChat } from "../context/ChatContext";

export function MessageBox() {
    const { response, errorMessage, isLoading } = useChat();

    if (!response && !errorMessage && !isLoading) return null;

    return (
        <article className="bg-gray-100 rounded-2xl py-2 px-4 w-fit mb-4">
            {isLoading && <p className="text-gray-500">Thinking...</p>}
            {errorMessage && <p className="text-red-500">{errorMessage}</p>}
            {response && <p className="text-gray-800">{response}</p>}
        </article>
    );
}