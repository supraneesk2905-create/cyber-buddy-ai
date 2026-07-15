"use client";

import { useEffect, useState } from "react";
import { db } from "../lib/lib/firebase";
import {
  collection,
  getDocs,
  doc,
  updateDoc
} from "firebase/firestore";


export default function DashboardPage() {


  const [reports, setReports] = useState<any[]>([]);



  // ดึงข้อมูลจาก Firebase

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





  // เปลี่ยนสถานะ

  const updateStatus = async(
    id:string,
    status:string
  )=>{


    await updateDoc(

      doc(db,"reports",id),

      {

        status:status

      }

    );


    loadReports();


  };





  const total = reports.length;



  const pending =
    reports.filter(
      item=>item.status==="รอตรวจสอบ"
    ).length;



  const helping =
    reports.filter(
      item=>item.status==="กำลังช่วยเหลือ"
    ).length;



  const done =
    reports.filter(
      item=>item.status==="แก้ไขแล้ว"
    ).length;





  return (

    <main className="min-h-screen bg-gray-100 p-8">


      <h1 className="text-3xl font-bold text-purple-700">

        📊 Dashboard ครู

      </h1>


      <p className="text-gray-600 mt-2">

        ระบบติดตามปัญหา Cyberbullying ภายในโรงเรียน

      </p>





      <div className="grid grid-cols-4 gap-5 mt-8">


        <div className="bg-white rounded-xl shadow p-5">

          <p>เคสทั้งหมด</p>

          <h2 className="text-4xl font-bold text-purple-700">

            {total}

          </h2>

        </div>



        <div className="bg-white rounded-xl shadow p-5">

          <p>รอตรวจสอบ</p>

          <h2 className="text-4xl font-bold text-blue-600">

            {pending}

          </h2>

        </div>




        <div className="bg-white rounded-xl shadow p-5">

          <p>กำลังช่วยเหลือ</p>

          <h2 className="text-4xl font-bold text-orange-600">

            {helping}

          </h2>

        </div>




        <div className="bg-white rounded-xl shadow p-5">

          <p>แก้ไขแล้ว</p>

          <h2 className="text-4xl font-bold text-green-600">

            {done}

          </h2>

        </div>



      </div>






      <div className="bg-white rounded-xl shadow mt-8 p-6">


        <h2 className="text-xl font-bold mb-5">

          📋 รายการแจ้งเหตุ

        </h2>




        <table className="w-full">


          <thead>

            <tr className="border-b">

              <th className="p-3 text-left">
                ประเภท
              </th>


              <th className="p-3 text-left">
                รายละเอียด
              </th>


              <th className="p-3 text-left">
                วันที่
              </th>


              <th className="p-3 text-left">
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




              <td className="p-3">


                <select

                  className="border rounded p-2"

                  value={item.status}

                  onChange={(e)=>

                    updateStatus(
                      item.id,
                      e.target.value
                    )

                  }

                >


                  <option>
                    รอตรวจสอบ
                  </option>


                  <option>
                    กำลังช่วยเหลือ
                  </option>


                  <option>
                    แก้ไขแล้ว
                  </option>


                </select>


              </td>


            </tr>


          ))


          }


          </tbody>


        </table>



      </div>



    </main>

  );

}