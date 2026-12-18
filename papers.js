"use strict";
// Without JavaScript the subject links still lead to readable sections.
const bar = document.querySelector(".subjects");
const tabs = Array.from(bar.querySelectorAll("a"));
const panels = tabs.map(tab => document.getElementById(tab.hash.slice(1)));

function activate(index) {
  tabs.forEach((tab, i) => {
    const selected = index === i;
    tab.tabIndex = selected ? 0 : -1;
    tab.setAttribute("aria-selected", String(selected));
    panels[i].hidden = !selected;
  });
}
function syncLocation() {
  const target = document.getElementById(location.hash.slice(1));
  const match = panels.findIndex(panel => panel.contains(target));
  if (match >= 0 || !location.hash) activate(Math.max(0, match));
}
function choose(i) {
  activate(i);
  if (location.hash !== tabs[i].hash) history.pushState(null, "", tabs[i].hash);
}
bar.setAttribute("role", "tablist");
bar.setAttribute("aria-label", "Paper subjects");
tabs.forEach((tab, i) => {
  const panel = panels[i];
  tab.setAttribute("role", "tab");
  tab.setAttribute("aria-controls", panel.id);
  panel.setAttribute("role", "tabpanel");
  panel.setAttribute("aria-labelledby", tab.id);
  panel.tabIndex = 0;
  tab.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    choose(i);
  });
  tab.addEventListener("keydown", event => {
    const keys = {
      ArrowLeft: (i + tabs.length - 1) % tabs.length,
      ArrowRight: (i + 1) % tabs.length,
      Home: 0, End: tabs.length - 1, " ": i
    };
    if (!Object.hasOwn(keys, event.key)) return;
    event.preventDefault();
    const next = keys[event.key];
    choose(next);
    tabs[next].focus();
  });
});
activate(0);
syncLocation();
window.addEventListener("hashchange", syncLocation);
