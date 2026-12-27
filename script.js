const data = window.AG_DATA;
const pageSections = [...document.querySelectorAll(".page-section")];
const navLinks = [...document.querySelectorAll(".nav-link")];
const menuToggle = document.getElementById("menuToggle");
const sidebarBackdrop = document.getElementById("sidebarBackdrop");
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("siteSearch");

const escapeHTML = (value = "") => String(value)
  .replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;").replaceAll("'", "&#039;");

function heading(kicker, title, intro) {
  return `<div class="page-heading"><span class="eyebrow">${escapeHTML(kicker)}</span><h2>${escapeHTML(title)}</h2><p>${escapeHTML(intro)}</p></div>`;
}

function emptyState() {
  return `<div class="empty-state">কোনো ফলাফল পাওয়া যায়নি। অন্য শব্দ বা ফিল্টার দিয়ে চেষ্টা করুন।</div>`;
}

function setSidebarState(open) {
  document.body.classList.toggle("sidebar-open", open);
  menuToggle?.setAttribute("aria-expanded", String(open));
}

function closeSidebar() {
  setSidebarState(false);
}

menuToggle?.addEventListener("click", () => setSidebarState(!document.body.classList.contains("sidebar-open")));
sidebarBackdrop?.addEventListener("click", closeSidebar);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeSidebar();
});

