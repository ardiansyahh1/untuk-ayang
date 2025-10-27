// Data untuk aplikasi
const loveMessages = [
    "Kamu adalah mimpi yang menjadi kenyataan. Aku tidak pernah membayangkan akan menemukan seseorang yang sempurna seperti kamu.",
    "Setiap hari bersamamu adalah petualangan baru. Aku bersyukur memiliki kamu sebagai pasangan hidupku.",
    "Cintaku padamu tumbuh lebih kuat setiap hari. Kamu adalah segalanya bagiku.",
    "Di dunia yang penuh dengan ketidakpastian, satu hal yang pasti adalah cintaku padamu.",
    "Kamu membuatku menjadi versi terbaik dari diriku sendiri. Terima kasih telah ada dalam hidupku.",
    "Aku jatuh cinta padamu setiap hari, dan aku tidak akan pernah berhenti.",
    "Bersamamu, aku merasa seperti di rumah. Kamu adalah tempatku merasa paling nyaman.",
    "Kamu adalah jawaban dari semua doaku. Aku bersyukur setiap hari karena memiliki kamu.",
    "Cinta kita adalah cerita terindah yang pernah kutulis. Dan aku tidak sabar untuk menulis bab-bab selanjutnya.",
    "Di matamu, aku menemukan surga. Di pelukanmu, aku menemukan kedamaian."
];

const promises = [
    "Aku berjanji akan selalu membuatmu tersenyum, bahkan di hari-hari terburukmu.",
    "Aku berjanji akan selalu mendukung impianmu dan menjadi yang terdepan menyemangatimu.",
    "Aku berjanji akan selalu jujur dan setia, karena kamu pantas mendapatkan yang terbaik.",
    "Aku berjanji akan selalu mendengarkanmu, bahkan ketika kita tidak setuju.",
    "Aku berjanji akan selalu berusaha memahami perasaanmu dan menjadi tempatmu berbagi.",
    "Aku berjanji akan selalu menghargai kamu dan hubungan kita.",
    "Aku berjanji akan selalu berusaha menjadi pasangan yang lebih baik setiap hari.",
    "Aku berjanji akan selalu mengingat hal-hal kecil yang membuatmu bahagia.",
    "Aku berjanji akan selalu ada untukmu, dalam suka dan duka.",
    "Aku berjanji akan mencintaimu selamanya, tanpa syarat dan tanpa ragu."
];

