"use client";

import { useState } from "react";

export default function ReportPage() {

  const [type,setType] = useState("");
  const [detail,setDetail] = useState("");

  function submitReport(){

    const oldReports =
      JSON.parse(localStorage.getItem("reports") || "[]");


    const newReport = {

      id: Date.now(),

      type:type,

      detail:detail,

      status:"รอตรวจสอบ",

      date:new Date().toLocaleDateString("th-TH")

    };


    localStorage.setItem(
      "reports",
      JSON.stringify([
        ...oldReports,
        newReport
      ])
    );


    alert("ส่งเรื่องแจ้งเหตุเรียบร้อยแล้ว");

    setType("");
    setDetail("");

  }



  return (

    <main className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow p-8">

        <h1 className="text-3xl font-bold text-purple-700">
          📢 แจ้งปัญหา Cyberbullying
        </h1>


        <select

          value={type}

          onChange={(e)=>setType(e.target.value)}

          className="w-full border rounded-xl p-3 mt-6"

        >

          <option value="">
            เลือกประเภทปัญหา
          </option>

          <option>
            การล้อเลียนออนไลน์
          </option>

          <option>
            ข้อความรุนแรง
          </option>

          <option>
            เผยแพร่ข้อมูลส่วนตัว
          </option>

          <option>
            การข่มขู่
          </option>

        </select>



        <textarea

          value={detail}

          onChange={(e)=>setDetail(e.target.value)}

          className="w-full border rounded-xl p-3 mt-4 h-32"

          placeholder="อธิบายเหตุการณ์"

        />



        <button

          onClick={submitReport}

          className="bg-purple-600 text-white px-6 py-3 rounded-xl mt-5"

        >

          ส่งเรื่องแจ้งเหตุ

        </button>


      </div>

    </main>

  )

}