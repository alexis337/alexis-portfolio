const rolePicker = document.querySelector("[data-experience-tabs]");
const roleTabs = Array.from(rolePicker.querySelectorAll('[role="tab"]'));
const rolePanels = roleTabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));

function selectRole(selectedIndex) {
  roleTabs.forEach((tab, index) => {
    const isSelected = index === selectedIndex;
    tab.setAttribute("aria-selected", String(isSelected));
    tab.tabIndex = isSelected ? 0 : -1;
    rolePanels[index].hidden = !isSelected;
  });
}

roleTabs.forEach((tab, index) => {
  const panel = rolePanels[index];
  panel.setAttribute("role", "tabpanel");
  panel.setAttribute("aria-labelledby", tab.id);
  panel.tabIndex = 0;

  tab.addEventListener("click", () => selectRole(index));
  tab.addEventListener("keydown", (event) => {
    let targetIndex;

    switch (event.key) {
      case "ArrowDown":
        targetIndex = (index + 1) % roleTabs.length;
        break;
      case "ArrowUp":
        targetIndex = (index + roleTabs.length - 1) % roleTabs.length;
        break;
      case "Home":
        targetIndex = 0;
        break;
      case "End":
        targetIndex = roleTabs.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    selectRole(targetIndex);
    roleTabs[targetIndex].focus();
  });
});

selectRole(0);
rolePicker.parentElement.classList.add("is-interactive");
rolePicker.hidden = false;
