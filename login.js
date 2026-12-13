import { auth } from "./firebase.js";

import {
  signInWithEmailAndPassword,
  sendPasswordResetEmail
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

const form = document.getElementById("loginForm");
const message = document.getElementById("message");
const password = document.getElementById("password");

document.getElementById("togglePassword").addEventListener("click", function () {
  password.type = password.type === "password" ? "text" : "password";
  this.textContent = password.type === "password" ? "Show" : "Hide";
});

form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const pass = password.value;

  message.textContent = "Logging in...";

  try {
    await signInWithEmailAndPassword(auth, email, pass);

    message.style.color = "green";
    message.textContent = "Login successful!";

    window.location.href = "Product.html";

  } catch (error) {
    message.style.color = "red";

    if (error.code === "auth/invalid-credential") {
      message.textContent = "Incorrect email or password.";
    } else {
      message.textContent = "Login failed. Please try again.";
    }
  }
});

document.getElementById("forgotPassword").addEventListener("click", async function () {
  const email = document.getElementById("email").value.trim();

  if (!email) {
    message.textContent = "Enter your email address first.";
    return;
  }

  try {
    await sendPasswordResetEmail(auth, email);
    message.style.color = "green";
    message.textContent = "Password reset email sent.";
  } catch (error) {
    message.style.color = "red";
    message.textContent = "Could not send reset email. Check the email address.";
  }
});
