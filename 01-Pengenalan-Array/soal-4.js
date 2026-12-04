/*
Nama  : Rivi Melita
Kelas : XI RPL 2
Tugas : Pengenalan Array
Soal 4
*/

// Membuat Array produk
const produk = [
    "Buku",
    "Pensil",
    "Penghapus",
    "Penggaris",
    "Tas",
    "Pulpen"
];

// Menampilkan jumlah produk
console.log("Jumlah produk:", produk.length);

// Mengubah elemen pada indeks terakhir
produk[produk.length - 1] = "Spidol";

// Mengubah elemen pada indeks tengah sebelah kiri
const indeksTengahKiri = Math.floor((produk.length - 1) / 2);
produk[indeksTengahKiri] = "Buku Tulis";

// Menampilkan Array setelah diubah
console.log("Daftar produk setelah diubah:", produk);