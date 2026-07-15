"use client";

import { useState } from "react";

type ChatMessage = {
  role: "ai" | "user";
  text: string;
  sourceMessage?: string;
};

type ChatMessage = {
  role: "ai" | "user";
  text: string;
  sourceMessage?: string;
};

export default function ChatPage() {

  const [message, setMessage] = useState("");

  const [chat, setChat] = useState<ChatMessage[]>([
    {
      role: "ai",
      text: "สวัสดีครับ 🤖 ผมคือ Cyber Buddy AI\nมีเรื่องอะไรอยากปรึกษาเกี่ยวกับโลกออนไลน์ไหมครับ?"
    }
  ]);


  const sendMessage = () => {

    if (!message.trim()) return;


    const userMessage = {
      role: "user",
      text: message
    };


    let reply = "";


    const lower = message.toLowerCase();


    if (
      lower.includes("โดนด่า") ||
      lower.includes("ล้อ") ||
      lower.includes("แกล้ง") ||
      lower.includes("บูลลี่")
    ) {

      reply =
        "ขอบคุณที่เล่าให้ฟังนะครับ 💙\n\n" +
        "สิ่งที่เกิดขึ้นอาจเข้าข่าย Cyberbullying\n" +
        "แนะนำให้เก็บหลักฐาน เช่น ภาพหน้าจอ และแจ้งครูหรือผู้ใหญ่ที่ไว้ใจได้";

    } 
    
    else if (
      lower.includes("ขู่") ||
      lower.includes("กลัว")
    ) {

      reply =
        "ถ้ามีคนข่มขู่ทางออนไลน์ อย่าตอบโต้ด้วยความรุนแรงนะครับ\n\n" +
        "ควรเก็บหลักฐานและขอความช่วยเหลือจากผู้ใหญ่ทันที";

    }

   else {

  reply =
    "ผมพร้อมรับฟังนะครับ 😊\n" +
    "ลองเล่าเหตุการณ์เพิ่มเติมได้เลย";

}


setChat([
  ...chat,
  {
    role: "user",
    text: message
  },
  {
    role: "ai",
    text: reply,
    sourceMessage: message
  }
]);


setMessage("");

  };



  return (

    <main className="min-h-screen bg-purple-50 p-8">


      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow p-6">


        <h1 className="text-3xl font-bold text-purple-700 mb-5">
          🤖 Cyber Buddy AI
        </h1>


        <div className="h-[450px] overflow-y-auto space-y-4 mb-5">


          {chat.map((item, index) => (

            <div
              key={index}
              className={
                item.role === "user"
                ? "text-right"
                : "text-left"
              }
            >


              <div
                className={
                  item.role === "user"
                  ? "inline-block bg-purple-600 text-white p-3 rounded-xl max-w-md"
                  : "inline-block bg-gray-100 p-3 rounded-xl max-w-md"
                }
              >


                <p className="whitespace-pre-line">
                  {item.text}
                </p>


                {item.role === "ai" &&
                 item.text.includes("Cyberbullying") && (

                  <a
  href={`/report?message=${encodeURIComponent(chat[index - 1]?.text || "")}`}
  className="inline-block mt-3 bg-red-500 text-white px-4 py-2 rounded-lg"
>
  📢 ต้องการแจ้งเหตุ
</a>

                )}


              </div>


            </div>

          ))}


        </div>



        <div className="flex gap-3">


          <input

            className="flex-1 border rounded-xl p-3"

            placeholder="พิมพ์ข้อความเพื่อปรึกษา..."

            value={message}

            onChange={(e)=>
              setMessage(e.target.value)
            }


            onKeyDown={(e)=>{

              if(e.key === "Enter")
                sendMessage();

            }}

          />



          <button

            onClick={sendMessage}

            className="bg-purple-700 text-white px-5 rounded-xl"

          >

            ส่ง

          </button>


        </div>



      </div>


    </main>

  );

}