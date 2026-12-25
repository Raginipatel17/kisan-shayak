import { Send,Mic } from "lucide-react";
import { useState } from "react";
export default function ChatInput({issubmitted}) {
    const [chat, setchat]=useState("");
    const handlesubmit=(e)=>{
        e.preventDefault();
        issubmitted(chat);
    }
  return (
    <div > {/* <-- Added height */}
  {/* 1. Chat Window Container (set your desired height, e.g., h-[500px] or h-screen) */}
<div className="flex ">
  
  {/* 2. Scrollable Messages Area */}
 

  {/* 3. Pinned Input Area at the Bottom */}
  {/* <div className="p-4"> */}
  <form onSubmit={handlesubmit}>
   <div className="flex items-center w-full gap-2 bg-white border border-[#DCE5D5] rounded-2xl p-2 shadow-sm">
  <input
    type="text"
    className="flex-1 min-w-0 bg-transparent px-3 py-3 text-[#454B3D] placeholder:text-gray-400 focus:outline-none"
    placeholder="अपना सवाल यहाँ लिखें..."
    onChange={(e)=>setchat(e.target.value)}
    
  />

  <button
    className="bg-[#EDF3E8] text-[#285C38] p-3 rounded-xl hover:bg-[#DCE8D5] transition cursor-pointer"
    title="Speak your question"
  >
    <Mic size={21} />
  </button>

  <button
    className="bg-[#285C38] text-white p-3 rounded-xl hover:bg-[#1E472B] transition cursor-pointer"
    title="Send message" type="submit" 
  >
    <Send size={21} />
  </button>
  
</div>
</form>
</div>

</div>
  )
}
