// Active States Logic

const links = document.querySelectorAll(".navLinks a");
const currentPage = window.location.pathname.split("/").pop() || "index.html";

links.forEach((link) => {
  const linkAttribute = link.getAttribute("href");
  
  if (linkAttribute === currentPage) {
    link.classList.add("text-red-600");
    link.classList.add("tracking-widest");
  } else {
    link.classList.remove("text-red-600");
    link.classList.remove("tracking-widest");
  }
});

// Mobile Menu

document.addEventListener("DOMContentLoaded", () => {

    const btnMenu = document.getElementById("btnMenu");
    const closeMenu = document.getElementById("closeMenu");
    const mobileMenu = document.getElementById("mobile-menu");
    const menuLinks = mobileMenu.querySelectorAll("a");

    function openMenu() {
      mobileMenu.classList.remove("-translate-x-full", "opacity-0", "pointer-events-none");
      mobileMenu.classList.add("-translate-x-0", "opacity-100", "pointer-events-auto");
      document.body.style.overflow = "hidden";
    }

    function closeMenuFunc() {
      mobileMenu.classList.remove("-translate-x-0", "opacity-100", "pointer-events-auto");
      mobileMenu.classList.add("-translate-x-full", "opacity-0", "pointer-events-none");
      document.body.style.overflow = "";
    }

    if (btnMenu) btnMenu.addEventListener("click", openMenu);
    if (closeMenu) closeMenu.addEventListener("click", closeMenuFunc);

    menuLinks.forEach(link => {
      link.addEventListener("click", closeMenuFunc);
    });
});

// Header Scroll Effect

const header = document.getElementById('mainHeader');

window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    header.classList.remove('bg-obsidiancore-950', 'py-4', 'md:py-5', 'lg:py-6');
    header.classList.add('bg-obsidiancore-950/50', 'backdrop-blur-md', 'shadow-md', 'py-3', 'md:py-4', 'lg:py-6');
  } else {
    header.classList.add('bg-obsidiancore-950', 'py-4', 'md:py-5', 'lg:py-6');
    header.classList.remove('bg-obsidiancore-950/50', 'backdrop-blur-md', 'shadow-md', 'py-3', 'md:py-4', 'lg:py-6');
  }
});