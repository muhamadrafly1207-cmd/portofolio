const daftarSertifikat = [
    {
        judul: "Bali Digifest V",
        penyelenggara: "Pemprov Bali & Primakara University",
        tahun: "2026",
        gambar: "img/sertifikat-3.png",
        info: "Bali Digifest V adalah festival digital di Bali yang memuat forum diskusi dan seminar seputar ekonomi kreatif dan digital. Saya mengikutinya sebagai peserta untuk menambah wawasan tentang perkembangan ekosistem digital di Bali."
    },
    {
        judul: "Spec-Driven Development dengan Kiro",
        penyelenggara: "Dicoding",
        tahun: "2026",
        gambar: "img/sertifikat-1.png",
        info: "Kelas ini mengajarkan alur Spec-Driven Development: menyusun kebutuhan, desain, dan daftar tugas lebih dulu sebelum kode ditulis, dengan bantuan AI lewat Kiro. Saya belajar membuat spesifikasi yang jelas, menulis prompt yang tepat, dan menjaga kualitas kode saat fitur terus bertambah."
    },
    {
        judul: "Belajar Dasar Cloud dan Gen AI di AWS",
        penyelenggara: "Dicoding",
        tahun: "2026",
        gambar: "img/sertifikat-2.png",
        info: "Kelas ini membahas dasar-dasar cloud computing di AWS: layanan komputasi, infrastruktur global, jaringan, dan keamanan. Saya juga mempelajari pengenalan AI, machine learning, dan generative AI yang disediakan AWS."
    },
    {
        judul: "Mulai Pemrograman dengan Phyton",
        penyelenggara: "Dicoding",
        tahun: "2026",
        gambar: "img/sertifikat-4.png",
        info: "Kelas ditujukan bagi pemula yang ingin belajar dasar pemrograman Python dengan mengacu pada standar industri. Di akhir kelas, siswa mampu membuat program dengan Python menggunakan berbagai IDE yang telah dipelajari, seperti Visual Studio Code, Jupyter Notebook, dan Google Colaboratory."
    },
    {
        judul: "Profesional Development Semester 1 (Kenali Diri)",
        penyelenggara: "Diretorat Pengembangan Karir dan Alumni Primakara University",
        tahun: "2026",
        gambar: "img/sertifikat-5.png",
        info: " ProDev (Professional Development) dan BizDev (Business Development / Technopreneur Track) adalah dua jalur pengembangan diri dan kesiapan karier bagi mahasiswa dalam kurikulum 6+1+1. Mahasiswa mulai memilih jalur fokusnya menjelang akhir Semester 4"
    },
    {
        judul: "Business Development Semester 1",
        penyelenggara: "Diretorat Pengembangan Karir dan Alumni Primakara University",
        tahun: "2026",
        gambar: "img/sertifikat-6.png",
        info: " ProDev (Professional Development) dan BizDev (Business Development / Technopreneur Track) adalah dua jalur pengembangan diri dan kesiapan karier bagi mahasiswa dalam kurikulum 6+1+1. Mahasiswa mulai memilih jalur fokusnya menjelang akhir Semester 4"
    },
    {
        judul: "Belajar Machine Learning untuk Pemula",
        penyelenggara: "Dicoding",
        tahun: "2026",
        gambar: "img/sertifikat-7.png",
        info: "Kelas ini dirancang untuk pemula yang ingin memulai karier di bidang Machine Learning dengan mengikuti standar kompetensi industri terkini. Setelahmenyelesaikan kelas ini, siswa memiliki kemampuan untuk mengembangkan proyek machine learning yang berfokus pada klasifikasi, regresi, dan clustering pada data tabular."
    },
    {
        judul: "Beginner Class HTML, CSS, JS",
        penyelenggara: "Primakara Developers dan Google Developer Group on Ccampus Primakara University",
        tahun: "2026",
        gambar: "img/sertifikat-8.png",
        info: "Kelas pelatihan beginner dari Primakara University dan Google Developer Group",
    },
    {
        judul: "Pelatihan Level Dasar & Pemula (Basic & Beginner)",
        penyelenggara: "Dicoding & AWS AI Academy",
        tahun: "2026",
        gambar: "img/sertifikat-9.png",
        info: "Telah berhasil menyelesaikan Pelatihan Level Dasar & Pemula (Basic & Beginner) dari program AWS AI Academy 2026",
    }
];

const folder = document.getElementById("folder");
const daftar = document.getElementById("daftar");
const penampil = document.getElementById("penampil");
const gambar = document.getElementById("gambar-sertifikat");
const judul = document.getElementById("judul-sertifikat");
const info = document.getElementById("info-sertifikat");
const tombolSebelumnya = document.getElementById("tombol-sebelumnya");
const tombolBerikutnya = document.getElementById("tombol-berikutnya");
const tombolTutup = document.getElementById("tombol-tutup");

const fotoProfil = document.querySelector(".foto-profil");
let indeksAktif = 0;

function tampilkan(i) {
    indeksAktif = i;
    const item = daftarSertifikat[i];
    gambar.src = item.gambar;
    gambar.alt = "Sertifikat " + item.judul;
    judul.textContent = item.judul;
    info.textContent = item.info;
    penampil.classList.add("buka");
    penampil.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

daftarSertifikat.forEach((item, i) => {
    const baris = document.createElement("button");
    baris.className = "baris-sertifikat";
    baris.innerHTML = item.judul + "<span>" + item.penyelenggara + " . " + item.tahun + "</span>";
    baris.addEventListener("click", () => tampilkan(i));
    daftar.appendChild(baris);
});

tombolBerikutnya.addEventListener("click", () => tampilkan((indeksAktif + 1) % daftarSertifikat.length));
tombolSebelumnya.addEventListener("click", () => tampilkan((indeksAktif - 1 + daftarSertifikat.length) % daftarSertifikat.length));
tombolTutup.addEventListener("click", () => penampil.classList.remove("buka"));

folder.addEventListener("click", () => {
    folder.classList.toggle("buka");
    daftar.classList.toggle("buka");
    if (!folder.classList.contains("buka")) {
        penampil.classList.remove("buka"); }
});

fotoProfil.addEventListener("click", () => fotoProfil.classList.toggle("aktif"));