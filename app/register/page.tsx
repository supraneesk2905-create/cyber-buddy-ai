"use client";

import { useState } from "react";
import { auth, db } from "../lib/lib/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [classroom, setClassroom] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const register = async () => {
    try {
      const userCredential =
        await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

      await setDoc(
        doc(db, "users", userCredential.user.uid),
        {
          name,
          classroom,
          email,
          role: "student",
          createdAt: new Date()
        }
      );

      setSuccess("สมัครสมาชิกสำเร็จ");

      setTimeout(() => {
        router.push("/login");
      }, 1500);

    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <main className="min-h-screen flex justify-center items-center bg-purple-50">

      <div className="bg-white p-8 rounded-2xl shadow w-96">

        <h1 className="text-3xl font-bold text-center text-purple-700">
          สมัครสมาชิก
        </h1>

        <input
          className="border p-3 rounded-xl w-full mt-5"
          placeholder="ชื่อ-นามสกุล"
          value={name}
          onChange={(e)=>setName(e.target.value)}
        />

        <input
          className="border p-3 rounded-xl w-full mt-3"
          placeholder="ห้อง เช่น ป.6/1"
          value={classroom}
          onChange={(e)=>setClassroom(e.target.value)}
        />

        <input
          className="border p-3 rounded-xl w-full mt-3"
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          className="border p-3 rounded-xl w-full mt-3"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />

        {error && (
          <p className="text-red-500 mt-3">{error}</p>
        )}

        {success && (
          <p className="text-green-600 mt-3">{success}</p>
        )}

        <button
          onClick={register}
          className="bg-purple-700 text-white w-full mt-5 p-3 rounded-xl"
        >
          สมัครสมาชิก
        </button>

      </div>

    </main>
  );
}