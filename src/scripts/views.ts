// Ko'rishlar hisoblagichi (brauzer tomoni).
// Har bir brauzer har bir sahifani faqat bir marta sanaydi (localStorage), shuning uchun raqam
// taxminan "necha kishi" ni bildiradi, "necha marta yangilangan" ni emas.

const fmt = (n: number) => n.toLocaleString('en-US').replace(/,/g, ' ');

function seen(key: string): boolean {
  try {
    return localStorage.getItem('v:' + key) === '1';
  } catch {
    return true; // storage ishlamasa — sanamaymiz, faqat ko'rsatamiz
  }
}
function markSeen(key: string) {
  try {
    localStorage.setItem('v:' + key, '1');
  } catch {}
}

async function hit(key: string): Promise<number | null> {
  try {
    const r = await fetch('/api/views/' + encodeURIComponent(key), { method: 'POST' });
    if (!r.ok) return null;
    const j = await r.json();
    markSeen(key);
    return typeof j.count === 'number' ? j.count : null;
  } catch {
    return null;
  }
}

async function getMany(keys: string[]): Promise<Record<string, number>> {
  if (!keys.length) return {};
  try {
    const r = await fetch('/api/views?keys=' + encodeURIComponent(keys.join(',')));
    return r.ok ? await r.json() : {};
  } catch {
    return {};
  }
}

function paint(key: string, n: number | undefined | null) {
  if (n == null) return;
  document.querySelectorAll<HTMLElement>(`[data-view-key="${CSS.escape(key)}"] [data-view-count]`).forEach((el) => {
    el.textContent = fmt(n);
  });
}

async function run() {
  const els = Array.from(document.querySelectorAll<HTMLElement>('[data-view-key]'));
  const toRead = new Set<string>();
  const hits: Promise<void>[] = [];

  // Saytga tashrif: har brauzerdan bir marta
  const siteKey = 'site';
  if (!seen(siteKey)) hits.push(hit(siteKey).then((n) => paint(siteKey, n)));
  else toRead.add(siteKey);

  for (const el of els) {
    const key = el.dataset.viewKey!;
    if (key === siteKey) continue;
    if (el.dataset.viewHit && !seen(key)) {
      hits.push(hit(key).then((n) => paint(key, n)));
    } else {
      toRead.add(key);
    }
  }
  const counts = await getMany([...toRead]);
  for (const [k, n] of Object.entries(counts)) paint(k, n);
  await Promise.all(hits);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
else run();
