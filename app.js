'use strict';

const SSCASN_URL = 'https://sscasn.bkn.go.id/';
const STORAGE = { saved: 'casn-info-saved', theme: 'casn-info-theme' };
const LEVEL_ORDER = ['S-3', 'S-2', 'Spesialis', 'Profesi', 'S-1', 'D-IV', 'D-III', 'SLTA', 'Lainnya'];
const COLLAPSED_AGENCIES = 6;
const AGENCY_IDENTITIES = {
  'Badan Gizi Nasional': ['bgn', 'BGN'],
  'Badan Intelijen Negara': ['bin', 'BIN'],
  'Badan Pemeriksa Keuangan': ['bpk', 'BPK'],
  'Badan Pengawasan Keuangan dan Pembangunan': ['bpkp', 'BPKP'],
  'Badan Pusat Statistik': ['bps', 'BPS'],
  'Badan Siber dan Sandi Negara': ['bssn', 'BSSN'],
  'Kejaksaan Republik Indonesia': ['kejaksaan', 'Kejaksaan'],
  'Kementerian Agama': ['kemenag', 'Kemenag'],
  'Kementerian Hak Asasi Manusia': ['kemenham', 'KemenHAM'],
  'Kementerian Hukum': ['kemenkum', 'Kemenkum'],
  'Kementerian Imigrasi dan Pemasyarakatan': ['kemenimipas', 'Kemenimipas'],
  'Kementerian Kehutanan': ['kehutanan', 'Kemenhut'],
  'Kementerian Kelautan dan Perikanan': ['kkp', 'KKP'],
  'Kementerian Kependudukan Dan Pembangunan Keluarga/Badan Kependudukan Dan Keluarga Berencana Nasional': ['bkkbn', 'Kemendukbangga / BKKBN'],
  'Kementerian Kesehatan': ['kemkes', 'Kemenkes'],
  'Kementerian Keuangan': ['kemenkeu', 'Kemenkeu'],
  'Kementerian Koperasi': ['kop', 'Kemenkop'],
  'Kementerian Luar Negeri': ['kemlu', 'Kemlu'],
  'Kementerian Pendidikan Dasar dan Menengah': ['kemendikdasmen', 'Kemendikdasmen'],
  'Kementerian Pertanian': ['pertanian', 'Kementan'],
  'Kepolisian Negara': ['polri', 'Polri'],
  'Mahkamah Agung RI': ['mahkamahagung', 'MA']
};

const $ = id => document.getElementById(id);
const num = n => Number(n || 0).toLocaleString('id-ID');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const title = s => String(s || '').toLowerCase().replace(/(^|[\s/(])\p{L}/gu, c => c.toUpperCase());
const rupiah = n => 'Rp' + num(n);
function agencyLogo(name) {
  const identity = AGENCY_IDENTITIES[name];
  const initials = identity?.[1] || name.split(' ').map(x => x[0]).slice(0, 3).join('');
  return `<span class="agency-logo" aria-hidden="true"><span class="logo-fallback">${esc(initials.slice(0, 4))}</span>${identity ? `<img src="./assets/${identity[0]}.png" alt="" width="40" height="40" loading="lazy" decoding="async">` : ''}</span>`;
}
document.addEventListener('error', event => {
  if (event.target instanceof HTMLImageElement && event.target.closest('.agency-logo')) event.target.remove();
}, true);
const salary = r => {
  if (!r.gaji_min && !r.gaji_max) return 'Tidak dicantumkan';
  const low = r.gaji_min && r.gaji_min !== r.gaji_max ? rupiah(r.gaji_min) + ' - ' : '';
  return low + rupiah(r.gaji_max || r.gaji_min);
};
const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };

let bookmarks = new Set(read(STORAGE.saved, []));
let dataset = null, rows = [], filtered = [], agencies = [], activeRow = null, expanded = false, majorNames = [];
const state = { level: '', majors: [], query: '', agency: '', type: '', sort: 'quota', page: 1, size: 20, allMajors: false, saved: false };

