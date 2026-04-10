// script.js - BusTunisia | 28 lignes + Horaires complets (Aller/Retour) + Temps de trajet

// ========== INITIALISATION AOS ==========
AOS.init({
    duration: 800,
    once: true,
    offset: 100
});

// ========== DONNÉES DES 28 LIGNES AVEC HORAIRES COMPLETS ==========
const lignesData = [
    { id: "L001", itineraire: "Sousse Centre ↔ Kala Kebira", zone: "sousse", frequence: "12-15 min", tempsAller: 35, tempsRetour: 35, 
      horairesAller: ["05:30", "06:45", "08:00", "09:15", "10:30", "11:45", "13:00", "14:15", "15:30", "16:45", "18:00", "19:15", "20:30"],
      horairesRetour: ["06:15", "07:30", "08:45", "10:00", "11:15", "12:30", "13:45", "15:00", "16:15", "17:30", "18:45", "20:00", "21:15"] },
    { id: "L002", itineraire: "Port Kantaoui ↔ Hammam Sousse", zone: "sousse", frequence: "20 min", tempsAller: 25, tempsRetour: 25,
      horairesAller: ["06:00", "07:20", "08:40", "10:00", "11:20", "12:40", "14:00", "15:20", "16:40", "18:00", "19:20"],
      horairesRetour: ["06:35", "07:55", "09:15", "10:35", "11:55", "13:15", "14:35", "15:55", "17:15", "18:35", "19:55"] },
    { id: "L003", itineraire: "Université Sousse ↔ Hôpital Sahloul", zone: "sousse", frequence: "8-10 min", tempsAller: 20, tempsRetour: 20,
      horairesAller: ["05:45", "06:30", "07:15", "08:00", "08:45", "09:30", "10:15", "11:00", "11:45", "12:30", "13:15", "14:00", "14:45", "15:30", "16:15", "17:00", "17:45", "18:30", "19:15", "20:00", "20:45"],
      horairesRetour: ["06:15", "07:00", "07:45", "08:30", "09:15", "10:00", "10:45", "11:30", "12:15", "13:00", "13:45", "14:30", "15:15", "16:00", "16:45", "17:30", "18:15", "19:00", "19:45", "20:30", "21:15"] },
    { id: "L004", itineraire: "Sousse Jawhara ↔ Sahloul 2", zone: "sousse", frequence: "15 min", tempsAller: 18, tempsRetour: 18,
      horairesAller: ["06:30", "07:45", "09:00", "10:15", "11:30", "12:45", "14:00", "15:15", "16:30", "17:45", "19:00"],
      horairesRetour: ["07:00", "08:15", "09:30", "10:45", "12:00", "13:15", "14:30", "15:45", "17:00", "18:15", "19:30"] },
    { id: "L005", itineraire: "Gare SNCF Sousse ↔ Khezama Est", zone: "sousse", frequence: "20 min", tempsAller: 22, tempsRetour: 22,
      horairesAller: ["06:00", "07:10", "08:20", "09:30", "10:40", "11:50", "13:00", "14:10", "15:20", "16:30", "17:40", "18:50"],
      horairesRetour: ["06:35", "07:45", "08:55", "10:05", "11:15", "12:25", "13:35", "14:45", "15:55", "17:05", "18:15", "19:25"] },
    { id: "L006", itineraire: "Monastir Centre ↔ Aéroport Habib Bourguiba", zone: "monastir", frequence: "30 min", tempsAller: 15, tempsRetour: 15,
      horairesAller: ["06:00", "07:30", "09:00", "10:30", "12:00", "13:30", "15:00", "16:30", "18:00"],
      horairesRetour: ["06:30", "08:00", "09:30", "11:00", "12:30", "14:00", "15:30", "17:00", "18:30"] },
    { id: "L007", itineraire: "Monastir ↔ Skanes", zone: "monastir", frequence: "25 min", tempsAller: 12, tempsRetour: 12,
      horairesAller: ["07:00", "08:25", "09:50", "11:15", "12:40", "14:05", "15:30", "16:55", "18:20"],
      horairesRetour: ["07:30", "08:55", "10:20", "11:45", "13:10", "14:35", "16:00", "17:25", "18:50"] },
    { id: "L008", itineraire: "Mahdia Centre ↔ Mahdia Corniche", zone: "mahdia", frequence: "15 min", tempsAller: 10, tempsRetour: 10,
      horairesAller: ["06:00", "06:45", "07:30", "08:15", "09:00", "09:45", "10:30", "11:15", "12:00", "12:45", "13:30", "14:15", "15:00", "15:45", "16:30", "17:15", "18:00", "18:45", "19:30", "20:15"],
      horairesRetour: ["06:20", "07:05", "07:50", "08:35", "09:20", "10:05", "10:50", "11:35", "12:20", "13:05", "13:50", "14:35", "15:20", "16:05", "16:50", "17:35", "18:20", "19:05", "19:50", "20:35"] },
    { id: "L009", itineraire: "Mahdia ↔ Hiboun", zone: "mahdia", frequence: "30 min", tempsAller: 20, tempsRetour: 20,
      horairesAller: ["08:00", "09:30", "11:00", "12:30", "14:00", "15:30", "17:00", "18:30"],
      horairesRetour: ["08:35", "10:05", "11:35", "13:05", "14:35", "16:05", "17:35", "19:05"] },
    { id: "L010", itineraire: "EXPRESS Sousse ↔ Monastir", zone: "inter", frequence: "20 min", tempsAller: 25, tempsRetour: 25,
      horairesAller: ["05:30", "06:30", "07:30", "08:30", "09:30", "10:30", "11:30", "12:30", "13:30", "14:30", "15:30", "16:30", "17:30", "18:30", "19:30", "20:30"],
      horairesRetour: ["06:05", "07:05", "08:05", "09:05", "10:05", "11:05", "12:05", "13:05", "14:05", "15:05", "16:05", "17:05", "18:05", "19:05", "20:05", "21:05"] },
    { id: "L011", itineraire: "EXPRESS Monastir ↔ Mahdia", zone: "inter", frequence: "30 min", tempsAller: 35, tempsRetour: 35,
      horairesAller: ["06:00", "07:30", "09:00", "10:30", "12:00", "13:30", "15:00", "16:30", "18:00", "19:30"],
      horairesRetour: ["06:50", "08:20", "09:50", "11:20", "12:50", "14:20", "15:50", "17:20", "18:50", "20:20"] },
    { id: "L012", itineraire: "DIRECT Sousse ↔ Mahdia", zone: "inter", frequence: "45 min", tempsAller: 55, tempsRetour: 55,
      horairesAller: ["06:30", "08:15", "10:00", "11:45", "13:30", "15:15", "17:00", "18:45"],
      horairesRetour: ["07:40", "09:25", "11:10", "12:55", "14:40", "16:25", "18:10", "19:55"] },
    { id: "L013", itineraire: "Sousse ↔ Chott Meriem", zone: "sousse", frequence: "30 min", tempsAller: 30, tempsRetour: 30,
      horairesAller: ["06:30", "08:00", "09:30", "11:00", "12:30", "14:00", "15:30", "17:00", "18:30"],
      horairesRetour: ["07:15", "08:45", "10:15", "11:45", "13:15", "14:45", "16:15", "17:45", "19:15"] },
    { id: "L014", itineraire: "Monastir ↔ Moknine", zone: "monastir", frequence: "25 min", tempsAller: 28, tempsRetour: 28,
      horairesAller: ["06:00", "07:25", "08:50", "10:15", "11:40", "13:05", "14:30", "15:55", "17:20", "18:45"],
      horairesRetour: ["06:45", "08:10", "09:35", "11:00", "12:25", "13:50", "15:15", "16:40", "18:05", "19:30"] },
    { id: "L015", itineraire: "Mahdia ↔ Rejiche", zone: "mahdia", frequence: "20 min", tempsAller: 15, tempsRetour: 15,
      horairesAller: ["06:30", "07:50", "09:10", "10:30", "11:50", "13:10", "14:30", "15:50", "17:10", "18:30"],
      horairesRetour: ["07:00", "08:20", "09:40", "11:00", "12:20", "13:40", "15:00", "16:20", "17:40", "19:00"] },
    { id: "L016", itineraire: "Sousse ↔ Enfidha", zone: "sousse", frequence: "60 min", tempsAller: 45, tempsRetour: 45,
      horairesAller: ["07:00", "09:00", "11:00", "13:00", "15:00", "17:00"],
      horairesRetour: ["08:00", "10:00", "12:00", "14:00", "16:00", "18:00"] },
    { id: "L017", itineraire: "Bouficha ↔ Sousse", zone: "sousse", frequence: "35 min", tempsAller: 40, tempsRetour: 40,
      horairesAller: ["06:00", "07:35", "09:10", "10:45", "12:20", "13:55", "15:30", "17:05", "18:40"],
      horairesRetour: ["07:00", "08:35", "10:10", "11:45", "13:20", "14:55", "16:30", "18:05", "19:40"] },
    { id: "L018", itineraire: "Ksibet El Mediouni ↔ Monastir", zone: "monastir", frequence: "30 min", tempsAller: 25, tempsRetour: 25,
      horairesAller: ["06:15", "07:45", "09:15", "10:45", "12:15", "13:45", "15:15", "16:45", "18:15"],
      horairesRetour: ["07:00", "08:30", "10:00", "11:30", "13:00", "14:30", "16:00", "17:30", "19:00"] },
    { id: "L019", itineraire: "Sousse ↔ Kalâa Kebira", zone: "sousse", frequence: "20 min", tempsAller: 30, tempsRetour: 30,
      horairesAller: ["05:45", "07:05", "08:25", "09:45", "11:05", "12:25", "13:45", "15:05", "16:25", "17:45", "19:05"],
      horairesRetour: ["06:30", "07:50", "09:10", "10:30", "11:50", "13:10", "14:30", "15:50", "17:10", "18:30", "19:50"] },
    { id: "L020", itineraire: "Monastir ↔ Bekalta", zone: "monastir", frequence: "40 min", tempsAller: 35, tempsRetour: 35,
      horairesAller: ["06:30", "08:10", "09:50", "11:30", "13:10", "14:50", "16:30", "18:10"],
      horairesRetour: ["07:20", "09:00", "10:40", "12:20", "14:00", "15:40", "17:20", "19:00"] },
    { id: "L021", itineraire: "Mahdia ↔ Chebba", zone: "mahdia", frequence: "45 min", tempsAller: 40, tempsRetour: 40,
      horairesAller: ["07:00", "08:45", "10:30", "12:15", "14:00", "15:45", "17:30"],
      horairesRetour: ["08:00", "09:45", "11:30", "13:15", "15:00", "16:45", "18:30"] },
    { id: "L022", itineraire: "Sousse ↔ M'saken", zone: "sousse", frequence: "25 min", tempsAller: 25, tempsRetour: 25,
      horairesAller: ["06:00", "07:25", "08:50", "10:15", "11:40", "13:05", "14:30", "15:55", "17:20", "18:45"],
      horairesRetour: ["06:45", "08:10", "09:35", "11:00", "12:25", "13:50", "15:15", "16:40", "18:05", "19:30"] },
    { id: "L023", itineraire: "Monastir ↔ Ouerdanine", zone: "monastir", frequence: "35 min", tempsAller: 30, tempsRetour: 30,
      horairesAller: ["06:30", "08:05", "09:40", "11:15", "12:50", "14:25", "16:00", "17:35"],
      horairesRetour: ["07:15", "08:50", "10:25", "12:00", "13:35", "15:10", "16:45", "18:20"] },
    { id: "L024", itineraire: "Mahdia ↔ Melloulèche", zone: "mahdia", frequence: "50 min", tempsAller: 35, tempsRetour: 35,
      horairesAller: ["07:30", "09:20", "11:10", "13:00", "14:50", "16:40"],
      horairesRetour: ["08:20", "10:10", "12:00", "13:50", "15:40", "17:30"] },
    { id: "L025", itineraire: "Sousse ↔ Akouda", zone: "sousse", frequence: "15 min", tempsAller: 12, tempsRetour: 12,
      horairesAller: ["06:00", "06:45", "07:30", "08:15", "09:00", "09:45", "10:30", "11:15", "12:00", "12:45", "13:30", "14:15", "15:00", "15:45", "16:30", "17:15", "18:00", "18:45", "19:30", "20:15"],
      horairesRetour: ["06:25", "07:10", "07:55", "08:40", "09:25", "10:10", "10:55", "11:40", "12:25", "13:10", "13:55", "14:40", "15:25", "16:10", "16:55", "17:40", "18:25", "19:10", "19:55", "20:40"] },
    { id: "L026", itineraire: "Kantaoui ↔ Monastir", zone: "inter", frequence: "35 min", tempsAller: 32, tempsRetour: 32,
      horairesAller: ["07:00", "08:35", "10:10", "11:45", "13:20", "14:55", "16:30", "18:05"],
      horairesRetour: ["07:50", "09:25", "11:00", "12:35", "14:10", "15:45", "17:20", "18:55"] },
    { id: "L027", itineraire: "Kala Kebira ↔ Moknine", zone: "inter", frequence: "40 min", tempsAller: 38, tempsRetour: 38,
      horairesAller: ["06:45", "08:25", "10:05", "11:45", "13:25", "15:05", "16:45", "18:25"],
      horairesRetour: ["07:40", "09:20", "11:00", "12:40", "14:20", "16:00", "17:40", "19:20"] },
    { id: "L028", itineraire: "Jemmal ↔ Mahdia", zone: "inter", frequence: "45 min", tempsAller: 42, tempsRetour: 42,
      horairesAller: ["07:15", "09:00", "10:45", "12:30", "14:15", "16:00", "17:45"],
      horairesRetour: ["08:15", "10:00", "11:45", "13:30", "15:15", "17:00", "18:45"] }
];

