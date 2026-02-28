// firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js";
import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged 
} from "https://www.gstatic.com/firebasejs/12.8.0/firebase-auth.js";
import { getFirestore, doc, setDoc, getDoc } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-firestore.js";

// ✅ Your real Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCuzQaoZda8yhe6oO0Ty1JVJGyZr2YO_ik",
  authDomain: "practice-36fdd.firebaseapp.com",
  projectId: "practice-36fdd",
  storageBucket: "practice-36fdd.firebasestorage.app",
  messagingSenderId: "523735616730",
  appId: "1:523735616730:web:fd50e833075e0d9226a9e3"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// ================= SIGNUP =================
const signupHandler = async (username, email, password, role) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    await setDoc(doc(db, "users", user.uid), {
      username,
      email,
      role,
      bio: "",
      createdAt: new Date()
    });

    alert("Account created! Redirecting to login...");
    window.location.href = "login.html";
  } catch (error) {
    alert(error.message);
  }
};

// ================= LOGIN =================
const loginHandler = async (email, password, selectedRole) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    const snap = await getDoc(doc(db, "users", user.uid));
    if(!snap.exists()){
      alert("User not found!");
      await signOut(auth);
      return;
    }

    const userData = snap.data();
    if(userData.role !== selectedRole){
      alert(`Role mismatch! You are ${userData.role}`);
      await signOut(auth);
      return;
    }

    // ✅ Login successful, redirect
    window.location.href = "dashboard.html";

  } catch(error){
    alert(error.message);
  }
};

// ================= LOGOUT =================
const logoutHandler = async () => {
  await signOut(auth);
  window.location.href = "login.html";
};

// ================= AUTH GUARD =================
const authGuard = () => {
  onAuthStateChanged(auth, (user) => {
    if(!user){
      window.location.href = "login.html";
    }
  });
};

export { signupHandler, loginHandler, logoutHandler, authGuard, auth, db };