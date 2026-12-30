import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-analytics.js";
import {
  getFirestore,
  collection,
  onSnapshot,
  addDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAu1o43qjKZkMaWYk4tQhYmZamdfPXYjaM",
  authDomain: "riya-mobile-13a97.firebaseapp.com",
  projectId: "riya-mobile-13a97",
  storageBucket: "riya-mobile-13a97.firebasestorage.app",
  messagingSenderId: "242634546953",
  appId: "1:242634546953:web:f9ef85caf8aa85d8cf3dd8",
  measurementId: "G-ZZHCTLJMKB"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const analytics = getAnalytics(app);

const productsCollection = collection(db, "products");
const container = document.getElementById("products-container");
const stockForm = document.getElementById("stock-form");

// Real-time updates
onSnapshot(productsCollection, (snapshot) => {
  if (!container) return;
  container.innerHTML = "";

  snapshot.forEach((doc) => {
    const data = doc.data();
    const item = document.createElement("div");

    const nameEl = document.createElement("h3");
    nameEl.textContent = data.name || "Untitled";

    const priceEl = document.createElement("p");
    priceEl.textContent = "₹" + (data.price || "0");

    item.appendChild(nameEl);
    item.appendChild(priceEl);
    container.appendChild(item);
  });
});

// Add new stock
if (stockForm) {
  stockForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nameInput = document.getElementById("product-name");
    const priceInput = document.getElementById("product-price");

    const name = nameInput ? nameInput.value.trim() : "";
    const price = priceInput ? Number(priceInput.value) : 0;

    if (!name) {
      alert("Product name உள்ளிடவும்.");
      return;
    }

    try {
      await addDoc(productsCollection, {
        name,
        price,
        createdAt: new Date()
      });

      stockForm.reset();
      alert("Firestore-ல் சேமிக்கப்பட்டது!");
    } catch (error) {
      console.error("Error adding document:", error);
      alert("சேமிப்பதில் பிழை ஏற்பட்டது.");
    }
  });
}
