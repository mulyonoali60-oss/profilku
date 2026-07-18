// ==================== MOBILE MENU TOGGLE ====================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

// Toggle menu saat hamburger diklik
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Tutup menu saat link diklik
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ==================== CONTACT FORM SUBMISSION ====================
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    // Ambil data form
    const nama = document.getElementById('nama').value;
    const email = document.getElementById('email').value;
    const telepon = document.getElementById('telepon').value;
    const pesan = document.getElementById('pesan').value;

    // Validasi form
    if (!nama || !email || !pesan) {
        alert('Mohon isi semua field yang wajib!');
        return;
    }

    // Validasi email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Format email tidak valid!');
        return;
    }

    // Simulasi pengiriman form
    console.log('Data Form:', {
        nama: nama,
        email: email,
        telepon: telepon,
        pesan: pesan,
        timestamp: new Date().toLocaleString('id-ID')
    });

    // Tampilkan pesan sukses
    showSuccessMessage();

    // Reset form
    contactForm.reset();
});

// Fungsi untuk menampilkan pesan sukses
function showSuccessMessage() {
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.innerHTML = `
        <div class="success-content">
            <i class="fas fa-check-circle"></i>
            <p>Terima kasih! Pesan Anda telah terkirim. Kami akan segera meresponnya.</p>
        </div>
    `;

    // Tambahkan gaya CSS untuk pesan sukses
    const style = document.createElement('style');
    style.textContent = `
        .success-message {
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #4CAF50, #45a049);
            color: white;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 2000;
            animation: slideIn 0.3s ease;
        }

        .success-content {
            display: flex;
            align-items: center;
            gap: 12px;
        }

        .success-content i {
            font-size: 24px;
        }

        .success-content p {
            margin: 0;
            font-weight: 500;
        }

        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }

        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }

        .success-message.hide {
            animation: slideOut 0.3s ease;
        }

        @media (max-width: 768px) {
            .success-message {
                left: 20px;
                right: auto;
                max-width: 300px;
            }
        }
    `;
    document.head.appendChild(style);

    // Tambahkan pesan ke halaman
    document.body.appendChild(successMessage);

    // Hapus pesan sukses setelah 5 detik
    setTimeout(() => {
        successMessage.classList.add('hide');
        setTimeout(() => {
            successMessage.remove();
        }, 300);
    }, 5000);
}

// ==================== SCROLL ANIMATIONS ====================
// Tambahkan efek fade-in saat scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observasi elemen yang ingin di-animate
document.addEventListener('DOMContentLoaded', () => {
    const elementsToObserve = document.querySelectorAll(
        '.program-card, .stat-item, .visi-card, .misi-card, .galeri-item'
    );

    elementsToObserve.forEach(element => {
        observer.observe(element);
    });
});

// Tambahkan CSS untuk fade-in animation
const animationStyle = document.createElement('style');
animationStyle.textContent = `
    .program-card, .stat-item, .visi-card, .misi-card, .galeri-item {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }

    .program-card.fade-in, .stat-item.fade-in, .visi-card.fade-in, 
    .misi-card.fade-in, .galeri-item.fade-in {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(animationStyle);

// ==================== SMOOTH SCROLL BEHAVIOR ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==================== NAVBAR BACKGROUND ON SCROLL ====================
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.2)';
    } else {
        navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    }
});

// ==================== WHATSAPP INTEGRATION (OPTIONAL) ====================
// Fungsi untuk membuka WhatsApp dengan pesan default
function openWhatsApp() {
    const phoneNumber = '62812345678'; // Ganti dengan nomor WhatsApp sekolah
    const message = 'Halo, saya ingin mengetahui lebih lanjut tentang SMK Negeri 1 Contoh';
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}

// ==================== UTILITY FUNCTIONS ====================

// Fungsi untuk format tanggal
function formatDate(date) {
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };
    return new Date(date).toLocaleDateString('id-ID', options);
}

// Fungsi untuk scroll ke top halaman
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Tombol scroll to top (opsional)
let scrollTopButton = null;

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        if (!scrollTopButton) {
            createScrollTopButton();
        }
        scrollTopButton.style.opacity = '1';
        scrollTopButton.style.visibility = 'visible';
    } else {
        if (scrollTopButton) {
            scrollTopButton.style.opacity = '0';
            scrollTopButton.style.visibility = 'hidden';
        }
    }
});

function createScrollTopButton() {
    scrollTopButton = document.createElement('button');
    scrollTopButton.className = 'scroll-top-btn';
    scrollTopButton.innerHTML = '<i class="fas fa-chevron-up"></i>';
    scrollTopButton.addEventListener('click', scrollToTop);
    document.body.appendChild(scrollTopButton);

    const style = document.createElement('style');
    style.textContent = `
        .scroll-top-btn {
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            background: linear-gradient(135deg, #DC143C, #B22222);
            color: white;
            border: none;
            border-radius: 50%;
            font-size: 20px;
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transition: opacity 0.3s ease, visibility 0.3s ease;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 999;
        }

        .scroll-top-btn:hover {
            transform: translateY(-5px);
            box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
        }

        @media (max-width: 768px) {
            .scroll-top-btn {
                bottom: 20px;
                right: 20px;
                width: 45px;
                height: 45px;
                font-size: 18px;
            }
        }
    `;
    document.head.appendChild(style);
}

// ==================== DYNAMIC CONTENT LOADING ====================
// Contoh: Memuat konten dinamis dari API (bisa disesuaikan)
async function loadDynamicContent() {
    try {
        // Contoh pemanggilan API (sesuaikan dengan backend Anda)
        // const response = await fetch('/api/school-info');
        // const data = await response.json();
        // updatePageContent(data);
        console.log('Dynamic content loading system ready');
    } catch (error) {
        console.error('Error loading dynamic content:', error);
    }
}

// Panggil fungsi ketika halaman dimuat
document.addEventListener('DOMContentLoaded', () => {
    loadDynamicContent();
});

// ==================== PRINT FUNCTION ====================
function printPage() {
    window.print();
}

// ==================== COPY TO CLIPBOARD ====================
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert('Teks telah disalin ke clipboard!');
    }).catch(err => {
        console.error('Gagal menyalin teks:', err);
    });
}

console.log('Website SMK Negeri 1 Contoh telah dimuat dengan sukses!');
