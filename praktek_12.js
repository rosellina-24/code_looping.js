// latihan:
// 1. buatlah pengulangan yang menampilkan biangan ganjil
// 2. buatlah pengulangan yang menampilkan bilangan genap
// 3. buatlah pengulangan yang menampilkan nama teman kalian dari array 
// 4. bintang pola kebawah
// 5. bintang pola 5 kotak persegi
// 6. bintang pola segitiga menurun
// 7. bintang pola segitiga menurun terbalik


// jawaban
// 1.

for (let i = 1; i <= 20; i++) {
    if (i % 2 !== 0) {
        console.log("bilangan ganjil-" +i); // tampilkan bilangan ganjil
    }
}

// 2.
for (let i = 1; i <= 20; i++) {
    if (i % 2 == 0) {
        console.log("bilangan genap-" +i); // tampilkan bilangan ganjil
    }
}

// 3. 
let siswa = { nama: "anggun", umur: 17, jurusan: "PPLG" };
for (let key in siswa) {
    console.log (key + ":" + siswa [key]);
}

// 4.
let n = 5; // jumlah baris
for (let k = 1; k < n; k++) {
    console.log("*");
}

// 5.
let g = 5;
let bintang = "";

for (let v = 1; v <= g; v++) {
    for (let j = 1; j <= g; j++) {
        bintang += "*";
    } 
    bintang += "\n";
}
console.log(bintang);


// 6.
let w = 5; // jumlah baris

for (let s = 0; s <= w; s++) {
    let bintang = "*";
    for (let j = 1; j <= s; j++) {
        bintang += "*";
    }
    console.log(bintang);
}

// 7. 
let x = 5;

for (let t = x; t >= 0; t--) {
    let bintang = "*";
    for (let j = 1; j <= t; j++) {
        bintang += "*";
    }
    console.log(bintang);
}




