import Sidebar from "./components/Sidebar";

export default function Home() {
  return (
    <main className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <section className="flex-1 p-8">

        <div className="bg-white rounded-2xl shadow p-8">

          <h1 className="text-3xl font-bold text-purple-700">
            🤖 Cyber Buddy AI
          </h1>

          <p className="mt-2 text-gray-600">
            ผู้ช่วยอัจฉริยะสำหรับให้คำปรึกษาและช่วยเหลือปัญหา Cyberbullying
          </p>


          {/* Chat Box */}
          <div className="mt-8 h-96 border rounded-xl p-5 bg-gray-50">

            <div className="bg-purple-100 p-4 rounded-xl w-fit">
              สวัสดีครับ ผมคือ Cyber Buddy AI  
              <br />
              หากคุณพบปัญหาการกลั่นแกล้งออนไลน์ สามารถเล่าให้ผมฟังได้ครับ
            </div>

          </div>


          {/* Input */}
          <div className="mt-5 flex gap-3">

            <input
              className="flex-1 border rounded-xl p-4"
              placeholder="พิมพ์ข้อความเพื่อพูดคุยกับ AI..."
            />

            <button
              className="bg-purple-600 text-white px-6 rounded-xl"
            >
              ส่ง
            </button>

          </div>


          {/* Report Button */}
          <button
            className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-xl"
          >
            📱 แจ้งปัญหา Cyberbullying ผ่าน QR Code
          </button>


        </div>

      </section>

    </main>
  );
}