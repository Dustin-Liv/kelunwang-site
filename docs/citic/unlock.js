import { renderProgress } from './progress.js?v=dashboard-3';

(() => {
  const form = document.querySelector('#citic-unlock');
  const panel = form.closest('section');
  const password = document.querySelector('#citic-password');
  const submit = form.querySelector('button');
  const status = document.querySelector('#citic-status');
  const blog = document.querySelector('#citic-blog');
  const content = document.querySelector('#citic-content');
  const heading = document.querySelector('#citic-tracker-heading');
  const subtitle = document.querySelector('#citic-tracker-subtitle');
  let unlockRequest;

  if (!globalThis.crypto?.subtle) {
    status.textContent = 'Open this page over HTTPS in a modern browser to unlock the dashboard.';
    return;
  }

  const fromBase64 = (value) => Uint8Array.from(atob(value), (char) => char.charCodeAt(0));

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    unlockRequest = new AbortController();
    const { signal } = unlockRequest;
    const enteredPassword = password.value;
    form.reset();
    password.disabled = true;
    submit.disabled = true;
    status.textContent = 'Unlocking…';

    try {
      const response = await fetch('blog.enc.json', { cache: 'no-cache', signal });
      if (!response.ok) throw new Error('Could not load the dashboard');
      const { salt, iv, ciphertext } = await response.json();
      const material = await crypto.subtle.importKey(
        'raw', new TextEncoder().encode(enteredPassword), 'PBKDF2', false, ['deriveKey']
      );
      const key = await crypto.subtle.deriveKey(
        { name: 'PBKDF2', hash: 'SHA-256', iterations: 600_000, salt: fromBase64(salt) },
        material, { name: 'AES-GCM', length: 256 }, false, ['decrypt']
      );
      const plaintext = await crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: fromBase64(iv) }, key, fromBase64(ciphertext)
      );
      if (signal.aborted) return;
      subtitle.textContent = renderProgress(content, JSON.parse(new TextDecoder().decode(plaintext)), signal);
      status.textContent = '';
      panel.hidden = true;
      blog.hidden = false;
      heading.focus();
    } catch (error) {
      if (signal.aborted) return;
      status.textContent = error.name === 'OperationError'
        ? 'Incorrect password. Please try again.'
        : 'The dashboard could not load. Please try again.';
    } finally {
      password.disabled = false;
      submit.disabled = false;
      if (!signal.aborted && !panel.hidden) password.focus();
    }
  });

  blog.querySelector('button').addEventListener('click', lockBlog);
  window.addEventListener('pagehide', lockBlog);
  password.disabled = false;
  submit.disabled = false;

  function lockBlog(event) {
    unlockRequest?.abort();
    content.replaceChildren();
    subtitle.textContent = '';
    blog.hidden = true;
    panel.hidden = false;
    form.reset();
    status.textContent = '';
    if (event.type === 'click') password.focus();
  }

})();
