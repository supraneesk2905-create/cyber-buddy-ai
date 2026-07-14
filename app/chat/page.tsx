"use client";

import { useState } from "react";

export default function ChatPage() {

  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([
    {
      role: "ai",
      text: "สวัสดีครับ ผมคือ Cyber Buddy AI 🤖\nหากคุณกำลังเจอปัญหา Cyberbullying สามารถเล่าให้ผมฟังได้ครับ"
    }
  ]);


  function sendMessage() {

    if (!message.trim()) return;


    setChat([
      ...chat,
      {
        role: "user",
        text: message
      },
      {
        role: "ai",
        text:
          "ขอบคุณที่เล่าให้ผมฟังครับ 💙\nคุณสามารถบอกเพิ่มเติมได้ว่าเกิดอะไรขึ้น และผมจะช่วยแนะนำแนวทางรับมือให้ครับ"
      }
    ]);


    setMessage("");

  }


  return (

    <main className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow p-6">


        <h1 className="text-3xl font-bold text-purple-700">
          💬 Cyber Buddy AI
        </h1>


        <p className="text-gray-600 mt-2">
          พื้นที่พูดคุยและขอคำแนะนำเกี่ยวกับปัญหาออนไลน์
        </p>



        {/* Chat Area */}

        <div className="h-96 bg-gray-50 rounded-xl mt-6 p-4 overflow-y-auto">


          {chat.map((item,index)=>(

            <div
              key={index}
              className={`mb-4 ${
                item.role==="user"
                ? "text-right"
                : "text-left"
              }`}
            >

              <div
                className={`inline-block p-3 rounded-xl whitespace-pre-line ${
                  item.role==="user"
                  ? "bg-blue-500 text-white"
                  : "bg-purple-100"
                }`}
              >

                {item.text}

              </div>


            </div>

          ))}


        </div>



        {/* Input */}

        <div className="flex gap-3 mt-5">


          <input

            value={message}

            onChange={(e)=>setMessage(e.target.value)}

            onKeyDown={(e)=>{
              if(e.key==="Enter"){
                sendMessage();
              }
            }}

            className="flex-1 border rounded-xl p-3"

            placeholder="พิมพ์ข้อความที่ต้องการปรึกษา..."

          />


          <button

            onClick={sendMessage}

            className="bg-purple-600 text-white px-6 rounded-xl"

          >
            ส่ง
          </button>


        </div>


      </div>


    </main>

  );

}