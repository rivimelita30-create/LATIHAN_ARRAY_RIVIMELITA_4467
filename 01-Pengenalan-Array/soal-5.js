/*
Nama  : Rivi Melita
Kelas : XI RPL 2
Tugas : Pengenalan Array
Soal 5
*/

// Array nama dan nilai siswa
const namaSiswa = ["Andi", "Budi", "Citra", "Dewi", "Eko"];
const nilaiSiswa = [85, 90, 78, 88, 95];

// Menampilkan data awal siswa
console.log("=== DATA SISWA ===");

for (let i = 0; i < namaSiswa.length; i++) {
    console.log(namaSiswa[i] + " : " + nilaiSiswa[i]);
}

// Menambahkan data siswa baru
namaSiswa.push("Fajar");
nilaiSiswa.push(87);

// Menampilkan data setelah ditambahkan
console.log("\n=== DATA SETELAH DITAMBAHKAN ===");

for (let i = 0; i < namaSiswa.length; i++) {
    console.log(namaSiswa[i] + " : " + nilaiSiswa[i]);
}