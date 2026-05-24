// Ambil semua elemen skill item
const skillItems = document.querySelectorAll('.skill-item');

// Animasi skill-item saat muncul di viewport
function animateSkillsOnScroll() {
    skillItems.forEach(function (item, i) {
        var rect = item.getBoundingClientRect();
        if (rect.top < window.innerHeight - 40) {
            setTimeout(function () {
                item.classList.add('visible');
            }, i * 120); // animasi berurutan
        }
    });
}

// Event listener untuk mengatur aktivitas skill item
skillItems.forEach(item => {
    // Cari bagian header di dalam item
    const header = item.querySelector('.skill-header');

    header.addEventListener('click', () => {
        // Cek apakah item ini sudah aktif
        const isActive = item.classList.contains('active');

        // Tutup semua item lain yang mungkin sedang terbuka (optional, biar rapi)
        skillItems.forEach(otherItem => {
            otherItem.classList.remove('active');
        });

        // Jika sebelumnya tidak aktif, maka buka. Jika sudah aktif, maka tertutup.
        if (!isActive) {
            item.classList.add('active');
        }
    });
});

// Efek foto about me tetap berwarna setelah diklik
window.addEventListener('DOMContentLoaded', function () {
    var aboutImg = document.querySelector('.about-image-wrapper img');
    if (aboutImg) {
        aboutImg.addEventListener('click', function () {
            aboutImg.classList.add('active');
        });
    }
});

// Animasi skill-item saat muncul di viewport
window.addEventListener('DOMContentLoaded', function () {
    animateSkillsOnScroll();
    window.addEventListener('scroll', animateSkillsOnScroll);
});