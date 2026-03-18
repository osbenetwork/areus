const SEARX = "https://searx.tiekoetter.com";

/* ELEMENTS */
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const suggestionsDiv = document.getElementById("suggestions");

const overlay = document.getElementById("overlay");
const panels = document.querySelectorAll(".panel");
const buttons = document.querySelectorAll(".corner-btn");

/* SEARCH — SAFE REDIRECT (NO CORS) */
function search(query = searchInput.value) {
    query = query.trim();
    if (!query) return;

    const url =
        `${SEARX}/search` +
        `?q=${encodeURIComponent(query)}` +
        `&language=en` +
        `&categories=general` +
        `&safe_search=0`;

    window.open(url, "_blank", "noopener,noreferrer");
}

/* Keep suggestions empty (prevents CORS issues) */
searchInput.addEventListener("input", () => {
    suggestionsDiv.innerHTML = "";
});

/* Triggers */
searchBtn.addEventListener("click", search);
searchInput.addEventListener("keydown", e => {
    if (e.key === "Enter") search();
});

/* Panels */
buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        panels.forEach(p => p.classList.remove("active"));
        document.getElementById(btn.dataset.panel).classList.add("active");
        overlay.classList.add("active");
    });
});

overlay.addEventListener("click", () => {
    panels.forEach(p => p.classList.remove("active"));
    overlay.classList.remove("active");
});