/* ---------- Umum ---------- */
function toast(message) {
  const el = $('toast');
  el.textContent = message;
  el.hidden = false;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => { el.hidden = true; }, 3500);
}
function savePrefs(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { toast('Penyimpanan browser tidak tersedia.'); }
}
function setTheme(dark) {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  $('theme').textContent = dark ? 'Tema terang' : 'Tema gelap';
}
const storedTheme = read(STORAGE.theme, null);
setTheme(storedTheme ? storedTheme === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches);
$('theme').onclick = () => {
  const dark = document.documentElement.dataset.theme !== 'dark';
  setTheme(dark);
  savePrefs(STORAGE.theme, dark ? 'dark' : 'light');
};

/* ---------- Data ---------- */
const NUMERIC = ['jumlah', 'gaji_min', 'gaji_max', 'usia_min', 'usia_max', 'is_disabilitas', 'is_butuh_str'];
function decode(d) {
  const s = d.strings;
  return d.rows.map(a => Object.fromEntries(d.fields.map((k, i) => {
    if (k === 'pendidikan_list') return [k, a[i].map(p => ({ jenjang: s[p[0]], prodi: s[p[1]] }))];
    if (k === 'persyaratan') return [k, a[i].map(x => s[x])];
    return [k, NUMERIC.includes(k) ? a[i] : s[a[i]]];
  })));
}

function skeleton() {
  const item = '<div class="skeleton" aria-hidden="true"><i></i><div><i></i><i></i><i></i></div><div><i></i><i></i></div></div>';
  return item.repeat(5);
}

async function load() {
  $('error').hidden = true;
  $('rows').hidden = false;
  $('rows').setAttribute('aria-busy', 'true');
  $('rows').innerHTML = skeleton();
  try {
    const response = await fetch('./data.json');
    if (!response.ok) throw Error(response.status);
    const data = await response.json();
    if (!data.rows?.length || !Array.isArray(data.strings)) throw Error('Dataset kosong');
    dataset = data;
    rows = decode(data);
    const stamp = data.downloaded_at || data.source_updated_at;
    $('date').textContent = new Date(stamp).toLocaleString('id-ID', { timeZone: 'Asia/Jakarta', dateStyle: 'medium', timeStyle: 'short' }) + ' WIB';
    $('date').dateTime = stamp;

    const names = [...new Set(rows.map(r => r.instansi))].sort();
    $('agency').innerHTML = '<option value="">Semua instansi</option>' + names.map(x => `<option>${esc(x)}</option>`).join('');
    $('type').innerHTML = '<option value="">Semua jenis</option>' + [...new Set(rows.map(r => r.jenis_formasi))].sort().map(x => `<option value="${esc(x)}">${esc(title(x))}</option>`).join('');
    majorNames = [...new Set(rows.flatMap(r => r.pendidikan_list.map(p => p.prodi)))].sort();
    $('export').disabled = false;
    $('print').disabled = false;
    renderLevels();
    apply();
  } catch (e) {
    $('error').hidden = false;
    $('rows').innerHTML = '';
    $('rows').hidden = true;
    $('date').textContent = 'Data belum tersedia';
    $('range').textContent = 'Data belum dimuat';
    $('result-count').textContent = 'Data tidak tersedia';
    $('agency-count').textContent = 'Data tidak tersedia';
    $('export').disabled = true;
    $('print').disabled = true;
    console.error('Gagal memuat dataset', e);
  } finally {
    $('rows').setAttribute('aria-busy', 'false');
  }
}