// ========== AFFICHAGE TABLEAU DES LIGNES ==========
function displayLignes(filter = "all") {
    const tbody = document.getElementById("lignesTableBody");
    if (!tbody) return;
    
    let filtered = lignesData;
    if (filter !== "all") {
        filtered = lignesData.filter(l => l.zone === filter);
    }
    
    tbody.innerHTML = filtered.map((l, index) => {
        const totalTrips = l.horairesAller.length;
        return `
        <tr>
            <td>${index + 1}</td>
            <td class="fw-bold">${l.id}</td>
            <td>${l.itineraire}</td>
            <td><span class="badge bg-${l.zone === 'sousse' ? 'primary' : (l.zone === 'monastir' ? 'info' : (l.zone === 'mahdia' ? 'success' : 'warning'))}">${l.zone.toUpperCase()}</span></td>
            <td>${l.frequence}</td>
            <td><i class="fas fa-clock"></i> Aller: ${l.tempsAller} min<br><i class="fas fa-undo-alt"></i> Retour: ${l.tempsRetour} min</td>
            <td><span class="badge bg-secondary">${totalTrips} voyages</span></td>
        </tr>
        `;
    }).join('');
    
    // Mettre à jour le compteur total de voyages
    const totalTripsAll = lignesData.reduce((sum, l) => sum + l.horairesAller.length + l.horairesRetour.length, 0);
    document.getElementById('totalTrips').innerText = totalTripsAll;
    document.getElementById('dailyTrips').innerText = totalTripsAll;
}

