import './style.css'
import { gsap } from "gsap";
const slider = document.getElementById("slider");
const content = document.getElementById("content");
const burger = document.getElementById("burger");
const overlay = document.getElementById("overlay");
const menuItems = document.querySelectorAll(".menu-item");
const sections = document.querySelectorAll(".section");
const isMobile = window.matchMedia("(max-width: 768px)");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const toggleBtn = document.querySelector(".togglebtn");

// Mobile: drawer kholna / band karna
function setMobileMenu(open) {
  slider.classList.toggle("open", open);
  overlay.classList.toggle("show", open);
  burger.setAttribute("aria-expanded", open);
  burger.querySelector("i").className = open ? "ri-close-line" : "ri-menu-line";
}

// Menu mein active item highlight karna
function setActive(id) {
  menuItems.forEach((item) => {
    const on = item.dataset.target === id;
    item.classList.toggle("active", on);
    if (on) item.setAttribute("aria-current", "page");
    else item.removeAttribute("aria-current");
  });
}

// Section tak scroll karna
function goTo(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth" });
}

// Menu item par click: section par jao + sidebar collapse / expand
menuItems.forEach((item) => {
  item.addEventListener("click", () => {
    goTo(item.dataset.target);
    setActive(item.dataset.target);

    if (isMobile.matches) setMobileMenu(false);
  });
});

// Toggle button: sirf desktop par sidebar chhoti / bari
toggleBtn.addEventListener("click", () => {
  if (!isMobile.matches) slider.classList.toggle("collapsed");
});

// Content ke andar wale links (jaise "See my work")
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    goTo(link.getAttribute("href").slice(1));
  });
});

// Scroll karte waqt menu mein sahi item highlight ho
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) setActive(entry.target.id);
    });
  },
  { root: content, rootMargin: "-40% 0px -55% 0px" }
);
sections.forEach((section) => observer.observe(section));

// Hamburger, overlay, Escape
burger.addEventListener("click", () => {
  setMobileMenu(!slider.classList.contains("open"));
});
overlay.addEventListener("click", () => setMobileMenu(false));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMobileMenu(false);
});

// Screen size badalne par drawer band kar do
isMobile.addEventListener("change", () => setMobileMenu(false));

// Images: data-img="" mein jo link ho wo background mein lag jata hai
document.querySelectorAll("[data-img]").forEach((el) => {
  const url = el.dataset.img.trim();
  if (url) {
    el.style.backgroundImage = `url(${JSON.stringify(url)})`;
    el.classList.add("has-img");
  }
});

// About ke tabs
const tabs = document.querySelectorAll('[role="tab"]');

function selectTab(tab, focus) {
  tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute("aria-selected", on);
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
  });
  if (focus) tab.focus();
}

tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", (e) => {
    let next;
    if (e.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
    else if (e.key === "ArrowLeft") next = tabs[(i - 1 + tabs.length) % tabs.length];
    else if (e.key === "Home") next = tabs[0];
    else if (e.key === "End") next = tabs[tabs.length - 1];
    if (next) {
      e.preventDefault();
      selectTab(next, true);
    }
  });
});