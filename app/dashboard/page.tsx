"use client";

import { useEffect, useState } from "react";

export default function DashboardPage() {

  const [reports,setReports] = useState<any[]>([]);


  useEffect(()=>{

    const data =
      JSON.parse(localStorage.getItem("reports") || "[]");

    setReports(data);

  },[]);



  const total = reports.length;


  const pending =
    reports.filter(
      (item)=>item.status==="รอตรวจสอบ"
    ).length;


  const done =
    reports.filter(
      (item)=>item.status==="แก้ไขแล้ว"
    ).length;



  return (

    <main className="min-h-screen bg-gray-100 p-8">


      <h1 className="text-3xl font-bold text-purple-700">
        📊 Dashboard ครู
      </h1>


      <p className="text-gray-600 mt-2">
        ระบบติดตามปัญหา Cyberbullying ภายในโรงเรียน
      </p>



      {/* Summary Cards */}

      <div className="grid grid-cols-3 gap-6 mt-8">


        <div className="bg-white rounded-2xl shadow p-6">

          <p className="text-gray-500">
            จำนวนเคสทั้งหมด
          </p>

          <h2 className="text-4xl font-bold text-purple-700">
            {total}
          </h2>

        </div>



        <div className="bg-white rounded-2xl shadow p-6">

          <p className="text-gray-500">
            รอตรวจสอบ
          </p>

          <h2 className="text-4xl font-bold text-blue-600">
            {pending}
          </h2>

        </div>



        <div className="bg-white rounded-2xl shadow p-6">

          <p className="text-gray-500">
            ดำเนินการแล้ว
          </p>

          <h2 className="text-4xl font-bold text-green-600">
            {done}
          </h2>

        </div>


      </div>




      {/* Table */}

      <div className="bg-white rounded-2xl shadow mt-8 p-6">


        <h2 className="text-xl font-bold mb-4">
          📋 รายการแจ้งเหตุ
        </h2>



        {
          reports.length===0 ?

          <p className="text-gray-500">
            ยังไม่มีข้อมูลการแจ้งเหตุ
          </p>


          :


          <table className="w-full">


            <thead>

              <tr className="border-b">

                <th className="text-left p-3">
                  ประเภท
                </th>

                <th className="text-left p-3">
                  รายละเอียด
                </th>

                <th className="text-left p-3">
                  วันที่
                </th>

                <th className="text-left p-3">
                  สถานะ
                </th>

              </tr>

            </thead>



            <tbody>

            {
              reports.map((item)=>(

                <tr
                  key={item.id}
                  className="border-b"
                >

                  <td className="p-3">
                    {item.type}
                  </td>


                  <td className="p-3">
                    {item.detail}
                  </td>


                  <td className="p-3">
                    {item.date}
                  </td>


                  <td className="p-3 text-blue-600">
                    {item.status}
                  </td>


                </tr>


              ))
            }

            </tbody>


          </table>

        }


      </div>


    </main>

  );

}