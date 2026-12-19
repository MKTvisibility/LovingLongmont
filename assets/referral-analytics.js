(()=>{
"use strict";
const prod=/^(www\.)?lovinglongmont\.com$/i.test(location.hostname);
const preview=!prod&&new URLSearchParams(location.search).get("ll_debug")==="1";
if(!prod&&!preview)return;
if(window['ga-disable-G-85GTDQHKLW'])return;
const ga="G-85GTDQHKLW", origin=location.origin, main=document.querySelector("main"), sources=new Set(["directory","spotlight","story","search","direct","other"]);
const slug=/^[a-z0-9][a-z0-9-]{0,100}$/;
const pathName=p=>p.split("/").at(-1).replace(/\.html$/i,"");
const profile=main?.dataset.llProfile||"", story=main?.querySelector("[data-ll-story]")?.dataset.llStory||"";
const incoming=new URLSearchParams(location.search).get("ll_from");
let inferred="direct";
try{const ref=new URL(document.referrer);if(ref.origin===origin){let p=pathName(ref.pathname);inferred=p==="search"?"search":p==="spotlight"||p===""||p==="index"?"spotlight":p.startsWith("story-")||p.startsWith("spotlight-")||["blog","business-stories"].includes(p)?"story":"directory";}else inferred="other";}catch{}
const source=sources.has(incoming)?incoming:inferred;
window.dataLayer=window.dataLayer||[];
function gtag(){window.dataLayer.push(arguments);}
if(prod){
 gtag("js",new Date());
 gtag("config",ga,{send_page_view:false, page_location:origin+location.pathname, page_referrer:""});
 const s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id="+ga;document.head.append(s);
}
function emit(name,id,channel){
 if(!slug.test(id)||!sources.has(channel))return;
 const p={business_id:id,discovery_source:channel,page_location:origin+location.pathname,page_referrer:""};
 if(prod)gtag("event",name,p);else{window.llReferralDebug=window.llReferralDebug||[];window.llReferralDebug.push({name,...p});}
}
if(slug.test(profile))emit("ll_business_profile_view",profile,source);
if(slug.test(story))emit("ll_business_story_view",story,source);
const stems=pathName(location.pathname);const listed=new Set(["5280-staffing-solutions","a-pet-s-place-animal-hospital","abbott-wallace-distilling","absolute-vinyl-records-stereo","adorn-home-gift-gallery","agricultural-heritage-center","altuza","ambrosia-glass-art","artemis-flower-farm","aspen-moon-farm","atomic-goblin-games","axe-me-out","barbed-wire-books","bark-me-beautiful","bella-la-crema","belle-isa-boutique","biscuit-mike-s","boulder-county-jobs","boulder-county-photography","bowen-bakery","bricks-on-main","butterscotch-studios","callahan-house","centennial-lanes","cheese-importers","city-of-longmont-careers","colorado-horse-rescue","colorado-reptile-humane-society","composition-shop","connecting-colorado","cottage-kennels-farm","crackpots-pottery-studio","creative-treasures","cultivate","dee-o-gee-longmont","dickens-farm-nature-area","dirtlabs-suspension","drifters","duets-bistro-deli","e8yoga","eliot-arts","elwood-staffing","express-employment-professionals","family-pet-hospital","firedrake","firehouse-art-center","flour-garden-bakery","four-paws-co","full-circle-yoga","garden-acres-community-park","get-air-longmont","golden-loaves","golden-ponds-nature-area","good-life-refuge","grace-gutierrez","greenfield-architects","greenwood-wildlife-rehabilitation-center","heart-of-longmont","hisco-screenprint-embroidery","historic-hoverhome","hover-farmstead","juniper-goods","kawaii-konbini","labor-systems","labormax-staffing","lifebridge-christian-church","lobos-cocina-bar","loco-skateshop","longmont-animal-control","longmont-baseball-league-cages","longmont-bicycle-company","longmont-buddhist-temple","longmont-climbing-collective","longmont-farmers-market","longmont-food-rescue","longmont-humane-society","longmont-humane-veterinary-clinic","longmont-ice-pavilion","longmont-indian-kitchen","longmont-meals-on-wheels","longmont-museum","longmont-public-library","longmont-recreation-center","longmont-senior-center","longmont-sign-company","longmont-small-animal-hospital","longmont-supply","longmont-theatre-company","longmont-yarn-shoppe","lynon-aksamit","magic-fairy-candles","maker-general","mcintosh-lake-nature-area","mile-hi-skydiving-center","minkler-pottery","mkt-visibility","moroccan-rugs-gifts","moxie-bread-co-longmont-cafe","newcastle-comics-games","nimbus-coffee-roasters","nobilette-cycles","obra-arts","old-mill-park","old-st-stephens-church","olde-towne-animal-medical-center","ollin-farms","open-theory-cove","open-window-studio","our-center","paw-au-pair","plume-furrow","premier-touch-detailing","pumphouse-brewery","quarters-bar-arcade","queso-ra","recovery-cafe-longmont","red-mountain-studio","regal-village-at-the-peaks","resourcemfg","resq-coffees","retail-therapy-vendor-market","robin-chocolates","rocky-mountain-kennels","rocky-mountain-pumpkin-ranch","rolinc-staffing-search","salt-and-bread","sandstone-ranch-visitors-learning-center","scoops-on-the-corner","shoes-brews","simply-bulk-market","snow-apparel","socios","soul-19","splendent-stones-jewelry","st-john-the-baptist-catholic-church","st-john-the-baptist-food-bank","sunflower-farm","table-of-hope-food-pantry","taskrabbit","the-bee-hugger-farm","the-blackbird-house","the-canvas-local-art-bar","the-detail-hub","the-flower-bin","the-quill-candle-bookshop","the-round-pantry","the-royal-treatment","tidy-books-by-melissa","tinkermill","tumbleweed-art-collective","twin-peaks-pet-care","two-dog-blooms","union-reservoir-nature-area","valley-veterinary-hospital","violet-press","wax-crescent","wells-athletics","westside-art-studio","westview-presbyterian-church","wheelhouse","whispering-pines-pet-resort","winners-circle","wolf-wren","workforce-boulder-county","wrens-nest-art-studio","ya-ya-farm-orchard","yoga-pod-longmont"]);
const viewSource=stems==="search"?"search":stems==="spotlight"||stems===""||stems==="index"?"spotlight":"directory";
const label=a=>(a.getAttribute("aria-label")||a.textContent||"").trim().toLowerCase();
const action=(e)=>{
 const a=e.target.closest?.("a[href]");if(!a||!main?.contains(a))return;
 const h=a.getAttribute("href"), href=new URL(a.href,location.href);
 if(a.dataset.llVisit){emit("ll_plan_a_visit_click",a.dataset.llVisit,"story"); if(!href.searchParams.has("ll_from")){href.searchParams.set("ll_from","story");a.href=href.href;}return;}
 if(profile&&slug.test(profile)){
  if(h.startsWith("mailto:"))emit("ll_business_email_click",profile,source);
  else if(/^(tel|sms):/.test(h))emit("ll_business_phone_click",profile,source);
  else if(/\bdirections\b/.test(label(a))||/\bgoogle\.[^/]+\/maps/.test(href.href)||href.hostname==="maps.app.goo.gl")emit("ll_business_directions_click",profile,source);
  else if(href.origin!==origin&&href.protocol==="https:"&&a.closest("aside.info,.profile-details"))emit("ll_business_website_click",profile,source);
  return;
 }
 if(href.origin!==origin)return;
 const dest=pathName(href.pathname);
 const allowed=a.matches("[data-ll-business], .pet-card, .card, .event-button")||a.closest(".pet-card,.pet-grid,.cards,.ll-launch-links,.split");
 if(!allowed||!listed.has(dest)||!slug.test(dest)||dest===stems||["index","directory","blog","business-stories","search","contact","events","spotlight","request-free-profile"].includes(dest)||dest.startsWith("story-")||dest.startsWith("spotlight-"))return;
 emit("ll_"+viewSource+"_to_profile_click",dest,viewSource);if(!href.searchParams.has("ll_from")){href.searchParams.set("ll_from",viewSource);a.href=href.href;}
};
document.addEventListener("click",action);
document.addEventListener("auxclick",e=>{if(e.button===1)action(e)});
})();