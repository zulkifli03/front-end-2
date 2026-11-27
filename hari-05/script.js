const tabs = [...document.getElementsByClassName("product-tab")];

function activateTab(selectedTab) {
  for (const tab of tabs) {
    const isSelected = tab === selectedTab;
    tab.setAttribute("aria-selected", String(isSelected));
    tab.tabIndex = isSelected ? 0 : -1;
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !isSelected;
  }
}

for (const tab of tabs) {
  tab.addEventListener("click", () => activateTab(tab));
  tab.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const currentIndex = tabs.indexOf(tab);
    const nextTab = tabs[(currentIndex + direction + tabs.length) % tabs.length];
    activateTab(nextTab);
    nextTab.focus();
  });
}

for (const button of document.getElementsByClassName("faq-toggle")) {
  button.addEventListener("click", () => {
    const isExpanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!isExpanded));
    document.getElementById(button.getAttribute("aria-controls")).hidden = isExpanded;
  });
}