function route() {
  const rawHash = window.location.hash || "#home";
  const parts = rawHash.slice(1).split("/");
  const sectionId = parts[0];
  const detailId = parts[1];
  pageSections.forEach((section) => {
    section.hidden = section.id !== sectionId;
  });
  navLinks.forEach((link) => {
    const active = link.hash === `#${sectionId}`;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  closeSidebar();
  if (sectionId === "home") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  if (sectionId === "crop-library") detailId ? renderCropDetails(detailId) : renderCropLibrary();
  else if (sectionId === "disease-center") detailId ? renderDiseaseDetails(detailId) : renderDiseaseCenter();
  else if (sectionId === "soil-guide") renderSoilGuide();
  else if (sectionId === "natural-solutions") renderNaturalSolutions();
  else if (sectionId === "smart-agriculture") renderTechnology();
  else if (sectionId === "ai-assistant") renderAI();
  else if (sectionId === "weather") renderWeather();
  else if (sectionId === "market-cost") renderMarket();
  else if (sectionId === "calendar") renderCalendar();
  else if (sectionId === "expert-advice") renderExpert();
  else if (sectionId === "search-results") renderGlobalSearch(searchInput?.value || "");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

window.addEventListener("hashchange", route);
navLinks.forEach((link) => link.addEventListener("click", closeSidebar));

function renderCropLibrary() {
  const host = document.getElementById("cropGrid");
  host.innerHTML = `${heading("MENU 02 • CROP LIBRARY", "ফসল লাইব্রেরি", "১৫টি গুরুত্বপূর্ণ ফসলের চাষ, পরিচর্যা ও harvesting তথ্য")}
    <div class="controls">
      <label><span>খুঁজুন</span><input id="cropSearch" type="search" placeholder="ধান / Rice"></label>
      <label><span>Category</span><select id="cropCategory"><option value="">সব category</option>${[...new Set(data.crops.map(x => x.category))].map(x => `<option>${escapeHTML(x)}</option>`).join("")}</select></label>
      <label><span>Season</span><select id="cropSeason"><option value="">সব season</option><option>Rabi</option><option>Kharif-1</option><option>Kharif-2</option></select></label>
    </div>
    <div id="cropCards" class="data-grid"></div>`;
  const update = () => {
    const q = document.getElementById("cropSearch").value.toLocaleLowerCase();
    const category = document.getElementById("cropCategory").value;
    const season = document.getElementById("cropSeason").value;
    const crops = data.crops.filter(x => {
      const hay = `${x.nameBn} ${x.nameEn} ${x.category} ${x.season}`.toLocaleLowerCase();
      return hay.includes(q) && (!category || x.category === category) &&
        (!season || x.season.includes(season));
    });
    document.getElementById("cropCards").innerHTML = crops.length ? crops.map(cropCard).join("") : emptyState();
  };
  ["cropSearch", "cropCategory", "cropSeason"].forEach(id => document.getElementById(id).addEventListener("input", update));
  update();
}

function cropCard(c) {
  return `<article class="content-card"><img src="${escapeHTML(c.image)}" alt="${escapeHTML(c.nameEn)}" loading="lazy"><div class="card-body"><span class="tag">${escapeHTML(c.category)}</span><h3>${escapeHTML(c.nameBn)} <small>${escapeHTML(c.nameEn)}</small></h3><p>${escapeHTML(c.introduction || c.additional)}</p><div class="card-meta"><span>${escapeHTML(c.season)}</span><span>${escapeHTML(c.soil)}</span></div><a class="detail-link" href="#crop-library/${c.id}">View Details ↗</a></div></article>`;
}

function renderCropDetails(id) {
  const c = data.crops.find(x => x.id === id);
  const host = document.getElementById("cropGrid");
  if (!c) {
    host.innerHTML = `${heading("CROP LIBRARY", "ফসল পাওয়া যায়নি", "")}<a class="detail-link" href="#crop-library">← Crop Library</a>`;
    return;
  }
  const fields = [
    ["Scientific name", c.scientific], ["Category", c.category], ["Season", c.season], ["Climate", c.climate],
    ["Soil", c.soil], ["Recommended pH", c.pH], ["Land preparation", c.land], ["Seed selection", c.seed],
    ["Sowing", c.sowing], ["Planting", c.planting], ["Fertilizer", c.fertilizer], ["Irrigation", c.irrigation],
    ["Care", c.care], ["Diseases", c.diseases], ["Pests", c.pests], ["Prevention", c.prevention],
    ["Harvest time", c.harvestTime], ["Harvest method", c.harvestMethod], ["Expected yield", c.yield],
    ["Additional recommendation", c.additional]
  ];
  host.innerHTML = `<a class="back-link" href="#crop-library">← Back to Crop Library</a>
    <article class="detail-view"><div class="detail-hero"><img src="${escapeHTML(c.image)}" alt="${escapeHTML(c.nameEn)}"><div><span class="eyebrow">${escapeHTML(c.category)}</span><h2>${escapeHTML(c.nameBn)} <small>${escapeHTML(c.nameEn)}</small></h2><p>${escapeHTML(c.additional)}</p></div></div>
    <div class="detail-grid">${fields.map(([label, value]) => `<section><h3>${escapeHTML(label)}</h3><p>${escapeHTML(value)}</p></section>`).join("")}</div>
    <div class="source-note"><strong>Source:</strong> ${escapeHTML(c.source)}. Publication/update date is not available in this demo dataset; verify current local recommendations with DAE/BARI/BRRI.</div></article>`;
}

function renderDiseaseCenter() {
  const host = document.getElementById("diseaseGrid");
  host.innerHTML = `${heading("MENU 03 • DISEASE CENTER", "রোগ ও পোকা কেন্দ্র", "লক্ষণ, কারণ, prevention ও নিরাপদ management")}
    <div class="demo-banner">Image-based disease identification is not implemented. This section provides text-based reference only and should not be treated as an automated diagnosis.</div>
    <div class="controls"><label><span>খুঁজুন</span><input id="diseaseSearch" type="search" placeholder="Disease / crop"></label>
    <label><span>Crop</span><select id="diseaseCrop"><option value="">সব crop</option>${[...new Set(data.diseases.map(x => x.crop))].map(x => `<option>${escapeHTML(x)}</option>`).join("")}</select></label>
    <label><span>Category</span><select id="diseaseCategory"><option value="">সব category</option>${[...new Set(data.diseases.map(x => x.category))].map(x => `<option>${escapeHTML(x)}</option>`).join("")}</select></label></div>
    <div id="diseaseCards" class="data-grid"></div>`;
  const update = () => {
    const q = document.getElementById("diseaseSearch").value.toLocaleLowerCase();
    const crop = document.getElementById("diseaseCrop").value;
    const category = document.getElementById("diseaseCategory").value;
    const list = data.diseases.filter(x => `${x.nameBn} ${x.nameEn} ${x.crop}`.toLocaleLowerCase().includes(q) &&
      (!crop || x.crop === crop) && (!category || x.category === category));
    document.getElementById("diseaseCards").innerHTML = list.length ? list.map(diseaseCard).join("") : emptyState();
  };
  ["diseaseSearch", "diseaseCrop", "diseaseCategory"].forEach(id => document.getElementById(id).addEventListener("input", update));
  update();
}

function diseaseCard(d) {
  return `<article class="content-card"><img src="${escapeHTML(d.image)}" alt="${escapeHTML(d.nameEn)}" loading="lazy"><div class="card-body"><span class="tag">${escapeHTML(d.category)} • ${escapeHTML(d.crop)}</span><h3>${escapeHTML(d.nameBn)} <small>${escapeHTML(d.nameEn)}</small></h3><p>${escapeHTML(d.symptoms)}</p><a class="detail-link" href="#disease-center/${d.id}">View Details ↗</a></div></article>`;
}

function renderDiseaseDetails(id) {
  const d = data.diseases.find(x => x.id === id);
  const host = document.getElementById("diseaseGrid");
  if (!d) return renderDiseaseCenter();
  const fields = [["Affected crop", d.crop], ["Symptoms", d.symptoms], ["Causes", d.causes], ["How it spreads", d.spread], ["Conditions", d.conditions], ["Prevention", d.prevention], ["Cultural management", d.cultural], ["Biological management", d.biological], ["Recommended treatment", d.treatment], ["Precautions", d.precautions]];
  host.innerHTML = `<a class="back-link" href="#disease-center">← Back to Disease Center</a><article class="detail-view"><div class="detail-hero"><img src="${escapeHTML(d.image)}" alt="${escapeHTML(d.nameEn)}"><div><span class="eyebrow">${escapeHTML(d.category)}</span><h2>${escapeHTML(d.nameBn)} <small>${escapeHTML(d.nameEn)}</small></h2></div></div><div class="detail-grid">${fields.map(([l,v]) => `<section><h3>${escapeHTML(l)}</h3><p>${escapeHTML(v)}</p></section>`).join("")}</div><div class="source-note"><strong>Source:</strong> ${escapeHTML(d.source)}. Chemical names or application rates are intentionally omitted.</div></article>`;
}

function renderSoilGuide() {
  const host = document.getElementById("soilGrid");
  host.innerHTML = `${heading("MENU 04 • SOIL GUIDE", "মাটি পরিচিতি", "মাটির ধরন, pH, testing ও improvement")}
    <div class="controls"><label><span>খুঁজুন</span><input id="soilSearch" type="search" placeholder="Sandy / বালুকাময়"></label></div>
    <div id="soilCards" class="data-grid"></div>
    <div class="info-panel"><h3>মাটির pH ও testing</h3><p>মাটি পরীক্ষা দিয়ে pH, organic matter ও nutrient status জানা উচিত। মাটির নমুনা একসাথে না করে বিভিন্ন জায়গা থেকে নিয়ে মিশ্রণ করুন। স্থানীয় কৃষি অফিস বা recognized laboratory থেকে পরীক্ষা করান।</p><h3>উর্বরতা ব্যবস্থাপনা</h3><p>N, P, K ও micronutrients-এর প্রয়োগ মাটি পরীক্ষার ফল ও crop demand অনুযায়ী করা উচিত। Organic matter, crop rotation ও cover crop ব্যবহার করুন।</p><h3>Salinity ও erosion</h3><p>লবণাক্ত মাটিতে drainage, freshwater leaching ও salt-tolerant crop প্রয়োগের আগে স্থানীয় পরামর্শ নিন। Erosion কমাতে contour, mulch ও cover crop ব্যবহার করুন।</p></div>`;
  const update = () => {
    const q = document.getElementById("soilSearch").value.toLocaleLowerCase();
    const list = data.soils.filter(x => `${x.nameBn} ${x.nameEn} ${x.crops}`.toLocaleLowerCase().includes(q));
    document.getElementById("soilCards").innerHTML = list.length ? list.map(s => `<article class="content-card"><img src="${escapeHTML(s.image)}" alt="${escapeHTML(s.nameEn)}" loading="lazy"><div class="card-body"><span class="tag">${escapeHTML(s.nameEn)}</span><h3>${escapeHTML(s.nameBn)}</h3><p>${escapeHTML(s.characteristics)}</p><div class="card-meta"><span>Water: ${escapeHTML(s.water)}</span><span>Drainage: ${escapeHTML(s.drainage)}</span></div><p><strong>Suitable crops:</strong> ${escapeHTML(s.crops)}</p><p><strong>Improve:</strong> ${escapeHTML(s.improvement)}</p></div></article>`).join("") : emptyState();
  };
  document.getElementById("soilSearch").addEventListener("input", update);
  update();
}

function renderNaturalSolutions() {
  const host = document.getElementById("naturalGrid");
  host.innerHTML = `${heading("MENU 05 • NATURAL SOLUTIONS", "প্রাকৃতিক সমাধান", "Organic compost, neem ও natural pest management")}
    <div class="controls"><label><span>খুঁজুন</span><input id="naturalSearch" type="search" placeholder="Neem / compost"></label></div>
    <div id="naturalCards" class="data-grid"></div>`;
  const update = () => {
    const q = document.getElementById("naturalSearch").value.toLocaleLowerCase();
    const list = data.natural.filter(x => `${x.nameBn} ${x.nameEn} ${x.intro}`.toLocaleLowerCase().includes(q));
    document.getElementById("naturalCards").innerHTML = list.length ? list.map(n => `<article class="content-card"><img src="${escapeHTML(n.image)}" alt="${escapeHTML(n.nameEn)}" loading="lazy"><div class="card-body"><span class="tag">Natural solution</span><h3>${escapeHTML(n.nameBn)} <small>${escapeHTML(n.nameEn)}</small></h3><p>${escapeHTML(n.intro)}</p><p><strong>Ingredients:</strong> ${escapeHTML(n.ingredients)}</p><p><strong>Preparation:</strong> ${escapeHTML(n.preparation)}</p><p><strong>Application:</strong> ${escapeHTML(n.application)}</p><p><strong>Appropriate usage:</strong> ${escapeHTML(n.usage)}</p><p><strong>Benefits:</strong> ${escapeHTML(n.benefits)}</p><p><strong>Limits:</strong> ${escapeHTML(n.limitations)}</p><p><strong>Precautions:</strong> ${escapeHTML(n.precautions)}</p><small>Source: ${escapeHTML(n.source)}</small></div></article>`).join("") : emptyState();
  };
  document.getElementById("naturalSearch").addEventListener("input", update);
  update();
}

function renderTechnology() {
  const host = document.getElementById("techGrid");
  host.innerHTML = `${heading("MENU 06 • SMART AGRICULTURE", "আধুনিক কৃষি প্রযুক্তি", "Drone, IoT, precision, sensors ও machinery")}
    <div class="controls"><label><span>খুঁজুন</span><input id="techSearch" type="search" placeholder="Drone / IoT"></label></div>
    <div id="techCards" class="data-grid"></div>`;
  const update = () => {
    const q = document.getElementById("techSearch").value.toLocaleLowerCase();
    const list = data.technologies.filter(x => `${x.nameBn} ${x.nameEn} ${x.intro}`.toLocaleLowerCase().includes(q));
    document.getElementById("techCards").innerHTML = list.length ? list.map(t => `<article class="content-card"><img src="${escapeHTML(t.image)}" alt="${escapeHTML(t.nameEn)}" loading="lazy"><div class="card-body"><span class="tag">Technology</span><h3>${escapeHTML(t.nameBn)} <small>${escapeHTML(t.nameEn)}</small></h3><p>${escapeHTML(t.intro)}</p><p><strong>How:</strong> ${escapeHTML(t.how)}</p><p><strong>Applications:</strong> ${escapeHTML(t.applications)}</p><p><strong>Advantages:</strong> ${escapeHTML(t.advantages)}</p><p><strong>Limits:</strong> ${escapeHTML(t.disadvantages)}</p><p><strong>Cost:</strong> ${escapeHTML(t.cost)}</p><p><strong>Bangladesh benefit:</strong> ${escapeHTML(t.benefit)}</p></div></article>`).join("") : emptyState();
  };
  document.getElementById("techSearch").addEventListener("input", update);
  update();
}

let chatHistory = [];
function renderAI() {
  const host = document.getElementById("aiPanel");
  host.innerHTML = `${heading("MENU 07 • AI ASSISTANT", "কৃষি সহকারী", "Demo Mode — local rule-based answers, no external AI API")}
    <div class="demo-banner">Demo Mode: এই সহকারী একটি fixed rule-based database ব্যবহার করে। এটি প্রকৃত AI বা live API নয়। জরুরি সিদ্ধান্তের আগে DAE/BARI/BRRI পরামর্শ নিন।</div>
    <div class="chat-layout"><div id="chatMessages" class="chat-messages"></div><form id="chatForm" class="chat-form"><label><span>আপনার প্রশ্ন</span><input id="chatInput" required placeholder="ধানের পাতা হলুদ কেন?"></label><button type="submit">Ask</button><button id="clearChat" type="button" class="secondary-button">Clear Chat</button></form></div>
    <div class="suggestions">${["ধানের পাতা হলুদ কেন?", "মাটির উর্বরতা কিভাবে বাড়াব?", "সandy soil-এ কোন crop ভালো?", "টমেটোর রোগ প্রতিরোধ?", "গম কখন বপন?"].map(x => `<button type="button" data-question="${escapeHTML(x)}">${escapeHTML(x)}</button>`).join("")}</div>`;
  const messages = document.getElementById("chatMessages");
  const renderMessages = () => {
    messages.innerHTML = chatHistory.length ? chatHistory.map(m => `<div class="chat-message ${m.role}"><strong>${m.role === "user" ? "You" : "Assistant"}</strong><p>${escapeHTML(m.text)}</p></div>`).join("") : `<div class="chat-message assistant"><strong>Assistant</strong><p>আপনার কৃষি প্রশ্ন লিখুন। Demo Mode-এর উত্তর স্থানীয় তথ্য ও FAQ থেকে আসে।</p></div>`;
  };
  const ask = (q) => {
    chatHistory.push({ role:"user", text:q });
    const match = data.faqs.find(x => q.toLocaleLowerCase().includes(x.q.toLocaleLowerCase().slice(0, 10)) || x.q.toLocaleLowerCase().includes(q.toLocaleLowerCase().slice(0, 10)));
    const answer = match ? match.a : "এই Demo Mode-এ প্রশ্নটির নির্দিষ্ট উত্তর নেই। মাটির test, crop symptoms ও স্থানীয় DAE/BARI/BRRI নির্দেশিকা দেখুন।";
    chatHistory.push({ role:"assistant", text:answer });
    renderMessages();
  };
  document.getElementById("chatForm").addEventListener("submit", e => { e.preventDefault(); const input=document.getElementById("chatInput"); if(input.value.trim()){ask(input.value.trim()); input.value="";} });
  document.getElementById("clearChat").addEventListener("click", () => { chatHistory=[]; renderMessages(); });
  document.querySelectorAll("[data-question]").forEach(b => b.addEventListener("click", () => ask(b.dataset.question)));
  renderMessages();
}

function renderWeather() {
  const host = document.getElementById("weatherPanel");
  host.innerHTML = `${heading("MENU 08 • WEATHER", "আবহাওয়া dashboard", "District selection ও demo weather")}
    <div class="demo-banner">Demo Mode: নিচের তথ্য উদাহরণ। Live weather API সংযুক্ত নয়। প্রকৃত decision-এর জন্য BMD-এর live forecast ব্যবহার করুন।</div>
    <div class="controls"><label><span>District / Location</span><select id="weatherDistrict"><option>Dhaka</option><option>Rajshahi</option><option>Khulna</option><option>Chattogram</option><option>Rangpur</option><option>Barishal</option><option>Sylhet</option><option>Mymensingh</option></select></label></div>
    <div id="weatherData" class="weather-grid"></div>`;
  const update = () => {
    const district = document.getElementById("weatherDistrict").value;
    const demo = { Dhaka:[28, "Partly cloudy", 12, 72, 9], Rajshahi:[30,"Sunny",3,58,7], Khulna:[29,"Cloudy",18,78,12], Chattogram:[27,"Rain possible",35,82,15], Rangpur:[26,"Cloudy",10,76,10], Barishal:[28,"Humid",22,80,11], Sylhet:[25,"Rain possible",40,84,10], Mymensingh:[27,"Partly cloudy",15,75,8] }[district];
    document.getElementById("weatherData").innerHTML = `<article class="weather-card"><span>Temperature</span><strong>${demo[0]}°C</strong><small>Demo</small></article><article class="weather-card"><span>Condition</span><strong>${demo[1]}</strong><small>Demo</small></article><article class="weather-card"><span>Rainfall</span><strong>${demo[2]} mm</strong><small>Demo</small></article><article class="weather-card"><span>Humidity</span><strong>${demo[3]}%</strong><small>Demo</small></article><article class="weather-card"><span>Wind</span><strong>${demo[4]} km/h</strong><small>Demo</small></article><article class="weather-card wide"><span>Forecast / alert</span><strong>${demo[2] > 25 ? "Rain probability is elevated; check drainage and field operations." : "No severe alert in demo; verify BMD before field work."}</strong><small>Demo only</small></article>`;
  };
  document.getElementById("weatherDistrict").addEventListener("change", update);
  update();
}

function renderMarket() {
  const host = document.getElementById("marketPanel");
  host.innerHTML = `${heading("MENU 09 • MARKET & COST", "বাজার ও খরচ", "Sample market data ও interactive cost calculator")}
    <div class="demo-banner">Sample market prices are not verified live prices. Data source and update date are shown for transparency.</div>
    <div class="table-wrap"><table><thead><tr><th>Crop</th><th>Wholesale (৳)</th><th>Retail (৳)</th><th>Market</th><th>Update</th><th>Source</th></tr></thead><tbody><tr><td>ধান</td><td>Sample 38/kg</td><td>Sample 46/kg</td><td>Dhaka</td><td>Not live</td><td>Example only</td></tr><tr><td>আলু</td><td>Sample 26/kg</td><td>Sample 32/kg</td><td>Dhaka</td><td>Not live</td><td>Example only</td></tr><tr><td>টমেটো</td><td>Sample 45/kg</td><td>Sample 58/kg</td><td>Dhaka</td><td>Not live</td><td>Example only</td></tr></tbody></table></div>
    <form id="costForm" class="calculator"><h3>Farming Cost Calculator</h3><div class="form-grid"><label><span>Crop name</span><input id="calcCrop" required placeholder="Rice"></label><label><span>Land area (decimal)</span><input id="calcArea" type="number" min="0" step="0.01" required></label><label><span>Seed cost (৳)</span><input id="calcSeed" type="number" min="0" step="0.01"></label><label><span>Fertilizer cost (৳)</span><input id="calcFertilizer" type="number" min="0" step="0.01"></label><label><span>Irrigation cost (৳)</span><input id="calcIrrigation" type="number" min="0" step="0.01"></label><label><span>Labor cost (৳)</span><input id="calcLabor" type="number" min="0" step="0.01"></label><label><span>Pesticide cost (৳)</span><input id="calcPesticide" type="number" min="0" step="0.01"></label><label><span>Transportation (৳)</span><input id="calcTransport" type="number" min="0" step="0.01"></label><label><span>Other expenses (৳)</span><input id="calcOther" type="number" min="0" step="0.01"></label><label><span>Expected production (kg)</span><input id="calcProduction" type="number" min="0" step="0.01" required></label><label><span>Selling price (৳/kg)</span><input id="calcPrice" type="number" min="0" step="0.01" required></label></div><button type="submit">Calculate</button><div id="calcResult" class="result-panel"></div></form>`;
  document.getElementById("costForm").addEventListener("submit", e => {
    e.preventDefault();
    const v = id => Number(document.getElementById(id)?.value || 0);
    const costs = ["calcSeed","calcFertilizer","calcIrrigation","calcLabor","calcPesticide","calcTransport","calcOther"].map(v).reduce((a,b)=>a+b,0);
    const production = v("calcProduction"), price = v("calcPrice");
    const revenue = production * price, profit = revenue - costs;
    document.getElementById("calcResult").innerHTML = `<p><strong>Crop:</strong> ${escapeHTML(document.getElementById("calcCrop").value)}</p><p><strong>Total production cost:</strong> ৳${costs.toFixed(2)}</p><p><strong>Total revenue:</strong> ৳${revenue.toFixed(2)}</p><p class="${profit >= 0 ? "profit" : "loss"}"><strong>${profit >= 0 ? "Net profit" : "Net loss"}:</strong> ৳${Math.abs(profit).toFixed(2)}</p>`;
  });
}

function renderCalendar() {
  const host = document.getElementById("calendarPanel");
  host.innerHTML = `${heading("MENU 10 • FARMING CALENDAR", "১২ মাসের কৃষি ক্যালেন্ডার", "Kharif-1, Kharif-2 ও Rabi season")}
    <div class="calendar-grid">${data.calendar.map(m => `<article class="month-card"><span class="tag">${escapeHTML(m.season)}</span><h3>${escapeHTML(m.month)}</h3><p><strong>Crops:</strong> ${escapeHTML(m.crop)}</p><p><strong>Activity:</strong> ${escapeHTML(m.activity)}</p><p><strong>Sowing:</strong> ${escapeHTML(m.sowing)}</p><p><strong>Planting:</strong> ${escapeHTML(m.planting)}</p><p><strong>Fertilizer:</strong> ${escapeHTML(m.fertilizer)}</p><p><strong>Irrigation:</strong> ${escapeHTML(m.irrigation)}</p><p><strong>Care:</strong> ${escapeHTML(m.care)}</p><p><strong>Harvest:</strong> ${escapeHTML(m.harvest)}</p><p><strong>Rotation:</strong> ${escapeHTML(m.rotation)}</p></article>`).join("")}</div>
    <div class="source-note">Regional differences exist. Confirm exact sowing, planting and harvesting dates with local DAE office and current BARI/BRRI recommendations.</div>`;
}

function renderExpert() {
  const host = document.getElementById("expertPanel");
  host.innerHTML = `${heading("MENU 11 • EXPERT ADVICE", "বিশেষজ্ঞ পরামর্শ", "FAQ, verified source links ও demo question form")}
    <div class="info-panel"><h3>Reliable sources</h3>${data.sources.map(s => `<a class="source-link" href="${escapeHTML(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(s.name)} ↗</a>`).join("")}</div>
    <div class="faq-grid">${data.faqs.map(f => `<article class="faq-card"><h3>${escapeHTML(f.q)}</h3><p>${escapeHTML(f.a)}</p></article>`).join("")}</div>
    <form id="expertForm" class="calculator"><h3>Ask an agricultural question</h3><div class="demo-banner">Demo form — no backend is connected. Submission does not actually send a request.</div><div class="form-grid"><label><span>Name (optional)</span><input id="expertName"></label><label><span>Crop name</span><input id="expertCrop" required></label><label><span>Location</span><input id="expertLocation" required></label><label><span>Contact (optional)</span><input id="expertContact"></label><label class="wide"><span>Problem description</span><textarea id="expertProblem" required rows="5"></textarea></label></div><button type="submit">Submit Demo Request</button><div id="expertResult" class="result-panel"></div></form>`;
  document.getElementById("expertForm").addEventListener("submit", e => {
    e.preventDefault();
    document.getElementById("expertResult").innerHTML = `<p>Demo submission received locally. No request was sent and no expert was contacted.</p>`;
  });
}

function renderGlobalSearch(query) {
  const host = document.getElementById("globalResults");
  const q = (query || "").trim().toLocaleLowerCase();
  const all = [
    ...data.crops.map(x => ({type:"Crop", title:`${x.nameBn} • ${x.nameEn}`, text:`${x.category} ${x.season} ${x.soil}`, href:`#crop-library/${x.id}`})),
    ...data.diseases.map(x => ({type:"Disease", title:`${x.nameBn} • ${x.nameEn}`, text:`${x.crop} ${x.category} ${x.symptoms}`, href:`#disease-center/${x.id}`})),
    ...data.soils.map(x => ({type:"Soil", title:`${x.nameBn} • ${x.nameEn}`, text:`${x.characteristics} ${x.crops}`, href:"#soil-guide"})),
    ...data.natural.map(x => ({type:"Natural", title:`${x.nameBn} • ${x.nameEn}`, text:x.intro, href:"#natural-solutions"})),
    ...data.technologies.map(x => ({type:"Technology", title:`${x.nameBn} • ${x.nameEn}`, text:x.intro, href:"#smart-agriculture"}))
  ];
  const matches = q ? all.filter(x => `${x.title} ${x.text}`.toLocaleLowerCase().includes(q)) : [];
  host.innerHTML = `${heading("GLOBAL SEARCH", "সার্চ ফলাফল", q ? `“${q}”` : "কোনো query দেওয়া হয়নি")}
    <div class="search-results">${matches.length ? matches.map(x => `<a href="${x.href}" class="search-result"><span class="tag">${escapeHTML(x.type)}</span><strong>${escapeHTML(x.title)}</strong><p>${escapeHTML(x.text)}</p></a>`).join("") : emptyState()}</div>`;
}

searchForm?.addEventListener("submit", e => {
  e.preventDefault();
  const q = searchInput.value.trim();
  if (!q) return;
  window.location.hash = "#search-results";
  route();
});

document.getElementById("year").textContent = new Date().getFullYear();
route();
