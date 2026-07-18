"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { db, auth } from "../lib/firebase";
import { onAuthStateChanged } from "firebase/auth";
import {
  collection,
  getDocs,
  orderBy,
  query,
  doc,
  updateDoc,
} from "firebase/firestore";
import { signOut } from "firebase/auth";

type Report = {
  id: string;
  message: string;
  level: string;
  status: string;
  createdAt?: any;
};

export default function DashboardPage() {
  const router = useRouter();

  const [reports, setReports] = useState<Report[]>([]);

  useEffect(() => {

  const unsubscribe = onAuthStateChanged(auth, (user) => {

    if (!user) {
      router.push("/login");
      return;
    }


    if (user.email !== "teacher@test.com") {
      router.push("/chat");
      return;
    }


    loadReports();

  });


  return () => unsubscribe();

}, []);

  async function loadReports() {
    try {
      const q = query(
        collection(db, "reports"),
        orderBy("createdAt", "desc")
      );

      const snapshot = await getDocs(q);

      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Report[];

      setReports(data);
    } catch (error) {
      console.error(error);
    }
  }

  async function updateStatus(id: string, status: string) {
    try {
      await updateDoc(doc(db, "reports", id), {
        status,
      });

      loadReports();
    } catch (error) {
      console.error(error);
    }
  }

  async function logout() {
    await signOut(auth);
    router.push("/login");
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-5xl mx-auto">

        <div className="flex justify-between items-center mb-6">

          <h1 className="text-3xl font-bold text-purple-700">
            📊 CyberBuddyAI Dashboard
          </h1>

          <div className="flex gap-3">

            <button
              onClick={loadReports}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl"
            >
              🔄 รีเฟรช
            </button>

            <button
              onClick={logout}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl"
            >
              ออกจากระบบ
            </button>

          </div>

        </div>

        <div className="bg-white rounded-xl shadow p-5 mb-6">
<div className="grid grid-cols-3 gap-4 mb-6">

  <div className="bg-yellow-100 p-4 rounded-xl">
    <p>รอตรวจสอบ</p>
    <h2 className="text-3xl font-bold">
      {reports.filter(
        r => r.status === "รอตรวจสอบ"
      ).length}
    </h2>
  </div>


  <div className="bg-blue-100 p-4 rounded-xl">
    <p>กำลังดำเนินการ</p>
    <h2 className="text-3xl font-bold">
      {reports.filter(
        r => r.status === "กำลังดำเนินการ"
      ).length}
    </h2>
  </div>


  <div className="bg-green-100 p-4 rounded-xl">
    <p>แก้ไขแล้ว</p>
    <h2 className="text-3xl font-bold">
      {reports.filter(
        r => r.status === "แก้ไขแล้ว"
      ).length}
    </h2>
  </div>

</div>
          <h2 className="text-xl font-bold">
            จำนวนรายงานทั้งหมด
          </h2>

          <p className="text-4xl text-purple-600 font-bold">
            {reports.length}
          </p>

        </div>

        <div className="space-y-4">

          {reports.map((report) => (

            <div
              key={report.id}
              className="bg-white rounded-xl shadow p-5"
            >

              <h3 className="font-bold text-lg">
                📝 รายละเอียดเหตุการณ์
              </h3>

              <p className="mt-3 whitespace-pre-line">
                {report.message}
              </p>

              <div className="flex flex-wrap gap-3 mt-4">

                <span className="bg-yellow-100 px-3 py-1 rounded">
                  ระดับ: {report.level}
                </span>

                <span
                  className={`px-3 py-1 rounded text-white ${
                    report.status === "รอตรวจสอบ"
                      ? "bg-yellow-500"
                      : report.status === "กำลังดำเนินการ"
                      ? "bg-blue-600"
                      : "bg-green-600"
                  }`}
                >
                  {report.status}
                </span>

              </div>

              <div className="flex gap-3 mt-5">

                <button
                  onClick={() =>
                    updateStatus(
                      report.id,
                      "กำลังดำเนินการ"
                    )
                  }
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                >
                  กำลังดำเนินการ
                </button>

                <button
                  onClick={() =>
                    updateStatus(
  report.id,
  "แก้ไขแล้ว"
)
                  }
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
                >
                  เสร็จสิ้น
                </button>

              </div>

              {report.createdAt && (

                <p className="text-sm text-gray-500 mt-4">

                  📅{" "}
                  {report.createdAt
                    .toDate()
                    .toLocaleString("th-TH")}

                </p>

              )}

            </div>

          ))}

          {reports.length === 0 && (

            <div className="bg-white rounded-xl shadow p-5 text-center text-gray-500">

              ยังไม่มีรายงาน

            </div>

          )}

        </div>

      </div>

    </main>
  );
}