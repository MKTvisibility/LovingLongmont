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