// Initialisation tableau
displayLignes();

// Filtres
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        displayLignes(btn.dataset.filter);
    });
});

// ========== AFFICHAGE HORAIRES PAR LIGNE ==========
function displayHorairesLigne(index) {
    const ligne = lignesData[index];
    if (!ligne) return;
    
    document.getElementById('selectedLineName').innerHTML = `${ligne.id} : ${ligne.itineraire}`;
    document.getElementById('tripCount').innerHTML = `${ligne.horairesAller.length + ligne.horairesRetour.length} voyages/jour`;
    document.getElementById('allerTime').innerHTML = `${ligne.tempsAller} min`;
    document.getElementById('retourTime').innerHTML = `${ligne.tempsRetour} min`;
    
    // Afficher horaires aller
    const allerContainer = document.getElementById('allerHoraires');
    allerContainer.innerHTML = ligne.horairesAller.map(h => 
        `<span class="horaire-badge"><i class="fas fa-bus me-1"></i>${h}</span>`
    ).join('');
    
    // Afficher horaires retour
    const retourContainer = document.getElementById('retourHoraires');
    retourContainer.innerHTML = ligne.horairesRetour.map(h => 
        `<span class="horaire-badge"><i class="fas fa-bus me-1"></i>${h}</span>`
    ).join('');
}

