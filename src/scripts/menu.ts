function focusableItems(button: HTMLButtonElement, panel: HTMLElement): HTMLElement[] {
  const links = [...panel.querySelectorAll<HTMLElement>("a, button")].filter(
    (element) => !element.hasAttribute("disabled"),
  );
  return [button, ...links];
}

export function initMobileMenu(): void {
  const button = document.querySelector<HTMLButtonElement>("[data-menu-button]");
  const panel = document.querySelector<HTMLElement>("[data-menu-panel]");
  if (!button || !panel || button.dataset.bound === "true") return;
  button.dataset.bound = "true";

  const label = button.querySelector<HTMLElement>("[data-menu-label]");

  const setOpen = (open: boolean): void => {
    button.setAttribute("aria-expanded", open ? "true" : "false");
    panel.hidden = !open;
    document.body.classList.toggle("overflow-hidden", open);
    if (label) label.textContent = open ? "Close menu" : "Open menu";
    if (open) {
      panel.querySelector<HTMLElement>("a, button")?.focus();
    }
  };

  button.addEventListener("click", () => {
    setOpen(button.getAttribute("aria-expanded") !== "true");
  });

  panel.addEventListener("click", (event) => {
    const target = event.target;
    if (target instanceof Element && target.closest("a")) setOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (button.getAttribute("aria-expanded") !== "true") return;
    if (event.key === "Escape") {
      setOpen(false);
      button.focus();
      return;
    }
    if (event.key !== "Tab") return;
    const items = focusableItems(button, panel);
    const first = items[0];
    const last = items[items.length - 1];
    if (!first || !last) return;
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  const desktop = window.matchMedia("(min-width: 1024px)");
  desktop.addEventListener("change", () => {
    if (desktop.matches) setOpen(false);
  });
}
