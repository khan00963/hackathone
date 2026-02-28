import { signupHandler } from "./firebase.js";

const signupForm = document.getElementById("signupForm");

signupForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const role = document.getElementById("role").value;

  if(password.length < 6){
    alert("Password min 6 chars");
    return;
  }
  if(!role){
    alert("Select role first");
    return;
  }

  await signupHandler(username, email, password, role);
});