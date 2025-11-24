const form = document.getElementById('checkForm');
const input = document.getElementById('proxyInput');
const lastUpdate = document.getElementById('lastUpdate');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const proxy = input.value.trim();
  if(!proxy) return alert('Digite a proxy');

  const res = await fetch('https://SEU_BACKEND_URL/api/check', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ proxy })
  });

  const data = await res.json();
  document.getElementById('avail').textContent = data.availableTraffic ?? '—';
  document.getElementById('used').textContent = data.usedTraffic ?? '—';
  document.getElementById('total').textContent = data.totalTraffic ?? '—';

  document.getElementById('hostVal').textContent = data.host ?? '—';
  document.getElementById('portVal').textContent = data.port ?? '—';
  document.getElementById('userVal').textContent = data.user ?? '—';
  document.getElementById('passVal').textContent = data.pass ?? '—';
  document.getElementById('raw').textContent = JSON.stringify(data, null, 2);
  document.getElementById('details').hidden = false;
  lastUpdate.textContent = 'Última atualização: ' + (new Date()).toLocaleTimeString();
});
