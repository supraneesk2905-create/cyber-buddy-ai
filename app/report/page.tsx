"use client";

import { Suspense } from "react";
import { db } from "../lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";

function ReportContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const oldMessage = searchParams.get("message") || "";

  const [message, setMessage] = useState(oldMessage);
  const [success, setSuccess] = useState(false);

  async function submitReport() {
    if (!message.trim()) return;

    try {
      await addDoc(collection(db, "reports"), {
        message,
        status: "รอตรวจสอบ",
        level: "ปานกลาง",
        createdAt: serverTimestamp(),
      });

      setSuccess(true);
      setMessage("");

      setTimeout(() => {
        router.push("/chat");
      }, 2000);
    } catch (error) {
      console.error("Save report error:", error);
      alert("ไม่สามารถส่งรายงานได้");
    }
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-xl mx-auto bg-white rounded-xl shadow p-6">
        <h1 className="text-2xl font-bold text-red-600">
          🚨 แจ้งเหตุ Cyberbullying
        </h1>

        <p className="text-gray-600 mt-2">
          กรุณารายละเอียดเหตุการณ์ที่เกิดขึ้น
        </p>

        <textarea
          className="w-full mt-5 border rounded-lg p-3 h-40"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="อธิบายเหตุการณ์..."
        />

        <button
          onClick={submitReport}
          className="mt-4 bg-red-600 text-white px-5 py-3 rounded-lg"
        >
          ส่งรายงาน
        </button>

        {success && (
          <div className="mt-5 bg-green-100 text-green-700 p-3 rounded-lg">
            ✅ ส่งรายงานเรียบร้อยแล้ว
            <br />
            ทีมงานจะตรวจสอบและให้ความช่วยเหลือ
          </div>
        )}
      </div>
    </main>
  );
}

export default function ReportPage() {
  return (
    <Suspense fallback={<div className="p-6">กำลังโหลด...</div>}>
      <ReportContent />
    </Suspense>
  );
}