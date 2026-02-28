import { auth, db, logoutHandler } from "./firebase.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-auth.js";
import { doc, getDoc, updateDoc } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-firestore.js";

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const bioInput = document.getElementById("bio");

const editBtn = document.getElementById("editBtn");
const saveBtn = document.getElementById("saveBtn");

let currentUID = null;

document.addEventListener("DOMContentLoaded", () => {

  // LOGOUT BUTTON
  const logoutBtn = document.getElementById("logoutBtn");
  if(logoutBtn){
    logoutBtn.addEventListener("click", async () => {
      await logoutHandler();
    });
  }

  // GET USER DATA
  onAuthStateChanged(auth, async (user) => {
    if(!user){
      window.location.href = "login.html";
      return;
    }

    currentUID = user.uid;
    console.log("User UID:", currentUID);
    
    const docRef = doc(db, "users", currentUID);
    const snap = await getDoc(docRef);

    if(snap.exists()){
      const data = snap.data();
      console.log("User Data:", data);
      nameInput.value = data.username || "";
      emailInput.value = data.email || "";
      bioInput.value = data.bio || "";
    } else {
      console.log("❌ No user document found!");
      alert("Profile not found! Please signup again.");
    }
  });

  // ENABLE EDIT MODE
  editBtn.addEventListener("click", () => {
    nameInput.disabled = false;
    bioInput.disabled = false;

    editBtn.classList.add("d-none");
    saveBtn.classList.remove("d-none");
  });

  // SAVE CHANGES
  saveBtn.addEventListener("click", async () => {
    try{
      console.log("Updating for UID:", currentUID);
      
      await updateDoc(doc(db, "users", currentUID), {
        username: nameInput.value,
        bio: bioInput.value
      });
      
      alert("✅ Profile Updated Successfully!");
      
      nameInput.disabled = true;
      bioInput.disabled = true;

      editBtn.classList.remove("d-none");
      saveBtn.classList.add("d-none");
    } catch(error){
      console.log("❌ Error:", error);
      alert("Update failed! Error: " + error.message);
    }
  });
});