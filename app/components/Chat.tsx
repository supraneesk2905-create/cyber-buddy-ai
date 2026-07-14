export default function Chat() {
  return (
    <div className="flex flex-col h-full">

      {/* หัวข้อ */}
      <div className="border-b bg-white p-5">
        <h2 className="text-xl font-bold text-slate-800">
          💬 Cyber Buddy AI
        </h2>
      </div>

      {/* ข้อความ */}
      <div className="flex-1 overflow-y-auto bg-slate-100 p-6 space-y-4">

        {/* AI */}
        <div className="flex">
          <div className="max-w-xl rounded-2xl bg-white p-4 shadow">
            😊 สวัสดี เราคือ Cyber Buddy AI
            <br />
            วันนี้มีอะไรให้เราช่วยไหม
          </div>
        </div>

        {/* User */}
        <div className="flex justify-end">
          <div className="max-w-xl rounded-2xl bg-blue-600 p-4 text-white">
            สวัสดีครับ
          </div>
        </div>

      </div>

      {/* ช่องพิมพ์ */}
      <div className="border-t bg-white p-5">

        <div className="flex gap-3">

          <input
            className="flex-1 rounded-xl border p-4"
            placeholder="พิมพ์ข้อความ..."
          />

          <button
            className="rounded-xl bg-blue-600 px-6 text-white hover:bg-blue-700"
          >
            ส่ง
          </button>

        </div>

      </div>

    </div>
  );
}