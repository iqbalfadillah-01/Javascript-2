// Nilai & Statistik Mahasiswa

function hitungNilaiAkhir(tugas, uts, uas) {
  return (tugas * 0.3) + (uts * 0.3) + (uas * 0.4);
}

function tentukanGrade(nilai) {
  if (nilai >= 85) return 'A';
  if (nilai >= 70) return 'B';
  if (nilai >= 55) return 'C';
  if (nilai >= 40) return 'D';
  return 'E';
}

function tentukanKelulusan(nilai) {
  return nilai >= 55 ? 'Lulus' : 'Tidak Lulus';
}

function buatRekap(daftar) {
  return daftar.map((mhs) => {
    const nilaiAkhir = hitungNilaiAkhir(mhs.tugas, mhs.uts, mhs.uas);
    return {
      ...mhs,
      nilaiAkhir: nilaiAkhir,
      grade: tentukanGrade(nilaiAkhir),
      lulus: tentukanKelulusan(nilaiAkhir)
    };
  });
}

function hitungRataRata(rekap) {
  if (rekap.length === 0) return 0;
  const total = rekap.reduce((sum, mhs) => sum + mhs.nilaiAkhir, 0);
  return total / rekap.length;
}

function cariTertinggi(rekap) {
  if (rekap.length === 0) return null;
  return rekap.reduce((max, mhs) => mhs.nilaiAkhir > max.nilaiAkhir ? mhs : max);
}

function hitungDistribusiGrade(rekap) {
  const distribusi = { A: 0, B: 0, C: 0, D: 0, E: 0 };
  rekap.forEach((mhs) => {
    distribusi[mhs.grade]++;
  });
  return distribusi;
}

function cariMahasiswa(rekap, kataKunci) {
  const kunci = kataKunci.toLowerCase().trim();
  if (!kunci) return rekap;
  return rekap.filter((mhs) =>
    mhs.nama.toLowerCase().includes(kunci) ||
    mhs.nim.toLowerCase().includes(kunci)
  );
}

function hitungJumlahLulus(rekap) {
  return rekap.filter((mhs) => mhs.lulus === 'Lulus').length;
}

function validasiMahasiswa(mahasiswa) {
  const nilaiValid = (nilai) => typeof nilai === 'number' && nilai >= 0 && nilai <= 100;
  return mahasiswa.nama && mahasiswa.nim &&
    nilaiValid(mahasiswa.tugas) &&
    nilaiValid(mahasiswa.uts) &&
    nilaiValid(mahasiswa.uas);
}