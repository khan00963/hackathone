import { auth, logoutHandler, db } from "./firebase.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-auth.js";
import { collection, addDoc, getDocs, query, where, orderBy } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-firestore.js";

// Elements
const logoutBtn = document.getElementById("logoutBtn");
const usernameDisplay = document.getElementById("username");
const roleDisplay = document.getElementById("roleDisplay");

const myPatientsLink = document.getElementById("myPatientsLink");
const myPatientsSection = document.getElementById("myPatientsSection");
const patientsList = document.createElement("div");
patientsList.id = "patientsList";
myPatientsSection.appendChild(patientsList);

// Modals
const patientModal = document.getElementById("patientModal");
const closeModal = document.getElementById("closeModal");
const modalTitle = document.getElementById("modalTitle");
const patientForm = document.getElementById("patientForm");
const patientName = document.getElementById("patientName");
const patientAge = document.getElementById("patientAge");
const patientGender = document.getElementById("patientGender");
const patientContact = document.getElementById("patientContact");
const patientNotes = document.getElementById("patientNotes");

const profileModal = document.getElementById("profileModal");
const closeProfileModal = document.getElementById("closeProfileModal");
const profileName = document.getElementById("profileName");
const profileAge = document.getElementById("profileAge");
const profileGender = document.getElementById("profileGender");
const profileContact = document.getElementById("profileContact");
const profileNotes = document.getElementById("profileNotes");

const historyModal = document.getElementById("historyModal");
const closeHistoryModal = document.getElementById("closeHistoryModal");
const historyTimeline = document.getElementById("historyTimeline");

// Logout
logoutBtn.addEventListener("click", async()=>await logoutHandler());

// Auth Guard
onAuthStateChanged(auth, async(user)=>{
  if(!user) { window.location.href="login.html"; return; }
  usernameDisplay.textContent = user.email;
  roleDisplay.textContent = "Patient";
  await loadPatients();
});

// Toggle My Patients
myPatientsLink.addEventListener("click", e=>{
  e.preventDefault();
  myPatientsSection.classList.toggle("hidden");
});

// Close Modals
closeModal.addEventListener("click", ()=>patientModal.classList.add("hidden"));
closeProfileModal.addEventListener("click", ()=>profileModal.classList.add("hidden"));
closeHistoryModal.addEventListener("click", ()=>historyModal.classList.add("hidden"));

// Add Patient
document.getElementById("addPatientBtn").addEventListener("click", ()=>{
  modalTitle.textContent = "Add Patient";
  patientForm.reset();
  patientModal.classList.remove("hidden");
});

// Edit Patient (shows list to pick and edit)
document.getElementById("editPatientBtn").addEventListener("click", ()=>{
  modalTitle.textContent = "Edit Patient";
  patientForm.reset();
  patientModal.classList.remove("hidden");
});

// Save Patient
patientForm.addEventListener("submit", async e=>{
  e.preventDefault();
  try{
    await addDoc(collection(db,"patients"),{
      name:patientName.value,
      age:patientAge.value,
      gender:patientGender.value,
      contact:patientContact.value,
      notes:patientNotes.value,
      createdBy:auth.currentUser.uid,
      createdAt:new Date()
    });
    alert("Patient saved!");
    patientModal.classList.add("hidden");
    await loadPatients();
  }catch(err){ console.error(err); alert("Error saving patient: "+err.message);}
});

// Load Patients
async function loadPatients(){
  patientsList.innerHTML="";
  const q = query(collection(db,"patients"), where("createdBy","==",auth.currentUser.uid), orderBy("createdAt"));
  const snap = await getDocs(q);
  snap.forEach(doc=>{
    const data = doc.data();
    const card = document.createElement("div");
    card.className="patient-card";
    card.textContent = data.name+" ("+data.age+" y/o)";
    card.addEventListener("click", ()=> showPatientProfile(data));
    patientsList.appendChild(card);
  });
}

// Show Patient Profile
function showPatientProfile(data){
  profileName.textContent = data.name;
  profileAge.textContent = data.age;
  profileGender.textContent = data.gender;
  profileContact.textContent = data.contact;
  profileNotes.textContent = data.notes || "-";
  profileModal.classList.remove("hidden");
}