/* ---------- Filter ---------- */
function matches(r, skipAgency = false) {
  if (state.level && !r.pendidikan_list.some(p => p.jenjang === state.level)) return false;
  if (!skipAgency && state.agency && r.instansi !== state.agency) return false;
  if (state.type && r.jenis_formasi !== state.type) return false;
  if (state.saved && !bookmarks.has(r.id)) return false;
  const q = state.query.trim().toLocaleLowerCase('id');
  if (q && !`${r.nama_jabatan} ${r.lokasi_formasi} ${r.jabatan_kode} ${r.instansi}`.toLocaleLowerCase('id').includes(q)) return false;
  if (state.majors.length) {
    const eligible = r.pendidikan_list.filter(p => !state.level || p.jenjang === state.level);
    const ok = eligible.some(p => state.majors.includes(p.prodi) || (state.allMajors && /SEMUA|SELURUH/.test(p.prodi)));
    if (!ok) return false;
  }
  return true;
}

const sorters = {
  name: (a, b) => a.nama_jabatan.localeCompare(b.nama_jabatan, 'id'),
  salary: (a, b) => (b.gaji_max || 0) - (a.gaji_max || 0),
  quota: (a, b) => (b.jumlah || 0) - (a.jumlah || 0)
};

function activeFilterCount() {
  return [state.level, state.majors.length, state.allMajors, state.agency, state.type].filter(Boolean).length;
}

function apply() {
  filtered = rows.filter(r => matches(r)).sort(sorters[state.sort] || sorters.quota);
  const pages = Math.ceil(filtered.length / state.size) || 1;
  state.page = Math.max(1, Math.min(state.page, pages));

  const map = new Map();
  for (const r of rows) {
    if (!matches(r, true)) continue;
    const a = map.get(r.instansi) || { name: r.instansi, count: 0, quota: 0 };
    a.count++;
    a.quota += r.jumlah || 0;
    map.set(r.instansi, a);
  }
  agencies = [...map.values()].sort((a, b) => b.quota - a.quota);

  $('total').textContent = num(filtered.length);
  $('quota').textContent = num(filtered.reduce((n, r) => n + (r.jumlah || 0), 0));
  $('agencies').textContent = num(new Set(filtered.map(r => r.instansi)).size);
  $('result-count').textContent = num(filtered.length) + ' formasi sesuai filter';
  $('saved-count').textContent = num(bookmarks.size);
  $('saved').setAttribute('aria-pressed', String(state.saved));
  const count = activeFilterCount();
  $('filter-count').textContent = count;
  $('filter-count').hidden = !count;
  renderChips();
  renderRows();
  renderAgencies();
  syncURL();
}
function refresh() { state.page = 1; apply(); }

/* ---------- Tampilan ---------- */
function renderLevels() {
  const counts = new Map();
  rows.forEach(r => new Set(r.pendidikan_list.map(p => p.jenjang)).forEach(l => counts.set(l, (counts.get(l) || 0) + 1)));
  const items = [['', rows.length], ...LEVEL_ORDER.filter(x => counts.has(x)).map(x => [x, counts.get(x)])];
  $('levels').innerHTML = items.map(([l, n]) =>
    `<button type="button" data-level="${esc(l)}" aria-pressed="${state.level === l}">${esc(l || 'Semua')} <small>${num(n)}</small></button>`).join('');
}

function renderAgencies() {
  const total = agencies.reduce((n, a) => n + a.quota, 0);
  const max = agencies[0]?.quota || 1;
  $('agency-count').textContent = num(agencies.length) + ' instansi';
  const list = expanded ? agencies : agencies.slice(0, COLLAPSED_AGENCIES);
  $('agency-list').innerHTML = list.length ? list.map((a, i) => `
    <button class="agency-row" type="button" data-agency="${esc(a.name)}" aria-pressed="${state.agency === a.name}">
      <span class="agency-name">${agencyLogo(a.name)}<span class="agency-label">${esc(a.name)}</span></span>
      <span class="bar" aria-hidden="true"><i style="width:${(a.quota / max * 100).toFixed(1)}%"></i></span>
      <span class="num n1">${num(a.count)}</span>
      <span class="num n2">${num(a.quota)}<small>${(total ? a.quota / total * 100 : 0).toLocaleString('id-ID', { maximumFractionDigits: 1 })}%</small></span>
    </button>`).join('') : '<div class="state"><h3>Belum ada instansi yang cocok</h3><p>Ubah atau reset filter untuk melihat distribusi instansi.</p></div>';
  $('more').hidden = agencies.length <= COLLAPSED_AGENCIES;
  $('more').textContent = expanded ? 'Tampilkan lebih sedikit' : `Tampilkan semua ${num(agencies.length)} instansi`;
}

