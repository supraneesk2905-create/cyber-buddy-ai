"use client";

import { QRCodeCanvas } from "qrcode.react";

export default function QRPage() {

  const reportURL = "https://cyber-buddy-ai-ykej.vercel.app/report";


  return (

    <main className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-xl mx-auto bg-white rounded-2xl shadow p-8 text-center">


        <h1 className="text-3xl font-bold text-purple-700">
          📱 Cyber Care QR
        </h1>


        <p className="mt-3 text-gray-600">
          สแกน QR Code เพื่อแจ้งปัญหา Cyberbullying
        </p>


        <div className="mt-8 flex justify-center">

          <QRCodeCanvas
            value={reportURL}
            size={220}
          />

        </div>


        <p className="mt-6 text-sm text-gray-500">
          เมื่อสแกนแล้วจะเข้าสู่แบบฟอร์มแจ้งเหตุ
        </p>


      </div>

    </main>

  );
}