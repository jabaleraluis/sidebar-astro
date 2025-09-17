import sidebar from "./sidebar";

document.addEventListener("DOMContentLoaded", (e) => {
  sidebar(".sidebar-top-wrapper .expand-btn", ".search-wrapper input", ".menu-links a");
});