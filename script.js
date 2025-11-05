// Ambil data mahasiswa dari localStorage
let mahasiswa = JSON.parse(localStorage.getItem("mahasiswa")) || [];

// Tampilkan data di tabel
function tampilkanData() {
  const tbody = document.querySelector("#tabelMahasiswa tbody");
  tbody.innerHTML = "";

  mahasiswa.forEach((mhs, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${mhs.nama}</td>
      <td>${mhs.nim}</td>
      <td>${mhs.jurusan}</td>
      <td>${mhs.mataKuliah}</td>
      <td>${mhs.nilai}</td>
      <td>
        <button class="edit-btn">Edit</button>
        <button class="hapus-btn">Hapus</button>
      </td>
    `;

    row.querySelector(".edit-btn").addEventListener("click", () => editData(index));
    row.querySelector(".hapus-btn").addEventListener("click", () => hapusData(index));

    tbody.appendChild(row);
  });
}

// Tambah data mahasiswa
function tambahData() {
  const nama = document.getElementById("nama").value.trim();
  const nim = document.getElementById("nim").value.trim();
  const jurusan = document.getElementById("jurusan").value.trim();
  const mataKuliah = document.getElementById("mataKuliah").value.trim();
  const nilai = document.getElementById("nilai").value.trim();

  if (!nama || !nim || !jurusan || !mataKuliah || !nilai) {
    alert("Semua data harus diisi!");
    return;
  }

  mahasiswa.push({ nama, nim, jurusan, mataKuliah, nilai });
  localStorage.setItem("mahasiswa", JSON.stringify(mahasiswa));
  tampilkanData();

  // Kosongkan input
  document.getElementById("nama").value = "";
  document.getElementById("nim").value = "";
  document.getElementById("jurusan").value = "";
  document.getElementById("mataKuliah").value = "";
  document.getElementById("nilai").value = "";
}

// Hapus data mahasiswa
function hapusData(index) {
  if (confirm("Yakin ingin menghapus data ini?")) {
    mahasiswa.splice(index, 1);
    localStorage.setItem("mahasiswa", JSON.stringify(mahasiswa));
    tampilkanData();
  }
}

// Edit data mahasiswa
function editData(index) {
  const mhs = mahasiswa[index];

  const namaBaru = prompt("Edit Nama:", mhs.nama);
  const nimBaru = prompt("Edit NIM:", mhs.nim);
  const jurusanBaru = prompt("Edit Jurusan:", mhs.jurusan);
  const mataKuliahBaru = prompt("Edit Mata Kuliah:", mhs.mataKuliah);
  const nilaiBaru = prompt("Edit Nilai:", mhs.nilai);

  if (namaBaru && nimBaru && jurusanBaru && mataKuliahBaru && nilaiBaru) {
    mahasiswa[index] = { nama: namaBaru, nim: nimBaru, jurusan: jurusanBaru, mataKuliah: mataKuliahBaru, nilai: nilaiBaru };
    localStorage.setItem("mahasiswa", JSON.stringify(mahasiswa));
    tampilkanData();
  }
}

// Tampilkan data saat halaman load
tampilkanData();