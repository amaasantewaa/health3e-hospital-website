// LOGIN PAGE
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBV1W7K4p_BrVHHU1niehFZnlmSzO_b3uU",
  authDomain: "e-medical-clinic.firebaseapp.com",
  projectId: "e-medical-clinic",
  appId: "1:598850570443:web:4233ed1a182002a644334e",
};

initializeApp(firebaseConfig);
const auth = getAuth();

document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  signInWithEmailAndPassword(auth, email, password)
    .then(() => alert("Login Successful!"))
    .catch((error) => alert(error.message));
});
