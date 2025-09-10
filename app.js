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
    iconUrl: "./assets/Bangladesh-Railway.png",
    bgColor: "#e0f7fa"
  }
];

const cardsGrid = document.getElementById("cardsGrid");
const historyList = document.getElementById("historyList");
const historyEmpty = document.getElementById("historyEmpty");
const clearBtn = document.getElementById("clearHistoryBtn");

const heartBtn = document.getElementById("heartBtn");
const heartCount = document.getElementById("heartCount");
const coinCount = document.getElementById("coinCount");
const copyBtnNav = document.getElementById("copyBtn");
const copyCountNav = document.getElementById("copyCount");

services.forEach(service => {
  const card = document.createElement("article");
  card.className = "card bg-white shadow-md rounded-xl p-4 flex flex-col space-y-3";

  const bgColor = service.bgColor || "#f5f5f5";

  card.innerHTML = `
<div class="flex justify-between items-start">
<div class="icon-box w-12 h-12 flex items-center justify-center rounded-lg" style="background:${bgColor}">
<img src="${service.iconUrl}" alt="${service.nameEn}" class="h-8 w-8">
</div>
<button class="heartBtn text-black" aria-label="Add to favorites">
<i class="fa-regular fa-heart"></i>
</button>
    </div>

    <div>
<h3 class="serviceNameBn font-bold">${service.nameBn}</h3>
      <p class="serviceNameEn text-[#5C5C5C]">${service.nameEn}</p>
    </div>

<div class="flex  flex-col items-start ">
<div class="serviceNumber font-bold">${service.number}</div>
<span class="categoryBadge bg-gray-200 text-xs px-2 py-1 rounded-mt-1">${service.category}</span>
    </div>

    <div class="card-buttons flex justify-between space-x-2">
      <button class="copyBtn bg-white border border-gray-300 text-black px-3 py-1 rounded flex items-center space-x-1">
        <i class="fa-solid fa-copy"></i> <span>Copy</span>
      </button>
      <button class="callBtn" style="background:#00A63E; color:white; padding:0.25rem 0.75rem; border-radius:0.375rem; display:flex; align-items:center; gap:0.25rem;">
        <i class="fa-solid fa-phone"></i> <span>Call</span>
      </button>
    </div>
  `;

  // Copy button (inside card)
  card.querySelector(".copyBtn").addEventListener("click", () => {
    navigator.clipboard.writeText(service.number);
    alert(`Copied: ${service.number}`);
    copyCountNav.textContent = parseInt(copyCountNav.textContent) + 1;
  });

  // Call button (inside card)
  card.querySelector(".callBtn").addEventListener("click", () => {
    const coins = parseInt(coinCount.textContent);

    if (coins < 20) {
      alert("⚠️ Not enough coins! You need at least 20.");
      return;
    }

    if (confirm(`📞 Do you want to call ${service.nameBn} (${service.number})?`)) {
      coinCount.textContent = coins - 20;
      addHistory(service);
      alert(`✅ Calling ${service.nameBn} at ${service.number}...`);
    }
  });

  // Heart button (inside card)
  card.querySelector(".heartBtn").addEventListener("click", () => {
    heartCount.textContent = parseInt(heartCount.textContent) + 1;
  });

  cardsGrid.appendChild(card);
});

// ======================
// History Functions
// ======================
function addHistory(service) {
  historyEmpty.style.display = "none";

  const li = document.createElement("li");
  li.className = "history-item flex justify-between border-b py-1 text-sm";

  const now = new Date();
  const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  li.innerHTML = `
    <div>
      <div class="historyName font-bold">${service.nameBn}</div>
      <div class="historyNumber text-[#5C5C5C]">${service.number}</div>
    </div>
    <div class="historyTime text-[#5C5C5C]">${time}</div>
  `;

  historyList.prepend(li);
}

clearBtn.addEventListener("click", () => {
  historyList.innerHTML = "";
  historyEmpty.style.display = "block";
});

heartBtn.addEventListener("click", () => {
  heartCount.textContent = parseInt(heartCount.textContent) + 1;
});

// Navbar copy button
copyBtnNav.addEventListener("click", () => {
  const hotline = "999"; // default quick copy
  navigator.clipboard.writeText(hotline);
  alert("Hotline copied: " + hotline);
  copyCountNav.textContent = parseInt(copyCountNav.textContent) + 1;
});

  

