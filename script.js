const daftarDoa = [
    "Ya Allah, teguhkanlah iman dan taqwa di dalam hati {NAMA}, serta jadikanlah setiap langkahnya hari ini bernilai ibadah di sisi-Mu.",
    "Ya Allah, karuniakanlah kepada {NAMA} keistiqomahan dalam menjalankan perintah-Mu dan kekuatan untuk menjauhi segala larangan-Mu.",
    "Ya Allah, limpahkanlah ampunan-Mu atas segala khilaf dan dosa {NAMA}, baik yang disengaja maupun yang tidak disengaja.",
    "Ya Allah, bukakanlah pintu rezeki yang halal, luas, dan penuh keberkahan untuk {NAMA} hari ini dari arah yang tidak disangka-sangka.",
    "Ya Allah, anugerahkanlah kesehatan lahir dan batin kepada {NAMA}, agar ia senantiasa semangat dalam beribadah dan menebar manfaat.",
    "Ya Allah, tenangkanlah hati {NAMA}, lapangkanlah dadanya dari segala kegelisahan, dan gantikanlah kesedihannya dengan rasa syukur.",
    "Ya Allah, lindungilah {NAMA} beserta keluarganya dari segala marabahaya, fitnah dunia, serta keburukan yang tampak maupun tersembunyi.",
    "Ya Allah, bimbinglah {NAMA} menuju jalan hidayah-Mu, dan wafatkanlah kelak dalam keadaan husnul khatimah dengan membawa iman yang sempurna.",
    "Ya Allah, mudahkanlah segala urusan {NAMA} hari ini, ringankanlah bebannya, dan berikanlah jalan keluar terbaik atas setiap ujian yang dihadapinya.",
    "Ya Allah, jadikanlah {NAMA} hamba yang pandai bersyukur atas nikmat-Mu, bersabar atas ujian-Mu, dan ikhlas menerima setiap ketetapan-Mu.",
    "Ya Allah, terimalah setiap amal kebaikan {NAMA}, lipatgandakanlah pahalanya, dan jadikanlah pemberat timbangan kebaikannya di akhirat kelak.",
    "Ya Allah, bersihkanlah hati {NAMA} dari sifat iri, dengki, dan sombong, serta hiasilah akhlaknya dengan kelembutan dan kasih sayang.",
    "Ya Allah, berkahilah usia {NAMA}, jadikanlah sisa umurnya penuh dengan ketaatan, amal saleh, dan kedekatan dengan-Mu.",
    "Ya Allah, jauhkanlah {NAMA} dari rasa malas dalam beribadah, dan tumbuhkanlah rasa rindu di hatinya untuk senantiasa bersujud kepada-Mu.",
    "Ya Allah, kumpulkanlah {NAMA} bersama orang-orang saleh yang saling mengingatkan dalam kebenaran dan kesabaran.",
    "Ya Allah, curahkanlah rahmat dan kasih sayang-Mu kepada {NAMA}, sebagaimana Engkau mencurahkan rahmat-Mu kepada hamba-hamba-Mu yang bertakwa.",
    "Ya Allah, jadikanlah Al-Qur'an sebagai penyejuk hati {NAMA}, cahaya bagi kehidupannya, dan penolongnya di alam kubur kelak.",
    "Ya Allah, kabulkanlah doa-doa baik yang diam-diam dipanjatkan oleh {NAMA} di sepertiga malam-Mu.",
    "Ya Allah, selamatkanlah {NAMA} dari siksa api neraka, dan masukkanlah ia ke dalam surga-Mu tanpa hisab.",
    "Ya Allah, berilah {NAMA} ilmu yang bermanfaat, rezeki yang thayyib, serta amal ibadah yang Engkau terima hari ini.",
    "Ya Allah, peliharalah lisan {NAMA} agar selalu bertutur kata yang baik, lembut, dan membawa kedamaian bagi sesama.",
    "Ya Allah, kuatkanlah pundak {NAMA} dalam memikul amanah hidupnya, dan jadikanlah setiap lelahnya sebagai penggugur dosa-dosanya.",
    "Ya Allah, jangan Engkau palingkan hati {NAMA} setelah Engkau berikan petunjuk, dan tetapkanlah ia di atas agama-Mu yang lurus.",
    "Ya Allah, ampunilah kedua orang tua {NAMA}, sayangilah mereka sebagaimana mereka menyayanginya di waktu kecil.",
    "Ya Allah, jadikanlah hari ini lebih baik dari hari kemarin bagi {NAMA} dalam urusan agama, dunia, maupun akhiratnya.",
    "Ya Allah, cukupkanlah {NAMA} dengan rezeki yang halal sehingga ia tidak pernah bergantung kepada selain diri-Mu.",
    "Ya Allah, tanamkanlah rasa takut hanya kepada-Mu di dalam dada {NAMA}, sehingga ia terjaga dari perbuatan maksiat meski dalam kesendirian.",
    "Ya Allah, pertemukanlah {NAMA} dengan keberkahan di setiap waktu pagi, siang, dan malamnya.",
    "Ya Allah, berikanlah {NAMA} keteguhan iman saat menghadapi cobaan dan kerendahan hati saat menerima kelapangan.",
    "Ya Allah, ridhailah setiap langkah kaki {NAMA} hari ini, karena hanya dengan ridha-Mu hidupnya akan menjadi tenang dan bahagia."
];

const URL_GOOGLE_SHEET = "https://google.com";

let doaAktif = "";

