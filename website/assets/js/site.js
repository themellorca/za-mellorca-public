(function(){
  // Lead tracing (owner, 1 Jan 2027): for this visit only (sessionStorage, no cookie), keep the page the
  // visitor landed on, the site that sent them, any utm_ tags and the last content page they read, and send
  // them with an enquiry or sign-up. Paths and host names only; query strings are never kept.
  const visit=(()=>{
    const formPage=/^\/(contact|briefing)\/(thank-you\/)?$/;
    let state={};
    try{state=JSON.parse(sessionStorage.getItem('mellorca_visit')||'{}')||{};}catch{}
    const here=window.location.pathname||'/';
    if(!state.landing_page){
      state.landing_page=here;
      try{
        const ref=new URL(document.referrer);
        if(ref.hostname&&ref.hostname!==window.location.hostname) state.lead_referrer=ref.hostname;
      }catch{}
      const query=new URLSearchParams(window.location.search);
      for(const key of ['utm_source','utm_medium','utm_campaign']){const v=query.get(key);if(v) state[key]=v.slice(0,100);}
    }
    state.pages_viewed=(Number(state.pages_viewed)||0)+1;
    if(!formPage.test(here)) state.from_page=here;
    try{sessionStorage.setItem('mellorca_visit',JSON.stringify(state));}catch{}
    return {...state,submit_page:here};
  })();
  function leadEvent(type){
    window.dataLayer=window.dataLayer||[];
    window.dataLayer.push({event:'generate_lead',lead_type:type,landing_page:visit.landing_page||'',from_page:visit.from_page||'',submit_page:visit.submit_page,lead_referrer:visit.lead_referrer||'',utm_source:visit.utm_source||'',utm_medium:visit.utm_medium||'',utm_campaign:visit.utm_campaign||''});
  }
  // Cookie choice (owner, 2 Jan 2027). The defaults are set before GTM loads (GTM_HEAD in tools/build-site.mjs);
  // this shows the banner until the visitor chooses, remembers the choice and lets them change it later.
  // Enquiries and sign-ups work the same whatever they choose.
  (()=>{
    if(typeof document.createElement!=='function'||typeof document.querySelectorAll!=='function') return;
    const KEY='mellorca_consent';
    let stored='';
    try{stored=localStorage.getItem(KEY)||'';}catch{}
    function choose(value){
      try{localStorage.setItem(KEY,value);}catch{}
      if(typeof window.gtag==='function') window.gtag('consent','update',{analytics_storage:value});
      const open=document.querySelector('[data-consent-banner]');
      if(open) open.remove();
    }
    function show(){
      if(document.querySelector('[data-consent-banner]')) return;
      const banner=document.createElement('section');
      banner.className='consent-banner';
      banner.setAttribute('data-consent-banner','');
      banner.setAttribute('aria-label','Cookie choice');
      banner.innerHTML='<p>We use analytics cookies to see which pages are useful, so we can improve what we publish. Accept them or decline: the site, enquiries and sign-ups work the same either way. <a href="/legal/privacy/">Privacy</a></p><div class="consent-actions"><button type="button" class="btn btn-primary" data-consent-choice="granted">Accept analytics</button><button type="button" class="btn btn-secondary" data-consent-choice="denied">Decline</button></div>';
      banner.querySelectorAll('[data-consent-choice]').forEach(b=>b.addEventListener('click',()=>choose(b.dataset.consentChoice)));
      document.body.appendChild(banner);
      return banner;
    }
    const legal=[...document.querySelectorAll('[data-site-footer] .footer-links')].find(l=>l.querySelector('a[href="/legal/privacy/"]'));
    if(legal&&!legal.querySelector('[data-consent-settings]')){
      const link=document.createElement('button');
      link.type='button';link.className='footer-consent';link.textContent='Cookie settings';
      link.setAttribute('data-consent-settings','');
      legal.appendChild(link);
    }
    document.querySelectorAll('[data-consent-settings]').forEach(b=>b.addEventListener('click',()=>{
      const banner=show();
      const first=(banner||document.querySelector('[data-consent-banner]'))?.querySelector('button');
      if(first) first.focus();
    }));
    if(stored!=='granted'&&stored!=='denied') show();
  })();
  const current=document.body.dataset.current||'';
  const header=document.querySelector('[data-site-header]');
  const toggle=document.querySelector('[data-nav-toggle]');
  const links=document.querySelector('[data-nav-links]');
  if(header&&toggle&&links){
    const mobile=window.matchMedia('(max-width: 900px)');
    function closeMenu(returnFocus=false){
      links.classList.remove('is-open');
      toggle.setAttribute('aria-expanded','false');
      if(returnFocus) toggle.focus();
    }
    toggle.addEventListener('click',()=>{
      const open=links.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded',String(open));
    });
    header.addEventListener('keydown',event=>{
      if(event.key==='Escape'&&links.classList.contains('is-open')){
        closeMenu(true);
        event.preventDefault();
      }
    });
    header.addEventListener('focusout',event=>{
      if(!header.contains(event.relatedTarget)) closeMenu();
    });
    document.addEventListener('click',event=>{
      if(!header.contains(event.target)) closeMenu(links.contains(document.activeElement));
    });
    links.addEventListener('click',event=>{
      if(event.target.closest('a')&&mobile.matches) closeMenu(true);
    });
    mobile.addEventListener('change',()=>{
      if(mobile.matches) closeMenu(links.contains(document.activeElement));
      else {
        closeMenu();
        if(document.activeElement===toggle) links.querySelector('a').focus();
      }
    });
    header.classList.add('is-enhanced');
  }

  // The address is assembled in the browser so it never appears whole in the HTML that scrapers read.
  document.querySelectorAll('[data-mail-user]').forEach(el=>{
    const a=document.createElement('a');const addr=el.dataset.mailUser+'@'+el.dataset.mailHost+'.'+el.dataset.mailTld;
    a.href='mailto:'+addr;a.textContent=addr;el.replaceWith(a);
  });
  document.querySelectorAll('[data-year]').forEach(el=>{el.textContent=String(new Date().getFullYear());});

  if(current==='insights'){
    document.querySelectorAll('.detail-meta').forEach(meta=>{
      const byline=meta.querySelector('span');
      if(byline) byline.textContent='Mellorca Insights';
    });
  }

  // Article libraries: keyword search and topic filter over the static card list.
  const hubPath=/^\/(insights|impact|patterns|discovery|moments)\/$/.test(window.location.pathname||'');
  const hubCards=hubPath?[...document.querySelectorAll('main .card-link')]:[];
  if(hubCards.length>12){
    const topicOf=card=>(card.querySelector('.kicker')?.textContent||'').trim();
    const counts=new Map();
    hubCards.forEach(card=>{const t=topicOf(card);if(t) counts.set(t,(counts.get(t)||0)+1);});
    const bar=document.createElement('div');
    bar.className='hub-filter';
    bar.innerHTML='<div class="field"><label for="hub-search">Search this library</label><input id="hub-search" type="search" placeholder="Try invoices, onboarding or reporting" autocomplete="off"></div><div class="field"><label for="hub-topic">Topic</label><select id="hub-topic"><option value="">All topics</option></select></div><p class="hub-count" aria-live="polite"></p>';
    const select=bar.querySelector('#hub-topic');
    [...counts].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).forEach(([topic,n])=>{
      const option=document.createElement('option');
      option.value=topic;option.textContent=topic+' ('+n+')';
      select.appendChild(option);
    });
    const search=bar.querySelector('#hub-search');
    const count=bar.querySelector('.hub-count');
    const apply=()=>{
      const words=search.value.toLowerCase().split(/\s+/).filter(Boolean);
      const topic=select.value;
      let shown=0;
      hubCards.forEach(card=>{
        const text=card.textContent.toLowerCase();
        const match=(!topic||topicOf(card)===topic)&&words.every(w=>text.includes(w));
        card.hidden=!match;
        if(match) shown++;
      });
      count.textContent=shown===hubCards.length?hubCards.length+' articles':'Showing '+shown+' of '+hubCards.length+' articles';
    };
    search.addEventListener('input',apply);
    select.addEventListener('change',apply);
    hubCards[0].parentElement.before(bar);
    // ?q= and ?topic= let emails and other pages link to a filtered view.
    const preset=new URLSearchParams(window.location.search);
    search.value=preset.get('q')||'';
    if(counts.has(preset.get('topic'))) select.value=preset.get('topic');
    apply();
  }

  const params=new URLSearchParams(window.location.search);
  const intent=params.get('intent');
  const intentSelect=document.querySelector('[name="intent"]');
  if(intent&&intentSelect){
    const match=[...intentSelect.options].find(o=>o.value===intent);
    if(match) intentSelect.value=intent;
  }

  // Readiness checklist: live score and a print button.
  const readiness=document.querySelector('[data-readiness]');
  if(readiness){
    const boxes=[...readiness.querySelectorAll('input[type="checkbox"]')];
    const score=readiness.querySelector('[data-readiness-score]');
    const note=readiness.querySelector('[data-readiness-note]');
    function update(){
      const n=boxes.filter(b=>b.checked).length;
      if(score) score.textContent=String(n);
      const d=readiness.dataset;
      if(note) note.textContent=n>=17?(d.noteHigh||'A strong foundation. Automation is likely to pay off quickly.'):n>=11?(d.noteMid||'Some gaps worth fixing before you automate.'):n>0?(d.noteLow||'Your systems are probably costing time every week. A diagnosis will show where to start.'):'Tick each statement that is true for your business today.';
    }
    readiness.addEventListener('change',update);
    readiness.addEventListener('submit',e=>e.preventDefault());
    const print=readiness.querySelector('[data-print]');
    if(print) print.addEventListener('click',()=>window.print());
  }

  document.querySelectorAll('[data-signup-form]').forEach(signup=>{
    const note=signup.querySelector('[data-form-status]');
    const button=signup.querySelector('button[type="submit"]');
    const page=signup.querySelector('[name="page"]');
    if(page) page.value=window.location.pathname||page.value;
    let busy=false;
    signup.addEventListener('submit',async(event)=>{
      event.preventDefault();
      if(busy||!signup.reportValidity()) return;
      busy=true;
      if(button){button.disabled=true;button.textContent='Signing up…';}
      try{
        const response=await fetch('/api/subscribe',{method:'POST',headers:{'content-type':'application/json','accept':'application/json'},body:JSON.stringify({...visit,...Object.fromEntries(new FormData(signup).entries())})});
        const data=await response.json().catch(()=>({}));
        if(!response.ok||data?.ok!==true) throw new Error(data?.message||'Sign-up could not be confirmed. Please try again later.');
        signup.reset();
        leadEvent('briefing_signup');
        if(note){note.textContent='Thank you. You are signed up for The Mellorca Briefing.';note.className='form-status is-visible success';}
      }catch(error){
        if(note){note.textContent=error instanceof TypeError ? 'Sign-up could not be confirmed. Please try again later.' : error.message;note.className='form-status is-visible error';}
      }finally{
        busy=false;
        if(button){button.disabled=false;button.textContent='Get the briefing';}
      }
    });
  });

  const form=document.querySelector('[data-contact-form]');
  if(!form) return;
  const status=form.querySelector('[data-form-status]');
  const submit=form.querySelector('button[type="submit"]');
  let sending=false;
  const unconfirmed='Delivery could not be confirmed. Your enquiry is still in the form. Please check for a response before sending again to avoid a duplicate enquiry.';

  function show(message,type){
    if(!status) return;
    status.textContent=message;
    status.className='form-status is-visible '+type;
  }

  form.addEventListener('submit',async(event)=>{
    event.preventDefault();
    if(sending||!form.reportValidity()) return;
    sending=true;
    form.setAttribute('aria-busy','true');
    if(submit){submit.disabled=true;submit.textContent='Sending…';}
    if(status){status.className='form-status';status.textContent='';}
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),30000);
    try{
      const payload=JSON.stringify(Object.fromEntries(new FormData(form).entries()));
      const response=await fetch('/api/contact',{method:'POST',headers:{'content-type':'application/json','accept':'application/json'},body:JSON.stringify({...visit,...JSON.parse(payload)}),signal:controller.signal});
      const data=await response.json().catch(()=>({}));
      if(!response.ok) throw new Error(data?.message||'The enquiry could not be sent.');
      if(data?.ok!==true) throw new Error(unconfirmed);
      leadEvent('enquiry');
      const edited=JSON.stringify(Object.fromEntries(new FormData(form).entries()))!==payload;
      if(!edited) form.reset();
      show(edited ? 'Your submitted enquiry has been sent. Changes made while sending remain in the form and have not been sent.' : 'Your enquiry has been sent. Mellorca will review the context and respond through the contact details you provided.','success');
    }catch(error){
      show(controller.signal.aborted||error instanceof TypeError ? unconfirmed : error.message||'The enquiry could not be sent. Please try again later.','error');
    }finally{
      clearTimeout(timeout);
      sending=false;
      form.removeAttribute('aria-busy');
      if(submit){submit.disabled=false;submit.textContent='Send enquiry';}
    }
  });
})();
