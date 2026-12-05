// 0. Conexiune Supabase (prin fetch nativ - zero librării externe)
const SUPABASE_URL = "https://kgugxpowtneflmusxzco.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtndWd4cG93dG5lZmxtdXN4emNvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU4NjA2ODAsImV4cCI6MjExMTQzNjY4MH0.DkW4UzdskUxI2QFcPnJUqNW_x-VaXW5Qp_wIaNKwBsk";
let rundaCurentaId = null;

// 1. Card Data (Slot 1 ocupat de Costel, sloturile 2-6 libere)
const items = [
    {
        title: "item1",
        description: "Descrierea pentru primul element.",
        image: "poza_int.png",
        file: "files/document1.pdf",
        secretMessage: "Salut! Mesajul secret pentru item1.",
        owner: null
    },
    {
        title: "item2",
        description: "Descrierea pentru al doilea element.",
        image: "poza_int.png",
        file: "files/document2.pdf",
        secretMessage: "Slot liber...",
        owner: null
    },
    {
        title: "item3",
        description: "Descrierea pentru al treilea element.",
        image: "poza_int.png",
        file: "files/document3.pdf",
        secretMessage: "Slot liber...",
        owner: null
    },
    {
        title: "item4",
        description: "Descrierea pentru al patrulea element.",
        image: "poza_int.png",
        file: "files/document4.pdf",
        secretMessage: "Slot liber...",
        owner: null
    },
    {
        title: "item5",
        description: "Descrierea pentru al cincilea element.",
        image: "poza_int.png",
        file: "files/document5.pdf",
        secretMessage: "Slot liber...",
        owner: null
    },
    {
        title: "item6",
        description: "Descrierea pentru al șaselea element.",
        image: "poza_int.png",
        file: "files/document6.pdf",
        secretMessage: "Slot liber...",
        owner: null
    }
];

// 2. Render all 6 cards into #cards-container
const container = document.getElementById("cards-container");

function renderCards() {
    container.innerHTML = items.map((item, idx) => `
        <div class="card" id="card-${idx}">
            <div class="flip-scene" id="flip-${idx}" onclick="toggleFlip(${idx})">
                <div class="owner-badge" id="badge-${idx}">
                    ${item.owner ? `👤 ${item.owner}` : `Slot ${idx + 1} (Liber)`}
                </div>
                <div class="flip-inner">
                    <div class="flip-front" style="background-image: url('${item.image}')"></div>
                    <div class="flip-back">
                        <p id="msg-${idx}">${item.secretMessage}</p>
                    </div>
                </div>
            </div>

            <a class="baza" href="${item.file}" download title="${item.description}">
                <h3 class="card-title">${item.title}</h3>
                <p class="card-desc">${item.description}</p>
            </a>
        </div>
    `).join("");
}

renderCards();

// 3. Flip helper
function toggleFlip(idx) {
    const scene = document.getElementById(`flip-${idx}`);
    scene.classList.toggle("is-flipped");
}

// 4. Console controls & Gamer System
const index = [];
const nicknameInput = document.getElementById("nickname-input");
const slotsStatus = document.getElementById("slots-status");
const indexInput = document.getElementById("index-input");
const messageInput = document.getElementById("message-input");
const addBtn = document.getElementById("add-btn");
const drawBtn = document.getElementById("draw-btn");
const consoleButtons = document.getElementById("console-buttons");

// Ținem minte Nickname-ul jucătorului în browser
nicknameInput.value = localStorage.getItem("gamer_nickname") || "";
nicknameInput.addEventListener("input", () => {
    localStorage.setItem("gamer_nickname", nicknameInput.value.trim());
});

// Actualizăm contorul X / 6 și activăm butonul de trimitere când sunt 6/6
function updateSlotsProgress() {
    const occupiedCount = items.filter(item => item.owner !== null).length;
    slotsStatus.textContent = `Sloturi ocupate: ${occupiedCount} / ${items.length}`;

    if (occupiedCount === items.length) {
        drawBtn.disabled = false;
        drawBtn.textContent = "🚀 Trimite în PestePoze (6/6)";
    } else {
        drawBtn.disabled = true;
        drawBtn.textContent = `🚀 Trimite (${occupiedCount}/6 ocupate)`;
    }
}

updateSlotsProgress();

// ============================================================================
// 4A. COMPRESIE AUTOMATĂ IMAGINE (MAX 1080PX) ÎNAINTE DE UPLOAD
// ============================================================================
// Compresie automată înainte de upload (economisește 95% din traficul Supabase)
function compressImageForGame(file, maxWidth = 1080, quality = 0.8) {
    return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                const canvas = document.createElement("canvas");
                let w = img.width;
                let h = img.height;
                if (w > maxWidth) {
                    h = Math.round((h * maxWidth) / w);
                    w = maxWidth;
                }
                canvas.width = w;
                canvas.height = h;
                const ctx = canvas.getContext("2d");
                ctx.drawImage(img, 0, 0, w, h);
                canvas.toBlob((blob) => resolve(blob), "image/jpeg", quality);
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    });
}

