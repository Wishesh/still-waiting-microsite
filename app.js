// Firebase imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.5.2/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/10.5.2/firebase-firestore.js";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyBvAGM5-h-cRFiIoHInj4sn-9PSWGsAK80",
  authDomain: "still-waiting-fbeb8.firebaseapp.com",
  projectId: "still-waiting-fbeb8",
  storageBucket: "still-waiting-fbeb8.firebasestorage.app",
  messagingSenderId: "973413206524",
  appId: "1:973413206524:web:bf925162b263e5f3120a79",
  measurementId: "G-LJ0ZJ21RJN"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Handle form submit
document.getElementById("nameForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const dogName = document.getElementById("dogName").value;

  try {
    await addDoc(collection(db, "pawprints"), {
      name: dogName,
      timestamp: new Date()
    });
    document.getElementById("confirmation").textContent = `Thanks! You've lit a pawprint for ${dogName} 🐾`;
    document.getElementById("nameForm").reset();
    drawPawprint();
  } catch (error) {
    document.getElementById("confirmation").textContent = "Something went wrong. Try again.";
    console.error(error);
  }
});

// Fake map pawprint draw (placeholder animation)
function drawPawprint() {
  const canvas = document.getElementById("indiaMap");
  const ctx = canvas.getContext("2d");
  const x = Math.random() * 380;
  const y = Math.random() * 380;

  ctx.fillStyle = "#ff6f61";
  ctx.beginPath();
  ctx.arc(x, y, 5, 0, 2 * Math.PI);
  ctx.fill();
}
