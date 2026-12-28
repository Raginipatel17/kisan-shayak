
import { Send, Mic } from "lucide-react";
import { useState } from "react";

export default function ChatInput({ issubmitted }) {
  const [chat, setchat] = useState("");

  const handlesubmit = (e) => {
    e.preventDefault();

    if (!chat.trim()) return;

    issubmitted(chat.trim());
    setchat("");
  };

  return (
    <form onSubmit={handlesubmit} className="w-full">
      <div className="flex items-center gap-2 bg-white border border-[#DCE5D5] rounded-2xl p-2 shadow-sm">
        <input
          type="text"
          className="flex-1 min-w-0 bg-transparent px-3 py-3 text-[#454B3D] placeholder:text-gray-400 focus:outline-none"
          placeholder="अपना सवाल यहाँ लिखें..."
          value={chat}
          onChange={(e) => setchat(e.target.value)}
        />

        <button type="button" className="bg-[#EDF3E8] text-[#285C38] p-3 rounded-xl">
          <Mic size={21} />
        </button>

        <button
          type="submit"
          className="bg-[#285C38] text-white p-3 rounded-xl"
        >
          <Send size={21} />
        </button>
      </div>
    </form>
  );
}
