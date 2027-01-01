/* Approved Loving Colorado support-local header. Replace existing image banners only. */
(function(){
 'use strict';
 const assetBase=new URL('.',document.currentScript.src);
 const selector='.mkt-network-community-mast,.community-mast,.ll-live-banner,.mkt-makers-header';
 function update(){
   if(document.body?.dataset.lcCustomMasthead==='true'||document.querySelector('.skunk-concert-hero,.motp-showcase,.book-hero,.ms-book-hero'))return;
   if(/\/(?:archive|archives|design-draft|backup|backups|upgrade|upgrade-previews|preview|previews)(?:\/|$)/i.test(location.pathname))return;
   const header=document.querySelector('header.lln-header,.lln-header');
   if(!header)return;
   const mast=header.nextElementSibling?.matches(selector)?header.nextElementSibling:document.querySelector(selector);
   if(!mast||mast.classList.contains('lc-support-local')||mast.hidden||mast.getAttribute('aria-hidden')==='true')return;
   if(!Array.from(mast.querySelectorAll('img,svg image')).some(node=>!node.closest('.mkt-mast-brand,.community-mast-brand,.colorado-communities-brand')))return;
   const style=document.createElement('style');style.id='lc-support-local-css';style.textContent=".mkt-network-community-mast.lc-support-local{display:grid!important;grid-template-columns:minmax(0,36.4fr) minmax(0,63.6fr)!important;grid-template-rows:minmax(0,1fr)!important;height:clamp(150px,12.4vw,200px)!important;width:100%!important;max-width:none!important;margin:0!important;padding:0!important;gap:4px!important;background:#fff!important;color:#fff!important;overflow:hidden!important;border:0!important;border-bottom:1px solid #d8e4e4!important;box-sizing:border-box!important;box-shadow:0 7px 13px rgba(6,26,60,.23),0 2px 4px rgba(6,26,60,.12)!important;position:relative;z-index:1;align-items:stretch!important}\n.lc-support-local .lc-support-copy{display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:clamp(7px,1vw,14px);padding:clamp(12px,1.8vw,28px);background:#061a3c;color:#fff;min-width:0;box-sizing:border-box}\n.lc-support-local .lc-support-brand{display:flex;align-items:center;gap:.32em;white-space:nowrap;color:#fff!important;text-decoration:none!important;font:700 clamp(15px,1.8vw,28px)/1.12 Georgia,'Times New Roman',serif;letter-spacing:-.025em}\n.lc-support-local .lc-support-heart{display:block!important;flex:0 0 auto;width:1.5em!important;height:1.43em!important;aspect-ratio:84/80;max-width:none!important;border:0!important;border-radius:0!important;margin:0!important;object-fit:contain}\n.lc-support-local .lc-support-slogan{font:700 clamp(20px,2.15vw,34px)/1.08 Georgia,'Times New Roman',serif;letter-spacing:-.02em;color:#fff;margin:0;text-wrap:pretty}\n.lc-support-local .lc-support-visual{min-width:0;min-height:0;overflow:hidden;height:100%;background:#fff}\n.lc-support-local .lc-support-photos{display:block!important;width:100%!important;height:100%!important;max-width:none!important;object-fit:cover;object-position:center;border:0!important;border-radius:0!important;margin:0!important}\n@media(max-width:850px){.mkt-network-community-mast.lc-support-local{grid-template-columns:minmax(0,1fr)!important;grid-template-rows:auto auto!important;height:auto!important;gap:4px!important}.lc-support-local .lc-support-copy{padding:15px 18px;gap:8px}.lc-support-local .lc-support-brand{font-size:18px}.lc-support-local .lc-support-slogan{font-size:clamp(22px,4.5vw,30px)}.lc-support-local .lc-support-visual{height:auto;aspect-ratio:3/1}.lc-support-local .lc-support-photos{object-fit:cover}}\n@media(max-width:360px){.lc-support-local .lc-support-slogan{font-size:21px}.lc-support-local .lc-support-brand{font-size:16px}}";
   if(!document.getElementById(style.id))document.head.append(style);
   const el=(tag,cls)=>{const n=document.createElement(tag);n.className=cls;return n};
   const copy=el('div','lc-support-copy'),brand=el('a','lc-support-brand'),heart=el('img','lc-support-heart');
   brand.href='https://lovingcolorado.org/';brand.append(document.createTextNode('LovingColorado.org'));
   if(location.origin!==new URL(brand.href).origin){brand.target='_blank';brand.rel='noopener noreferrer'}
   heart.src=new URL('../colorado-flag-heart.svg?v=20261231',assetBase).href;heart.alt='';heart.setAttribute('aria-hidden','true');heart.width=84;heart.height=80;brand.append(heart);
   const slogan=el('div','lc-support-slogan');slogan.textContent='Support Local Businesses. Strengthen Colorado Communities.';
   copy.append(brand,slogan);
   const visual=el('div','lc-support-visual'),photo=el('img','lc-support-photos');photo.src=new URL('banner-colorado-local.webp',assetBase).href;photo.alt='Illustrative scenes of a local shopping street, fresh market produce and a sidewalk cafe';photo.width=2172;photo.height=724;visual.append(photo);
   mast.className='mkt-network-community-mast lc-support-local';mast.removeAttribute('data-theme');mast.removeAttribute('role');mast.setAttribute('aria-label','Loving Colorado — Support Local Businesses. Strengthen Colorado Communities.');mast.replaceChildren(copy,visual);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',update,{once:true});else update();
})();