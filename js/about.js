/* About page: content data, rendering, copy-email buttons */
{
  const $ = s => document.querySelector(s);

  /* ---------- Content from company.docx ---------- */
  const daily = [
    {icon:'bi-joystick', t:'Tests new titles', d:'To stay ahead of trends.'},
    {icon:'bi-translate', t:'Localizes copy into 30+ languages', d:'To fit each market perfectly.'},
    {icon:'bi-arrow-repeat', t:'Rotates fresh creatives', d:'Before fatigue sets in.'}
  ];
  const wins = [
    {t:'Publishers', d:'access high-performing offers that stay hot.'},
    {t:'Content owners', d:'start monetizing from day one.'},
    {t:'Users', d:'discover premium products they’re happy to pay for.'}
  ];
  const flow = [
    {icon:'bi-chat-square-heart', t:'User-first ideation', d:'Every product and billing flow starts with real feedback from players and payers.'},
    {icon:'bi-lightning-charge', t:'Rapid iteration', d:'Cross-functional teams ship weekly and optimize based on live performance data.'},
    {icon:'bi-bezier2', t:'Seamless experience', d:'We design content, checkout, and compliance together — keeping conversions high and disputes low.'},
    {icon:'bi-graph-up-arrow', t:'Compounding impact', d:'Each improvement lifts engagement, keeping our partners a step ahead in every market.'}
  ];
  const values = [
    {icon:'bi-speedometer2', t:'Performance first', d:'Every decision is measured by ROI and tangible conversion lift.'},
    {icon:'bi-patch-check', t:'Integrity', d:'Transparent payouts, honest attribution, and a zero-tolerance fraud policy.'},
    {icon:'bi-rocket-takeoff', t:'Innovation', d:'Weekly sprints, rapid testing, and a bias for action.'},
    {icon:'bi-people', t:'Partnership', d:'Win-win relationships with publishers, content creators, and billing providers.'},
    {icon:'bi-person-check', t:'Ownership', d:'Small, empowered teams delivering global results.'}
  ];
  const contacts = [
    {icon:'bi-envelope', t:'General enquiries', mail:'info@mobtika.com'},
    {icon:'bi-briefcase', t:'Partnerships & integrations', mail:'support@mobtika.com'}
  ];
  const certs = [
    {icon:'bi-shield-check', t:'GDPR'},
    {icon:'bi-lock', t:'PCI-DSS'},
    {icon:'bi-broadcast-pin', t:'Telco Standards'}
  ];

  /* ---------- Render ---------- */
  $('#daily').innerHTML = daily.map(x => `
    <div class="daily reveal"><span class="ico"><i class="bi ${x.icon}"></i></span><div><h3>${x.t}</h3><p>${x.d}</p></div></div>`).join('');

  $('#wins').innerHTML = wins.map(w => `
    <div class="win"><span class="dot"></span><div><b>${w.t}</b><span>${w.d}</span></div></div>`).join('');

  $('#flow').innerHTML = flow.map(f => `
    <div class="flow-step"><div class="ico"><i class="bi ${f.icon}"></i></div><h3>${f.t}</h3><p>${f.d}</p></div>`).join('');

  $('#valueGrid').innerHTML = values.map(v => `
    <div class="col-md-6 col-lg-4 reveal"><div class="value"><i class="bi ${v.icon}"></i><h3>${v.t}</h3><p>${v.d}</p></div></div>`).join('') + `
    <div class="col-md-6 col-lg-4 reveal"><div class="value value-main"><p>Great content drives conversions. <span class="accent">Our culture drives great content.</span></p></div></div>`;

  $('#contacts').innerHTML = contacts.map((c, i) => `
    <div class="col-md-6">
      <div class="contact-card">
        <span class="ico"><i class="bi ${c.icon}"></i></span>
        <span class="text-mute">${c.t.replace('&', '&amp;')}</span>
        <a class="mail" href="mailto:${c.mail}">${c.mail}</a>
        <button type="button" class="btn btn-ghost btn-sm align-self-start" data-copy="${c.mail}"><i class="bi bi-copy me-1"></i> Copy email</button>
      </div>
    </div>`).join('');

  $('#certs').innerHTML = certs.map(b => `<div class="badge-item"><i class="bi ${b.icon}"></i>${b.t}</div>`).join('');

  /* Copy email buttons */
  document.querySelectorAll('[data-copy]').forEach(btn => btn.addEventListener('click', async () => {
    const label = btn.innerHTML;
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      btn.innerHTML = '<i class="bi bi-check2 me-1"></i> Copied';
    } catch {
      btn.innerHTML = '<i class="bi bi-x me-1"></i> Copy blocked';
    }
    setTimeout(() => btn.innerHTML = label, 1800);
  }));
}
