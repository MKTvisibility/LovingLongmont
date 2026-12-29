/* Site rule: external HTTP(S) links open in a new tab; internal navigation remains unchanged. */
(() => {
  const host = value => value.toLowerCase().replace(/^www\./, '');
  const external = anchor => {
    const raw = anchor.getAttribute('href');
    if (!raw || raw.startsWith('#')) return false;
    try {
      const url = new URL(raw, document.baseURI);
      if (!['http:', 'https:'].includes(url.protocol)) return false;
      if (host(url.hostname) !== host(location.hostname)) return true;
      const base = document.currentScript?.dataset.siteBase || "/";
      return base !== '/' && url.pathname !== base.replace(/\/$/, '') && !url.pathname.startsWith(base);
    } catch { return false; }
  };
  function update(a) {
    if (!external(a)) return;
    if (a.target !== '_blank') a.target = '_blank';
    const rel = (a.getAttribute('rel') || '').split(/\s+/).filter(Boolean);
    if (!rel.some(x => x.toLowerCase() === 'noopener')) a.setAttribute('rel', [...rel, 'noopener'].join(' '));
  }
  function scan(root) {
    if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_NODE) return;
    if (root.matches?.('a[href]')) update(root);
    root.querySelectorAll?.('a[href]').forEach(update);
  }
  scan(document);
  new MutationObserver(records => {
    for (const record of records) {
      if (record.type === 'attributes') { if (record.target.matches?.('a[href]')) update(record.target); }
      else for (const node of record.addedNodes) scan(node);
    }
  }).observe(document.documentElement, { subtree:true, childList:true, attributes:true, attributeFilter:['href'] });
  document.addEventListener('click', event => {
    const anchor = event.target.closest?.('a[href]');
    if (anchor) update(anchor);
  }, true);
})();

/* Load shared statewide navigation without changing legacy local menus. */
(() => {
  if(document.querySelector('script[data-mkt-network-loader]'))return;
  const source=document.currentScript?.src;if(!source)return;
  const script=document.createElement('script');script.src=new URL('network-navigation.js?v=20261225-communities',source).href;script.dataset.mktNetworkLoader='true';script.defer=true;document.head.append(script);
})();


/* Site-wide visual preference: omit decorative arrows from labelled links.
   Preserve standalone arrow navigation, disclosure controls, stars, and link destinations. */
(() => {
  const arrow = '[←↑→↓↔↕↖↗↘↙↩↪⇐⇒⇧⇩⟵⟶⟷⤴⤵➔➜➝➞➟➠➤➥➦➧➨➩➪➫➬➭➮➯➱➲➳➵➸➺➻➼➽➾‹›«»❮❯❬❭▸►◂◀]';
  const any = new RegExp(arrow + '[\\uFE0E\\uFE0F]?', 'gu');
  const start = new RegExp('^\\s*(?:' + arrow + '[\\uFE0E\\uFE0F]?\\s*)+', 'u');
  const end = new RegExp('(?:\\s*' + arrow + '[\\uFE0E\\uFE0F]?)+\\s*$', 'u');
  const only = new RegExp('^\\s*(?:' + arrow + '[\\uFE0E\\uFE0F]?\\s*)+$', 'u');
  const style = document.createElement('style');
  style.id = 'labelled-link-arrow-preference';
  style.textContent = '[data-link-arrow-before]::before,[data-link-arrow-after]::after{content:none!important;display:none!important}[data-link-arrow-decoration]{display:none!important}';
  document.head.appendChild(style);
  function removeDecorativeArrows(link) {
    if (!link.matches('a[href]') || link.matches('[aria-expanded],[role="button"],[role="tab"],[role="menuitemcheckbox"],[role="menuitemradio"]') || link.closest('[aria-roledescription="carousel"]')) return;
    // An arrow-only link may itself be a back/next control. Leave it intact.
    if (!/[\p{L}\p{N}]/u.test(link.textContent.replace(any, ''))) return;
    const walker = document.createTreeWalker(link, NodeFilter.SHOW_TEXT);
    const nodes = [];
    for (let node; (node = walker.nextNode()); ) nodes.push(node);
    for (const node of nodes) {
      const parent = node.parentElement;
      if (!parent || parent.closest('script,style,code,pre,[contenteditable=true]')) continue;
      const value = node.nodeValue;
      if (only.test(value)) {
        if (parent !== link && parent.children.length === 0 && only.test(parent.textContent) && parent.matches('span,i,b,em,strong,small')) {
          if (!parent.hasAttribute('data-link-arrow-decoration')) parent.setAttribute('data-link-arrow-decoration','');
          node.nodeValue = '';
        } else if (value) node.nodeValue = '';
      } else {
        const cleaned = value.replace(start,'').replace(end,'');
        if (value !== cleaned) node.nodeValue = cleaned;
      }
    }
    // CSS-generated arrow glyphs are removed selectively, not other pseudo-elements.
    for (const side of ['before','after']) {
      const attr = 'data-link-arrow-' + side;
      if (link.hasAttribute(attr)) continue;
      const content = getComputedStyle(link, '::' + side).content;
      const raw = content && content.replace(/^["']|["']$/g,'');
      if (raw && only.test(raw)) link.setAttribute(attr,'');
    }
  }
  function scan(root) {
    const el = root.nodeType === Node.ELEMENT_NODE ? root : root.parentElement;
    if (el) {
      const parent = el.closest('a[href]');
      if (parent) removeDecorativeArrows(parent);
    }
    root.querySelectorAll?.('a[href]').forEach(removeDecorativeArrows);
  }
  function init() {
    scan(document);
    const pending = new Set();
    let frame = 0;
    const flush = () => {
      frame = 0;
      for (const root of pending) if (root.isConnected) scan(root);
      pending.clear();
    };
    new MutationObserver(records => {
      for (const record of records) {
        if (record.type === 'characterData') pending.add(record.target);
        else {
          if (record.target.closest?.('a[href]')) pending.add(record.target);
          for (const node of record.addedNodes) pending.add(node);
        }
      }
      if (pending.size && !frame) frame = requestAnimationFrame(flush);
    }).observe(document.body, {subtree:true, childList:true, characterData:true});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
