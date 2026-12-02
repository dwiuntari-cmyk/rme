const form = document.getElementById('rmeForm');
const tanggalLahir = document.getElementById('tanggalLahir');
const umur = document.getElementById('umur');
const tanggalKunjungan = document.getElementById('tanggalKunjungan');
const status = document.getElementById('status');
const resetButton = document.getElementById('resetButton');

// Menghasilkan datetime-local berdasarkan zona waktu perangkat pengguna.
function waktuLokalUntukInput(date = new Date()) {
  const offsetMs = date.getTimezoneOffset() * 60_000;
  return new Date(date.getTime() - offsetMs).toISOString().slice(0, 16);
}

tanggalLahir.max = new Date().toISOString().slice(0, 10);
tanggalKunjungan.value = waktuLokalUntukInput();

function hitungUmur() {
  if (!tanggalLahir.value) {
    umur.value = '';
    return;
  }

  const [tahunLahir, bulanLahir, hariLahir] = tanggalLahir.value.split('-').map(Number);
  const sekarang = new Date();
  const lahir = new Date(tahunLahir, bulanLahir - 1, hariLahir);

  if (
    Number.isNaN(lahir.getTime()) ||
    lahir.getFullYear() !== tahunLahir ||
    lahir.getMonth() !== bulanLahir - 1 ||
    lahir.getDate() !== hariLahir ||
    lahir > sekarang
  ) {
    umur.value = '';
    return;
  }

  let tahun = sekarang.getFullYear() - tahunLahir;
  let bulan = sekarang.getMonth() - (bulanLahir - 1);
  const hari = sekarang.getDate() - hariLahir;

  if (hari < 0) bulan -= 1;
  if (bulan < 0) {
    tahun -= 1;
    bulan += 12;
  }

  if (tahun === 0 && bulan === 0) {
    const awalHariIni = new Date(sekarang.getFullYear(), sekarang.getMonth(), sekarang.getDate());
    const awalLahir = new Date(tahunLahir, bulanLahir - 1, hariLahir);
    const jumlahHari = Math.floor((awalHariIni - awalLahir) / 86_400_000);
    umur.value = `${jumlahHari} hari`;
  } else if (tahun === 0) {
    umur.value = `${bulan} bulan`;
  } else if (bulan === 0) {
    umur.value = `${tahun} tahun`;
  } else {
    umur.value = `${tahun} tahun ${bulan} bulan`;
  }
}

tanggalLahir.addEventListener('input', hitungUmur);
tanggalLahir.addEventListener('change', hitungUmur);

form.addEventListener('submit', (event) => {
  event.preventDefault();
  status.textContent = '';

  if (!form.reportValidity()) {
    status.textContent = 'Periksa kembali kolom wajib dan format data.';
    status.dataset.state = 'error';
    return;
  }

  const dataPasien = Object.fromEntries(new FormData(form).entries());
  // Demo saja: data ditampilkan di console dan tidak disimpan/dikirim.
  console.info('Data formulir RME (demo):', dataPasien);
  status.textContent = 'Formulir valid. Demo ini tidak menyimpan data.';
  status.dataset.state = 'success';
});

resetButton.addEventListener('click', () => {
  form.reset();
  umur.value = '';
  tanggalKunjungan.value = waktuLokalUntukInput();
  status.textContent = '';
  delete status.dataset.state;
});

document.querySelectorAll('.nav-item').forEach((item) => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.nav-item').forEach((navItem) => navItem.classList.remove('active'));
    item.classList.add('active');
  });
});
