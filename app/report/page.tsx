"use client";

import { useEffect, useState } from "react";
import { db } from "../lib/lib/firebase";
import { collection, addDoc } from "firebase/firestore";


export default function ReportPage() {


  const [form, setForm] = useState({

    name: "",
    grade: "",
    type: "",
    detail: "",

  });



  useEffect(() => {


    const params = new URLSearchParams(
      window.location.search
    );


    const aiMessage = params.get("message");



    if(aiMessage){


      setForm({

        name:"",
        grade:"",
        type:"Cyberbullying จากการสนทนา AI",
        detail:aiMessage,

      });


    }


  },[]);






  const submitReport = async () => {


    if(!form.detail){

      alert("กรุณากรอกรายละเอียดเหตุการณ์");

      return;

    }



    const newReport = {


      ...form,


      status:"รอตรวจสอบ",


      date:new Date()
      .toLocaleDateString("th-TH")


    };




    try{


      await addDoc(

        collection(db,"reports"),

        newReport

      );



      alert(
        "ส่งแจ้งเหตุเรียบร้อยแล้ว"
      );



      setForm({

        name:"",
        grade:"",
        type:"",
        detail:"",

      });



    }
    catch(error){


      console.log(error);

      alert(
        "เกิดข้อผิดพลาดในการส่งข้อมูล"
      );


    }


  };





  return (


    <main className="min-h-screen bg-purple-50 p-8">


      <div className="max-w-xl mx-auto bg-white rounded-xl shadow p-6">


        <h1 className="text-2xl font-bold text-purple-700 mb-5">

          🛡️ Cyber Care แจ้งเหตุ Cyberbullying

        </h1>




        <input

          className="border p-2 w-full mb-3 rounded"

          placeholder="ชื่อผู้แจ้ง (ไม่ระบุก็ได้)"

          value={form.name}

          onChange={(e)=>

            setForm({

              ...form,

              name:e.target.value

            })

          }

        />





        <input

          className="border p-2 w-full mb-3 rounded"

          placeholder="ระดับชั้น"

          value={form.grade}

          onChange={(e)=>

            setForm({

              ...form,

              grade:e.target.value

            })

          }

        />





        <select

          className="border p-2 w-full mb-3 rounded"

          value={form.type}

          onChange={(e)=>

            setForm({

              ...form,

              type:e.target.value

            })

          }

        >


          <option value="">

            เลือกประเภทปัญหา

          </option>


          <option>

            Cyberbullying จากการสนทนา AI

          </option>


          <option>

            ด่าทอ ล้อเลียน

          </option>


          <option>

            เผยแพร่ข้อมูลส่วนตัว

          </option>


          <option>

            ข่มขู่

          </option>


          <option>

            ปลอมบัญชี

          </option>


        </select>






        <textarea

          className="border p-2 w-full mb-3 rounded h-32"

          placeholder="รายละเอียดเหตุการณ์"

          value={form.detail}

          onChange={(e)=>

            setForm({

              ...form,

              detail:e.target.value

            })

          }

        />





        <button


          onClick={submitReport}


          className="bg-purple-600 text-white px-5 py-2 rounded-lg"


        >

          📢 ส่งแจ้งเหตุ


        </button>




      </div>


    </main>


  );


}