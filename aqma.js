const materi = {
    home: `
        <div class="fade-in" style="text-align:center">
            <h2 style="color:#ff85a2">Welcome Back!</h2>
            <p>Selamat datang di platform belajar Pengolahan Citra Digital. Buka Materi Pembalajaran!</p>
            <img src="https://cdn-icons-png.flaticon.com/512/3429/3429433.png" width="200" style="margin:20px; filter: drop-shadow(0 5px 15px #ffd1dc)">
            <br>
            <button class="btn-nav" onclick="showContent('dashboard')">Buka Materi Pembelajaran✨</button>
        </div>`,
    
    dashboard: `
        <div class="fade-in">
            <h2 style="text-align:center">Daftar Materi Pembelajaran 🌸</h2>
            <div class="dashboard-grid">
                <div class="card" onclick="showContent('m1')"><h3>📚 Modul 1</h3><p>Pengantar & Dasar Citra</p></div>
                <div class="card" onclick="showContent('m2')"><h3>📚 Modul 2</h3><p>Warna & Operasi Titik</p></div>
                <div class="card" onclick="showContent('m3')"><h3>📚 Modul 3</h3><p>Histogram & Kontras</p></div>
                <div class="card" onclick="showContent('m4')"><h3>📚 Modul 4</h3><p>Filter & Konvolusi</p></div>
                <div class="card" onclick="showContent('m5')"><h3>📚 Modul 5</h3><p>Deteksi Tepi</p></div>
            </div>
        </div>`,

    m1: {
        title: "Pertemuan 1: Fundamental Citra Digital",
        content: `
            <div class="materi-body">
                <p>Citra digital adalah representasi objek 2D dalam bentuk sekumpulan angka (matriks). Bayangkan citra seperti kotak-kotak kecil yang masing-masing punya warna sendiri.</p>
                <div class="highlight-box">
                    <b>Konsep Kunci:</b>
                    <ul>
                        <li><b>Pixel:</b> Satuan terkecil dari citra. Semakin banyak pixel, semakin tajam gambar tersebut.</li>
                        <li><b>Resolusi:</b> Jumlah pixel dalam dimensi panjang x lebar (contoh: 1920x1080).</li>
                        <li><b>Sampling:</b> Proses mengubah koordinat kontinu (dunia nyata) menjadi koordinat diskrit (komputer).</li>
                        <li><b>Kuantisasi:</b> Proses mengubah nilai intensitas warna menjadi angka digital (biasanya 0-255).</li>
                    </ul>
                </div>
                <p>Singkatnya, citra di mata komputer adalah <b>f(x,y)</b>, di mana x dan y adalah posisi, dan f adalah tingkat kecerahannya.</p>
            </div>`
    },
    
    m2: {
        title: "Pertemuan 2: Model Warna & Operasi Titik",
        content: `
            <div class="materi-body">
                <p>Setelah paham dasar pixel, kita belajar bagaimana pixel tersebut diberi warna dan dimodifikasi secara individual.</p>
                <div class="highlight-box">
                    <b>Model Warna:</b>
                    <ul>
                        <li><b>RGB:</b> Red, Green, Blue (digunakan pada monitor).</li>
                        <li><b>Grayscale:</b> Citra satu kanal dengan 256 tingkat keabuan (0=Hitam, 255=Putih).</li>
                        <li><b>Biner:</b> Hanya 2 warna, hitam dan putih saja (0 dan 1).</li>
                    </ul>
                </div>
                <b>Operasi Titik:</b>
                <p>Operasi yang hanya melihat nilai pixel itu sendiri. Contohnya: p' = p + brightness. Jika kita ingin mencerahkan gambar, kita cukup menambah nilai tiap pixel dengan angka tertentu.</p>
            </div>`
    },

    m3: {
        title: "Pertemuan 3: Histogram & Perbaikan Citra",
        content: `
            <div class="materi-body">
                <p>Histogram adalah 'KTP' atau identitas dari sebuah foto. Ia memberitahu kita apakah sebuah foto terlalu gelap, terlalu terang, atau sudah pas.</p>
                <ul>
                    <li><b>Sumbu X:</b> Derajat keabuan (0-255).</li>
                    <li><b>Sumbu Y:</b> Jumlah pixel yang memiliki nilai tersebut.</li>
                </ul>
                <div class="highlight-box">
                    <b>Teknik Perbaikan:</b>
                    <ul>
                        <li><b>Histogram Equalization:</b> Meratakan distribusi warna agar kontras menjadi lebih baik secara otomatis.</li>
                        <li><b>Contrast Stretching:</b> Menarik rentang warna yang sempit agar memenuhi rentang 0-255.</li>
                    </ul>
                </div>
            </div>`
    },

    m4: {
        title: "Pertemuan 4: Spasial Filtering & Konvolusi",
        content: `
            <div class="materi-body">
                <p>Filtering adalah cara mengolah citra dengan melihat tetangga sekitar. Gunanya? Menghilangkan 'jerawat' (noise) pada foto!</p>
                <p><b>Konvolusi:</b> Proses mengalikan area gambar dengan sebuah matriks kecil yang disebut <b>Kernel/Mask</b>.</p>
                <div class="highlight-box">
                    <ul>
                        <li><b>Low Pass Filter:</b> Membuat gambar jadi blur/halus (Smoothing).</li>
                        <li><b>Median Filter:</b> Jagoan dalam menghilangkan noise 'salt and pepper' (bintik hitam putih).</li>
                        <li><b>Gaussian Filter:</b> Menghaluskan gambar dengan transisi yang lebih alami.</li>
                    </ul>
                </div>
            </div>`
    },

    m5: {
        title: "Pertemuan 5: Deteksi Tepi (Edge Detection)",
        content: `
            <div class="materi-body">
                <p>Ini adalah tahap awal computer vision! Kita ingin komputer tahu di mana letak garis tepi sebuah objek.</p>
                <p>Tepi (edge) terjadi jika ada perubahan nilai intensitas yang drastis antara pixel yang bersebelahan.</p>
                <div class="highlight-box">
                    <b>Operator Populer:</b>
                    <ul>
                        <li><b>Sobel:</b> Mendeteksi tepi vertikal dan horizontal secara terpisah.</li>
                        <li><b>Prewitt:</b> Mirip Sobel namun dengan sensitivitas berbeda.</li>
                        <li><b>Canny:</b> Algoritma deteksi tepi paling canggih yang menghasilkan garis tipis dan bersih.</li>
                    </ul>
                </div>
                <p>Selamat! Kamu sudah menyelesaikan seluruh materi dasar Pengolahan Citra Digital. 🎉</p>
            </div>`
    }
};

