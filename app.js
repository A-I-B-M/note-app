import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-analytics.js";
import {
    getFirestore,
    setDoc,
    getDoc,
    doc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";



// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyBylHnUcMiYj2_n0tNe_jQ2y7Y_n7B5ZPc",
    authDomain: "coppy-no.firebaseapp.com",
    projectId: "coppy-no",
    storageBucket: "coppy-no.firebasestorage.app",
    messagingSenderId: "777839726090",
    appId: "1:777839726090:web:cb86159dacf162d2e019f3",
    measurementId: "G-0Q8L32X1GW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);


const noteInput = document.getElementById("noteInput");

// Extract the note name from the URL (e.g., website.com/my-note)
let noteId = window.location.pathname.substring(1).replace(/\/$/, ""); // Remove leading and trailing slashes

// If the URL is just the root (or index.html), generate a random note ID and update the URL
if (!noteId || noteId === "index.html") {
    noteId = "note-" + Math.random().toString(36).substring(2, 9);
    window.history.replaceState(null, "", "/" + noteId);
}

// Decode URL characters (so "my%20note" becomes "my note")
noteId = decodeURIComponent(noteId);

// Update the topbar brand to show the note name
document.querySelector(".topbar-brand").textContent = noteId;

const mainNoteRef = doc(db, "notes", noteId);

// Load the note when the page starts
async function loadMainNote() {
    const docSnap = await getDoc(mainNoteRef);
    if (docSnap.exists()) {
        noteInput.value = docSnap.data().content || "";
    }
}

// --- Authentication Logic ---
// The secret key is stored in Firestore at config/access (field: "key")
// It is NOT hardcoded here so it won't be visible in source code.

let fetchedSecretKey = null;

async function loadSecretKey() {
    try {
        const configRef = doc(db, "config", "access");
        const configSnap = await getDoc(configRef);
        if (configSnap.exists()) {
            fetchedSecretKey = configSnap.data().key;
        } else {
            console.error("No config/access document found in Firestore.");
        }
    } catch (err) {
        console.error("Failed to load access key:", err);
    }
}

function checkAuth() {
    const hasAccess = localStorage.getItem("app_unlocked");
    if (hasAccess === "true") {
        document.getElementById("authOverlay").style.display = "none";
        loadMainNote();
    } else {
        document.getElementById("authOverlay").style.display = "flex";
    }
}

document.getElementById("authSubmitBtn").addEventListener("click", () => {
    const inputKey = document.getElementById("authKeyInput").value;
    if (fetchedSecretKey === null) {
        document.getElementById("authError").textContent = "Key not loaded yet. Please wait.";
        document.getElementById("authError").style.display = "block";
        return;
    }
    if (inputKey === fetchedSecretKey) {
        localStorage.setItem("app_unlocked", "true");
        document.getElementById("authOverlay").style.display = "none";
        document.getElementById("authError").style.display = "none";
        loadMainNote();
    } else {
        document.getElementById("authError").textContent = "Incorrect key.";
        document.getElementById("authError").style.display = "block";
    }
});

// Allow hitting "Enter" to unlock
document.getElementById("authKeyInput").addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        document.getElementById("authSubmitBtn").click();
    }
});

// Load the key from Firestore, then check auth
loadSecretKey().then(() => checkAuth());

// Auto-save logic (debounced)
let saveTimeout;
noteInput.addEventListener("input", () => {
    // Clear previous timeout so we don't save on every single keystroke
    clearTimeout(saveTimeout);

    // Save 1 second after user stops typing
    saveTimeout = setTimeout(async () => {
        let text = noteInput.value;
        await setDoc(mainNoteRef, { content: text });
    }, 1000);
});

// --- Theme Toggle Logic ---
const themeToggleCheckbox = document.getElementById('themeToggle');
const body = document.body;

// Check for saved user preference
const currentTheme = localStorage.getItem('theme') || 'dark';
body.setAttribute('data-theme', currentTheme);

// Set initial slider state
// checked = true means dark mode, checked = false means light mode
themeToggleCheckbox.checked = (currentTheme === 'dark');

themeToggleCheckbox.addEventListener('change', () => {
    if (themeToggleCheckbox.checked) {
        body.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    } else {
        body.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
    }
});