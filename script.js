const ipos = [
  { slug: "solstice-energy", name: "Solstice Energy", sector: "Renewable Energy", initials: "SE", logoBg: "#e5f3e7", logoColor: "#328451", status: "open", price: "₹210 – ₹225", issueSize: "₹840 Cr", lot: "66 shares", opens: "24 Nov 2026", closes: "30 Nov 2026", gmp: "₹42", listingDate: "04 Dec 2026", issuePrice: 225, listingPrice: null, description: "Solstice Energy develops solar and wind infrastructure for businesses and communities. This fictional company profile demonstrates how an IPO detail page can present an issuer's business overview." },
  { slug: "northstar-health", name: "Northstar Health", sector: "Healthcare", initials: "NH", logoBg: "#e7eff8", logoColor: "#4b719d", status: "open", price: "₹395 – ₹420", issueSize: "₹1,260 Cr", lot: "35 shares", opens: "25 Nov 2026", closes: "29 Nov 2026", gmp: "₹58", listingDate: "05 Dec 2026", issuePrice: 420, listingPrice: null, description: "Northstar Health is a fictional network of neighbourhood clinics and diagnostic centres focused on making everyday healthcare more accessible." },
  { slug: "paperkite-studios", name: "Paperkite Studios", sector: "Media & Entertainment", initials: "PS", logoBg: "#f7eadd", logoColor: "#b8753c", status: "open", price: "₹145 – ₹155", issueSize: "₹310 Cr", lot: "96 shares", opens: "26 Nov 2026", closes: "01 Dec 2026", gmp: "₹12", listingDate: "07 Dec 2026", issuePrice: 155, listingPrice: null, description: "Paperkite Studios is a fictional independent media company creating original stories and digital entertainment for a new generation of audiences." },
  { slug: "bluepeak-logistics", name: "Bluepeak Logistics", sector: "Logistics", initials: "BL", logoBg: "#e7eff8", logoColor: "#4a739e", status: "upcoming", price: "₹280 – ₹300", issueSize: "₹675 Cr", lot: "50 shares", opens: "04 Dec 2026", closes: "08 Dec 2026", gmp: "₹—", listingDate: "14 Dec 2026", issuePrice: 300, listingPrice: null, description: "Bluepeak Logistics is a fictional technology-enabled logistics network connecting regional warehouses with businesses across the country." },
  { slug: "little-fern-foods", name: "Little Fern Foods", sector: "Consumer Goods", initials: "LF", logoBg: "#eef2df", logoColor: "#738143", status: "upcoming", price: "₹92 – ₹98", issueSize: "₹186 Cr", lot: "150 shares", opens: "07 Dec 2026", closes: "10 Dec 2026", gmp: "₹8", listingDate: "16 Dec 2026", issuePrice: 98, listingPrice: null, description: "Little Fern Foods is a fictional maker of plant-forward pantry staples and convenient everyday snacks." },
  { slug: "orbit-robotics", name: "Orbit Robotics", sector: "Industrial Technology", initials: "OR", logoBg: "#eeebfa", logoColor: "#7057a2", status: "upcoming", price: "₹510 – ₹540", issueSize: "₹1,080 Cr", lot: "27 shares", opens: "12 Dec 2026", closes: "16 Dec 2026", gmp: "₹35", listingDate: "23 Dec 2026", issuePrice: 540, listingPrice: null, description: "Orbit Robotics is a fictional industrial automation company building adaptable robotics systems for modern manufacturing." },
  { slug: "copperleaf-fintech", name: "Copperleaf Fintech", sector: "Financial Services", initials: "CF", logoBg: "#f6e9e2", logoColor: "#a56843", status: "closed", price: "₹320 – ₹340", issueSize: "₹920 Cr", lot: "44 shares", opens: "12 Nov 2026", closes: "15 Nov 2026", gmp: "₹26", listingDate: "22 Nov 2026", issuePrice: 340, listingPrice: null, description: "Copperleaf Fintech is a fictional financial technology platform providing digital payment and small-business tools." },
  { slug: "wildberry-mobility", name: "Wildberry Mobility", sector: "Electric Mobility", initials: "WM", logoBg: "#f5e8f0", logoColor: "#a4537d", status: "closed", price: "₹180 – ₹192", issueSize: "₹440 Cr", lot: "78 shares", opens: "14 Nov 2026", closes: "17 Nov 2026", gmp: "₹—", listingDate: "24 Nov 2026", issuePrice: 192, listingPrice: null, description: "Wildberry Mobility is a fictional electric vehicle and charging solutions company serving urban commuters." },
  { slug: "marigold-living", name: "Marigold Living", sector: "Home & Lifestyle", initials: "ML", logoBg: "#fff1df", logoColor: "#ad7a35", status: "listed", price: "₹125 – ₹132", issueSize: "₹264 Cr", lot: "112 shares", gmp: "₹18", listingDate: "21 Nov 2026", issuePrice: 132, listingPrice: 150, description: "Marigold Living is a fictional home and lifestyle brand offering thoughtfully designed essentials for modern homes." },
  { slug: "kinetic-water", name: "Kinetic Water", sector: "Clean Technology", initials: "KW", logoBg: "#e3f1f2", logoColor: "#37818a", status: "listed", price: "₹245 – ₹260", issueSize: "₹520 Cr", lot: "57 shares", gmp: "₹—", listingDate: "19 Nov 2026", issuePrice: 260, listingPrice: 247, description: "Kinetic Water is a fictional clean technology company developing water treatment and reuse systems." },
  { slug: "saffron-cloud", name: "Saffron Cloud", sector: "Software", initials: "SC", logoBg: "#f7eadd", logoColor: "#ae713e", status: "listed", price: "₹410 – ₹430", issueSize: "₹1,075 Cr", lot: "34 shares", gmp: "₹40", listingDate: "17 Nov 2026", issuePrice: 430, listingPrice: 492, description: "Saffron Cloud is a fictional software company offering cloud-based tools to growing businesses." }
];