const photoCaptions = [
    "ini momen pertama kita bisa keluar bareng, dan disaat itu kita pertama kali bertemu🥰, jadi kangen rasanya kalo keinget momen itu.",
    "dan inii hari kedua kita jalan, kita saat itu pergi ngopi bareng😍",
    "saat itu kita gatau mau kemana sepulang sekolah, jadi kita memutuskan untuk ke sungai sambil menikmati suara air yang gemercik🫂",
    "hari itu kita berencana untuk keluar jalan-jalan💕",
    "kaloo inii kita rencananya ke kantin, sebelum dia tampil hehehe🤗",
    "nahhh inii adalahh harispecial banget buat akuu, karena akuu lagi ultah hehehe, terus momen yang buat bahagia banget adalah dia memberi aku hadiah yang sangat berharga bagiku, yaitu dia datang di saat aku ulang tahun, terimakasih banyak yaa sayangkuu udah memberi yang terbaik buat akuu hehehe❤️💖",
    "pulang sekolah dia selalu sempetin untuk ke rumah akuu, terimakasih yaa bb udah selalu nge usahain akuu, nahh di saat itu kita merasa bosan jadi kita foto-foto menggunakan laptop, btw Gemaassshhh sekaliii sihhh poto kitaaa💋",
    "ini foto pertama kita foto bareng, karna sebelumnya ngga jadi-jadi untuk foto hehe, disitu aku merasa canggung sekali hehehe💕",
    "disaat itu kita habis pulang dari belanja untuk persiapan dia peraktek✨",
    "setelah dari kantin kita duduk-duduk, tetapi di situ aku ngambek karna tau dia chattan sama mantanyaa😡",
    "kalo ini akuu diajakin ngopi sama diaa bersama teman-teman dia jugaa di navass😋",
    "inii jugaa kita fotoo setelah pulang sekolahh, btw dia lucuu bangett aarrgghhh😍😍",
    "nahh di hari ituu kita kebetulan samaa-samaa pake baju jurusan, jadi kita foto bareng dehhh🤗",
    "di hari ituu ada upacara menggunakan baju batik, jadi kitaa fotbar lagii hehehehe😋",
    "saatt ituu akuu diajak ke kantin sama diiaa, dianya baru selesai pelajar olahragaa",
    "waktu ituu kita emang sudah ada rencana untuk nonton bioskop, tetapi dianya gabisa kalo hari liburr, soalnya ga di izinin main, tapi dia berusaha untuk ijin keluar untuk nonton bareng akuu, wallaupun izinya bukan ijin mau nonton sihh, tapiii seruu bangett koo, diaa sampe tertidur ga melihat film nya sampe abiss, setelah selesai menonton dia kepo sama ceritanyaaa🙄, siapa suruhh boboo yaa kannn😋",
    "kalauu inii di sekolah ada acara maulid nabi, jadi semua siswa harus menggunakan baju muslim, kata diaa eman sihh kalo ga fotbar kan udah sama bajunya putih², dan ahirnya waktu mauu pulang kitaa foto duluu 💖💖",
    "waktuu ituu adaa koser dewa di stadion noto, kebetulan dia udah beli tiketnyaaa, tapii dia berangkat bareng masnyaaa, nahh akuu kan jugaa mauu, tapii akuu ga beli tiketnyaa, jadi terpaksa harus mencari jalan untuk menemui diaa dii dalem stadion, setelahh ituu alhamdulillahh aku bisaa masuk ke dalem stadion, nah disituu aku langsung nyari dianya, dan untungnyaa keteemuuu hehehe😋, dan kita bisa melihat konser bareng², seruuu bangettt🥰🥰",
    "kalauu inii akuu emang mau nonton skaga main di gor, ehh ternyata dia mauu ikutt katanyaaa, tapi dia di anter sama mas nyaa, diaa bilang akuu mau ikutt dong sporteran katanyaa gituu, yaudahh sekalian kitaa nonton futsal bareng², seruu bangett bisa nonton bareng diaa, akuu sukaa sekalii, terimakasih yaa udah selalu nge usahain akuuu🥺🥺",
    "di sekolahh di suruh menggunakan baju muslim, karena memperingati hari santrii",
    "sepulang sekolahh akuu ajak dia main kerumah akuu, nahh teruss ibuuk aku ngajak nonton film bareng² katanyaa, jadii kitaaa nonton film lagii dehh😊",
    "kalauu inii akuu jemput diaa dari pulang kerja kelompok, katanyaa mauu main kerumah akuu😚",
    "sesudah foto di sekolah, kita kita foto lagii waktuu sesudah sampai di rumah aku, seruuu bangett dehh pokonya di harii ituu bisa ketemu sama dia😻😻",
    "kalauu yang inii kitaa sepulang sekolahh langsung mampir ke gacoan buat makann, seruu bangett tauu disituu karna bisa ngobrol, bercandaa,  pokonyaa seruu bangett dehhh sampai gabisa di jelasin pakai kata² 🫰🏻🥰🥰"
];

const secretMessages = [
    "Psst... Aku lebih mencintaimu daripada kopi di pagi hari!",
    "Rahasia: Aku masih tersipu-sipu setiap kali memikirkanmu.",
    "Fakta rahasia: Kamu adalah screensaver di pikiranku.",
    "Aku punya rahasia: Hatiku berdebar lebih kencang setiap kali kamu tersenyum.",
    "Rahasia kecil: Aku menyimpan semua pesanmu karena mereka membuat hariku lebih cerita."
];

// Inisialisasi tanggal mulai hubungan (GANTI DENGAN TANGGAL KALIAN)
const startDate = new Date('2025-05-22').getTime();

