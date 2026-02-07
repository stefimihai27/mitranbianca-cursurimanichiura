import { initializeApp } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-app.js";
import { getFirestore, collection, onSnapshot } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-firestore.js";

const firebaseConfig = {
    // ÎNLOCUIEȘTE CU DATELE TALE DIN CONSOLA FIREBASE (PROIECTUL NAM5)
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

function afiseazaDate(numeColectie, elementId) {
    const container = document.getElementById(elementId);
    
    onSnapshot(collection(db, numeColectie), (snapshot) => {
        container.innerHTML = "";
        snapshot.forEach((doc) => {
            const d = doc.data();
            container.innerHTML += `
                <div class="card-serviciu">
                    <h3>${d.nume}</h3>
                    <p class="descriere-mica">${d.descriere || ''}</p>
                    <p class="pret">${d.pret} RON</p>
                </div>
            `;
        });
    });
}

// Pornim afișarea pentru ambele secțiuni
afiseazaDate("Cursuri", "lista-cursuri");
afiseazaDate("Servicii", "lista-salon");