// Sélecteur horaires
const horairesSelect = document.getElementById('selectLigneHoraires');
if (horairesSelect) {
    horairesSelect.addEventListener('change', (e) => {
        displayHorairesLigne(parseInt(e.target.value));
    });
    displayHorairesLigne(0); // Afficher L001 par défaut
}

// ========== SIMULATION TEMPS RÉEL ==========
let selectedIndex = 0;
const selectElem = document.getElementById("selectLigneReel");
const placesSpan = document.getElementById("placesReelles");
const progressBar = document.getElementById("progressRealTime");
const statusDiv = document.getElementById("statusMessage");
const trafficSpan = document.getElementById("trafficNetwork");
const nextBusSpan = document.getElementById("nextBusMinutes");
const affluenceSpan = document.getElementById("globalAffluence");
const busesActiveSpan = document.getElementById("busesActive");

function getRandomPlaces(lineIndex) {
    const hour = new Date().getHours();
    let base = 38;
    if ((hour >= 7 && hour <= 9) || (hour >= 17 && hour <= 19)) base = 12;
    else if (hour >= 12 && hour <= 14) base = 25;
    else base = 42;
    
    let variation = Math.floor(Math.random() * 20) - 5;
    let places = Math.min(50, Math.max(0, base + variation));
    
    if (lineIndex >= 9 && lineIndex <= 11) places = Math.floor(places * 0.7);
    return places;
}

