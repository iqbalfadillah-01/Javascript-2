let semuaMahasiswa = [];

async function muatData() {
  try {
    const data = await ambilMahasiswa();
    semuaMahasiswa = buatRekap(data);
    tampilkanTabel(semuaMahasiswa);
    tampilkanStatistik(semuaMahasiswa);
  } catch (err) {
    tampilkanPesan(`Gagal memuat data: ${err.message}`, 'error');
  }
}

function tampilkanTabel(rekap) {
  const tbody = document.querySelector('#tabel-body');
  if (rekap.length === 0) {
    tbody.innerHTML = '<tr><td colspan="9">Tidak ada data</td></tr>';
    return;
  }
  tbody.innerHTML = rekap.map((mhs) => `
    <tr>
      <td>${mhs.nim}</td>
      <td>${mhs.nama}</td>
      <td>${mhs.tugas}</td>
      <td>${mhs.uts}</td>
      <td>${mhs.uas}</td>
      <td>${mhs.nilaiAkhir.toFixed(1)}</td>
      <td>${mhs.grade}</td>
      <td>${mhs.lulus}</td>
      <td><button class="btn-hapus" data-nim="${mhs.nim}">Hapus</button></td>
    </tr>
  `).join('');
}

function tampilkanStatistik(rekap) {
  document.querySelector('#stat-jumlah').textContent = rekap.length;
  document.querySelector('#stat-rata').textContent = hitungRataRata(rekap).toFixed(1);

  const tertinggi = cariTertinggi(rekap);
  document.querySelector('#stat-tertinggi').textContent = tertinggi
    ? `${tertinggi.nama} (${tertinggi.nilaiAkhir.toFixed(1)})`
    : '-';

  document.querySelector('#stat-lulus').textContent = hitungJumlahLulus(rekap);

  const d = hitungDistribusiGrade(rekap);
  document.querySelector('#stat-distribusi').textContent =
    `A: ${d.A} | B: ${d.B} | C: ${d.C} | D: ${d.D} | E: ${d.E}`;
}

function tampilkanPesan(teks, jenis = 'sukses') {
  const pesanEl = document.querySelector('#pesan');
  pesanEl.textContent = teks;
  pesanEl.className = jenis;
  setTimeout(() => { pesanEl.textContent = ''; pesanEl.className = ''; }, 3000);
}

const form = document.querySelector('#form-mahasiswa');
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  try {
    const mahasiswaBaru = {
      nim: form.elements.nim.value.trim(),
      nama: form.elements.nama.value.trim(),
      tugas: Number(form.elements.tugas.value),
      uts: Number(form.elements.uts.value),
      uas: Number(form.elements.uas.value)
    };
    const teks = await tambahMahasiswa(mahasiswaBaru);
    tampilkanPesan(teks, 'sukses');
    form.reset();
    await muatData();
  } catch (err) {
    tampilkanPesan(`Gagal menyimpan: ${err.message}`, 'error');
  }
});

const inputCari = document.querySelector('#cari');
inputCari.addEventListener('input', () => {
  const hasil = cariMahasiswa(semuaMahasiswa, inputCari.value);
  tampilkanTabel(hasil);
});

const tbody = document.querySelector('#tabel-body');
tbody.addEventListener('click', async (event) => {
  const tombol = event.target.closest('.btn-hapus');
  if (!tombol) return;
  const nim = tombol.dataset.nim;
  if (!confirm(`Hapus mahasiswa ${nim}?`)) return;
  try {
    const teks = await hapusMahasiswa(nim);
    tampilkanPesan(teks, 'sukses');
    await muatData();
  } catch (err) {
    tampilkanPesan(`Gagal menghapus: ${err.message}`, 'error');
  }
});

muatData();