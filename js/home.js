/* Home page: content data, rendering, hero mark, CTA form */
{
  const $ = s => document.querySelector(s);

  /* ---------- Data from the content document ---------- */
  const solutions = [
    {icon:'bi-controller', title:'High-Engagement Games', text:'Drive more value with popular gaming offers and subscriptions.', art:'pad'},
    {icon:'bi-gem', title:'Premium Content Subscriptions', text:'Monetize with exclusive, lifestyle & utility content subscriptions.', art:'phone'},
    {icon:'bi-credit-card-2-front', title:'Card Verification Solutions', text:'Conversion-optimized widgets for friction-free checkouts.', art:'card'}
  ];
  const features = [
    {icon:'bi-box-seam', t:'Exclusive In-House Offers', d:'Game, lifestyle & utility subscriptions, with card-verified funnels engineered for top EPC.'},
    {icon:'bi-credit-card', t:'Variable Billing Flows', d:'DCB, PIN/MO, and instant CC widgets ensure effortless sign-ups, boosting conversion rates and payout volume.'},
    {icon:'bi-sliders', t:'Conversion Engineering', d:'UX-tested landers and continuous creative refreshes drive higher CTR and lower cost-per-conversion.'},
    {icon:'bi-globe-americas', t:'Global Reach, Local Precision', d:'Campaigns pre-tuned for language, pricing, and compliance in each market, scaling safely with no extra work.'},
    {icon:'bi-shield-lock', t:'Advanced Anti-Fraud', d:'Multi-layer screening and real-time quality scoring block bad traffic before it impacts KPIs.'}
  ];
  const badges = [
    {logo:'gdpr', t:'GDPR'},
    {logo:'pci-dss', t:'PCI-DSS'},
    {logo:'google-ads', t:'Google Ads Policy'},
    {logo:'anti-fraud', t:'Carrier-Grade Anti-Fraud'}
  ];
  const quotes = [
    {q:'Mobtika 4×-ed our revenue in 30 days — nothing else comes close.', who:'Senior Media Buyer', icon:'bi-bar-chart-line'},
    {q:'The payout schedule is clockwork; I’ve never waited on a wire.', who:'Independent Affiliate', icon:'bi-person'},
    {q:'They spotted a funnel leak on day one, and my ROI doubled.', who:'Performance Marketer', icon:'bi-graph-up'}
  ];
  const why = [
    {icon:'bi-trophy', t:'Industry-Leading Payouts', d:'Benchmark-beating EPC across key verticals.'},
    {icon:'bi-bank', t:'Timely Wire Payments', d:'Reliable, fast payouts every week.'},
    {icon:'bi-collection', t:'1,000+ Exclusive Campaigns', d:'Evergreen offers with fresh creatives weekly.'},
    {icon:'bi-pie-chart', t:'Granular Analytics', d:'Live stats by geo, device, and source, with trend alerts.'},
    {icon:'bi-tools', t:'Optimization Toolkit', d:'One-click A/B testing, creative studio, and carrier/device targeting.'},
    {icon:'bi-headset', t:'Always-On Support', d:'Senior account managers available via Telegram or Microsoft Teams.'}
  ];
  const bars = [
    {t:'Exclusive campaigns', v:'1,000+', w:92},
    {t:'Active GEOs last month', v:'74', w:74},
    {t:'Wire payouts', v:'Weekly', w:100},
    {t:'Global publishers', v:'500+', w:84}
  ];

  /* Decorative illustration for each solution card (files in img/art/) */
  const art = {
    pad: 'img/art/gamepad.svg',
    phone: 'img/art/phone.svg',
    card: 'img/art/card.svg'
  };

  /* ---------- Render ---------- */
  $('#solGrid').innerHTML = solutions.map(s => `
    <div class="col-md-4 reveal">
      <a href="#features" class="sol d-block">
        <i class="bi ${s.icon} ico"></i>
        <h3>${s.title}</h3>
        <p>${s.text}</p>
        <span class="go"><i class="bi bi-arrow-right"></i></span>
        <img class="art art-${s.art} art-on-dark" src="${art[s.art]}" alt="" loading="lazy">
        <img class="art art-${s.art} art-on-light" src="${art[s.art].replace('.svg', '-light.svg')}" alt="" loading="lazy">
      </a>
    </div>`).join('');

  $('#featGrid').innerHTML = features.map(f => `
    <div class="col-md-6 col-lg-4 reveal">
      <div class="feat"><div class="ico"><i class="bi ${f.icon}"></i></div><h3>${f.t}</h3><p>${f.d}</p></div>
    </div>`).join('') + `
    <div class="col-md-6 col-lg-4 reveal">
      <div class="feat-cta">
        <div><h3 class="h4 fw-bold">Turn quality clicks into predictable earnings.</h3><p class="text-mute mb-0">Proprietary optimization technology, working for your traffic.</p></div>
        <a href="signup.html" class="btn btn-violet align-self-start"><i class="bi bi-play-fill me-1"></i> Become a Publisher</a>
      </div>
    </div>`;

  $('#badges').innerHTML = badges.map(b => `<div class="badge-item"><img src="img/badges/${b.logo}.svg" alt="" width="40" height="40">${b.t}</div>`).join('');

  $('#quoteGrid').innerHTML = quotes.map(q => `
    <div class="col-md-4 reveal">
      <figure class="quote m-0">
        <i class="bi bi-quote"></i>
        <blockquote>${q.q}</blockquote>
        <figcaption class="who"><span class="av"><i class="bi ${q.icon}"></i></span>${q.who}</figcaption>
      </figure>
    </div>`).join('');

  $('#whyList').innerHTML = why.map(w => `
    <div class="why reveal">
      <span class="n"><i class="bi ${w.icon}"></i></span>
      <div><h3>${w.t}</h3><p>${w.d}</p></div>
    </div>`).join('');

  $('#bars').innerHTML = bars.map(b => `
    <div>
      <div class="d-flex justify-content-between small mb-1"><span class="text-mute">${b.t}</span><b>${b.v}</b></div>
      <div class="bar"><span data-w="${b.w}"></span></div>
    </div>`).join('');


}