const order = ['m1', 'm2', 'm3', 'm4', 'm5'];

function showContent(id) {
    const area = document.getElementById('display-area');
    window.scrollTo(0, 0); // Scroll ke atas setiap ganti materi
    
    if (id === 'home' || id === 'dashboard') {
        area.innerHTML = materi[id];
        return;
    }

    const currentMateri = materi[id];
    const currentIndex = order.indexOf(id);
    
    const backBtn = currentIndex > 0 
        ? `<button class="btn-nav" onclick="showContent('${order[currentIndex-1]}')">« Back</button>` 
        : `<button class="btn-nav" disabled>« Back</button>`;
    
    let nextBtn;
    if (currentIndex < order.length - 1) {
        nextBtn = `<button class="btn-nav" onclick="showContent('${order[currentIndex+1]}')">Next »</button>`;
    } else {
        nextBtn = `<button class="btn-nav btn-restart" onclick="showContent('home')">Restart Course ✨</button>`;
    }

    area.innerHTML = `
        <div class="fade-in materi-content">
            <span style="color:#b388eb; font-weight:bold;">Modul 0${currentIndex + 1}</span>
            <h2>${currentMateri.title}</h2>
            <hr style="border:1px dashed #ffd1dc; margin-bottom:20px;">
            ${currentMateri.content}
            <div class="nav-buttons">
                ${backBtn}
                ${nextBtn}
            </div>
        </div>
    `;
}

window.onload = () => showContent('home');