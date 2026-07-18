import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-purple-50 flex items-center justify-center">

      <div className="bg-white shadow-xl rounded-2xl p-10 text-center w-[420px]">

        <div className="text-6xl mb-5">
          🤖
        </div>

        <h1 className="text-4xl font-bold text-purple-700">
          CyberBuddyAI
        </h1>

        <p className="text-gray-600 mt-4">
          ผู้ช่วยให้คำปรึกษาเรื่อง Cyberbullying
          สำหรับนักเรียน
        </p>


        <div className="mt-8 space-y-3">

          <Link
            href="/login"
            className="block bg-purple-700 text-white p-3 rounded-xl"
          >
            เข้าสู่ระบบ
          </Link>


          <Link
            href="/register"
            className="block border border-purple-700 text-purple-700 p-3 rounded-xl"
          >
            สมัครสมาชิก
          </Link>

        </div>


      </div>

    </main>
  );
}// redeploy 
