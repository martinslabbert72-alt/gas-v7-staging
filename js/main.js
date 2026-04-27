(function () {
  var toggle = document.querySelector('[data-nav-toggle]');
  var nav = document.querySelector('[data-nav]');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('nav--open');
      toggle.setAttribute('aria-expanded', nav.classList.contains('nav--open') ? 'true' : 'false');
    });
  }

  var form = document.querySelector('[data-quote-form]');
  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var honeypot = form.querySelector('[name="website"]');
      if (honeypot && honeypot.value) { return; }

      var data = new FormData(form);
      var lines = [];
      data.forEach(function (value, key) {
        if (key === 'website') { return; }
        lines.push(key.toUpperCase() + ': ' + value);
      });
      var subject = encodeURIComponent('Website enquiry — ' + (data.get('name') || 'GAS quote request'));
      var body = encodeURIComponent(lines.join('\n\n'));
      var mailto = 'mailto:reception@gasworx.bloem.co.za?subject=' + subject + '&body=' + body;

      window.location.href = mailto;
      form.classList.add('is-success');
    });
  }
})();