const BOOKMARK_ICON = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v17l-6-4-6 4z"/></svg>';

function jobCard(r, all) {
  const matched = p => state.majors.includes(p.prodi);
  const education = [...r.pendidikan_list].sort((a, b) => Number(matched(b)) - Number(matched(a)));
  const shown = all ? education : education.slice(0, 3);
  const saved = bookmarks.has(r.id);
  const tags = shown.length
    ? shown.map(p => `<span class="tag${matched(p) ? ' selected' : ''}">${esc(p.jenjang)} ${esc(title(p.prodi))}</span>`).join('')
    : '<span class="tag more">Pendidikan tidak dicantumkan</span>';
  const more = !all && education.length > 3 ? `<span class="tag more">+${education.length - 3} kualifikasi lain</span>` : '';
  return `<article class="job">
    <div class="job-quota"><strong>${num(r.jumlah)}</strong><span>kuota</span></div>
    <div class="job-main">
      <div class="job-heading">${agencyLogo(r.instansi)}<div class="job-heading-text"><p class="job-agency">${esc(r.instansi)}</p><h3><button type="button" class="job-title" data-id="${esc(r.id)}">${esc(r.nama_jabatan)}</button></h3></div></div>
      <p class="job-place">${esc(r.lokasi_formasi || 'Penempatan tidak dicantumkan')}</p>
      <div class="tags" aria-label="Kualifikasi pendidikan"><span class="tag kind">${esc(title(r.jenis_formasi))}</span>${tags}${more}</div>
    </div>
    <div class="job-side">
      <div class="job-pay"><span>Estimasi penghasilan</span><strong>${esc(salary(r))}</strong></div>
      <div class="job-actions">
        <button type="button" class="btn btn-outline btn-sm" data-id="${esc(r.id)}" aria-label="Lihat detail ${esc(r.nama_jabatan)}">Lihat detail</button>
        <button type="button" class="btn btn-outline btn-sm save" data-save="${esc(r.id)}" aria-pressed="${saved}" aria-label="${saved ? 'Hapus dari tersimpan' : 'Simpan'}: ${esc(r.nama_jabatan)}">${BOOKMARK_ICON}</button>
      </div>
    </div>
  </article>`;
}

function renderRows(all = false) {
  const start = all ? 0 : (state.page - 1) * state.size;
  const end = all ? filtered.length : start + state.size;
  const visible = filtered.slice(start, end);
  const list = $('rows');
  if (visible.length) {
    list.className = 'job-list';
    list.innerHTML = visible.map(r => jobCard(r, all)).join('');
  } else {
    list.className = '';
    list.innerHTML = `<div class="state"><h3>${state.saved ? 'Belum ada formasi tersimpan yang sesuai' : 'Belum ada formasi yang cocok'}</h3><p>${state.saved ? 'Simpan formasi dari daftar atau halaman detail, atau ubah filter untuk melihat pilihan tersimpan lain.' : 'Coba kata kunci yang lebih umum, ganti jurusan, atau hapus beberapa filter.'}</p><button type="button" class="btn btn-primary" data-reset-results>Reset pencarian</button></div>`;
  }
  const pages = Math.ceil(filtered.length / state.size) || 1;
  $('page').textContent = state.page + ' / ' + num(pages);
  $('range').textContent = filtered.length ? `${num(start + 1)} sampai ${num(Math.min(end, filtered.length))} dari ${num(filtered.length)} formasi` : '0 formasi';
  $('prev').disabled = state.page <= 1;
  $('next').disabled = state.page >= pages;
}

