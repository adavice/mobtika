/* Site forms (Contact quick form, Publisher application).
   The site has no server yet, so a valid form becomes a ready email:
   data-mailto = recipient, data-subject = subject start, data-name-field = field added to the subject,
   data-note = sentence shown after the form is ready. */
{
  const esc = s => s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  document.querySelectorAll('form[data-mailto]').forEach(form => {
    const status = form.querySelector('[role="status"]');
    form.addEventListener('submit', e => {
      e.preventDefault();
      form.classList.add('was-validated');
      if (!form.checkValidity()) {
        status.className = status.className.replace(/\bis-(ok|error)\b/g, '').trim() + ' is-error';
        status.textContent = 'Please fill in all fields.';
        form.querySelector(':invalid')?.focus();
        return;
      }
      const fields = [...form.querySelectorAll('input, select, textarea')];
      const val = el => el.value.trim();
      const body = fields.map(el => `${el.labels?.[0]?.textContent.trim() || el.name}: ${val(el)}`).join('\n');
      const nameEl = form.elements[form.dataset.nameField];
      const subject = form.dataset.subject + (nameEl ? ` — ${val(nameEl)}` : '');
      const to = form.dataset.mailto;
      const href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      status.className = status.className.replace(/\bis-(ok|error)\b/g, '').trim() + ' is-ok';
      status.innerHTML = `Thanks! Your message is ready — <a href="${href}">open it in your email app</a> to send it to ${esc(to)}. ${esc(form.dataset.note || '')}`;
    });
  });
}
