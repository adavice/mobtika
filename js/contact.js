/* Contact page: quick form.
   The site has no server yet, so a valid form is turned into a ready email to info@mobtika.com. */
{
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  const esc = s => s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  form.addEventListener('submit', e => {
    e.preventDefault();
    form.classList.add('was-validated');
    if (!form.checkValidity()) {
      status.className = 'form-status is-error';
      status.textContent = 'Please fill in all fields.';
      form.querySelector(':invalid')?.focus();
      return;
    }
    const v = id => form.elements[id].value.trim();
    const subject = `${v('topic')} enquiry from ${v('name')} (${v('company')})`;
    const body = `Name: ${v('name')}\nCompany: ${v('company')}\nEmail: ${v('email')}\nTopic: ${v('topic')}\n\n${v('message')}`;
    const href = `mailto:info@mobtika.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    status.className = 'form-status is-ok';
    status.innerHTML = `Thanks, ${esc(v('name'))}! Your message is ready — <a href="${href}">open it in your email app</a> to send it to info@mobtika.com. We reply within one business day.`;
  });
}
