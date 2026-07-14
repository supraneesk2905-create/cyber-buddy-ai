import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-72 min-h-screen bg-purple-900 text-white p-6">

      {/* Logo */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold">
          🤖 CyberBuddyAI
        </h2>

        <p className="text-sm text-purple-200 mt-2">
          Digital Safety Assistant
        </p>
      </div>


      {/* Menu */}
      <nav className="space-y-3">

        <Link
    href="/"
    className="block w-full p-3 rounded-xl hover:bg-purple-700"
  >
    🏠 หน้าแรก
  </Link>

        <Link
 href="/chat"
 className="block w-full p-3 rounded-xl hover:bg-purple-700"
>
 💬 สนทนากับ AI
</Link>


        <Link
  href="/report"
  className="block w-full p-3 rounded-xl hover:bg-purple-700"
>
  📢 แจ้งปัญหา Cyberbullying
</Link>


        <Link
 href="/history"
 className="block w-full p-3 rounded-xl hover:bg-purple-700"
>
 📋 ประวัติการแจ้ง
</Link>

<Link
 href="/qr"
 className="block w-full p-3 rounded-xl hover:bg-purple-700"
>
 📱 QR แจ้งเหตุ
</Link>

        <Link
 href="/dashboard"
 className="block w-full p-3 rounded-xl hover:bg-purple-700"
>
 📊 Dashboard ครู
</Link>


      </nav>


      {/* Footer */}
      <div className="absolute bottom-6 text-sm text-purple-300">
        © CyberBuddyAI 2026
      </div>


    </aside>
  );
}