const { mountForm } = require('../src/form.js');

describe("mountform", () => {
  let name, email, send, msg, form;

  beforeEach(() => {
    mountForm();

    form = document.getElementById('f');
    name = document.getElementById('name');
    email = document.getElementById('email');
    send = document.getElementById('send');
    msg = document.getElementById('msg');
  });

  test('JSDOM-vorm: valideerimine ja submit', () => {
    // Initially button is disabled
    expect(send.disabled).toBe(true);

    // Insert invalid email and trigger input event, button stays disabled
    email.value = 'invalid-email';
    email.dispatchEvent(new Event('input'));
    expect(send.disabled).toBe(true);

    // Insert valid email and trigger input event, button enabled
    name.value = 'John';
    name.dispatchEvent(new Event('input'));
    email.value = 'john@example.com';
    email.dispatchEvent(new Event('input'));
    expect(send.disabled).toBe(false);

    // Submit form and check message text
    form.dispatchEvent(new Event('submit'));
    expect(msg.textContent).toBe('OK: John');
  })
});