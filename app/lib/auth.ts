import { auth, db } from "./firebase";
import { signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

export async function getUserRole() {
  const user = auth.currentUser;

  if (!user) {
    return null;
  }

  const userDoc = await getDoc(doc(db, "users", user.uid));

  if (userDoc.exists()) {
    return userDoc.data().role;
  }

  return null;
}
export async function logout() {
  await signOut(auth);
}