import { useState } from "react";
import ChatInput from "./ChatInput";
import Message from "./Message";

export default function ChatWindow () {
    const [question, setquestion]=useState([]);
  const suggestions = [
    "What subsidies are available?",
    "मुझे सुपर सीडर की सब्सिडी कब मिलेगी?",
    "What is the application deadline?",
  ];
  
const chatdisplay = async (text) => {
    // Display farmer's question
    setquestion(prev => [
        ...prev,
        { type: "user", message: text }
    ]);

    try {
        const response = await fetch("http://localhost:5000/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ chat: text })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to get answer");
        }

        // Display assistant's answer
        setquestion(prev => [
            ...prev,
            {
                type: "assistant",
                message: data.answer,
                citations: data.citations || []
            }
        ]);

    } catch (error) {
        console.error("Chat error:", error);

        setquestion(prev => [
            ...prev,
            {
                type: "assistant",
                message: "Sorry, something went wrong. Please try again.",
                citations: []
            }
        ]);
    }
};




  
  return (
   
  <div className="min-h-screen bg-[#F5F4E9] flex justify-center items-center p-3 sm:p-4">

    <div className="w-full max-w-4xl h-[90vh] bg-[#FFFEF8] border border-[#E5E3D2] rounded-3xl shadow-xl overflow-hidden flex flex-col">

      {/* HEADER - Fixed at top */}
      <div className="bg-[#285C38] text-white px-5 py-4 shrink-0">
        <div className="flex items-center gap-3">

          <div className="bg-white/15 rounded-full p-3 text-2xl">
            🌾
          </div>

          <div>
            <h1 className="text-xl font-bold">
              किसान सहायता केंद्र
            </h1>
            <p className="text-sm text-green-100">
              Kisan Sahayak • आपका अपना खेती साथी
            </p>
          </div>

          <div className="ml-auto flex items-center gap-2 text-sm bg-white/10 px-3 py-2 rounded-full">
            <span className="w-2 h-2 rounded-full bg-green-300"></span>
            Online
          </div>

        </div>
      </div>


      {/* CHAT BODY - Scrollable */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6">

        {question.length === 0 ? (

          /* WELCOME SCREEN */
          <div className="px-2 py-6 sm:px-6 text-center">

            <div className="text-5xl mb-4">👨‍🌾</div>

            <h2 className="text-2xl sm:text-3xl font-bold text-[#285C38]">
              नमस्ते किसान भाई! 🌱
            </h2>

            <p className="text-lg text-[#555B48] mt-3">
              आज खेती से जुड़ी किस जानकारी में मदद चाहिए?
            </p>

            <p className="text-sm text-[#858575] mt-2">
              Ask me by typing or speaking.
            </p>

            <div className="mt-8 bg-[#EDF3E8] border border-[#DCE8D5] rounded-2xl p-5 text-left">
              <h3 className="font-bold text-lg text-[#285C38]">
                🌿 आपका खेती साथी
              </h3>

              <p className="text-[#555B48] mt-2 leading-relaxed">
                आप मुझसे सरकारी योजनाओं, खेती पर मिलने वाली सब्सिडी,
                बीज, खाद, मशीनों और फसल से जुड़ी जानकारी पूछ सकते हैं।
              </p>
            </div>

            <div className="mt-8 text-left">
              <h3 className="font-bold text-[#285C38] text-lg mb-4">
                💡 आप ये सवाल पूछ सकते हैं
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => chatdisplay(suggestion)}
                    className="text-left bg-white border border-[#E4E3D5] hover:border-[#71965D] hover:bg-[#F3F7EF] rounded-xl p-4 text-sm text-[#454B3D] transition"
                  >
                    {suggestion}
                    <span className="float-right text-[#71965D]">→</span>
                  </button>
                ))}
              </div>
            </div>

          </div>

        ) : (

          /* CHAT MESSAGES */
          <div className="flex flex-col gap-4">

          {question.map((ques, key) => (
  <Message
    key={key}
    message={ques.message}
    type={ques.type}
    citations={ques.citations}
  />
))}

          </div>

        )}

      </div>


      {/* CHAT INPUT - Fixed at bottom */}
      <div className="bg-[#F8F7EF] border-t border-[#E5E3D2] p-4 sm:p-5 shrink-0">

        <ChatInput issubmitted={chatdisplay} />

        <p className="text-center text-xs text-[#999889] mt-3">
          🌾 किसानों की मदद के लिए बनाया गया • किसान सहायता केंद्र
        </p>

      </div>

    </div>

  </div>

  );
}