function updateRealTime() {
    if (selectElem) selectedIndex = parseInt(selectElem.value);
    let places = getRandomPlaces(selectedIndex);
    let pourcent = (places / 50) * 100;
    let colorClass = pourcent > 65 ? "bg-success" : (pourcent > 30 ? "bg-warning" : "bg-danger");
    let statusMsg = pourcent > 65 ? "✅ Bonne disponibilité, places nombreuses" : (pourcent > 30 ? "⚠️ Attention, places limitées" : "❌ Complet, prochain bus dans 10 min");
    let alertClass = pourcent > 65 ? "alert-success" : (pourcent > 30 ? "alert-warning" : "alert-danger");
    
    if (placesSpan) placesSpan.innerText = places;
    if (progressBar) {
        progressBar.style.width = pourcent + "%";
        progressBar.innerText = Math.floor(pourcent) + "%";
        progressBar.className = `progress-bar ${colorClass}`;
    }
    if (statusDiv) statusDiv.innerHTML = `<div class="alert ${alertClass} mb-0">${statusMsg}</div>`;
    
    const randTraffic = Math.random();
    let trafficText = randTraffic > 0.7 ? "🔴 Dense (retards possibles)" : (randTraffic > 0.3 ? "🟡 Modéré" : "🟢 Fluide");
    if (trafficSpan) trafficSpan.innerHTML = trafficText;
    
    let nextBus = Math.floor(Math.random() * 10) + 2;
    if (nextBusSpan) nextBusSpan.innerText = nextBus;
    
    let affluencePercent = Math.floor(Math.random() * 70) + 15;
    let affluenceText = affluencePercent > 60 ? `Forte (${affluencePercent}%)` : (affluencePercent > 35 ? `Modérée (${affluencePercent}%)` : `Faible (${affluencePercent}%)`);
    if (affluenceSpan) affluenceSpan.innerText = affluenceText;
    
    let busesActive = Math.floor(Math.random() * 30) + 130;
    if (busesActiveSpan) busesActiveSpan.innerText = busesActive;
}

// Lancer l'intervalle temps réel
let intervalReal = setInterval(updateRealTime, 5000);
updateRealTime();

if (selectElem) {
    selectElem.addEventListener("change", () => { updateRealTime(); });
}

const forceBtn = document.getElementById("forceRefresh");
if (forceBtn) forceBtn.addEventListener("click", () => updateRealTime());

// ========== FORMULAIRE DE CONTACT ==========
const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("contactName");
        const email = document.getElementById("contactEmail");
        const msg = document.getElementById("contactMsg");
        const feedbackDiv = document.getElementById("contactFeedback");
        
        let isValid = true;
        
        if (!name.value.trim() || name.value.trim().length < 2) {
            name.classList.add("is-invalid");
            isValid = false;
        } else {
            name.classList.remove("is-invalid");
        }
        
        if (!email.value.trim() || !email.value.includes('@')) {
            email.classList.add("is-invalid");
            isValid = false;
        } else {
            email.classList.remove("is-invalid");
        }
        
        if (!msg.value.trim()) {
            msg.classList.add("is-invalid");
            isValid = false;
        } else {
            msg.classList.remove("is-invalid");
        }
        
        if (isValid) {
            feedbackDiv.innerHTML = `<div class="alert alert-success">🎉 Merci ${name.value.split(' ')[0]} ! Votre message a bien été envoyé.</div>`;
            contactForm.reset();
            setTimeout(() => {
                feedbackDiv.innerHTML = "";
            }, 5000);
        } else {
            feedbackDiv.innerHTML = `<div class="alert alert-danger">❌ Veuillez corriger les champs en rouge.</div>`;
        }
    });
}

// ========== NEWSLETTER ==========
const newsletterBtn = document.querySelector(".footer .btn-warning");
if (newsletterBtn) {
    newsletterBtn.addEventListener("click", () => {
        const input = document.querySelector(".footer .form-control");
        if (input && input.value.trim() && input.value.includes('@')) {
            alert("✅ Merci pour votre inscription à la newsletter !");
            input.value = "";
        } else if (input && input.value.trim()) {
            alert("⚠️ Veuillez entrer un email valide.");
        } else {
            alert("📧 Entrez votre email pour recevoir nos offres.");
        }
    });
}

// ========== SCROLL SMOOTH ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

console.log("🚍 BusTunisia chargé - 28 lignes | Horaires complets Aller/Retour | Temps réel activé");