const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("#nav");

menuBtn.addEventListener("click", function () {

    nav.classList.toggle("show-nav");

    const expanded = menuBtn.getAttribute("aria-expanded") === "true";
    menuBtn.setAttribute("aria-expanded", !expanded);

    menuBtn.classList.toggle("active");
});


function toggleElement(elementId) {
    const element = document.getElementById(elementId);

    if (element.style.display === "none") {
        element.style.display = "block";
    } else {
        element.style.display = "none";
    }
}