function renderChips() {
  $('selected-majors').innerHTML = state.majors.map((m, i) => `<button type="button" data-major-remove="${i}" aria-label="Hapus jurusan ${esc(m)}">${esc(title(m))}</button>`).join('');
  const active = [
    ['level', state.level], ['agency', state.agency], ['type', title(state.type)], ['query', state.query],
    ['allMajors', state.allMajors ? 'Semua jurusan' : ''], ['saved', state.saved ? 'Hanya tersimpan' : '']
  ].filter(([, v]) => v);
  $('active').innerHTML = active.map(([k, v]) => `<button type="button" data-remove="${k}" aria-label="Hapus filter ${esc(v)}">${esc(v)}</button>`).join('');
}

/* ---------- Jurusan ---------- */
function majorOptions() {
  const q = $('major').value.trim().toLocaleUpperCase('id');
  const allowed = state.level
    ? new Set(rows.filter(r => r.pendidikan_list.some(p => p.jenjang === state.level)).flatMap(r => r.pendidikan_list.filter(p => p.jenjang === state.level).map(p => p.prodi)))
    : null;
  const list = majorNames.filter(n => (!allowed || allowed.has(n)) && n.includes(q) && !state.majors.includes(n)).slice(0, 50);
  $('major-options').innerHTML = list.length ? list.map(n => `<button type="button" data-major="${esc(n)}">${esc(title(n))}</button>`).join('') : '<p>Tidak ada jurusan yang cocok.</p>';
  $('major-options').hidden = false;
  $('major').setAttribute('aria-expanded', 'true');
}
function closeMajors() {
  $('major-options').hidden = true;
  $('major').setAttribute('aria-expanded', 'false');
}

/* ---------- Interaksi ---------- */
$('levels').onclick = e => {
  const b = e.target.closest('[data-level]');
  if (!b) return;
  state.level = b.dataset.level;
  renderLevels();
  closeMajors();
  refresh();
};
$('agency-list').onclick = e => {
  const b = e.target.closest('[data-agency]');
  if (!b) return;
  state.agency = state.agency === b.dataset.agency ? '' : b.dataset.agency;
  $('agency').value = state.agency;
  refresh();
  $('explore').scrollIntoView();
};
$('more').onclick = () => { expanded = !expanded; renderAgencies(); };
$('query').oninput = () => {
  state.query = $('query').value;
  clearTimeout(window.searchTimer);
  window.searchTimer = setTimeout(refresh, 160);
};
['agency', 'type', 'sort'].forEach(k => { $(k).onchange = () => { state[k] = $(k).value; refresh(); }; });
$('size').onchange = () => { state.size = Number($('size').value); refresh(); };
$('all-majors').onchange = () => { state.allMajors = $('all-majors').checked; refresh(); };
$('saved').onclick = () => { state.saved = !state.saved; refresh(); };
$('reset').onclick = () => {
  Object.assign(state, { level: '', majors: [], query: '', agency: '', type: '', sort: 'quota', page: 1, allMajors: false, saved: false });
  for (const k of ['major', 'query', 'agency', 'type']) $(k).value = '';
  $('sort').value = 'quota';
  $('all-majors').checked = false;
  closeMajors();
  renderLevels();
  apply();
};
$('major').onfocus = majorOptions;
$('major').oninput = majorOptions;
$('major').onkeydown = e => {
  if (e.key === 'Escape') closeMajors();
  if (e.key === 'ArrowDown') { e.preventDefault(); $('major-options').querySelector('button')?.focus(); }
};
$('major-options').onkeydown = e => {
  const items = [...$('major-options').querySelectorAll('button')];
  const i = items.indexOf(document.activeElement);
  if (e.key === 'ArrowDown') { e.preventDefault(); items[Math.min(i + 1, items.length - 1)]?.focus(); }
  if (e.key === 'ArrowUp') { e.preventDefault(); i <= 0 ? $('major').focus() : items[i - 1].focus(); }
  if (e.key === 'Escape') { closeMajors(); $('major').focus(); }
};
$('major-options').onclick = e => {
  const b = e.target.closest('[data-major]');
  if (!b) return;
  state.majors.push(b.dataset.major);
  $('major').value = '';
  closeMajors();
  refresh();
  $('major').focus();
};
$('selected-majors').onclick = e => {
  const b = e.target.closest('[data-major-remove]');
  if (!b) return;
  state.majors.splice(Number(b.dataset.majorRemove), 1);
  refresh();
};
$('active').onclick = e => {
  const b = e.target.closest('[data-remove]');
  if (!b) return;
  const k = b.dataset.remove;
  state[k] = ['saved', 'allMajors'].includes(k) ? false : '';
  if (k === 'allMajors') $('all-majors').checked = false;
  else if ($(k)) $(k).value = '';
  if (k === 'level') renderLevels();
  refresh();
};
document.addEventListener('click', e => { if (!e.target.closest('.major-field')) closeMajors(); });
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); $('query').focus(); }
  if (e.key === 'Escape') closeMajors();
});
for (const [k, d] of [['prev', -1], ['next', 1]]) {
  $(k).onclick = () => {
    state.page += d;
    renderRows();
    syncURL();
    $('explore').scrollIntoView({ block: 'start' });
  };
}

