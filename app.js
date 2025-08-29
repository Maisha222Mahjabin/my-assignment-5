
const services = [
  {
    nameBn: "জাতীয় জরুরি সেবা",
    nameEn: "National Emergency",
    number: "999",
    category: "সার্বজনীন",
    iconUrl: "./assets/emergency.png",
    bgColor: "#ffeaea"
  },
  {
    nameBn: "পুলিশ",
    nameEn: "Police",
    number: "999",
    category: "পুলিশ",
    iconUrl: "./assets/police.png",
    bgColor: "#e3f2fd"
  },
  {
    nameBn: "ফায়ার সার্ভিস",
    nameEn: "Fire Service",
    number: "999",
    category: "ফায়ার",
    iconUrl: "./assets/fire-service.png",
    bgColor: "#ffebee"
  },
  {
    nameBn: "অ্যাম্বুলেন্স",
    nameEn: "Ambulance",
    number: "1994-999999",
    category: "স্বাস্থ্য",
    iconUrl: "./assets/ambulance.png",
    bgColor: "#fffde7"
  },
  {
    nameBn: "নারী ও শিশু সহায়তা",
    nameEn: "Women & Child Helpline",
    number: "109",
    category: "সহায়তা",
    iconUrl: "./assets/emergency.png",
    bgColor: "#fff3e0"
  },
  {
    nameBn: "দুদক",
    nameEn: "Anti-Corruption",
    number: "106",
    category: "সহকারি",
    iconUrl: "./assets/emergency.png",
    bgColor: "#ede7f6"
  },
  {
    nameBn: "বিদ্যুৎ বিভ্রাট",
    nameEn: "Electricity Outage",
    number: "16216",
    category: "বিদ্যুৎ",
    iconUrl: "./assets/emergency.png",
    bgColor: "#e8f5e9"
  },
  {
    nameBn: "ব্রাক",
    nameEn: "Brac",
    number: "16445",
    category: "এনজিও",
    iconUrl: "./assets/brac.png",
    bgColor: "#fce4ec"
  },
  {
    nameBn: "বাংলাদেশ রেলওয়ে",
    nameEn: "Bangladesh Railway",
    number: "163",
    category: "পরিবহন",
    iconUrl: "./assets/Bangladesh-railway.png",
    bgColor: "#e0f7fa"
  }
];

const cardsGrid = document.getElementById("cardsGrid");
const historyList = document.getElementById("historyList");
const historyEmpty = document.getElementById("historyEmpty");
const clearBtn = document.getElementById("clearHistoryBtn");

// Render service cards
services.forEach(service => {
  const card = document.createElement("article");
  card.className = "card";

  // fallback color
  const bgColor = service.bgColor || "#f5f5f5";

  card.innerHTML = `
    <div class="card-top">
      <div class="icon-box" style="background:${bgColor}">
        <img src="${service.iconUrl}" alt="${service.nameEn}">
      </div>
      <!-- Heart Button -->
      <button class="heartBtn" aria-label="Add to favorites">
        <i class="fa-regular fa-heart"></i>


      </button>
    </div>

    <div>
      <h3 class="serviceNameBn">${service.nameBn}</h3>
      <p class="serviceNameEn">${service.nameEn}</p>
    </div>

    <div>
      <div class="serviceNumber">${service.number}</div>
      <span class="categoryBadge">${service.category}</span>
    </div>

    <div class="card-buttons">
      <button class="copyBtn"><i class="fa-solid fa-copy"></i> Copy</button>
      <button class="callBtn"><i class="fa-solid fa-phone"></i> Call</button>
    </div>
  `;

  // Copy button
  card.querySelector(".copyBtn").addEventListener("click", () => {
    navigator.clipboard.writeText(service.number);
    alert(`Copied: ${service.number}`);
  });

  // Call button
  card.querySelector(".callBtn").addEventListener("click", () => {
    addHistory(service);
  });

  cardsGrid.appendChild(card);
});

// Add history item
function addHistory(service) {
  historyEmpty.style.display = "none";

  const li = document.createElement("li");
  li.className = "history-item";

  const now = new Date();
  const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  li.innerHTML = `
    <div>
      <div class="historyName">${service.nameBn}</div>
      <div class="historyNumber">${service.number}</div>
    </div>
    <div class="historyTime">${time}</div>
  `;

  historyList.prepend(li);
}

// Clear history
clearBtn.addEventListener("click", () => {
  historyList.innerHTML = "";
  historyEmpty.style.display = "block";
});