// Elemen DOM
const newMessageBtn = document.getElementById('newMessageBtn');
const loveMessage = document.getElementById('loveMessage');
const memoryCard = document.getElementById('memoryCard');
const messageCard = document.getElementById('messageCard');
const countdownCard = document.getElementById('countdownCard');
const promiseCard = document.getElementById('promiseCard');
const photoModal = document.getElementById('photoModal');
const messageModal = document.getElementById('messageModal');
const modalImage = document.getElementById('modalImage');
const modalCaption = document.getElementById('modalCaption');
const modalMessage = document.getElementById('modalMessage');
const closeModal = document.querySelectorAll('.close-modal');
const photoItems = document.querySelectorAll('.photo-item');
const playBtn = document.getElementById('playBtn');
const pauseBtn = document.getElementById('pauseBtn');
const volumeUp = document.getElementById('volumeUp');
const volumeDown = document.getElementById('volumeDown');
const loveSong = document.getElementById('loveSong');
const secretBtn = document.getElementById('secretBtn');

// Fungsi untuk mendapatkan pesan acak
function getRandomMessage() {
    const randomIndex = Math.floor(Math.random() * loveMessages.length);
    return loveMessages[randomIndex];
}

// Fungsi untuk mendapatkan janji acak
function getRandomPromise() {
    const randomIndex = Math.floor(Math.random() * promises.length);
    return promises[randomIndex];
}

// Fungsi untuk mendapatkan pesan rahasia acak
function getRandomSecretMessage() {
    const randomIndex = Math.floor(Math.random() * secretMessages.length);
    return secretMessages[randomIndex];
}

// Fungsi untuk update countdown
function updateCountdown() {
    const now = new Date().getTime();
    const distance = now - startDate;
    
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
    document.getElementById('days').textContent = days;
    document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
    document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
}

