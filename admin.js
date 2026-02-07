import { initializeApp } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-app.js";
import { getFirestore, collection, addDoc, onSnapshot, doc, deleteDoc } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-firestore.js";

const firebaseConfig = {
    // ÎNLOCUIEȘTE CU DATELE TALE DIN CONSOLA FIREBASE
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Funcția de Salvare
document.getElementById('btnSalvare').addEventListener('click', async () => {
    const nume = document.getElementById('nume').value;
    const pret = document.getElementById('pret').value;
    const descriere = document.getElementById('descriere').value;
    const categorie = document.getElementById('categorie').value;

    if (nume && pret) {
        await addDoc(collection(db, categorie), { nume, pret, descriere, timestamp: Date.now() });
        alert("Publicat cu succes!");
        document.getElementById('nume').value = "";
        document.getElementById('pret').value = "";
        document.getElementById('descriere').value = "";
    }
});

// Funcția de Management (vizualizare și ștergere)
function incarcaAdmin(colectie) {
    onSnapshot(collection(db, colectie), (snap) => {
        const container = document.getElementById('lista-admin');
        snap.forEach((documentId) => {
            const d = documentId.data();
            const div = document.createElement('div');
            div.className = 'item-admin';
            div.innerHTML = `
                <span><strong>${d.nume}</strong> (${colectie})</span>
                <button onclick="stergeDoc('${colectie}', '${documentId.id}')" style="color: red; border: none; background: none; cursor: pointer;">Șterge</button>
            `;
            container.appendChild(div);
        });
    });
}

window.stergeDoc = async (colectie, id) => {
    if(confirm("Ești sigură că vrei să ștergi?")) {
        await deleteDoc(doc(db, colectie, id));
        location.reload();
    }
}

incarcaAdmin("Servicii");
incarcaAdmin("Cursuri");