// Blocăm complet orice Drag & Drop pe pagină
window.addEventListener("dragover", (e) => e.preventDefault());
window.addEventListener("drop", (e) => e.preventDefault());

// ============================================================================
// 4A. COMPRESIE AUTOMATĂ IMAGINE (MAX 1080PX) ÎNAINTE DE UPLOAD
// ============================================================================
function compressImageForGame(file, maxWidth = 1080, quality = 0.8) {
    return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                const canvas = document.createElement("canvas");
                let w = img.width;
                let h = img.height;
                if (w > maxWidth) {
                    h = Math.round((h * maxWidth) / w);
                    w = maxWidth;
                }
                canvas.width = w;
                canvas.height = h;
                const ctx = canvas.getContext("2d");
                ctx.drawImage(img, 0, 0, w, h);
                canvas.toBlob((blob) => resolve(blob), "image/jpeg", quality);
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    });
}

// ============================================================================
// 4B. OCUPARE SLOT (SOLO SAU GRUP), UPLOAD CLOUD & MINIATURĂ PREVIEW
// ============================================================================
const photoInput = document.getElementById("photo-input");
const photoPreview = document.getElementById("photo-preview");
const cloudPhotoSelect = document.getElementById("cloud-photo-select");
const fillAllCheckbox = document.getElementById("fill-all-checkbox");

// 1. Miniatura de preview când alegi o poză din telefon/PC
if (photoInput) {
    photoInput.addEventListener("change", () => {
        const file = photoInput.files[0];
        if (file) {
            photoPreview.src = URL.createObjectURL(file);
            photoPreview.style.display = "block";
            if (cloudPhotoSelect) cloudPhotoSelect.value = "";
        } else {
            photoPreview.style.display = "none";
        }
    });
}

