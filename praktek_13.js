// struktur data adalah cara kita menyimpan dan mengatur struktur
// conntoh: rak buku, lemari

// ada 2 struktur data 
// 1. Array
// 2.Object

// array adalah struktur yang digunakan untuk menyimpan sekumpulan data daam satu variabel
// contoh: daftar ama, daftar angka, daftar barang
// index array di mulai dari 0

// cara membuat array di js
let namaArray = ['data1', 'data2', 'data3' ];
let nama = ['adrian', 'bayu', 'seto','baba'];
nama.push("mamat");
console.log (nama);

// console.log (nama[0]);
// ini daah cara menghapus data terakhir
nama.pop();
console.log (nama);

// ini dalah menghapus tanpa lifo
nama.splice(2,2) // 0 -> index   2 -> jumah data yang ingin di hapus
console.log (nama);

// array fier digunakan untuk memfilter yng akan di tampikan dalah sebuah array

let angka = [1,2,3,4,5,6,7,8,9];
genap = angka.filter((item) => {
    return item % 2 === 0;

});
console.log (genap);

ganjil = angka.filter((kucing) => {
    return kucing % 2 !== 0;

});

console.log (ganjil);

// metode include daam js
let buah = ["jambu", "rambutan", "mangga", "pinang"];
buah.push ("manggis")
var jikaada = buah.includes("manggis")

// menampilkan data yang ditentukan
console.log (jikaada)
console.log(buah);

// menambah isi array
buah[4] = "kelapa";
console.log(buah);

// cara merubah isi array
let komputer = ["mouse", "keyboard", "speaker", "monitor"];
komputer[1] = "CPU"
console.log (komputer);


