(() => {
  const getCsrfToken = () =>
    document.querySelector('meta[name="sf-admin-csrf"]')?.getAttribute('content')?.trim() || '';

  const nativeFetch = window.fetch.bind(window);
  window.fetch = (input, init = {}) => {
    try {
      const urlString = typeof input === 'string' ? input : input?.url || '';
      const resolved = new URL(urlString, window.location.origin);
      const method = String(init?.method || (typeof input !== 'string' && input?.method) || 'GET').toUpperCase();
      if (resolved.origin === window.location.origin && resolved.pathname.startsWith('/api/') && method !== 'GET' && method !== 'HEAD') {
        const token = getCsrfToken();
        if (token) {
          const headers = new Headers(init?.headers || (typeof input !== 'string' ? input?.headers : undefined) || {});
          if (!headers.has('X-CSRF-Token')) headers.set('X-CSRF-Token', token);
          return nativeFetch(input, { ...init, headers, credentials: init?.credentials || 'same-origin' });
        }
      }
    } catch {
      // Fallback to native fetch
    }
    return nativeFetch(input, init);
  };

  const heading = document.querySelector('.builder-heading');
  if (heading && !document.querySelector('#admin-signout-btn') && getCsrfToken()) {
    const bar = document.createElement('div');
    bar.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px;flex-wrap:wrap;';
    const eyebrow = heading.querySelector('.eyebrow');
    if (eyebrow) {
      heading.insertBefore(bar, eyebrow);
      bar.appendChild(eyebrow);
      eyebrow.style.margin = '0';
    } else {
      heading.prepend(bar);
    }

    const signOutBtn = document.createElement('button');
    signOutBtn.id = 'admin-signout-btn';
    signOutBtn.type = 'button';
    signOutBtn.className = 'mini-button';
    signOutBtn.style.minHeight = '34px';
    signOutBtn.textContent = 'Sign out';
    signOutBtn.addEventListener('click', async () => {
      signOutBtn.disabled = true;
      signOutBtn.textContent = 'Signing out…';
      try {
        await nativeFetch('/api/admin-logout', {
          method: 'POST',
          headers: { 'X-CSRF-Token': getCsrfToken() },
          credentials: 'same-origin',
        });
      } catch {
        // Proceed to sign-in view regardless
      }
      window.location.assign('/admin/?auth=signed-out');
    });
    bar.appendChild(signOutBtn);
  }
})();
