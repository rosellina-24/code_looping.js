// tipe data ada 2 yaitu, primitif dan non primitif

// tipe data primitif (nomor(numbers), tulisan(strings), salah benar(bolean), tidak dijelaskan(udefined), tipe data koosng(null))
// tipe data non primitif (object, Arrays)

//tipe data strings (tulisan)

let nama 
nama = "akari"

console.log ('ini adalah cara mengetahui total huruf :' + nama.length)

console.log (nama.slice(0,5))
//ini adalah sintak untuk mengambil kalimat tertentu pada teks dalam variabel


let kalimat
kalimat = 'saya suka apel';

console.log (kalimat.replace ('apel', 'jeruk')); //merubah kalimat yang di inginkan 

let a
a = 'ayam'
console.log (a.toLocaleUpperCase()) //menjadikan kalimat menjadi kapital

let b
b = 'KAMBING'
console.log (b.toLocaleLowerCase()) //menjadikan kalimat menjadi kecil

let c 
c = '      monyet dan bebek'
console.log (c.trim()) //sintak untuk menghapus spasi di awal dann akhir

let d 
d = 'ayam-KAMBIG-monyet-bebek'
console.log (d.split('-'))



//template literal
let m
m = "money"

let  but
but = "money"

let text
text = 'saya suka ' + m + ' but saya tidak punya ' + but

console.log (text)


//latihan
let kata = "ngoding sederhana " 
let kata2 = "itu menyenangkan" 
//ambil kata (ngodinng)
//ambil 4 huruf terakhir
//gabungkan kedua let menjadi 1 kalimat
// buat huruf besar semua


//jawaban

console.log (kata.slice(0,7))
console.log (kata.slice(13,17))
console.log (kata.toLocaleUpperCase())
let now
now = kata + kata2
console.log (now)


