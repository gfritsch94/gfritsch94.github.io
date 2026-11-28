// Find the button and the <body>
const button = document.getElementById("lang-toggle");
const body = document.body;

// Show one language
function setLanguage(lang) {
    body.classList.remove("lang-en", "lang-es");
    body.classList.add("lang-" + lang);
    document.documentElement.lang = lang;

    const label = document.getElementById("lang-label");
    const tooltip = lang === "en" ? "Cambiar a español" : "Switch to English";
    label.textContent = lang === "en" ? "ES" : "EN";
    button.title = tooltip;
    button.setAttribute("aria-label", tooltip);

    try { localStorage.setItem("lang", lang); } catch (e) { }
}

// Choose the starting language
let saved = null;
try { saved = localStorage.getItem("lang"); } catch (e) { }
const browserLang = navigator.language.startsWith("es") ? "es" : "en";
setLanguage(saved || browserLang);

// Switch language when the button is clicked
button.addEventListener("click", () => {
    const current = body.classList.contains("lang-en") ? "en" : "es";
    setLanguage(current === "en" ? "es" : "en");
});

// Show the top bar after scrolling past the header
const hero = document.getElementById("hero");
const topbar = document.getElementById("topbar");
window.addEventListener("scroll", () => {
    const pastHeader = window.scrollY > hero.offsetHeight - 80;
    topbar.classList.toggle("show", pastHeader);
});