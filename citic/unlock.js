(() => {
  const form = document.querySelector('#citic-unlock');
  const panel = form.closest('section');
  const password = document.querySelector('#citic-password');
  const submit = form.querySelector('button');
  const status = document.querySelector('#citic-status');
  const blog = document.querySelector('#citic-blog');
  const posts = document.querySelector('#citic-posts');
  let unlockRequest;

  if (!globalThis.crypto?.subtle) {
    status.textContent = 'Open this page over HTTPS in a modern browser to unlock the blog.';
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
      if (!response.ok) throw new Error('Could not load the blog');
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
      const entries = JSON.parse(new TextDecoder().decode(plaintext));
      renderPosts(entries);
      status.textContent = '';
      panel.hidden = true;
      blog.hidden = false;
      document.querySelector('#citic-blog-heading').focus();
    } catch (error) {
      if (signal.aborted) return;
      status.textContent = error.name === 'OperationError'
        ? 'Incorrect password. Please try again.'
        : 'The blog could not load. Please try again.';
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
    posts.replaceChildren();
    blog.hidden = true;
    panel.hidden = false;
    form.reset();
    status.textContent = '';
    if (event.type === 'click') password.focus();
  }

  function renderPosts(entries) {
    if (entries.length === 0) {
      const empty = document.createElement('p');
      empty.textContent = 'No posts yet.';
      posts.replaceChildren(empty);
      return;
    }

    posts.replaceChildren(...entries.map(({ date, title, body }) => {
      const article = document.createElement('article');
      article.className = 'citic-post';
      const time = document.createElement('time');
      time.dateTime = date;
      time.textContent = date;
      const heading = document.createElement('h3');
      heading.textContent = title;
      const paragraphs = body.trim().split(/\r?\n\s*\r?\n/).map((text) => {
        const paragraph = document.createElement('p');
        paragraph.textContent = text;
        return paragraph;
      });
      article.append(time, heading, ...paragraphs);
      return article;
    }));
  }
})();
