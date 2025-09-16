// ✅ Add your own Firebase config here
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-storage.js";

// 🟡 Replace with your Firebase project config
const firebaseConfig = {
  apiKey: "YOUR-API-KEY",
  authDomain: "YOUR-PROJECT.firebaseapp.com",
  projectId: "YOUR-PROJECT-ID",
  storageBucket: "YOUR-PROJECT.appspot.com",
  messagingSenderId: "SENDER-ID",
  appId: "APP-ID"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const storage = getStorage(app);

export { db, storage };
// Firebase se data laane wala part
onSnapshot(collection(db, "moments"), (snapshot) => {
  // Yeh part check karo
  snapshot.docs.forEach((doc) => {
    const data = doc.data();
    // console.log(data); // Yeh lagake dekh, kya aa raha hai
    // HTML mein insert kar raha hai ya nahi
  });
});
