import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBQlQXGUuyhrxRnEK8baUzbeqj6joTe3A",
  authDomain: "aesreg.firebaseapp.com",
  projectId: "aesreg",
  storageBucket: "aesreg.firebasestorage.app",
  messagingSenderId: "300387447337",
  appId: "1:300387447337:web:9d6a21d7811fec77bee238"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

window.registerStudent = async function () {
  const name = document.getElementById("name").value;
  const school = document.getElementById("school").value;
  const category = document.getElementById("category").value;
  const phone = document.getElementById("phone").value;

  await addDoc(collection(db, "registrations"), {
    name,
    school,
    category,
    phone
  });

  alert("Registration Successful!");
}