const statusNames = { upcoming: "Upcoming", open: "Open", closed: "Closed", listed: "Listed" };
const groups = [
  { status: "upcoming", grid: "upcomingGrid", count: "upcomingCount" },
  { status: "open", grid: "openGrid", count: "openListCount" },
  { status: "closed", grid: "closedGrid", count: "closedCount" }
];
const homeView = document.getElementById("homeView");
const detailView = document.getElementById("detailView");
const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");

function formatCurrency(value) {
  return value == null ? "—" : `₹${value.toLocaleString("en-IN")}`;
}

function cardIdentity(ipo) {
  return `<div class="company-line"><span class="company-logo" style="--logo-bg:${ipo.logoBg};--logo-color:${ipo.logoColor}">${ipo.initials}</span><span class="company-title"><b>${ipo.name}</b><small>${ipo.sector}</small></span><span class="status-tag ${ipo.status}">${statusNames[ipo.status]}</span></div>`;
}

function cardMetrics(ipo) {
  return `<div class="ipo-card-data"><div><small>Price band</small><b>${ipo.price}</b></div><div><small>Issue size</small><b>${ipo.issueSize}</b></div><div><small>Lot size</small><b>${ipo.lot}</b></div><div><small>${ipo.status === "listed" ? "Listing price" : "Closes on"}</small><b>${ipo.status === "listed" ? formatCurrency(ipo.listingPrice) : ipo.closes}</b></div></div>`;
}

function spotlightCard(ipo) {
  return `<article class="spotlight-card">${cardIdentity(ipo)}<div class="spotlight-data"><div class="data-cell"><small>Price band</small><b>${ipo.price}</b></div><div class="data-cell"><small>Issue size</small><b>${ipo.issueSize}</b></div><div class="data-cell"><small>Closes on</small><b>${ipo.closes}</b></div><div class="data-cell"><small>Grey market premium</small><b class="green-text">${ipo.gmp}</b></div></div><div class="card-bottom"><span class="card-date">${ipo.lot} per lot</span><a class="arrow-link" href="#ipo/${ipo.slug}" aria-label="View ${ipo.name} IPO details">↗</a></div></article>`;
}