function ambilTanggalHariIni() {
    const sekarang = new Date();
    const tahun = sekarang.getFullYear();
    const bulan = String(sekarang.getMonth() + 1).padStart(2, '0');
    const tanggal = String(sekarang.getDate()).padStart(2, '0');
    return `${tahun}-${bulan}-${tanggal}`;
}

function ambilJamSekarang() {
    const sekarang = new Date();
    const jam = String(sekarang.getHours()).padStart(2, '0');
    const menit = String(sekarang.getMinutes()).padStart(2, '0');
    const detik = String(sekarang.getSeconds()).padStart(2, '0');
    return `${jam}:${menit}:${detik}`;
}

function deteksiPerangkat() {
    const ua = navigator.userAgent;
    if (/android/i.test(ua)) return "HP Android";
    if (/iPad|iPhone|iPod/.test(ua)) return "iPhone / iPad";
    if (/windows phone/i.test(ua)) return "Windows Phone";
    if (/Win/i.test(ua)) return "Laptop / PC Windows";
    if (/Mac/i.test(ua)) return "Mac / MacBook";
    if (/Linux/i.test(ua)) return "PC Linux";
    return "Perangkat Lainnya";
}
async function deteksiLokasiKota() {
    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3000);

        const response = await fetch("https://ipwho.is", { signal: controller.signal });
        clearTimeout(timeoutId);

        const data = await response.json();
        if (data && data.success) {
            const kota = data.city || "";
            const provinsi = data.region || "";
            if (kota && provinsi) return `${kota}, ${provinsi}`;
            if (kota) return kota;
        }
        return "Tidak terdeteksi";
    } catch (error) {
        return "Tidak terdeteksi";
    }
}

async function kirimKeGoogleSheet(tanggal, jam, nama, doa) {
    if (!URL_GOOGLE_SHEET || URL_GOOGLE_SHEET === "https://script.google.com/macros/s/AKfycbx7npvPBIjULwDy33GwIZcuoZdg7EIPmIgZvzQWnmzVLQ-PBvcq_EshrW5-Ho72-LYWEg/exec") return;

    const perangkat = deteksiPerangkat();
    const lokasi = await deteksiLokasiKota();

    const payload = {
        tanggal: tanggal,
        jam: jam,
        nama: nama,
        doa: doa,
        perangkat: perangkat,
        lokasi: lokasi
    };

    fetch(URL_GOOGLE_SHEET, {
        method: "POST",
        mode: "no-cors",
        headers: {
            "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify(payload)
    }).catch(() => {});
}

window.onload = function() {
    const dataTersimpan = JSON.parse(localStorage.getItem("dataDoaIslami"));
    const hariIni = ambilTanggalHariIni();

    if (dataTersimpan) {
        if (dataTersimpan.nama) {
            document.getElementById("inputNama").value = dataTersimpan.nama;
        }
        if (dataTersimpan.tanggal === hariIni && dataTersimpan.doa) {
            doaAktif = dataTersimpan.doa;
            const hariKe = dataTersimpan.indeksTerpakai ? dataTersimpan.indeksTerpakai.length : 1;
            tampilkanDoa(doaAktif, hariKe);
        }
    }
};

function dapatkanDoa() {
    const inputNama = document.getElementById("inputNama").value.trim();
    const notifTunggu = document.getElementById("notifTunggu");
    const hariIni = ambilTanggalHariIni();
    const jamSekarang = ambilJamSekarang();

    if (inputNama === "") {
        alert("Silakan tuliskan nama Anda terlebih dahulu.");
        return;
    }

    let dataTersimpan = JSON.parse(localStorage.getItem("dataDoaIslami")) || {};

    if (dataTersimpan.tanggal === hariIni) {
        notifTunggu.innerText = "Anda sudah membuka doa hari ini. Silakan tunggu setelah jam 00.00 untuk doa hari esoknya.";
        notifTunggu.style.display = "block";
        return;
    }

    let indeksTerpakai = dataTersimpan.indeksTerpakai || [];

    if (indeksTerpakai.length >= daftarDoa.length) {
        indeksTerpakai = [];
    }

    let indeksTersedia = [];
    for (let i = 0; i < daftarDoa.length; i++) {
        if (!indeksTerpakai.includes(i)) {
            indeksTersedia.push(i);
        }
    }

    const posisiAcak = Math.floor(Math.random() * indeksTersedia.length);
    const indeksTerpilih = indeksTersedia[posisiAcak];

    indeksTerpakai.push(indeksTerpilih);
    doaAktif = daftarDoa[indeksTerpilih].replace("{NAMA}", inputNama);

    const dataBaru = {
        tanggal: hariIni,
        nama: inputNama,
        doa: doaAktif,
        indeksTerpakai: indeksTerpakai
    };
    localStorage.setItem("dataDoaIslami", JSON.stringify(dataBaru));

    kirimKeGoogleSheet(hariIni, jamSekarang, inputNama, doaAktif);

    notifTunggu.style.display = "none";
    tampilkanDoa(doaAktif, indeksTerpakai.length);
}

function tampilkanDoa(teks, hariKe) {
    document.getElementById("teksDoa").innerText = teks;
    document.getElementById("infoSiklus").innerText = `Doa ke-${hariKe} dari 30 doa bulanan`;
    document.getElementById("wadahHasil").style.display = "block";
}

function salinDoa() {
    const teksLengkap = `${doaAktif}\n\nAamiin Ya Rabbal 'Alamin.`;
    navigator.clipboard.writeText(teksLengkap).then(() => {
        const btnSalin = document.getElementById("btnSalin");
        btnSalin.innerText = "Tersalin!";
        setTimeout(() => {
            btnSalin.innerText = "Salin Doa";
        }, 2000);
    });
}
