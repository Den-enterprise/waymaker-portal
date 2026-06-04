import { auth, db } from "./firebase-config.js";

import {
  doc,
  getDoc,
  setDoc
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

import {
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

onAuthStateChanged(auth, async (user) => {

  if (!user) return;

  const ref = doc(db, "users", user.uid);

  const snapshot = await getDoc(ref);

  if (!snapshot.exists()) {

    await setDoc(ref, {
      uid: user.uid,
      name: user.displayName,
      email: user.email,
      role: "creator",
      access: "creator",
      avatar: user.photoURL || ""
    });
  }

});