// 2. Încărcăm ultimele 15 poze din marele bazin 'album_poze' (PestePoze)
async function incarcaPozeDinAlbumCloud() {
    if (!cloudPhotoSelect) return;
    try {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/album_poze?select=id,titlu,url&order=id.desc&limit=15`, {
            headers: {
                apikey: SUPABASE_ANON_KEY,
                Authorization: `Bearer ${SUPABASE_ANON_KEY}`
            }
        });
        if (!res.ok) return;
        const pozeCloud = await res.json();

        pozeCloud.forEach((p) => {
            const opt = document.createElement("option");
            opt.value = p.url;
            opt.textContent = `🖼️ ${p.titlu || "Poză PestePoze"}`;
            cloudPhotoSelect.appendChild(opt);
        });

        cloudPhotoSelect.addEventListener("change", () => {
            if (cloudPhotoSelect.value) {
                photoPreview.src = cloudPhotoSelect.value;
                photoPreview.style.display = "block";
                if (photoInput) photoInput.value = "";
            } else {
                photoPreview.style.display = "none";
            }
        });
    } catch (err) {
        console.error("Nu s-au putut încărca pozele din album_poze:", err);
    }
}
incarcaPozeDinAlbumCloud();

// 3. Logica butonului Ocupă Slot & Flip
addBtn.addEventListener("click", async () => {
    const currentNickname = nicknameInput.value.trim();
    if (!currentNickname) {
        alert("Scrie mai întâi un Nickname în partea de sus a consolei!");
        nicknameInput.focus();
        return;
    }

    const fillAll = fillAllCheckbox && fillAllCheckbox.checked;
    const userNumber = Number(indexInput.value);
    const singleArrayIndex = userNumber - 1;
    const customMsg = messageInput.value.trim();
    const selectedFile = photoInput ? photoInput.files[0] : null;
    const selectedCloudUrl = cloudPhotoSelect ? cloudPhotoSelect.value : "";

    let targetIndices = [];
    if (fillAll) {
        items.forEach((item, idx) => {
            if (item.owner === null) targetIndices.push(idx);
        });
        if (targetIndices.length === 0) {
            alert("Toate cele 6 sloturi sunt deja ocupate!");
            return;
        }
    } else {
        if (singleArrayIndex < 0 || singleArrayIndex >= items.length) {
            alert("Introdu un număr de slot valid (1 până la " + items.length + ") sau bifează 'Ocupă toate sloturile libere'.");
            return;
        }
        targetIndices = [singleArrayIndex];
    }

    addBtn.disabled = true;
    addBtn.textContent = "⏳ Se procesează...";

    try {
        let finalImageUrl = selectedCloudUrl || null;

        if (selectedFile) {
            const compressedBlob = await compressImageForGame(selectedFile);
            const uniqueFileName = `joc_${Date.now()}_${Math.random().toString(36).slice(2, 6)}.jpg`;

            const uploadRes = await fetch(`${SUPABASE_URL}/storage/v1/object/poze/${uniqueFileName}`, {
                method: "POST",
                headers: {
                    apikey: SUPABASE_ANON_KEY,
                    Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
                    "Content-Type": "image/jpeg",
                    "x-upsert": "true"
                },
                body: compressedBlob
            });

            if (!uploadRes.ok) throw new Error("Eroare la urcarea pozei în Storage.");

            finalImageUrl = `${SUPABASE_URL}/storage/v1/object/public/poze/${uniqueFileName}`;

            // Intră și în marele bazin 'album_poze'
            await fetch(`${SUPABASE_URL}/rest/v1/album_poze`, {
                method: "POST",
                headers: {
                    apikey: SUPABASE_ANON_KEY,
                    Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
                    "Content-Type": "application/json",
                    Prefer: "return=minimal"
                },
                body: JSON.stringify({
                    titlu: `${currentNickname} - Joc Social`,
                    url: finalImageUrl
                })
            });
        }

        targetIndices.forEach((idx) => {
            if (finalImageUrl) {
                items[idx].image = finalImageUrl;
                const frontEl = document.querySelector(`#flip-${idx} .flip-front`);
                if (frontEl) frontEl.style.backgroundImage = `url('${finalImageUrl}')`;
            }

            items[idx].owner = currentNickname;
            document.getElementById(`badge-${idx}`).textContent = `👤 ${currentNickname}`;

            if (customMsg !== "") {
                const msgFinal = targetIndices.length > 1 ? `${customMsg} (#${idx + 1})` : customMsg;
                items[idx].secretMessage = msgFinal;
                document.getElementById(`msg-${idx}`).textContent = msgFinal;
            }

            document.getElementById(`flip-${idx}`).classList.add("is-flipped");

            // Întoarcem cardul scurt ca confirmare, apoi îl sigilăm înapoi cu fața după 2 secunde!
            setTimeout(() => {
            document.getElementById(`flip-${idx}`).classList.remove("is-flipped");
        }, 2000);

            if (!index.includes(idx)) {
                index.push(idx);
            }
        });

        renderConsoleButtons();
        updateSlotsProgress();

        indexInput.value = "";
        messageInput.value = "";
        if (photoInput) photoInput.value = "";
        if (cloudPhotoSelect) cloudPhotoSelect.value = "";
        if (photoPreview) photoPreview.style.display = "none";
        if (fillAllCheckbox) fillAllCheckbox.checked = false;
    } catch (err) {
        console.error("Eroare la ocuparea slotului:", err);
        alert(err.message || "Eroare la procesare.");
    } finally {
        addBtn.disabled = false;
        addBtn.textContent = "Ocupă Slot & Flip";
    }
});


// 5. Trimite cele 6 sloturi în Supabase prin fetch nativ
drawBtn.addEventListener("click", async () => {
    // Sigilăm toate cardurile cu fața înainte ca pachetul să plece în PestePoze
document.querySelectorAll(".flip-scene").forEach((el) => el.classList.remove("is-flipped"));

    drawBtn.disabled = true;
    drawBtn.textContent = "⏳ Se trimite în PestePoze...";

    try {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/joc_runde`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "apikey": SUPABASE_ANON_KEY,
                "Authorization": `Bearer ${SUPABASE_ANON_KEY}`,
                "Prefer": "return=representation"
            },
            body: JSON.stringify({ status: "in_carusel", slots: items })
        });

        if (!res.ok) {
            throw new Error(`HTTP ${res.status}`);
        }

        const data = await res.json();
        rundaCurentaId = data[0].id;

        drawBtn.textContent = `📡 Runda #${rundaCurentaId} activă! Așteptăm...`;
        console.log("Pachet trimis în PestePoze:", data[0]);
          // Afișăm butonul de trecere rapidă în PestePoze
        const pestePozeLink = document.getElementById("open-pestepoze-link");
        if (pestePozeLink) pestePozeLink.style.display = "block";

        asteaptaCastigatorDinPestePoze();
    } catch (err) {
        console.error("Eroare la trimitere:", err);
        alert("Eroare la trimitere în Supabase. Verifică consola (F12).");
        drawBtn.disabled = false;
        drawBtn.textContent = "🚀 Trimite în PestePoze (6/6)";
    }
});

// 6. Butoanele individuale din consolă
function renderConsoleButtons() {
    consoleButtons.innerHTML = index.map(idx => {
        const chosenItem = items[idx];
        return `
            <div style="display: flex; gap: 4px;">
                <button class="console-btn" style="flex: 1;" onclick="toggleFlip(${idx})">
                    Flip ${chosenItem.title} (${chosenItem.owner})
                </button>
                <button class="console-btn" onclick="downloadByIndex(${idx})" title="Download">
                    ⬇
                </button>
            </div>
        `;
    }).join("");
}

