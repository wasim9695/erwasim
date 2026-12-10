/* Er Wasim Akram portfolio: behaviour for the sections added on top of the template. */
(function ($) {
  'use strict';

  // Number that receives contact-form messages on WhatsApp: country code + number, no "+" or spaces.
  var WHATSAPP_NUMBER = '919695694380';

  // The site is static (GitHub Pages runs no PHP), so the form opens WhatsApp
  // with the visitor's message already typed instead of posting to a server.
  $('#wa-contact-form').on('submit', function (e) {
    e.preventDefault();
    var form = this;
    var name = $.trim(form.elements.name.value);
    var email = $.trim(form.elements.email.value);
    var message = $.trim(form.elements.message.value);
    var $status = $('#wa-form-status');

    if (!name || !message) {
      $status.text('Please add your name and a message.').attr('class', 'wa-form-status is-error');
      return;
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      $status.text('That email address does not look right.').attr('class', 'wa-form-status is-error');
      return;
    }

    var text = 'Hi Wasim, I am ' + name + (email ? ' (' + email + ')' : '') + '.\n\n' + message;
    window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    $status.text('WhatsApp has opened with your message. Press send there and I will reply soon.')
      .attr('class', 'wa-form-status is-ok');
    form.reset();
  });

  $('.wa-year').text(new Date().getFullYear());
})(jQuery);
