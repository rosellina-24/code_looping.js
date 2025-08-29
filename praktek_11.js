// perulangan akan membantu kita mengeksekusi kode yang berulang-ulang, berapappun yang kita mau. Ada lima macam bentuk perulangan di Javascript. Secara umum, perulagan ini di bagi 2.
// Counted loop = pegulangan terbatas/diketahui jumlah prengulangannya (pengulangan for), (pengulangan Foreach),(pengulangan Repeat)
// Uncounted loop = pengulangan tanpa batas (pengulangan While),(pengulagan Do/While)

console.log (1);
console.log (2);
console.log (3);
console.log (4);
console.log (5);

// for loop (penjumlahan yang jumlahnya diketahui)
for (let i=0; i<5; i++) {
    console.log (i);
}

for (let h=0; h<10; h++) {
    console.log ("perulangan ke-" +h);
}

// while loop (tidak diketahui jumlah pengulangannya)

// let a = 1;
// while (a <5) {
//     console.log ("angka: " + a);
// }
let c = 3;
while (c <5) {
    console.log ("angka: " + c);
    c++;
}


// Do...While loop (hampir sama dengan while, namun tetap minimal 1 kali dijalankan meskipun kondisi salah)

let sapi = 6;
do {
    console.log ("ini nomor: " +sapi);
    sapi++
} while ( sapi<5);


// let rumah = 6;
// do {
//     console.log ("ini nomor: " +rumah);
//     rumah++
// } while ( rumah>5);



// for...of loop (mengisi ulang array)

let fruits = ["apel","jeruk","mangga"];
for (let fruit of fruits) {
    console.log (fruit);
}

let buah = ["apel","jeruk","mangga","anggur","kelapa"];
for (let item of buah) {
    console.log ("ini adalah buah " + item );
}

// for...in loop (untuk mengulang properti [key] dari object)

let siswa = { nama: "akari", umur: 13, jurusan: "RPL" };
let murid = { nama: "moruu", umur: 16, jurusan: "RPL" };
let laki = { nama: "kyousuke", umur: 17, jurusan: "RPL" };
let anggota = { nama: "mahoru", umur: 14, jurusan: "RPL" };

for (let key in siswa) {
    console.log (key + ":" + siswa [key]);
}
for (let l in murid) {
    console.log (l + ":" + murid [l]);
}
for (let p in laki) {
    console.log (p + ":" + laki [p]);
}
for (let j in anggota) {
    console.log (j + ":" + anggota [j]);
}