/* ---------- Simpan formasi ---------- */
function toggleSave(id) {
  bookmarks.has(id) ? bookmarks.delete(id) : bookmarks.add(id);
  savePrefs(STORAGE.saved, [...bookmarks]);
  const nowSaved = bookmarks.has(id);
  $('saved-count').textContent = num(bookmarks.size);
  if (state.saved) apply();
  else document.querySelectorAll(`[data-save="${CSS.escape(id)}"]`).forEach(b => {
    b.setAttribute('aria-pressed', String(nowSaved));
    b.setAttribute('aria-label', (nowSaved ? 'Hapus dari tersimpan' : 'Simpan') + ': ' + (rows.find(r => r.id === id)?.nama_jabatan || ''));
  });
  if (activeRow?.id === id) $('bookmark').textContent = nowSaved ? 'Hapus dari tersimpan' : 'Simpan formasi';
  toast(nowSaved ? 'Formasi disimpan di browser ini.' : 'Formasi dihapus dari tersimpan.');
}

/* ---------- Detail ---------- */
function details(r) {
  activeRow = r;
  $('detail-kind').textContent = 'Detail formasi, ' + title(r.jenis_formasi);
  $('detail-title').textContent = r.nama_jabatan;
  $('detail-sub').innerHTML = `<span class="detail-agency">${agencyLogo(r.instansi)}<span>${esc(r.instansi)}<small>Kode formasi: ${esc(r.jabatan_kode)}</small></span></span>`;
  const flags = [r.is_disabilitas ? 'Untuk penyandang disabilitas' : '', r.is_butuh_str ? 'Membutuhkan STR' : ''].filter(Boolean);
  $('detail-content').innerHTML = `
    <dl class="facts">
      <div class="wide"><dt>Lokasi penempatan</dt><dd>${esc(r.lokasi_formasi || 'Tidak dicantumkan')}</dd></div>
      <div><dt>Kuota</dt><dd>${num(r.jumlah)} orang</dd></div>
      <div><dt>Estimasi penghasilan</dt><dd>${esc(salary(r))}</dd></div>
      <div><dt>Usia</dt><dd>${r.usia_min && r.usia_max ? esc(r.usia_min) + ' sampai ' + esc(r.usia_max) + ' tahun' : 'Tidak dicantumkan'}</dd></div>
      <div><dt>Keterangan</dt><dd>${flags.length ? esc(flags.join(', ')) : 'Tidak ada'}</dd></div>
    </dl>
    <section><h3>Kualifikasi pendidikan (${num(r.pendidikan_list.length)})</h3><div class="tags">${r.pendidikan_list.map(p => `<span class="tag">${esc(p.jenjang)} ${esc(title(p.prodi))}</span>`).join('') || 'Tidak dicantumkan'}</div></section>
    <section><h3>Uraian pekerjaan</h3><p>${esc(r.jobdesc || 'Tidak dicantumkan')}</p></section>
    <section><h3>Persyaratan dalam data tersimpan</h3>${r.persyaratan.length ? '<ul>' + r.persyaratan.map(p => '<li>' + esc(p) + '</li>').join('') + '</ul>' : '<p>Tidak dicantumkan. Baca pengumuman instansi.</p>'}</section>
    <p class="notice">Informasi ini berasal dari salinan tersimpan. Periksa seluruh syarat dan status pendaftaran di SSCASN BKN atau pengumuman resmi instansi.</p>`;
  $('bookmark').hidden = false;
  $('copy').hidden = false;
  $('bookmark').textContent = bookmarks.has(r.id) ? 'Hapus dari tersimpan' : 'Simpan formasi';
  $('detail').showModal();
}

