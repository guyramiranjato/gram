// Envoi du formulaire de contact via FormSubmit (sans serveur)
(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;
  var EMAIL = 'guyramiranjato@gmail.com';
  var en = document.documentElement.lang === 'en';
  var status = document.getElementById('form-status');
  var button = form.querySelector('button[type="submit"]');
  var label = button.textContent;

  function show(text, type) {
    status.textContent = text;
    status.className = type || '';
  }

  // Solution de secours : le visiteur envoie lui-même le message
  function fallback(data, reason) {
    var text = en ? 'Sending failed. ' : "L'envoi a échoué. ";
    if (/activat/i.test(reason || '')) {
      text = en ? 'The form is not activated yet. ' : "Le formulaire n'est pas encore activé. ";
    } else if (reason) {
      text += '(' + reason + ') ';
    }
    show(text, 'err');
    var link = document.createElement('a');
    link.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Portfolio - ' + data.name) +
      '&body=' + encodeURIComponent(data.message + '\n\n' + data.name + ' (' + data.email + ')');
    link.textContent = en ? 'Send by e-mail instead' : 'Envoyer par e-mail';
    status.appendChild(link);
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var data = Object.fromEntries(new FormData(form));
    button.disabled = true;
    button.textContent = en ? 'Sending…' : 'Envoi…';
    show('');

    fetch('https://formsubmit.co/ajax/' + EMAIL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(data)
    })
      .then(function (response) { return response.json(); })
      .then(function (result) {
        if (String(result.success) !== 'true') throw new Error(result.message);
        form.reset();
        show(en ? 'Thank you, your message has been sent.' : 'Merci, votre message a bien été envoyé.', 'ok');
      })
      .catch(function (error) { fallback(data, error.message); })
      .finally(function () {
        button.disabled = false;
        button.textContent = label;
      });
  });
})();
