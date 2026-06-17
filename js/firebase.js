import { initializeApp } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-app.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDVWw1FO4wzCMh92va3rDqn37dYVr8hrAo",
  authDomain: "posto-de-saude-21e78.firebaseapp.com",
  projectId: "posto-de-saude-21e78",
  storageBucket: "posto-de-saude-21e78.firebasestorage.app",
  messagingSenderId: "737824556034",
  appId: "1:737824556034:web:56cc6e96d3e328f206d31b"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

export { db };