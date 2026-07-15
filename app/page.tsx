import Link from "next/link";
import Sidebar from "./components/Sidebar";


export default function Home() {

  return (

    <main className="flex min-h-screen bg-purple-50">


      <Sidebar />



      <section className="flex-1 p-8">


        <div className="bg-white rounded-3xl shadow p-10">


          {/* Hero */}

          <div className="text-center">


            <h1 className="text-5xl font-bold text-purple-700">

              🤖 CyberBuddyAI

            </h1>


            <p className="mt-4 text-xl text-gray-600">

              AI ผู้ช่วยดูแลความปลอดภัยทางดิจิทัล
              <br/>
              สำหรับป้องกันและช่วยเหลือปัญหา Cyberbullying

            </p>



            <div className="mt-8 flex justify-center gap-4">


              <Link

                href="/chat"

                className="bg-purple-600 text-white px-8 py-3 rounded-xl"

              >

                💬 เริ่มพูดคุยกับ AI

              </Link>



              <Link

                href="/report"

                className="bg-red-500 text-white px-8 py-3 rounded-xl"

              >

                📢 แจ้งเหตุทันที

              </Link>


            </div>


          </div>





          {/* Features */}


          <div className="grid grid-cols-3 gap-6 mt-12">



            <div className="bg-purple-50 p-6 rounded-2xl">

              <h2 className="text-xl font-bold text-purple-700">

                🤖 AI Assistant

              </h2>


              <p className="mt-2 text-gray-600">

                ให้คำปรึกษาเบื้องต้น
                และช่วยวิเคราะห์ปัญหาออนไลน์

              </p>


            </div>





            <div className="bg-purple-50 p-6 rounded-2xl">

              <h2 className="text-xl font-bold text-purple-700">

                📢 Safe Report

              </h2>


              <p className="mt-2 text-gray-600">

                แจ้งเหตุ Cyberbullying
                ได้อย่างปลอดภัย

              </p>


            </div>





            <div className="bg-purple-50 p-6 rounded-2xl">

              <h2 className="text-xl font-bold text-purple-700">

                📊 Teacher Dashboard

              </h2>


              <p className="mt-2 text-gray-600">

                ครูติดตาม วิเคราะห์
                และช่วยเหลือนักเรียน

              </p>


            </div>



          </div>





          {/* QR Section */}


          <div className="mt-12 bg-purple-700 text-white rounded-2xl p-8 text-center">


            <h2 className="text-2xl font-bold">

              📱 พบปัญหา Cyberbullying ?

            </h2>


            <p className="mt-2">

              สแกน QR Code หรือกดปุ่มเพื่อแจ้งเหตุ

            </p>



            <Link

              href="/qr"

              className="inline-block mt-5 bg-white text-purple-700 px-8 py-3 rounded-xl"

            >

              เปิด QR แจ้งเหตุ

            </Link>


          </div>



        </div>


      </section>


    </main>

  );

}