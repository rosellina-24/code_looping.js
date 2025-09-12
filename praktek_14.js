// tugas 
// 1. buatlah sebuah array yang menampilkan nama2 yang ada di-lab (minimal 5)
// 2. buanglah 2 buah nama yang ada di tengah array
// 3. tampilkan index pertama dan terakhir
// 4. ubah nama array ke 3 menjadi kucing
// 5. tambahkan 4 data baru di array tersebut

// jawaban
// 1. 
let lab = ["rosel", "anggun", "rangga", "fadli", "zikri"];
let rename = ["rosel", "anggun", "rangga", "fadli", "zikri"];
console.log (lab);

// 2.
lab.splice(1,2)
console.log (lab);

// 3.
lab.splice(1,1)
console.log (lab);

// 4.
rename[2] = "kucing";
console.log(rename);

// 5.
let tambah = ["rosel", "anggun", "rangga", "fadli", "zikri"];
tambah.push ("bimo","alwi","ari","wahyu")
var kyosuke = tambah.includes()

// menampilkan data yang ditentukan
console.log (kyosuke)
console.log(tambah);
