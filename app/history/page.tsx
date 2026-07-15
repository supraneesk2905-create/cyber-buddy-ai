"use client";

import { useEffect, useState } from "react";
import { db } from "../lib/lib/firebase";
import {
  collection,
  getDocs
} from "firebase/firestore";


export default function HistoryPage() {


  const [reports, setReports] = useState<any[]>([]);



  const loadReports = async()=>{


    const snapshot = await getDocs(
      collection(db,"reports")
    );



    const data = snapshot.docs.map((doc)=>({

      id: doc.id,

      ...doc.data()

    }));



    setReports(data);


  };





  useEffect(()=>{

    loadReports();

  },[]);






  return (

    <main className="min-h-screen bg-purple-50 p-8">


      <div className="max-w-4xl mx-auto">


        <h1 className="text-3xl font-bold text-purple-700 mb-6">

          📋 ประวัติการแจ้งเหตุ

        </h1>





        {
          reports.length === 0 ?


          (

            <div className="bg-white rounded-xl shadow p-6">

              ยังไม่มีข้อมูลการแจ้งเหตุ

            </div>


          )


          :


          (

            <div className="space-y-4">


              {
                reports.map((item)=>(


                  <div

                    key={item.id}

                    className="bg-white rounded-xl shadow p-5"

                  >



                    <h2 className="text-xl font-bold text-purple-700">

                      {item.type}

                    </h2>




                    <p className="mt-2">

                      👤 ผู้แจ้ง:
                      {" "}
                      {item.name || "ไม่ระบุ"}

                    </p>




                    <p>

                      🏫 ระดับชั้น:
                      {" "}
                      {item.grade || "ไม่ระบุ"}

                    </p>





                    <p className="mt-2">

                      📝 รายละเอียด:

                    </p>



                    <p className="bg-gray-100 rounded p-3">

                      {item.detail}

                    </p>





                    <p className="text-sm text-gray-500 mt-3">

                      📅 {item.date}

                    </p>





                    <span className="inline-block mt-3 bg-yellow-100 px-4 py-1 rounded-full">

                      {item.status}

                    </span>



                  </div>


                ))
              }


            </div>


          )

        }



      </div>


    </main>

  );

}