// Afișăm din start în consolă sloturile deja ocupate (ex: Slot 1 - Costel)
items.forEach((item, idx) => {
    if (item.owner !== null && !index.includes(idx)) index.push(idx);
});
renderConsoleButtons();

// 7. Verifică răspunsul "Ta-ta-na-na!" din PestePoze
function asteaptaCastigatorDinPestePoze() {
    const timer = setInterval(async () => {
        if (!rundaCurentaId) return;

        try {
            const res = await fetch(`${SUPABASE_URL}/rest/v1/joc_runde?id=eq.${rundaCurentaId}&select=*`, {
                headers: {
                    "apikey": SUPABASE_ANON_KEY,
                    "Authorization": `Bearer ${SUPABASE_ANON_KEY}`
                }
            });
            const rows = await res.json();

            if (rows[0] && rows[0].winning_slot) {
                clearInterval(timer);
                confirmaCastigatorDinPestePoze(rows[0].winning_slot);
                drawBtn.textContent = `🏆 Slotul ${rows[0].winning_slot} a câștigat!`;
            }
        } catch (err) {
            console.error("Eroare verificare câștigător:", err);
        }
    }, 3000);
}

// 8. Funcția de descărcare în My Pictures
async function downloadByIndex(idx) {
    const target = items[idx];
    const numeFisier = target.image.split('/').pop();

    try {
        const response = await fetch(target.image);
        const blob = await response.blob();

        const handle = await window.showSaveFilePicker({
            suggestedName: numeFisier,
            startIn: 'pictures',
            types: [{
                description: 'Imagine PNG',
                accept: { 'image/png': ['.png', '.jpg', '.jpeg'] }
            }]
        });

        const writable = await handle.createWritable();
        await writable.write(blob);
        await writable.close();
    } catch (err) {
        if (err.name !== 'AbortError') {
            const link = document.createElement("a");
link.href = target.image;
link.download = numeFisier;
document.body.appendChild(link);
link.click();
document.body.removeChild(link);
}
}
}

// ============================================================================
// 7. INTEGRARE JOC SOCIAL (Pachetul de 5 + 1 poze din Site-Carduri)
// ============================================================================


// ============================================================================
// 7. VERIFICĂ RĂSPUNSUL "TA-TA-NA-NA!" DIN PESTE-POZE & PREGĂTEȘTE RUNDA NOUĂ
// ============================================================================
function asteaptaCastigatorDinPestePoze() {
    const timer = setInterval(async () => {
        if (!rundaCurentaId) return;

        try {
            const res = await fetch(`${SUPABASE_URL}/rest/v1/joc_runde?id=eq.${rundaCurentaId}&select=*`, {
                headers: {
                    "apikey": SUPABASE_ANON_KEY,
                    "Authorization": `Bearer ${SUPABASE_ANON_KEY}`
                }
            });
            const rows = await res.json();

            if (rows[0] && rows[0].winning_slot) {
                clearInterval(timer);
                confirmaCastigatorDinPestePoze(rows[0].winning_slot);
            }
        } catch (err) {
            console.error("Eroare verificare câștigător:", err);
        }
    }, 3000);
}

function confirmaCastigatorDinPestePoze(slotNumber) {
    const winnerIndex = slotNumber - 1;
    if (winnerIndex < 0 || winnerIndex >= items.length) return;

    document.querySelectorAll(".card").forEach(c => c.classList.remove("winner-card"));

    const winnerCardEl = document.getElementById(`card-${winnerIndex}`);
    const winnerFlipEl = document.getElementById(`flip-${winnerIndex}`);
    const winnerItem = items[winnerIndex];

    winnerCardEl.classList.add("winner-card");
    winnerFlipEl.classList.add("is-flipped");

    // Transformăm butonul în "Pregătește Runda Următoare" (curățând evenimentul vechi de trimitere)
    const resetBtn = drawBtn.cloneNode(true);
    drawBtn.parentNode.replaceChild(resetBtn, drawBtn);
    resetBtn.disabled = false;
    resetBtn.textContent = "🔄 Pregătește Runda Următoare";
    resetBtn.addEventListener("click", () => {
        location.reload();
    });

    alert(`🎺 TA-TA-NA-NA! Confirmare din PestePoze: Slotul ${slotNumber} (${winnerItem.owner}) a câștigat!\nMesaj: "${winnerItem.secretMessage}"`);
}

// Pornim verificarea la încărcare și la fiecare 5 secunde
verificaPachetDinSiteCarduri();
setInterval(verificaPachetDinSiteCarduri, 5000);