function ipoCard(ipo) {
  return `<article class="ipo-card">${cardIdentity(ipo)}${cardMetrics(ipo)}<div class="ipo-card-footer"><span>${ipo.status === "listed" ? `Listed ${ipo.listingDate}` : `${ipo.opens} — ${ipo.closes}`}</span><a href="#ipo/${ipo.slug}">View details ↗</a></div></article>`;
}

function getFilteredIpos() {
  const query = searchInput.value.trim().toLowerCase();
  const status = statusFilter.value;
  return ipos.filter(ipo => {
    const matchesText = !query || `${ipo.name} ${ipo.sector}`.toLowerCase().includes(query);
    return matchesText && (status === "all" || ipo.status === status);
  });
}

function renderListings() {
  const filtered = getFilteredIpos();
  groups.forEach(group => {
    const matching = filtered.filter(ipo => ipo.status === group.status);
    document.getElementById(group.grid).innerHTML = matching.map(ipoCard).join("");
    document.getElementById(group.count).textContent = matching.length;
    document.getElementById(group.grid).closest(".listing-group").hidden = matching.length === 0;
  });
  const listedCount = filtered.filter(ipo => ipo.status === "listed").length;
  const listedGroup = document.getElementById("listed");
  listedGroup.hidden = listedCount === 0;
  renderTables(filtered);
  document.getElementById("resultsCount").textContent = `${filtered.length} ${filtered.length === 1 ? "company" : "companies"}`;
  document.getElementById("noResults").hidden = filtered.length !== 0;
}

function renderTables(visibleIpos = ipos) {
  const gmpIpos = visibleIpos.filter(ipo => ipo.status !== "listed" && ipo.gmp !== "₹—").slice(0, 5);
  document.getElementById("gmpTable").innerHTML = gmpIpos.map(ipo => {
    const gmp = Number(ipo.gmp.replace(/[₹,]/g, ""));
    const low = Number(ipo.price.split("–")[0].replace(/[₹, ]/g, ""));
    const premium = Math.round(gmp / low * 100);
    return `<tr><td><b>${ipo.name}</b></td><td>${ipo.price}</td><td class="estimate">${ipo.gmp}</td><td>~${premium}%</td></tr>`;
  }).join("");
  const listed = visibleIpos.filter(ipo => ipo.status === "listed");
  document.getElementById("performanceTable").innerHTML = listed.map(ipo => {
    const change = ((ipo.listingPrice - ipo.issuePrice) / ipo.issuePrice) * 100;
    const cls = change >= 0 ? "gain" : "loss";
    const sign = change > 0 ? "+" : "";
    return `<tr><td><b>${ipo.name}</b></td><td>${formatCurrency(ipo.issuePrice)}</td><td>${formatCurrency(ipo.listingPrice)}</td><td class="${cls}">${sign}${change.toFixed(1)}%</td><td>${ipo.listingDate}</td><td><a class="arrow-link" href="#ipo/${ipo.slug}" aria-label="View ${ipo.name} IPO details">↗</a></td></tr>`;
  }).join("");
}

function renderOverview() {
  const watch = ipos.filter(ipo => ipo.status === "upcoming" || ipo.status === "open").length;
  const listed = ipos.filter(ipo => ipo.status === "listed");
  const average = listed.reduce((total, ipo) => total + ((ipo.listingPrice - ipo.issuePrice) / ipo.issuePrice * 100), 0) / listed.length;
  document.getElementById("watchCount").textContent = String(watch).padStart(2, "0");
  document.getElementById("openCount").textContent = String(ipos.filter(ipo => ipo.status === "open").length).padStart(2, "0");
  document.getElementById("listedCount").textContent = String(listed.length).padStart(2, "0");
  document.getElementById("avgGain").textContent = `${average > 0 ? "+" : ""}${average.toFixed(1)}%`;
}

function renderHome() {
  const opens = ipos.filter(ipo => ipo.status === "open");
  document.getElementById("spotlightGrid").innerHTML = opens.map(spotlightCard).join("");
  renderOverview();
  renderListings();
}

