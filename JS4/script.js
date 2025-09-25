// ** Data Produk Awal (minimal 5) **
let produkList = [
    { id: 1, nama: "Laptop", harga: 12000000 },
    { id: 2, nama: "Smartphone", harga: 5000000 },
    { id: 3, nama: "Keyboard Mechanical", harga: 850000 },
    { id: 4, nama: "Mouse Gaming", harga: 550000 },
    { id: 5, nama: "Monitor 24 inch", harga: 2500000 }
];

// ** Menampilkan Produk dengan Destructuring **
// Fungsi ini akan menampilkan semua produk ke dalam daftar di HTML.
function tampilkanProduk() {
    const daftarProdukUI = document.getElementById('daftar-produk');
    // Kosongkan daftar sebelum menampilkan yang baru
    daftarProdukUI.innerHTML = '';

    if (produkList.length === 0) {
        daftarProdukUI.innerHTML = '<li>Tidak ada produk.</li>';
        return;
    }
    
    // Loop setiap produk di dalam array produkList
    for (const produk of produkList) {
        // Menggunakan Destructuring untuk mengambil id, nama, dan harga dari objek produk
        const { id, nama, harga } = produk;

        const listItem = document.createElement('li');
        listItem.innerHTML = `
            ${nama} - Rp ${harga.toLocaleString('id-ID')}
            <button class="hapus-btn" data-id="${id}">Hapus</button>
        `;
        daftarProdukUI.appendChild(listItem);
    }
}

// ** Menambahkan Produk dengan Spread Operator **
// Fungsi ini menambahkan produk baru ke dalam array produkList.
function tambahProduk(nama, harga) {
    // Cari ID tertinggi untuk membuat ID baru yang unik
    const idBaru = produkList.length > 0 ? Math.max(...produkList.map(p => p.id)) + 1 : 1;
    
    const produkBaru = { id: idBaru, nama, harga };

    // Menggunakan Spread Operator (...) untuk membuat array baru
    // yang berisi semua elemen lama dari produkList ditambah produkBaru.
    produkList = [...produkList, produkBaru];

    console.log(`Produk "${nama}" berhasil ditambahkan!`);
    tampilkanProduk(); // Perbarui tampilan setelah menambah produk
}

// ** Menghapus Produk **
// Fungsi ini menghapus produk berdasarkan ID.
function hapusProduk(id) {
    produkList = produkList.filter(produk => produk.id !== id);
    
    console.log(`Produk dengan ID ${id} berhasil dihapus.`);
    tampilkanProduk(); // Perbarui tampilan setelah menghapus produk
}

// ** Contoh penggunaan Rest Parameter (Opsional sesuai permintaan) **
// Catatan: Untuk kasus menghapus satu produk, .filter() lebih umum.
// Rest Parameter lebih cocok jika ingin menghapus BANYAK produk sekaligus.
function hapusBeberapaProduk(...ids) {
    // ...ids akan menjadi sebuah array, contoh: [2, 4]
    produkList = produkList.filter(produk => !ids.includes(produk.id));
    console.log(`Produk dengan ID ${ids.join(', ')} berhasil dihapus.`);
    tampilkanProduk();
}


// ** Event Handler dan Event Listener **
document.addEventListener('DOMContentLoaded', () => {
    // Menangani form penambahan produk
    const formTambah = document.getElementById('form-tambah-produk');
    formTambah.addEventListener('submit', (event) => {
        // Mencegah halaman reload saat form disubmit
        event.preventDefault();

        const namaProduk = document.getElementById('nama-produk').value;
        const hargaProduk = parseInt(document.getElementById('harga-produk').value, 10);

        if (namaProduk && hargaProduk) {
            tambahProduk(namaProduk, hargaProduk);
            formTambah.reset(); // Kosongkan form setelah submit
        } else {
            alert('Nama dan harga produk tidak boleh kosong!');
        }
    });

    // Menangani penghapusan produk menggunakan Event Delegation
    const daftarProdukUI = document.getElementById('daftar-produk');
    daftarProdukUI.addEventListener('click', (event) => {
        // Cek apakah yang diklik adalah tombol dengan class 'hapus-btn'
        if (event.target.classList.contains('hapus-btn')) {
            const idProduk = parseInt(event.target.dataset.id, 10);
            hapusProduk(idProduk);
        }
    });

    // Tampilkan produk saat halaman pertama kali dimuat
    tampilkanProduk();
});