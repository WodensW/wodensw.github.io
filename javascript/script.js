document.addEventListener("DOMContentLoaded", function () {
  const menuBtn = document.querySelector(".menu-btn");
  const nav = document.querySelector("#nav");

  // Hamburger menu
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      nav.classList.toggle("open");
      const expanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", !expanded);
      menuBtn.classList.toggle("active");
    });
  }

  // Highlight the current page's link
  const here = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("#nav a").forEach(function (a) {
    if (a.getAttribute("href") === here) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });

  // Show/hide bios (About page)
  document.querySelectorAll(".toggle").forEach(function (b) {
    b.addEventListener("click", function () {
      const p = document.getElementById(b.getAttribute("aria-controls"));
      const show = p.hidden;
      p.hidden = !show;
      b.setAttribute("aria-expanded", show);
      b.textContent = show ? "Hide bio" : "Show bio";
    });
  });
});
