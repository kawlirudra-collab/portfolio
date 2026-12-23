export const MISSING_CV_TOAST =
  "The CV PDF is being updated. Email me and I'll send it the same day.";

export const DECK_REQUEST_TOAST =
  "Email rudrakawli06@gmail.com and I'll send the full deck the same day.";

export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  return `${base}${path.replace(/^\/+/, '')}`;
}

/**
 * Checks whether a static file genuinely exists in the site's static folder.
 * Guards against Vite's SPA fallback returning index.html with HTTP 200.
 */
export async function fileExists(url: string): Promise<boolean> {
  try {
    const res = await fetch(url, { method: 'HEAD', cache: 'no-store' });
    if (!res.ok) return false;
    const ct = (res.headers.get('content-type') || '').toLowerCase();
    return !ct.includes('text/html');
  } catch {
    return false;
  }
}

export async function downloadIfExists(
  url: string,
  filename: string,
  onMissing: () => void,
): Promise<boolean> {
  const exists = await fileExists(url);
  if (!exists) {
    onMissing();
    return false;
  }
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  return true;
}

export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall through to execCommand
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch {
    return false;
  }
}
