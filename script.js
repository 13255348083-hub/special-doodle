(() => {
  "use strict";

  const menuButton = document.querySelector(".menu-button");
  const mobileNavigation = document.querySelector("#mobile-navigation");
  const bookingForm = document.querySelector("#booking-form");
  const bookingMessage = document.querySelector("#booking-message");

  const setMenuOpen = (open) => {
    if (!menuButton || !mobileNavigation) return;

    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "关闭导航菜单" : "打开导航菜单");
    mobileNavigation.classList.toggle("is-open", open);
    mobileNavigation.setAttribute("aria-hidden", String(!open));
    mobileNavigation.toggleAttribute("inert", !open);
  };

  menuButton?.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isOpen);
  });

  mobileNavigation?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton?.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
      menuButton.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) setMenuOpen(false);
  });

  bookingForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(bookingForm);
    const date = data.get("date");
    const time = data.get("time");
    const players = data.get("players");

    if (bookingMessage) {
      bookingMessage.textContent = `已记录 ${date} ${time}、${players} 位球手的查询。当前为页面演示，接入预订系统后即可返回真实开球时段。`;
    }
  });
})();
