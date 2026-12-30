'use strict';

const homeconDownload = document.querySelector('#homecon-download');
if (homeconDownload) {
  const latestRelease = homeconDownload.href;
  const latestApi = 'https://api.github.com/repos/klmn4117/HomEcon/releases/latest';
  let resolving = false;

  homeconDownload.addEventListener('click', async (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey ||
        event.shiftKey || event.altKey || typeof fetch !== 'function' ||
        typeof AbortController !== 'function') return;
    event.preventDefault();
    if (resolving) return;
    resolving = true;
    homeconDownload.setAttribute('aria-busy', 'true');
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);
    let destination = latestRelease;
    try {
      const response = await fetch(latestApi, { signal: controller.signal, credentials: 'omit' });
      if (!response.ok) throw new Error('Latest release unavailable');
      const release = await response.json();
      if (release.draft !== false || release.prerelease !== false ||
          typeof release.tag_name !== 'string' || !/^v\d+\.\d+\.\d+$/.test(release.tag_name)) {
        throw new Error('Unexpected release tag');
      }
      destination = `https://github.com/klmn4117/HomEcon/archive/refs/tags/${encodeURIComponent(release.tag_name)}.zip`;
    } catch {
      // The standard Latest release page remains available even without the API.
    } finally {
      clearTimeout(timeout);
      resolving = false;
      homeconDownload.removeAttribute('aria-busy');
    }
    window.location.assign(destination);
  });
}
