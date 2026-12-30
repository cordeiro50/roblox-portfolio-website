// TotallyNotJonh portfolio - shared script (used by every page)

//---theme (light / dark / system)---
function applyTheme(theme) {
    var finalTheme = theme;
    if (theme === "system") {
        finalTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    document.documentElement.setAttribute("data-theme", finalTheme);
}

// load the saved theme when the page opens
var savedTheme = "system";
try { savedTheme = localStorage.getItem("theme") || "system"; } catch (e) {}
applyTheme(savedTheme);

// buttons inside the gear dropdown have data-theme="light" / "dark" / "system"
document.querySelectorAll(".icons-dropdown button").forEach(function (button) {
    button.addEventListener("click", function () {
        var theme = button.getAttribute("data-theme");
        try { localStorage.setItem("theme", theme); } catch (e) {}
        applyTheme(theme);
    });
});

// open / close the gear dropdown
document.getElementById("icons-toggle").addEventListener("click", function () {
    document.querySelector(".icons-dropdown").classList.toggle("open");
});

//---hamburger menu on phones---
document.getElementById("menu-toggle").addEventListener("click", function () {
    document.querySelector(".menu-list").classList.toggle("open");
});

//---back to top button---
var backToTop = document.querySelector(".back-to-top");
window.addEventListener("scroll", function () {
    if (window.scrollY > 400) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});
backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

//---image zoom: click any image inside a ".gallery" to see it big---
var modal = document.getElementById("image-modal");
var modalImage = document.getElementById("image-modal-img");

document.querySelectorAll(".gallery img").forEach(function (image) {
    image.addEventListener("click", function () {
        modalImage.src = image.src;
        modal.classList.add("open");
    });
});

modal.addEventListener("click", function () {
    modal.classList.remove("open");
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        modal.classList.remove("open");
    }
});

//---footer year---
var yearSpan = document.getElementById("year");
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}


//---navbar: transparent on top of the green banner, solid once you scroll---
var navbar = document.querySelector(".navbar");
function updateNavbar() {
    if (window.scrollY > 20) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
}
window.addEventListener("scroll", updateNavbar);
updateNavbar();