function renderDetail(slug) {
  const ipo = ipos.find(item => item.slug === slug);
  if (!ipo) {
    detailView.innerHTML = `<a class="back-link" href="#market">← Back to IPO dashboard</a><section class="detail-panel"><h2>IPO not found</h2><p class="detail-description">We couldn't find that sample IPO. Browse the dashboard to see the available companies.</p></section>`;
  } else {
    const listingGain = ipo.listingPrice == null ? null : ((ipo.listingPrice - ipo.issuePrice) / ipo.issuePrice) * 100;
    const facts = [
      ["Price band", ipo.price],
      ["Issue size", ipo.issueSize],
      ["Lot size", ipo.lot],
      ["Opens on", ipo.opens],
      ["Closes on", ipo.closes],
      ["Listing date", ipo.listingDate],
      ["Issue price", ipo.issuePrice ? formatCurrency(ipo.issuePrice) : "—"],
      ["Listing price", formatCurrency(ipo.listingPrice)],
      ["Listing gain / loss", listingGain == null ? "Awaiting listing" : `${listingGain > 0 ? "+" : ""}${listingGain.toFixed(1)}%`]
    ];
    detailView.innerHTML = `<a class="back-link" href="#market">← Back to IPO dashboard</a><section class="detail-hero"><span class="company-logo" style="--logo-bg:${ipo.logoBg};--logo-color:${ipo.logoColor}">${ipo.initials}</span><div><div class="eyebrow"><span class="eyebrow-line"></span> ${statusNames[ipo.status]} IPO</div><h1>${ipo.name}</h1><p>${ipo.sector} · Fictional company profile</p></div></section><div class="detail-content"><section class="detail-panel"><h2>IPO details</h2><div class="detail-facts">${facts.map(([label, value]) => `<div class="detail-fact"><small>${label}</small><b>${value}</b></div>`).join("")}</div></section><aside><section class="detail-panel"><h2>About the company</h2><p class="detail-description">${ipo.description}</p></section><section class="detail-panel" style="margin-top:15px"><h2>Grey market premium</h2><div class="detail-fact"><small>Sample GMP</small><b>${ipo.gmp}</b></div><p class="detail-note">This unofficial sample figure is fictional and for demonstration only. GMP is speculative and does not guarantee listing price or returns.</p></section></aside></div>`;
  }
  homeView.hidden = true;
  detailView.hidden = false;
  window.scrollTo(0, 0);
}

function route() {
  const match = window.location.hash.match(/^#ipo\/([\w-]+)$/);
  if (match) {
    renderDetail(match[1]);
  } else {
    detailView.hidden = true;
    homeView.hidden = false;
  }
}

searchInput.addEventListener("input", renderListings);
statusFilter.addEventListener("change", renderListings);
window.addEventListener("hashchange", route);
window.addEventListener("keydown", event => {
  if (event.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
    document.getElementById("all-ipos").scrollIntoView();
  }
  if (event.key === "Escape" && document.activeElement === searchInput) {
    searchInput.value = "";
    renderListings();
    searchInput.blur();
  }
});
document.getElementById("menuToggle").addEventListener("click", event => {
  const nav = document.querySelector(".main-nav");
  const expanded = nav.classList.toggle("is-open");
  event.currentTarget.setAttribute("aria-expanded", String(expanded));
});
document.querySelectorAll(".main-nav a").forEach(link => link.addEventListener("click", () => {
  document.querySelector(".main-nav").classList.remove("is-open");
  document.getElementById("menuToggle").setAttribute("aria-expanded", "false");
}));
document.getElementById("gmpLearnMore").addEventListener("click", event => {
  event.preventDefault();
  document.querySelector(".gmp-note p").textContent = "GMP is the difference between an IPO's issue price and the price buyers may be informally willing to pay before listing. It is not regulated, can change quickly, and should never be treated as a reliable prediction.";
  event.currentTarget.textContent = "Got it";
});

renderHome();
route();
