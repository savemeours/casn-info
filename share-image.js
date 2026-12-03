/* Gambar PNG lokal: seluruh detail dibungkus dan dipaginasi tanpa dipotong. */
let imageShareFiles = [];
let imageShareURLs = [];
let imageShareGeneration = 0;
function releaseShareImages() {
  imageShareURLs.forEach((url) => URL.revokeObjectURL(url));
  imageShareURLs = [];
  imageShareFiles = [];
}
async function renderFormasiImages(row, link) {
  await document.fonts.ready;
  const canvas = document.createElement('canvas');
  canvas.width = 1080; canvas.height = 1600;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas unavailable');
  const font = '"Plus Jakarta Sans", system-ui, sans-serif';
  let logo = null;
  const identity = AGENCY_IDENTITIES[row.instansi];
  if (identity) {
    const img = new Image(); img.src = 'assets/' + identity[0] + '.png';
    try { await Promise.race([img.decode(), new Promise((_, reject) => setTimeout(() => reject(new Error('Logo timeout')), 3000))]); logo = img; } catch { /* Nama instansi tetap dicetak. */ }
  }
  const wrap = (text, size, weight = 500) => {
    ctx.font = `${weight} ${size}px ${font}`;
    const lines = [];
    for (const paragraph of String(text || 'Tidak dicantumkan').split(/\r?\n/)) {
      let line = '';
      for (const word of paragraph.split(/\s+/)) {
        if (ctx.measureText((line ? line + ' ' : '') + word).width <= 936) { line += (line ? ' ' : '') + word; continue; }
        if (line) lines.push(line);
        line = '';
        for (const char of word) {
          if (ctx.measureText(line + char).width > 936) { lines.push(line); line = ''; }
          line += char;
        }
      }
      lines.push(line);
    }
    return lines;
  };
  const blocks = [];
  const add = (label, value) => {
    blocks.push({ text: label.toUpperCase(), size: 20, weight: 700, color: '#3457d5', gap: 24, height: 32 });
    for (const line of wrap(value, 26)) blocks.push({ text: line, size: 26, weight: 500, color: '#17233d', gap: 0, height: 42 });
  };
  add('Instansi', row.instansi);
  add('Kode formasi • Jenis', `${row.jabatan_kode || 'Tidak dicantumkan'} • ${title(row.jenis_formasi)}`);
  add('Lokasi penempatan', row.lokasi_formasi);
  add('Kuota • Estimasi penghasilan / bulan', `${num(row.jumlah)} orang • ${salary(row)}`);
  add('Rentang usia', row.usia_min && row.usia_max ? `${row.usia_min}–${row.usia_max} tahun` : 'Tidak dicantumkan');
  add('Keterangan', [row.is_disabilitas ? 'Untuk penyandang disabilitas' : '', row.is_butuh_str ? 'Membutuhkan STR' : ''].filter(Boolean).join('; ') || 'Tidak ada keterangan tambahan');
  add('Kualifikasi pendidikan', row.pendidikan_list.map((p, i) => `${i + 1}. ${p.jenjang} ${title(p.prodi)}`).join('\n'));
  add('Uraian pekerjaan', row.jobdesc);
  add('Persyaratan dalam data tersimpan', row.persyaratan.map((p, i) => `${i + 1}. ${p}`).join('\n') || 'Tidak dicantumkan. Baca pengumuman instansi.');
  add('Tautan detail', link);
  add('Salinan data', dataset?.downloaded_at ? new Date(dataset.downloaded_at).toLocaleString('id-ID', {timeZone:'Asia/Jakarta'}) + ' WIB' : 'Tidak dicantumkan');
  const heading = wrap(row.nama_jabatan, 38, 800);
  const start = 150 + heading.length * 53;
  const pages = [[]]; let y = start;
  blocks.forEach((block, index) => {
    const next = blocks[index + 1];
    const required = block.gap + block.height + (block.gap && next ? next.height : 0);
    if (y + required > 1380 && pages.at(-1).length) { pages.push([]); y = start; }
    pages.at(-1).push(block); y += block.gap + block.height;
  });
  const files = [];
  for (let i = 0; i < pages.length; i++) {
    ctx.fillStyle = '#f5f6fa'; ctx.fillRect(0, 0, 1080, 1600);
    ctx.fillStyle = '#3457d5'; ctx.fillRect(0, 0, 1080, 12);
    ctx.fillStyle = '#3457d5'; ctx.font = `800 26px ${font}`; ctx.fillText('CASN Info', 72, 76);
    ctx.fillStyle = '#5e6a80'; ctx.font = `500 19px ${font}`; ctx.fillText('DETAIL FORMASI', 72, 111);
    if (logo) {
      const scale = Math.min(72 / logo.naturalWidth, 72 / logo.naturalHeight);
      const w = logo.naturalWidth * scale, h = logo.naturalHeight * scale;
      ctx.drawImage(logo, 936 + (72 - w) / 2, 45 + (72 - h) / 2, w, h);
    }
    ctx.fillStyle = '#17233d'; ctx.font = `800 38px ${font}`;
    heading.forEach((line, n) => ctx.fillText(line, 72, 166 + n * 53));
    y = start;
    for (const block of pages[i]) {
      y += block.gap; ctx.fillStyle = block.color; ctx.font = `${block.weight} ${block.size}px ${font}`;
      ctx.fillText(block.text, 72, y + block.height - 10); y += block.height;
    }
    ctx.fillStyle = '#dce2ef'; ctx.fillRect(72, 1420, 936, 2);
    ctx.fillStyle = '#5e6a80'; ctx.font = `500 20px ${font}`;
    ctx.fillText('Portal independen • Data salinan, bukan status pendaftaran.', 72, 1465);
    ctx.fillText('Verifikasi syarat dan pengumuman di sscasn.bkn.go.id.', 72, 1500);
    ctx.font = `700 20px ${font}`; ctx.fillText(`Halaman ${i + 1} / ${pages.length}`, 72, 1550);
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
    if (!blob) throw new Error('PNG unavailable');
    const slug = row.nama_jabatan.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 70);
    files.push(new File([blob], `CASN-${slug}-${i + 1}.png`, {type:'image/png'}));
  }
  return files;
}
async function openFormasiImageShare(row, link) {
  const generation = ++imageShareGeneration;
  releaseShareImages();
  const preview = $('image-share-preview'); const send = $('image-share-send');
  preview.textContent = 'Menyiapkan gambar detail formasi…'; send.disabled = true;
  $('image-share-dialog').showModal();
  try {
    const files = await renderFormasiImages(row, link);
    if (generation !== imageShareGeneration) return;
    imageShareFiles = files;
    preview.replaceChildren();
    const info = document.createElement('p');
    info.textContent = `${files.length} gambar PNG. Semua kualifikasi dan persyaratan dalam data disertakan. Unduh gambar jika browser tidak mendukung berbagi foto.`;
    preview.append(info);
    files.forEach((file, index) => {
      const url = URL.createObjectURL(file); imageShareURLs.push(url);
      const img = document.createElement('img'); img.src = url; img.alt = `Detail ${row.nama_jabatan}, halaman ${index + 1} dari ${files.length}`;
      img.style.cssText = 'width:100%;height:auto;border:1px solid var(--line);border-radius:10px';
      const download = document.createElement('a'); download.href = url; download.download = file.name; download.className = 'btn btn-outline'; download.textContent = `Unduh gambar ${index + 1}`;
      preview.append(img, download);
    });
    send.disabled = !(navigator.share && navigator.canShare?.({files}));
    send.textContent = send.disabled ? 'Gunakan Unduh gambar' : 'Bagikan gambar';
  } catch {
    if (generation === imageShareGeneration) preview.textContent = 'Gambar belum berhasil dibuat. Tutup pratinjau dan coba kembali.';
  }
}
$('image-share-close').onclick = () => $('image-share-dialog').close();
$('image-share-dialog').addEventListener('close', () => { imageShareGeneration++; releaseShareImages(); });
$('image-share-send').onclick = async () => {
  if (!imageShareFiles.length) return;
  try { await navigator.share({ files: imageShareFiles }); }
  catch (error) { if (error.name !== 'AbortError') toast('Gambar belum dapat dibagikan. Gunakan tombol Unduh gambar.'); }
};
