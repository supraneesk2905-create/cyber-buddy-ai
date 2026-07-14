"use client";

import { useEffect, useState } from "react";


export default function HistoryPage(){

  const [reports,setReports] = useState<any[]>([]);


  useEffect(()=>{

    const data =
      JSON.parse(localStorage.getItem("reports") || "[]");

    setReports(data);

  },[]);



  return (

    <main className="min-h-screen bg-gray-100 p-8">


      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow p-8">


        <h1 className="text-3xl font-bold text-purple-700">
          📋 ประวัติการแจ้ง
        </h1>


        <p className="text-gray-600 mt-2">
          รายการปัญหา Cyberbullying ที่เคยแจ้งไว้
        </p>



        <div className="mt-6 space-y-4">


        {
          reports.length === 0 ? (

            <p className="text-gray-500">
              ยังไม่มีประวัติการแจ้ง
            </p>

          )

          :

          (

            reports.map((item)=>(

              <div
                key={item.id}
                className="border rounded-xl p-5"
              >

                <h2 className="font-bold text-lg">
                  {item.type}
                </h2>


                <p className="mt-2 text-gray-600">
                  {item.detail}
                </p>


                <div className="mt-3 text-sm">

                  วันที่:
                  {" "}
                  {item.date}

                </div>


                <div className="text-blue-600 mt-1">

                  สถานะ:
                  {" "}
                  {item.status}

                </div>


              </div>


            ))

          )

        }


        </div>


      </div>


    </main>

  );

}