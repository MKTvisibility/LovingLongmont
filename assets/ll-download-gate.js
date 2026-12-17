(()=>{
"use strict";
const formId="KpopOM";
const files={
 "community":["Community Edition","loving-longmont-browser-start-page.zip?v=20261216"],
 "downtown-after-hours":["Downtown After Hours","loving-longmont-downtown-after-hours.zip?v=20261216"],
 "vintage-colorado-postcard":["Vintage Colorado Postcard","loving-longmont-vintage-colorado-postcard.zip?v=20261216"],
 "longmont-in-bloom":["Longmont in Bloom","loving-longmont-longmont-in-bloom.zip?v=20261216"],
 "stable-side":["Stable Side","loving-longmont-stable-side.zip?v=20261216"],
 "curious-paws":["Curious Paws","loving-longmont-curious-paws.zip?v=20261216"],
 "corner-whiskers":["Corner Whiskers","loving-longmont-corner-whiskers.zip?v=20261216"]
};
const source=location.hostname.endsWith("lovinglongmont.com")?"lovinglongmont.com":"opentheorycove.com";
const dialog=document.createElement("dialog");
dialog.id="ll-download-dialog";
dialog.setAttribute("aria-labelledby","ll-download-title");
dialog.innerHTML='<div class="ll-dl-head"><h2 id="ll-download-title">Get your free ZIP</h2><button type="button" class="ll-dl-close" aria-label="Close download form">×</button></div><p id="ll-dl-edition"></p><div id="ll-dl-body"></div><div id="ll-dl-success" hidden><p role="status">Thank you! Your download is starting. If it doesn’t start automatically, use the link below.</p><a class="ll-dl-download" id="ll-dl-fallback" download>Download your ZIP again</a></div>';
document.body.append(dialog);
const style=document.createElement("style");
style.textContent='#ll-download-dialog{box-sizing:border-box;border:1px solid #ccd6d6;border-radius:12px;padding:20px;width:min(560px,calc(100vw - 28px));max-height:calc(100dvh - 24px);background:#fff;color:#16303c;box-shadow:0 18px 60px #0005;font:16px/1.45 Arial,sans-serif;overflow:auto}#ll-download-dialog::backdrop{background:#071b27b3}#ll-download-dialog .ll-dl-head{display:flex;justify-content:space-between;align-items:center;gap:12px}#ll-download-dialog h2{font-size:24px;line-height:1.2;margin:0;color:#16303c}#ll-download-dialog .ll-dl-close{border:0;border-radius:6px;background:#e8eff0;color:#16303c;font-size:27px;width:36px;height:36px;cursor:pointer;flex:none}#ll-dl-edition{margin:8px 0 14px;font-weight:700}#ll-dl-body iframe{display:block;border:0;width:100%;height:min(560px,65dvh);background:#fff}#ll-download-dialog .ll-dl-download{display:inline-block;padding:12px 16px;border-radius:5px;background:#007d83;color:#fff;font-weight:700;text-decoration:none}#ll-dl-success[hidden]{display:none}';
document.head.append(style);
let iframe=null, selected=null, opener=null, completed=false;
const body=dialog.querySelector("#ll-dl-body"),success=dialog.querySelector("#ll-dl-success"),fallback=dialog.querySelector("#ll-dl-fallback");
function track(event,edition){
 const values={edition,asset_name:files[edition][1].split("?")[0],source_site:source};
 if(typeof window.gtag==="function")window.gtag("event",event,values);
 else if(Array.isArray(window.dataLayer)){(function(){window.dataLayer.push(arguments);})("event",event,values);}
}
function open(edition,trigger){
 selected=edition;opener=trigger;completed=false;
 dialog.querySelector("#ll-dl-edition").textContent=files[edition][0];
 success.hidden=true;fallback.removeAttribute("href");body.hidden=false;body.replaceChildren();
 iframe=document.createElement("iframe");iframe.title="Free download signup form";
 iframe.src="https://tally.so/embed/"+formId+"?alignLeft=1&hideTitle=1&transparentBackground=1&edition="+encodeURIComponent(edition)+"&source_site="+encodeURIComponent(source);
 body.append(iframe);
 dialog.showModal();
 track("loving_longmont_download_form_open",edition);
}
dialog.querySelector(".ll-dl-close").addEventListener("click",()=>dialog.close());
dialog.addEventListener("close",()=>{body.replaceChildren();iframe=null;selected=null;opener?.focus();opener=null;});
document.querySelectorAll("[data-ll-download]").forEach(a=>{
 a.addEventListener("click",event=>{
  const edition=a.dataset.llDownload;if(!Object.hasOwn(files,edition))return;
  event.preventDefault();if(!dialog.open)open(edition,a);
 });
});
window.addEventListener("message",event=>{
 if(event.origin!=="https://tally.so"||!iframe||event.source!==iframe.contentWindow||!dialog.open||completed||!selected)return;
 let msg=event.data;if(typeof msg==="string"){try{msg=JSON.parse(msg);}catch{return;}}
 if(msg?.event!=="Tally.FormSubmitted"||msg.payload?.formId!==formId)return;
 completed=true;const edition=selected;const href="https://opentheorycove.com/downloads/"+files[edition][1];
 track("loving_longmont_download",edition);
 fallback.href=href;fallback.download=files[edition][1].split("?")[0];body.hidden=true;success.hidden=false;
 fallback.click();
 fallback.focus();
});
})();
;(()=>{const frames=document.querySelectorAll(".ll-preview-frame");function fit(el){const f=el.querySelector("iframe");if(!f)return;const scale=Math.min(el.clientWidth/1440,el.clientHeight/994);f.style.transform="scale("+scale+")";}for(const el of frames)fit(el);if(typeof ResizeObserver==="function"){const obs=new ResizeObserver(entries=>entries.forEach(e=>fit(e.target)));frames.forEach(e=>obs.observe(e));}else window.addEventListener("resize",()=>frames.forEach(fit));})();