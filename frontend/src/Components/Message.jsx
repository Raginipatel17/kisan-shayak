
export default function Message({ message, type, citations = [] }) {
  const isUser = type === "user";

  return (
    <div className={`flex w-full ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`w-fit max-w-[85%] px-4 py-3 rounded-2xl shadow-sm mb-1 ${
          isUser
            ? "bg-[#E2F0D9] border border-[#C9DFC0] rounded-br-sm text-[#29452D]"
            : "bg-white border border-[#E5E3D2] rounded-bl-sm text-[#454B3D]"
        }`}
      >
        {!isUser && (
          <p className="text-xs font-bold text-[#285C38] mb-2">
            🌾 Kisan Sahayak
          </p>
        )}

        <div className="text-sm sm:text-base break-words whitespace-pre-wrap">
          {message}
        </div>

        {!isUser && citations.length > 0 && (
          <div className="mt-3 pt-2 border-t border-[#E5E3D2]">
            <p className="text-xs font-semibold text-[#71965D]">
              Source:
            </p>

            {citations.map((citation, index) => (
              <p key={index} className="text-xs text-gray-500 mt-1">
                Page {citation.page}
              </p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