// Fungsi untuk membuat efek konfeti
function createConfetti() {
    const colors = ['#ff4081', '#e91e63', '#ff79a8', '#ffafbd', '#ffc3a0'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'heart';
        confetti.style.width = '15px';
        confetti.style.height = '15px';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.position = 'fixed';
        confetti.style.top = '0';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.animation = `fall ${Math.random() * 3 + 2}s linear forwards`;
        confetti.style.zIndex = '1000';
        
        document.body.appendChild(confetti);
        
        // Hapus confetti setelah animasi selesai
        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}

// Tambahkan style untuk animasi confetti falling
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Event Listeners
newMessageBtn.addEventListener('click', function() {
    loveMessage.style.opacity = '0';
    setTimeout(() => {
        loveMessage.textContent = getRandomMessage();
        loveMessage.style.opacity = '1';
        loveMessage.style.animation = 'pulse 0.5s ease';
        
        // Efek konfeti untuk pesan baru
        createConfetti();
        
        setTimeout(() => {
            loveMessage.style.animation = '';
        }, 500);
    }, 300);
});

memoryCard.addEventListener('click', function() {
    // Tampilkan modal dengan foto dan caption acak
    const randomIndex = Math.floor(Math.random() * photoCaptions.length);
    modalImage.src = `https://via.placeholder.com/500/ffafbd/ffffff?text=Kenangan+Indah+${randomIndex + 1}`;
    modalCaption.textContent = photoCaptions[randomIndex];
    photoModal.style.display = 'flex';
    
    // Efek heartbeat pada heart elements
    const hearts = document.querySelectorAll('.heart');
    hearts.forEach(heart => {
        heart.style.animation = 'heartbeat 0.5s ease';
        setTimeout(() => {
            heart.style.animation = 'float 5s infinite ease-in-out';
        }, 500);
    });
});

messageCard.addEventListener('click', function() {
    // Tampilkan modal dengan pesan cinta
    modalMessage.textContent = getRandomMessage();
    messageModal.style.display = 'flex';
});

countdownCard.addEventListener('click', function() {
    const daysTogether = Math.floor((new Date().getTime() - startDate) / (1000 * 60 * 60 * 24));
    alert(`Kita sudah bersama selama ${daysTogether} hari! 💖\nAku bersyukur untuk setiap momen bersamamu.`);
    
    // Efek visual pada countdown
    const countdownItems = document.querySelectorAll('.countdown-item');
    countdownItems.forEach(item => {
        item.style.transform = 'scale(1.1)';
        setTimeout(() => {
            item.style.transform = 'scale(1)';
        }, 300);
    });
});

promiseCard.addEventListener('click', function() {
    // Tampilkan modal dengan janji
    modalMessage.textContent = getRandomPromise();
    messageModal.style.display = 'flex';
});

// Tutup modal
closeModal.forEach(button => {
    button.addEventListener('click', function() {
        photoModal.style.display = 'none';
        messageModal.style.display = 'none';
    });
});

// Tutup modal ketika klik di luar konten
window.addEventListener('click', function(event) {
    if (event.target === photoModal) {
        photoModal.style.display = 'none';
    }
    if (event.target === messageModal) {
        messageModal.style.display = 'none';
    }
});

// Event untuk foto di gallery
photoItems.forEach((item, index) => {
    item.addEventListener('click', function() {
        modalImage.src = `https://via.placeholder.com/500/ffafbd/ffffff?text=Kenangan+Indah+${index + 1}`;
        modalCaption.textContent = photoCaptions[index] || "Momen indah kita bersama";
        photoModal.style.display = 'flex';
    });
});

// Kontrol musik
playBtn.addEventListener('click', function() {
    loveSong.play().catch(e => {
        alert("Tidak dapat memutar musik. Pastikan Anda telah menambahkan file musik yang valid di folder assets.");
        console.log("Error playing audio:", e);
    });
});

pauseBtn.addEventListener('click', function() {
    loveSong.pause();
});

volumeUp.addEventListener('click', function() {
    if (loveSong.volume < 1) {
        loveSong.volume = Math.min(1, loveSong.volume + 0.1);
    }
});

volumeDown.addEventListener('click', function() {
    if (loveSong.volume > 0) {
        loveSong.volume = Math.max(0, loveSong.volume - 0.1);
    }
});

// Pesan rahasia
secretBtn.addEventListener('click', function() {
    const secretMessage = getRandomSecretMessage();
    
    // Buat notifikasi khusus dengan styling yang lebih baik
    const notification = document.createElement('div');
    notification.className = 'secret-notification';
    notification.textContent = secretMessage;
    
    document.body.appendChild(notification);
    
    // Hapus notifikasi setelah 3 detik
    setTimeout(() => {
        notification.style.animation = 'fadeIn 0.3s ease reverse';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
    
    // Efek konfeti untuk pesan rahasia
    createConfetti();
});

// Tambahkan efek hover pada card
const cards = document.querySelectorAll('.card');
cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px)';
        this.style.boxShadow = '0 15px 25px rgba(0, 0, 0, 0.15)';
        this.style.background = 'rgba(255, 255, 255, 0.9)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.08)';
        this.style.background = 'rgba(255, 255, 255, 0.7)';
    });
});

// Inisialisasi
document.addEventListener('DOMContentLoaded', function() {
    updateCountdown();
    setInterval(updateCountdown, 1000);
    
    // Tambahkan efek loading sementara
    loveMessage.innerHTML = '<div class="loading"></div>';
    setTimeout(() => {
        loveMessage.textContent = getRandomMessage();
    }, 1000);
    
    // Tambahkan heart beat effect secara periodik
    setInterval(() => {
        const randomHeart = document.querySelector('.heart');
        if (randomHeart) {
            randomHeart.style.animation = 'heartbeat 0.5s ease';
            setTimeout(() => {
                randomHeart.style.animation = 'float 5s infinite ease-in-out';
            }, 500);
        }
    }, 5000);
});

// Efek ketik untuk pesan pertama
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.innerHTML = '';
    
    function typing() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(typing, speed);
        }
    }
    
    typing();
}

// Jalankan efek ketik setelah halaman dimuat
window.addEventListener('load', function() {
    setTimeout(() => {
        typeWriter(loveMessage, loveMessage.textContent);
    }, 1000);


});