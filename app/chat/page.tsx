"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import { auth } from "../lib/firebase";

type Message = {
  role: "user" | "ai";
  text: string;
};

export default function ChatPage() {
  const router = useRouter();

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [chat, setChat] = useState<Message[]>([
    {
      role: "ai",
      text:
        "สวัสดีครับ 😊\n\nฉันคือ CyberBuddyAI\nผู้ช่วยให้คำปรึกษาเรื่อง Cyberbullying\n\nคุณสามารถเล่าเหตุการณ์ที่เกิดขึ้นได้เลย",
    },
  ]);

  async function sendMessage() {
    if (!message.trim()) return;

    const userText = message;

    setChat((prev) => [
      ...prev,
      {
        role: "user",
        text: userText,
      },
    ]);

    setMessage("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userText,
        }),
      });

      const data = await res.json();

      setChat((prev) => [
        ...prev,
        {
          role: "ai",
          text:
            data.reply ??
            "ขออภัยครับ ระบบไม่สามารถตอบกลับได้ในขณะนี้",
        },
      ]);
    } catch (error) {
      setChat((prev) => [
        ...prev,
        {
          role: "ai",
          text: "เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง",
        },
      ]);
    }

    setLoading(false);
  }

  async function logout() {
    await signOut(auth);
    router.push("/login");
  }

  function report() {
    const lastMessage =
      [...chat]
        .reverse()
        .find((m) => m.role === "user")
        ?.text || "";

    router.push(
      `/report?message=${encodeURIComponent(lastMessage)}`
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-100 to-blue-100 p-5">

      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">

        {/* Header */}
        <div className="bg-purple-700 text-white p-5 flex justify-between items-center">

          <div>
            <h1 className="text-2xl font-bold">
              🤖 CyberBuddyAI
            </h1>

            <p className="text-sm">
              🟢 พร้อมให้คำปรึกษาเรื่อง Cyberbullying
            </p>
          </div>

          <button
            onClick={logout}
            className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-xl"
          >
            ออกจากระบบ
          </button>

        </div>

        {/* Chat */}
        <div className="h-[500px] overflow-y-auto p-5 space-y-4">

          {chat.map((item, index) => (

            <div key={index}>

              <div
                className={
                  item.role === "user"
                    ? "bg-blue-600 text-white p-4 rounded-2xl max-w-[80%] ml-auto whitespace-pre-line"
                    : "bg-purple-100 text-gray-800 p-4 rounded-2xl max-w-[80%] whitespace-pre-line"
                }
              >
                {item.text}
              </div>

            </div>

          ))}

          {loading && (
            <div className="bg-purple-100 p-4 rounded-2xl max-w-[80%]">
              🤖 CyberBuddyAI กำลังคิด...
            </div>
          )}

        </div>

        {/* Input */}
        <div className="border-t p-4">

          <div className="flex gap-3">

            <input
              className="flex-1 border rounded-xl p-3"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  sendMessage();
                }
              }}
              placeholder="พิมพ์ข้อความที่ต้องการปรึกษา..."
            />

            <button
              onClick={sendMessage}
              disabled={loading}
              className="bg-purple-600 disabled:bg-gray-400 text-white px-6 rounded-xl"
            >
              ส่ง 🚀
            </button>

          </div>

          <button
            onClick={report}
            className="w-full mt-4 bg-red-600 hover:bg-red-700 text-white p-3 rounded-xl"
          >
            🚨 แจ้งเหตุ Cyberbullying
          </button>

        </div>

      </div>

    </main>
  );
}