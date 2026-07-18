"use client";

import { QRCodeCanvas } from "qrcode.react";

export default function QRPage(){

  const reportURL =
  "https://cyber-buddy-ai-ftf7.vercel.app/report";


  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-purple-50">

      <h1 className="text-3xl font-bold text-purple-700 mb-5">
        🛡️ CyberBuddyAI
      </h1>

      <p className="mb-5">
        สแกน QR Code เพื่อแจ้งปัญหา Cyberbullying
      </p>


      <div className="bg-white p-6 rounded-xl shadow">

        <QRCodeCanvas
          value={reportURL}
          size={250}
        />

      </div>


      <p className="mt-5 text-gray-600">
        Cyber Care QR
      </p>


    </main>
  );

}