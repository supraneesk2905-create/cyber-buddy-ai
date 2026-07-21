"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { auth, db } from "../lib/firebase";
import {
  onAuthStateChanged,
  signOut,
} from "firebase/auth";

import {
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  updateDoc,
} from "firebase/firestore";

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
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [teacherEmail, setTeacherEmail] = useState("");

  useEffect(() => {

    const unsubscribe = onAuthStateChanged(
      auth,
      async (user) => {

        if (!user) {
          router.replace("/login");
          return;
        }

        setTeacherEmail(user.email || "");

        try {

          const userDoc = await getDoc(
            doc(db, "users", user.uid)
          );

          if (!userDoc.exists()) {
            alert("ไม่พบข้อมูลผู้ใช้");
            await signOut(auth);
            router.replace("/login");
            return;
          }

          const role = userDoc.data().role;

alert("Email : " + user.email);
alert("Role : " + role);

// ปิดการเช็กชั่วคราว
// if (role !== "teacher") {
//   router.replace("/chat");
//   return;
// }

await loadReports();
          await loadReports();

        } catch (err) {
          console.error(err);
          alert("เกิดข้อผิดพลาด");
        }

        setLoading(false);

      }
    );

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

    } catch (err) {
      console.error(err);
    }

  }

  async function updateStatus(
    id: string,
    status: string
  ) {

    try {

      await updateDoc(
        doc(db, "reports", id),
        {
          status,
        }
      );

      loadReports();

    } catch (err) {
      console.error(err);
    }

  }

  async function logout() {

    await signOut(auth);

    router.replace("/login");

  }

  const filteredReports = useMemo(() => {

    return reports.filter((report) =>
      report.message
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  }, [reports, search]);

  const total = reports.length;

  const waiting = reports.filter(
    (r) => r.status === "รอตรวจสอบ"
  ).length;

  const processing = reports.filter(
    (r) => r.status === "กำลังดำเนินการ"
  ).length;

  const finished = reports.filter(
    (r) => r.status === "แก้ไขแล้ว"
  ).length;

  if (loading) {

    return (

      <main className="min-h-screen flex items-center justify-center">

        <h1 className="text-2xl font-bold">
          กำลังโหลด Dashboard...
        </h1>

      </main>

    );

  }

  return (

    <main className="min-h-screen bg-gray-100">

      <div className="bg-purple-700 text-white p-6 shadow">

        <div className="max-w-7xl mx-auto flex justify-between items-center">

          <div>

            <h1 className="text-3xl font-bold">
              🤖 CyberBuddyAI Dashboard
            </h1>

            <p className="text-purple-100 mt-1">
              {teacherEmail}
            </p>

          </div>

          <div className="flex gap-3">

            <button
              onClick={loadReports}
              className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-xl"
            >
              🔄 รีเฟรช
            </button>

            <button
              onClick={logout}
              className="bg-red-600 hover:bg-red-700 px-5 py-2 rounded-xl"
            >
              ออกจากระบบ
            </button>

          </div>

        </div>

      </div>

      <div className="max-w-7xl mx-auto p-6">
                {/* การ์ดสรุป */}

        <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">

          <div className="bg-white rounded-2xl shadow p-5 border-l-8 border-purple-600">

            <p className="text-gray-500">
              📄 รายงานทั้งหมด
            </p>

            <h2 className="text-4xl font-bold text-purple-700 mt-2">
              {total}
            </h2>

          </div>

          <div className="bg-white rounded-2xl shadow p-5 border-l-8 border-yellow-500">

            <p className="text-gray-500">
              ⏳ รอตรวจสอบ
            </p>

            <h2 className="text-4xl font-bold text-yellow-600 mt-2">
              {waiting}
            </h2>

          </div>

          <div className="bg-white rounded-2xl shadow p-5 border-l-8 border-blue-600">

            <p className="text-gray-500">
              🔄 กำลังดำเนินการ
            </p>

            <h2 className="text-4xl font-bold text-blue-600 mt-2">
              {processing}
            </h2>

          </div>

          <div className="bg-white rounded-2xl shadow p-5 border-l-8 border-green-600">

            <p className="text-gray-500">
              ✅ แก้ไขแล้ว
            </p>

            <h2 className="text-4xl font-bold text-green-600 mt-2">
              {finished}
            </h2>

          </div>

        </div>

        {/* ค้นหา */}

        <div className="bg-white rounded-2xl shadow p-5 mb-6">

          <input
            type="text"
            placeholder="🔍 ค้นหาข้อความในรายงาน..."
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
            className="w-full border rounded-xl p-3"
          />

        </div>

        {/* รายงาน */}

        <div className="space-y-5">

          {filteredReports.map((report)=>(

            <div
              key={report.id}
              className="bg-white rounded-2xl shadow-lg p-6"
            >

              <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">

                <div>

                  <h2 className="text-xl font-bold text-purple-700">
                    📝 รายงาน Cyberbullying
                  </h2>

                  <p className="text-gray-500 text-sm mt-1">
                    ID : {report.id}
                  </p>

                </div>

                <select
                  value={report.status}
                  onChange={(e)=>
                    updateStatus(
                      report.id,
                      e.target.value
                    )
                  }
                  className="border rounded-xl px-4 py-2"
                >

                  <option value="รอตรวจสอบ">
                    รอตรวจสอบ
                  </option>

                  <option value="กำลังดำเนินการ">
                    กำลังดำเนินการ
                  </option>

                  <option value="แก้ไขแล้ว">
                    แก้ไขแล้ว
                  </option>

                </select>

              </div>

              <div className="mt-5">

                <p className="text-gray-700 whitespace-pre-line leading-7">
                  {report.message}
                </p>

              </div>

              <div className="flex flex-wrap gap-3 mt-6">

                <span className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full">

                  ระดับ :
                  {" "}
                  {report.level}

                </span>

                <span
                  className={`px-4 py-2 rounded-full text-white

                  ${
                    report.status==="รอตรวจสอบ"

                    ? "bg-yellow-500"

                    : report.status==="กำลังดำเนินการ"

                    ? "bg-blue-600"

                    : "bg-green-600"

                  }

                  `}
                >

                  {report.status}

                </span>

              </div>

              {report.createdAt && (

                <p className="text-sm text-gray-500 mt-5">

                  📅{" "}

                  {report.createdAt
                    .toDate()
                    .toLocaleString("th-TH")}

                </p>

              )}

            </div>

          ))}
                    {filteredReports.length === 0 && (

            <div className="bg-white rounded-2xl shadow p-10 text-center">

              <h2 className="text-2xl font-bold text-gray-500">
                📭 ยังไม่พบรายงาน
              </h2>

              <p className="text-gray-400 mt-2">
                ไม่มีข้อมูลที่ตรงกับคำค้นหา
              </p>

            </div>

          )}

        </div>

      </div>

    </main>

  );

}