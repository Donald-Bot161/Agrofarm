
import { auth, db } from "./firebase.js";

import {
  createUserWithEmailAndPassword,
  updateProfile
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

import {
  doc,
  setDoc
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

const form = document.getElementById("signupForm");
const message = document.getElementById("message");
const password = document.getElementById("password");

document.getElementById("togglePassword").addEventListener("click", function () {
  password.type = password.type === "password" ? "text" : "password";
  this.textContent = password.type === "password" ? "Show" : "Hide";
});

form.addEventListener("submit", async function(e) {
  e.preventDefault();

  const name = document.getElementById("fullname").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const pass = password.value;
  const confirm = document.getElementById("confirmPassword").value;

  if (pass.length < 8) {
    message.textContent = "Password must contain at least 8 characters.";
    return;
  }

  if (pass !== confirm) {
    message.textContent = "Passwords do not match.";
    return;
  }

  message.style.color = "#247b36";
  message.textContent = "Creating your account...";

  try {
    const result = await createUserWithEmailAndPassword(
      auth, email, pass
    );

    await updateProfile(result.user, {
      displayName: name
    });

    await setDoc(doc(db, "users", result.user.uid), {
      fullName: name,
      email: email,
      phone: phone,
      createdAt: new Date()
    });

    message.textContent = "Account created successfully!";

    window.location.href = "Product.html";

  } catch (error) {
    console.error("Registration error:", error);

    message.style.color = "red";
    message.textContent = error.code + ": " + error.message;
  }
});

