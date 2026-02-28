// login.js
import { loginHandler } from "./firebase.js";

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const role = document.getElementById("role").value;

  if(!role){
    alert("Select role first.");
    return;
  }

  await loginHandler(email, password, role);
});