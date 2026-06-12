export function MessageBox({ content, role, className }) {
    return (
        <article className={`rounded-2xl py-2 px-4 w-fit mb-4 ${className} ${role ==
            "user" ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-800"}`}>
            {content && <p>{content}</p>}
        </article>
    );
}