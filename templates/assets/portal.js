document.addEventListener('DOMContentLoaded', async () => {
  const listEl = document.getElementById('site-list');
  const form = document.getElementById('add-form');
  const status = document.getElementById('status');

  // Load site list from sites.json
  try {
    const res = await fetch('sites.json');
    if (!res.ok) throw new Error('Not found');
    const sites = await res.json();
    if (sites.length === 0) {
      listEl.innerHTML = '<li class="site-list-empty">No sites configured.</li>';
    } else {
      listEl.innerHTML = sites.map(s => `
        <li>
          <a href="${s.slug}/">${s.title || s.slug}</a>
          <span class="site-slug">${s.slug}</span>
        </li>
      `).join('');
    }
  } catch {
    listEl.innerHTML = '<li class="site-list-empty">No sites configured.</li>';
  }

  // Handle form submission
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const slug = document.getElementById('slug').value.trim();
    const url = document.getElementById('url').value.trim();

    if (!slug || !url) return;

    status.textContent = 'Triggering Blueprint conversion...';
    status.className = 'status';

    // Try to trigger via GitHub API (workflow_dispatch)
    const repoPath = window.location.pathname.replace(/\/$/, '') || '';
    const repoFull = window.location.hostname.includes('github.io')
      ? window.location.hostname.split('.')[0] + repoPath
      : null;

    if (repoFull) {
      try {
        const res = await fetch(
          `https://api.github.com/repos/${repoFull}/actions/workflows/add-site.yml/dispatches`,
          {
            method: 'POST',
            headers: {
              'Accept': 'application/vnd.github.v3+json',
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              ref: 'main',
              inputs: { slug, url },
            }),
          }
        );
        if (res.ok) {
          status.textContent = `✓ Conversion triggered! Check GitHub Actions for progress.`;
          status.className = 'status success';
          form.reset();
          return;
        }
        // Fall through to instructions
      } catch {
        // Fall through to instructions
      }
    }

    // Fallback: show instructions
    status.textContent = '';
    status.className = 'status';
    const instructions = document.createElement('div');
    instructions.className = 'instructions';
    instructions.innerHTML = `
      <p>To add this site manually:</p>
      <ol>
        <li>Go to <strong>GitHub → Actions → Add Site → Run workflow</strong></li>
        <li>Enter: slug = <code>${slug}</code>, url = <code>${url}</code></li>
        <li>Wait ~1 minute for build & deploy</li>
      </ol>
      <p style="margin-top:8px;">Or run locally: <code>npm run add -- ${slug} ${url}</code></p>
    `;
    form.after(instructions);
  });
});
