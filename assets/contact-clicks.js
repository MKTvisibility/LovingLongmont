// Count link activations without transmitting phone numbers, addresses or query strings.
(() => {
  const id = 'G-85GTDQHKLW';
  const host = s => s.toLowerCase().replace(/^www\./,'');
  if (host(location.hostname) !== 'lovinglongmont.com' || window.mktClicksInstalled) return;
  window.mktClicksInstalled = true;
  function track(e) {
    if (e.type === 'auxclick' && e.button !== 1) return;
    if (window['ga-disable-' + id]) return;
    try { if (localStorage.getItem('excludeVisits') === '1') return; } catch {}
    const a = e.target.closest?.('a[href]');
    if (!a || a.hasAttribute('download')) return;
    let u;
    try { u = new URL(a.href, document.baseURI); } catch { return; }
    const domain = host(u.hostname);
    let name;
    if (u.protocol === 'tel:') name = 'phone_click';
    else if (u.protocol === 'mailto:') name = 'email_click';
    else if (['geo:', 'maps:', 'comgooglemaps:'].includes(u.protocol)) name = 'directions_click';
    else if (/^https?:$/.test(u.protocol) && domain !== host(location.hostname)) {
      const map = /^(maps\.google\.|maps\.app\.goo\.gl$|maps\.apple\.com$|(.+\.)?mapquest\.com$|(.+\.)?waze\.com$)/.test(domain)
        || (/^(google\.[a-z.]+|goo\.gl|bing\.com)$/.test(domain) && /^\/maps(\/|$)/i.test(u.pathname))
        || /\bdirections\b/i.test(a.getAttribute('aria-label') || a.textContent);
      name = map ? 'directions_click' : 'website_click';
    } else return;
    const data = {send_to:id, page_location:location.origin + location.pathname, page_referrer:''};
    if (/^https?:$/.test(u.protocol)) data.link_domain = domain;
    const business = document.querySelector('main[data-ll-profile]')?.dataset.llProfile;
    if (/^[a-z0-9-]{1,100}$/.test(business || '')) data.business_id = business;
    function send(){ (window.dataLayer = window.dataLayer || []).push(arguments); }
    send('event', name, data);
  }
  document.addEventListener('click', track, true);
  document.addEventListener('auxclick', track, true);
})();

/* Load shared statewide navigation without changing legacy local menus. */
(() => {
  if(document.querySelector('script[data-mkt-network-loader]'))return;
  const source=document.currentScript?.src;if(!source)return;
  const script=document.createElement('script');script.src=new URL('network-navigation.js?v=20261225-loving-colorado-links',source).href;script.dataset.mktNetworkLoader='true';script.defer=true;document.head.append(script);
})();
