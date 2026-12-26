import { Send, Mic } from "lucide-react";
import { useState } from "react";
export default function ChatInput({ issubmitted }) {
  const [chat, setchat] = useState('');
  const handlesubmit = async(e) => {
    e.preventDefault();
    if (!chat.trim()) return
    issubmitted(chat);
    setchat('');
      
    const sendmessage = await fetch("http://localhost:5000/chat",{
      method:'POST',
      headers:{
        "Content-Type":"application/json",

      },
      body: JSON.stringify({
        chat
      })
      
    })
    if(!sendmessage.ok){
      throw new Error("frontend question doesn't send to the backend")
    }
  };

  return (
    <div>
    
      
      <div className="flex ">
        
        <form onSubmit={handlesubmit} className="w-full">
          <div className="flex items-center gap-2 bg-white border border-[#DCE5D5] rounded-2xl p-2 shadow-sm">
            <input
              type="text"
              className="flex-1 min-w-0 bg-transparent px-3 py-3 text-[#454B3D] placeholder:text-gray-400 focus:outline-none"
              placeholder="अपना सवाल यहाँ लिखें..."
              value={chat}
              onChange={(e) => setchat(e.target.value)}
            />

            <button
              className="bg-[#EDF3E8] text-[#285C38] p-3 rounded-xl hover:bg-[#DCE8D5] transition cursor-pointer"
              title="Speak your question"
            >
              <Mic size={21} />
            </button>

            <button
              className="bg-[#285C38] text-white p-3 rounded-xl hover:bg-[#1E472B] transition cursor-pointer"
              title="Send message"
              type="submit"
            >
              <Send size={21} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
