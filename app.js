const API = window.ZENVEIL_API || '';

async function api(path, options = {}) {
  const res = await fetch(API + path, options);
  const text = await res.text();
  let data;
  try { data = JSON.parse(text); } catch { data = text; }
  if (!res.ok) throw new Error(data?.error || data || `HTTP ${res.status}`);
  return data;
}

const out = document.querySelector('#out');
const show = (value) => {
  if (out) out.textContent = typeof value === 'string' ? value : JSON.stringify(value, null, 2);
};

const activateBtn = document.querySelector('#activate');
const checkBtn = document.querySelector('#check');

if (activateBtn) {
  activateBtn.onclick = async () => {
    try {
      show(await api('/api/activate', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          key: document.querySelector('#key').value,
          uuid: document.querySelector('#uuid').value,
        }),
      }));
    } catch (e) { show('Ошибка: ' + e.message); }
  };
}

if (checkBtn) {
  checkBtn.onclick = async () => {
    try {
      const key = encodeURIComponent(document.querySelector('#key').value);
      const uuid = encodeURIComponent(document.querySelector('#uuid').value);
      show(await api(`/api/check?key=${key}&uuid=${uuid}`));
    } catch (e) { show('Ошибка: ' + e.message); }
  };
}
