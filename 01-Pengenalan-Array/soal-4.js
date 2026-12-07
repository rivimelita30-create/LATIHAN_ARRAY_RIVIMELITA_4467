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

// Menampilkan indeks terakhir
const indeksTerakhir = produk.length - 1;
console.log("Indeks terakhir:", indeksTerakhir);

// Menampilkan nama produk terakhir
console.log("Produk terakhir:", produk[indeksTerakhir]);

// Menampilkan produk tengah sebelah kiri
const indeksTengahKiri = Math.floor((produk.length - 1) / 2);
console.log("Indeks tengah sebelah kiri:", indeksTengahKiri);
console.log("Produk tengah sebelah kiri:", produk[indeksTengahKiri]);

// Menampilkan seluruh Array
console.log("Daftar produk:", produk);