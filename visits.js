"use strict";
(() => {
  const code = document.currentScript.dataset.site;
  if (!code || location.origin !== "https://derenliu.github.io" ||
      navigator.globalPrivacyControl || navigator.doNotTrack === "1") return;
  const u = new URL(location.href);
  const id = u.searchParams.get("campaign") || u.searchParams.get("ref") || "";
  // Only short application codes are passed on. Skip arbitrary query strings.
  const tagged = /^[a-z][0-9]{2,5}$/.test(id);
  if (u.search && (!tagged || [...u.searchParams.keys()].length !== 1)) return;
  if (tagged) {
    u.search = "?campaign=" + id;
    history.replaceState(history.state, "", u);
    for (const link of document.querySelectorAll("a[href]")) {
      if (link.origin === location.origin && link.pathname !== location.pathname &&
          /^\/(index|research|papers)\.html$/.test(link.pathname)) {
        link.search = u.search;
      }
    }
  }
  let source = "";
  try { source = new URL(document.referrer).origin } catch {}
  window.goatcounter = {no_onload:true, referrer:source};
  const script = document.createElement("script");
  script.dataset.goatcounter = "https://" + code + ".goatcounter.com/count";
  script.src = "https://gc.zgo.at/count.js";
  script.referrerPolicy = "no-referrer";
  script.onload = () => {
    const gc = window.goatcounter;
    const count = () => {
      if (document.visibilityState === "hidden") return;
      document.removeEventListener("visibilitychange", count);
      gc.count();
      if (tagged) history.replaceState(history.state,"",u.pathname+location.hash);
    };
    document.addEventListener("visibilitychange", count);
    count();
    function mark(selector, name) {
      for(const el of document.querySelectorAll(selector)) {
        el.dataset.goatcounterClick = name + (tagged ? "-" + id : "");
        el.dataset.goatcounterTitle = name.replaceAll("-", " ");
      }
    }
    mark('a[href^="Deren-Liu-CV.pdf"]',"cv");
    mark("[data-reveal]","show-email");
    mark('.contact a[href^="https://www.linkedin.com/"]',"linkedin");
    for (const paper of document.querySelectorAll(".papers li[id]")) {
      mark("#"+paper.id+' a[href^="https://"]',"paper-"+paper.id);
      mark("#"+paper.id+" a.pdf","pdf-"+paper.id);
    }
    gc.bind_events();
  };
  document.head.appendChild(script);
})();
