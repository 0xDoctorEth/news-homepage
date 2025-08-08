const hamburgerMenu = document.querySelector(".menu");
const openMobileNav = document.querySelector(".mobile-nav-container");
const closeMobileNav = document.querySelector(".menu-close");
const homePage = document.querySelector(".container");

function handleMenuOpen(e) {
  hamburgerMenu.setAttribute("aria-hidden", true);
  openMobileNav.setAttribute("aria-hidden", false);
  homePage.classList.add("other-color");
}

function handleMenuClose() {
  openMobileNav.setAttribute("aria-hidden", true);
  hamburgerMenu.setAttribute("aria-hidden", false);
  homePage.classList.remove("other-color");
}

hamburgerMenu.addEventListener("click", handleMenuOpen);

closeMobileNav.addEventListener("click", handleMenuClose);
