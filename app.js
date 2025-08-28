// Data
const services = [
  { id: 1, nameBn: "জাতীয় জরুরি সেবা", nameEn: "National Emergency Service", number: "999", category: "Emergency", icon: "🚓" },
  { id: 2, nameBn: "স্বাস্থ‍্য সেবা", nameEn: "Health Service", number: "16263", category: "Health", icon: "🏥" },
  { id: 3, nameBn: "দমকল বিভাগ", nameEn: "Fire Service", number: "16163", category: "Fire", icon: "🚒" },
  { id: 4, nameBn: "নারী ও শিশু সহায়তা", nameEn: "Women & Child Help", number: "109", category: "Support", icon: "👩‍👧" },
  { id: 5, nameBn: "নাগরিক সেবা", nameEn: "Citizen Service", number: "333", category: "Info", icon: "☎️" },
  { id: 6, nameBn: "শিশু সহায়তা", nameEn: "Child Help", number: "1098", category: "Support", icon: "🧒" },
];

let coins = 100, hearts = 0, copies = 0;

const cardsGrid = document.getElementById("cardsGrid");
const cardTpl = document.getElementById("cardTemplate");
const historyTpl = document.getElementById("historyItemTemplate");

const coinCountEl = document.getElementById("coinCount");
const heartCountEl = document.getElementById("heartCount");
const copyCountEl = document.getElementById("copyCount");
const historyListEl = document.getElementById("historyList");
const historyEmptyEl = document.getElementById("historyEmpty");

// Utils
function getLocalTime() {
  return new Date().toLocaleString();
}
function showAlert(msg) { alert(msg); }
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch { return false; }
}

// Render card
function renderCard(s) {
  const node = cardTpl.content.cloneNode(true);
  node.querySelector(".serviceNameBn").textContent = s.nameBn;
  node.querySelector(".serviceNameEn").textContent = s.nameEn;
  node.querySelector(".serviceNumber").textContent = s.number;
  node.querySelector(".categoryBadge").textContent = s.category;
  node.querySelector(".serviceIcon").textContent = s.icon;

  // Heart
  node.querySelector(".heartBtn").addEventListener("click", () => {
    hearts++; heartCountEl.textContent = hearts;
  });

    // Copy count functionality
    let copyCount = 0;
    document.getElementById("copyBtn").addEventListener("click", function() {
      copyCount++;
      document.getElementById("copyCount").textContent = copyCount;
    });


  // Copy
  node.querySelector(".copyBtn").addEventListener("click", async () => {
    const ok = await copyText(s.number);
    if (ok) {
      copies++; copyCountEl.textContent = copies;
      showAlert(`Copied ${s.number} (${s.nameEn})`);
    }
  });

  // Call
  node.querySelector(".callBtn").addEventListener("click", () => {
    if (coins < 20) {
      showAlert("Not enough coins!");
      return;
    }
    coins -= 20; coinCountEl.textContent = coins;
    showAlert(`Calling ${s.nameEn} (${s.number})`);
    addHistory(s.nameEn, s.number, getLocalTime());
  });

  cardsGrid.appendChild(node);
}

// Add history item
function addHistory(name, number, time) {
  const node = historyTpl.content.cloneNode(true);
  node.querySelector(".historyName").textContent = name;
  node.querySelector(".historyNumber").textContent = number;
  node.querySelector(".historyTime").textContent = time;
  historyListEl.prepend(node);
  historyEmptyEl.style.display = "none";
}

// Clear history
document.getElementById("clearHistoryBtn").addEventListener("click", () => {
  historyListEl.innerHTML = "";
  historyEmptyEl.style.display = "block";
});

// Init
services.forEach(s => renderCard(s));

