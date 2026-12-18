"use strict";
for(const reveal of document.querySelectorAll("[data-reveal]")){
  reveal.hidden=false;
  reveal.addEventListener("click",()=>{
    const block=reveal.closest(".contact");
    const out=block.querySelector("[data-address]");
    const link=out.querySelector("a");
    const addr=reveal.dataset.reveal.split("-").map((n,i)=>String.fromCharCode(Number(n)^(53+i*7))).join("");
    link.textContent=addr;
    link.href="mailto:"+addr;
    reveal.hidden=true;
    out.hidden=false;
    link.focus();
    const copy=out.querySelector("button");
    if(!navigator.clipboard){copy.hidden=true;return}
    copy.addEventListener("click",async()=>{
      try{await navigator.clipboard.writeText(addr);copy.textContent="Copied"}
      catch{const range=document.createRange();range.selectNodeContents(link);const s=window.getSelection();s.removeAllRanges();s.addRange(range);copy.textContent="Address selected"}
    });
  },{once:true});
}
