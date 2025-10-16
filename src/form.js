function mountForm() {
  document.body.innerHTML = `
    <form id="f">
      <input id="name" placeholder="Name" />
      <input id="email" placeholder="Email" />
      <button id="send" disabled>Send</button>
      <p id="msg"></p>
    </form>
  `;
  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const send = document.getElementById('send');
  const msg = document.getElementById('msg');
  const f = document.getElementById('f'); 
  const okEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  const upd = () => {
    let ok = false;
    if (name.value.trim() && okEmail(email.value)) {
      ok = true;
    }
    else {
      ok = false;
    }
    ok ? send.removeAttribute('disabled') : send.setAttribute('disabled','true');
  };
  name.addEventListener('input', upd);
  email.addEventListener('input', upd);
  f.addEventListener('submit', e => { e.preventDefault(); msg.textContent = `OK: ${name.value}`; });
}

module.exports = { mountForm };