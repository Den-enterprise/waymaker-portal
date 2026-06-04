import { auth } from "./firebase-config.js";

import {
  GoogleAuthProvider,
  signInWithPopup,
  signOut
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

const provider = new GoogleAuthProvider();

export async function loginGoogle() {
  return await signInWithPopup(auth, provider);
}

export async function logout() {
  return await signOut(auth);
}