// Inisialisasi efek salju
function createSnowflakes() {
    const snowContainer = document.querySelector('.snowflakes');
    const flakeCount = 50; // Jumlah salju

    for (let i = 0; i < flakeCount; i++) {
        const flake = document.createElement('div');
        flake.classList.add('snowflake');

        // Ukuran acak
        const size = Math.random() * 10 + 5; // 5px to 15px
        flake.style.width = `${size}px`;
        flake.style.height = `${size}px`;

        // Posisi horizontal acak
        flake.style.left = `${Math.random() * 100}%`;

        // Animasi dengan durasi dan delay acak
        const duration = Math.random() * 10 + 10; // 10s to 20s
        const delay = Math.random() * -20; // Delay negatif untuk mulai acak
        flake.style.animationDuration = `${duration}s`;
        flake.style.animationDelay = `${delay}s`;

        snowContainer.appendChild(flake);
    }
}

// Update tahun di footer
document.getElementById('currentYear').textContent = new Date().getFullYear();

// Efek glitch teks judul (opsional)
function triggerGlitch() {
    const glitchText = document.querySelector('.glitch-text');
    glitchText.classList.add('glitch-active');
    setTimeout(() => glitchText.classList.remove('glitch-active'), 300);
}
// Jalankan glitch setiap 5 detik (opsional)
setInterval(triggerGlitch, 5000);

// Tambahkan kelas saat di-scroll untuk animasi
window.addEventListener('scroll', () => {
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (cardTop < windowHeight - 50) {
            card.classList.add('card-visible');
        }
    });
});

// Jalankan fungsi saat halaman dimuat
document.addEventListener('DOMContentLoaded', function() {
    createSnowflakes();
    console.log('Portfolio website siap!');
});