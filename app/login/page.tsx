"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../lib/firebase";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const login = async () => {
    setError("");
    setLoading(true);

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      const uid = userCredential.user.uid;

      const userDoc = await getDoc(doc(db, "users", uid));

      if (!userDoc.exists()) {
        setError("ไม่พบข้อมูลผู้ใช้");
        setLoading(false);
        return;
      }

      const role = userDoc.data().role;

console.log("ROLE =", role);
      if (role === "teacher") {
        router.push("/dashboard");
      } else {
        router.push("/chat");
      }

    } catch (err: any) {
      console.error(err);
      setError("อีเมลหรือรหัสผ่านไม่ถูกต้อง");
    }

    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-purple-50 flex items-center justify-center">

      <div className="bg-white shadow-xl rounded-2xl p-8 w-96">

        <h1 className="text-3xl font-bold text-center text-purple-700">
          🤖 CyberBuddyAI
        </h1>

        <p className="text-center text-gray-500 mt-2">
          เข้าสู่ระบบ
        </p>

        <input
          className="border rounded-xl p-3 w-full mt-6"
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          className="border rounded-xl p-3 w-full mt-3"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          onKeyDown={(e)=>{
            if(e.key==="Enter"){
              login();
            }
          }}
        />

        {error && (
          <p className="text-red-500 mt-3">
            {error}
          </p>
        )}

        <button
          onClick={login}
          disabled={loading}
          className="bg-purple-700 text-white w-full mt-5 p-3 rounded-xl"
        >
          {loading ? "กำลังเข้าสู่ระบบ..." : "เข้าสู่ระบบ"}
        </button>

        <button
          onClick={()=>router.push("/register")}
          className="border border-purple-700 text-purple-700 w-full mt-3 p-3 rounded-xl"
        >
          สมัครสมาชิก
        </button>

      </div>

    </main>
  );
}