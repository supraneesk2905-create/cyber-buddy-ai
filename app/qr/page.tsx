"use client";

import { QRCodeCanvas } from "qrcode.react";
import { useRef } from "react";

export default function QRPage() {

  const qrRef = useRef<HTMLDivElement>(null);


  const reportURL =
    "https://cyber-buddy-ai-ykej.vercel.app/report";


  const downloadQR = () => {

    const canvas =
      qrRef.current?.querySelector("canvas");


    if(canvas){

      const url = canvas.toDataURL("image/png");

      const link = document.createElement("a");

      link.href = url;

      link.download = "CyberBuddyAI-QR.png";

      link.click();

    }

  };



  return (

    <main className="min-h-screen bg-purple-50 p-8">


      <div className="max-w-xl mx-auto bg-white rounded-2xl shadow p-8 text-center">


        <h1 className="text-3xl font-bold text-purple-700">
          🛡️ CyberBuddyAI
        </h1>


        <h2 className="text-xl font-semibold mt-2">
          QR แจ้งเหตุ Cyberbullying
        </h2>



        <p className="mt-4 text-gray-600">
          พบปัญหาการกลั่นแกล้งทางออนไลน์?
          <br/>
          สแกน QR Code เพื่อขอความช่วยเหลือ
        </p>



        <div
          ref={qrRef}
          className="mt-8 flex justify-center"
        >

          <QRCodeCanvas

            value={reportURL}

            size={280}

            level="H"

          />

        </div>



        <p className="mt-6 text-sm text-gray-500">
          🔒 สามารถแจ้งเหตุได้อย่างปลอดภัย
          <br/>
          ข้อมูลจะถูกส่งให้ครูผู้ดูแลระบบ
        </p>



        <div className="mt-6 space-y-3">


          <a

            href="/report"

            className="block bg-purple-600 text-white py-3 rounded-xl hover:bg-purple-700"

          >
            📝 เปิดแบบฟอร์มแจ้งเหตุ
          </a>



          <button

            onClick={downloadQR}

            className="w-full border border-purple-600 text-purple-700 py-3 rounded-xl"

          >
            ⬇️ ดาวน์โหลด QR Code

          </button>


        </div>


      </div>


    </main>

  );

}