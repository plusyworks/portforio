const toggle = document.querySelector(".header__toggle");
const drawer = document.querySelector(".header__drawer");

if (toggle && drawer) {
  const open = () => {
    drawer.hidden = false;
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "メニューを閉じる");
  };

  const close = () => {
    drawer.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "メニューを開く");
  };

  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    expanded ? close() : open();
  });

  drawer.addEventListener("click", (e) => {
    if (e.target.closest("a")) close();
  });
}
