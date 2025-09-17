export default function sidebar(expand_btn, search_input, links) {
  const d = document,
    icon = d.querySelector(".sidebar-top-wrapper .expand-icon"),
    active_links = d.querySelectorAll(links),
    location = window.location.href;

  d.addEventListener("click", (e) => {
    if (e.target.matches(expand_btn) || e.target.matches(`${expand_btn} *`)) {
      d.body.classList.toggle("collapsed");
      if (d.body.classList.contains("collapsed")) {
        icon.classList.remove("ri-sidebar-fold-line");
        icon.classList.add("ri-sidebar-unfold-line");
      } else {
        icon.classList.remove("ri-sidebar-unfold-line");
        icon.classList.add("ri-sidebar-fold-line");
      }
    }

    if (e.target.matches(search_input)) {
      d.body.classList.remove("collapsed");
    }
  });
  active_links.forEach((link) => {
    if (link.href === location) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}
