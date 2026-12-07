/*
Nama  : Rivi Melita
Kelas : XI RPL 2
Tugas : Pengenalan Array
Soal 2
*/

const bahasaPemrograman = [
    "JavaScript",
    "Python",
    "Java",
    "PHP",
    "C++"
];

console.log("Daftar Bahasa Pemrograman:");
console.log(bahasaPemrograman);

// Menampilkan jumlah elemen Array
console.log("Jumlah bahasa:", bahasaPemrograman.length);

// Mengakses elemen Array
console.log("Indeks 0:", bahasaPemrograman[0]);
console.log("Indeks 2:", bahasaPemrograman[2]);

// Menampilkan elemen terakhir
console.log(
    "Elemen terakhir:",
    bahasaPemrograman[bahasaPemrograman.length - 1]
);

// Mengakses indeks 7
console.log("Indeks 7:", bahasaPemrograman[7]);

// Penjelasan undefined
console.log(
    "Penjelasan: Indeks 7 menghasilkan undefined karena Array hanya memiliki 5 elemen, dengan indeks 0 sampai 4."
);