$('rows').onclick = e => {
  const reset = e.target.closest('[data-reset-results]');
  if (reset) { $('reset').click(); return; }
  const save = e.target.closest('[data-save]');
  if (save) { toggleSave(save.dataset.save); return; }
  const b = e.target.closest('[data-id]');
  if (b) { const r = rows.find(x => x.id === b.dataset.id); if (r) details(r); }
};
$('close').onclick = () => $('detail').close();
$('detail').onclick = e => {
  if (e.target !== $('detail')) return;
  const box = $('detail').getBoundingClientRect();
  if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) $('detail').close();
};
$('bookmark').onclick = () => { if (activeRow) toggleSave(activeRow.id); };
$('copy').onclick = async () => {
  if (!activeRow) return;
  const r = activeRow;
  const text = [r.nama_jabatan, r.instansi, 'Lokasi: ' + r.lokasi_formasi, 'Kuota: ' + r.jumlah, 'Penghasilan: ' + salary(r),
    'Pendidikan: ' + r.pendidikan_list.map(p => p.jenjang + ' ' + title(p.prodi)).join('; '), 'Verifikasi di ' + SSCASN_URL].join('\n');
  try { await navigator.clipboard.writeText(text); toast('Ringkasan berhasil disalin.'); }
  catch { toast('Browser tidak mengizinkan penyalinan.'); }
};

$('source').onclick = () => {
  activeRow = null;
  $('detail-kind').textContent = 'Tentang data';
  $('detail-title').textContent = 'Data formasi di CASN Info';
  $('detail-sub').textContent = 'Portal informasi independen, bukan situs resmi BKN.';
  const copyTime = dataset ? new Date(dataset.downloaded_at).toLocaleString('id-ID', { timeZone: 'Asia/Jakarta', dateStyle: 'long', timeStyle: 'short' }) + ' WIB' : 'Data belum dimuat.';
  const missing = dataset ? Math.max(0, (dataset.expected_total || 0) - rows.length) : 0;
  $('detail-content').innerHTML = `
    <section><h3>Status data</h3><p>Data berupa salinan tersimpan dan belum diverifikasi langsung ke BKN. Jadwal seleksi, status pendaftaran, dan syarat lengkap hanya berlaku sesuai informasi di <a href="${SSCASN_URL}" target="_blank" rel="noopener">SSCASN BKN</a> dan pengumuman instansi.</p></section>
    <section><h3>Waktu salinan</h3><p>${esc(copyTime)}</p></section>
    <section><h3>Cakupan</h3><p>${num(rows.length)} formasi yang memiliki kualifikasi pendidikan.${dataset ? ' ' + num(missing) + ' formasi dari jumlah sumber belum tercakup.' : ''} Jumlah per jenjang dapat tumpang tindih karena satu formasi bisa menerima beberapa jenjang pendidikan.</p></section>
    <section><h3>Pembaruan</h3><p>Halaman ini menampilkan salinan tersimpan, bukan data langsung, dan tidak menyatakan pendaftaran sedang dibuka.</p></section>
    <section><h3>Privasi</h3><p>Formasi tersimpan dan pilihan tema hanya disimpan di browser perangkat ini. Situs tidak meminta NIK, kata sandi SSCASN, atau dokumen pribadi.</p></section>`;
  $('bookmark').hidden = true;
  $('copy').hidden = true;
  $('detail').showModal();
};

/* ---------- Ekspor dan cetak ---------- */
function csvCell(v) {
  let s = String(v ?? '');
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return '"' + s.replace(/"/g, '""') + '"';
}
$('export').onclick = () => {
  if (!filtered.length) { toast('Tidak ada formasi untuk diekspor.'); return; }
  const head = ['Jabatan', 'Instansi', 'Kode', 'Jenis formasi', 'Pendidikan', 'Lokasi', 'Kuota', 'Penghasilan minimum', 'Penghasilan maksimum', 'Verifikasi di', 'Waktu data'];
  const body = filtered.map(r => [r.nama_jabatan, r.instansi, r.jabatan_kode, r.jenis_formasi, r.pendidikan_list.map(p => p.jenjang + ' ' + p.prodi).join('; '), r.lokasi_formasi, r.jumlah, r.gaji_min, r.gaji_max, SSCASN_URL, dataset.downloaded_at || dataset.source_updated_at]);
  const csv = '\ufeff' + [head, ...body].map(r => r.map(csvCell).join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'CASN-Info-Formasi.csv';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast(num(filtered.length) + ' formasi diekspor.');
};
$('print').onclick = () => {
  if (!filtered.length) { toast('Tidak ada formasi untuk dicetak.'); return; }
  if (filtered.length > 1000) { toast('Persempit filter hingga maksimal 1.000 formasi untuk mencetak.'); return; }
  renderRows(true);
  window.print();
  renderRows();
};
$('retry').onclick = load;

/* ---------- URL ---------- */
function syncURL() {
  const p = new URLSearchParams();
  for (const k of ['level', 'agency', 'type', 'query']) if (state[k]) p.set(k, state[k]);
  state.majors.forEach(m => p.append('major', m));
  if (state.allMajors) p.set('all', '1');
  if (state.saved) p.set('saved', '1');
  if (state.sort !== 'quota') p.set('sort', state.sort);
  if (state.page > 1) p.set('page', state.page);
  const qs = p.toString();
  history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '') + location.hash);
}
function restoreURL() {
  const p = new URLSearchParams(location.search);
  for (const k of ['level', 'agency', 'type', 'query']) state[k] = p.get(k) || '';
  state.majors = p.getAll('major');
  state.allMajors = p.get('all') === '1';
  state.saved = p.get('saved') === '1';
  state.sort = ['quota', 'salary', 'name'].includes(p.get('sort')) ? p.get('sort') : 'quota';
  state.page = Math.max(1, parseInt(p.get('page'), 10) || 1);
  $('query').value = state.query;
  $('all-majors').checked = state.allMajors;
  $('sort').value = state.sort;
}

/* ---------- Filter pada ponsel ---------- */
const narrowLayout = window.matchMedia('(max-width: 860px)');
function arrangeFilters() { $('filter-disclosure').open = !narrowLayout.matches; }
arrangeFilters();
narrowLayout.addEventListener('change', arrangeFilters);

restoreURL();
load().then(() => { $('agency').value = state.agency; $('type').value = state.type; });
