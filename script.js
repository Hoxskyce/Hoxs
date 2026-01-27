// ==============================
// ENHANCED PORTFOLIO SCRIPT
// ==============================

// Konfigurasi
const CONFIG = {
    particles: {
        count: 15,
        colors: ['#6c63ff', '#ff00c1', '#00ffea', '#a5b4fc']
    },
    effects: {
        parallax: true,
        smoothScroll: true,
        animations: true
    }
};

// State Management
const appState = {
    isPlaying: false,
    isLoading: true,
    scrollPosition: 0,
    mousePosition: { x: 0, y: 0 }
};

// ==============================
// LOADING SCREEN
// ==============================
class LoadingScreen {
    constructor() {
        this.screen = document.querySelector('.loading-screen');
        this.dots = document.querySelectorAll('.loading-dots span');
        this.init();
    }

    init() {
        // Simulate loading process
        setTimeout(() => {
            this.hide();
        }, 2000);
    }

    hide() {
        this.screen.classList.add('hidden');
        setTimeout(() => {
            this.screen.style.display = 'none';
            appState.isLoading = false;
            // Inisialisasi efek setelah loading selesai
            this.initPostLoadEffects();
        }, 500);
    }

    initPostLoadEffects() {
        // Animasi untuk elemen yang muncul setelah loading
        document.querySelectorAll('.card').forEach((card, index) => {
            setTimeout(() => {
                card.style.animation = 'cardEnter 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards';
            }, index * 100);
        });
    }
}

// ==============================
// FLOATING PARTICLES
// ==============================
class ParticleSystem {
    constructor() {
        this.container = document.querySelector('.floating-particles');
        this.particles = [];
        this.init();
    }

    init() {
        for (let i = 0; i < CONFIG.particles.count; i++) {
            this.createParticle();
        }
        this.animate();
    }

    createParticle() {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Random properties
        const size = Math.random() * 10 + 5;
        const color = CONFIG.particles.colors[Math.floor(Math.random() * CONFIG.particles.colors.length)];
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const duration = Math.random() * 20 + 10;
        const delay = Math.random() * 5;
        
        particle.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            left: ${x}%;
            top: ${y}%;
            opacity: ${Math.random() * 0.4 + 0.1};
            animation-duration: ${duration}s;
            animation-delay: ${delay}s;
        `;
        
        this.container.appendChild(particle);
        this.particles.push({
            element: particle,
            x, y,
            speedX: (Math.random() - 0.5) * 0.5,
            speedY: (Math.random() - 0.5) * 0.5
        });
    }

    animate() {
        if (!appState.isLoading) {
            this.particles.forEach(particle => {
                let x = parseFloat(particle.element.style.left);
                let y = parseFloat(particle.element.style.top);
                
                x += particle.speedX;
                y += particle.speedY;
                
                // Wrap around edges
                if (x > 100) x = 0;
                if (x < 0) x = 100;
                if (y > 100) y = 0;
                if (y < 0) y = 100;
                
                particle.element.style.left = x + '%';
                particle.element.style.top = y + '%';
            });
        }
        requestAnimationFrame(() => this.animate());
    }
}

// ==============================
// ENHANCED AUDIO PLAYER
// ==============================
class EnhancedAudioPlayer {
    constructor() {
        this.audio = document.getElementById('bgMusic');
        this.playPauseBtn = document.getElementById('playPauseBtn');
        this.playIcon = document.getElementById('playIcon');
        this.volumeSlider = document.getElementById('volumeSlider');
        this.volumeValue = document.getElementById('volumeValue');
        this.volumeIcon = document.getElementById('volumeIcon');
        this.progressBar = document.getElementById('progressBar');
        this.progress = document.getElementById('progress');
        this.currentTimeEl = document.getElementById('currentTime');
        this.durationEl = document.getElementById('duration');
        this.visualizer = document.getElementById('visualizer');
        this.init();
    }

    init() {
        this.setupAudioContext();
        this.setupEventListeners();
        this.updateUI();
    }

    setupAudioContext() {
        // Setup Web Audio API untuk visualizer
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            this.analyser = this.audioContext.createAnalyser();
            this.source = this.audioContext.createMediaElementSource(this.audio);
            this.source.connect(this.analyser);
            this.analyser.connect(this.audioContext.destination);
            this.analyser.fftSize = 256;
            
            this.setupVisualizer();
        } catch (e) {
            console.log('Web Audio API tidak didukung:', e);
        }
    }

    setupVisualizer() {
        if (!this.visualizer) return;
        
        const bufferLength = this.analyser.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        canvas.width = 200;
        canvas.height = 40;
        this.visualizer.appendChild(canvas);
        
        const draw = () => {
            if (!appState.isPlaying) {
                requestAnimationFrame(draw);
                return;
            }
            
            this.analyser.getByteFrequencyData(dataArray);
            
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = 'rgba(108, 99, 255, 0.1)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            const barWidth = (canvas.width / bufferLength) * 2.5;
            let barHeight;
            let x = 0;
            
            for (let i = 0; i < bufferLength; i++) {
                barHeight = dataArray[i] / 2;
                
                const gradient = ctx.createLinearGradient(0, canvas.height - barHeight, 0, canvas.height);
                gradient.addColorStop(0, '#6c63ff');
                gradient.addColorStop(1, '#ff00c1');
                
                ctx.fillStyle = gradient;
                ctx.fillRect(x, canvas.height - barHeight, barWidth, barHeight);
                
                x += barWidth + 1;
            }
            
            requestAnimationFrame(draw);
        };
        
        draw();
    }

    setupEventListeners() {
        // Play/Pause
        this.playPauseBtn.addEventListener('click', () => this.togglePlayPause());
        
        // Volume Control
        this.volumeSlider.addEventListener('input', (e) => {
            const value = e.target.value;
            this.audio.volume = value / 100;
            this.volumeValue.textContent = `${value}%`;
            this.updateVolumeIcon(value);
        });
        
        // Progress Bar
        this.progressBar.addEventListener('click', (e) => {
            const rect = this.progressBar.getBoundingClientRect();
            const pos = (e.clientX - rect.left) / rect.width;
            this.audio.currentTime = pos * this.audio.duration;
        });
        
        // Audio Events
        this.audio.addEventListener('timeupdate', () => this.updateProgress());
        this.audio.addEventListener('loadedmetadata', () => this.updateDuration());
        this.audio.addEventListener('ended', () => this.onEnded());
        this.audio.addEventListener('play', () => this.onPlay());
        this.audio.addEventListener('pause', () => this.onPause());
        
        // Spacebar untuk play/pause
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space' && !e.target.matches('input, textarea')) {
                e.preventDefault();
                this.togglePlayPause();
            }
        });
    }

    togglePlayPause() {
        if (this.audio.paused) {
            this.audio.play().then(() => {
                appState.isPlaying = true;
                this.playIcon.classList.remove('fa-play');
                this.playIcon.classList.add('fa-pause');
                this.playPauseBtn.setAttribute('aria-label', 'Jeda musik');
                
                // Resume Audio Context jika diperlukan
                if (this.audioContext && this.audioContext.state === 'suspended') {
                    this.audioContext.resume();
                }
            }).catch(e => {
                console.log('Gagal memutar audio:', e);
                // Fallback visual
                this.playIcon.classList.remove('fa-play');
                this.playIcon.classList.add('fa-pause');
                appState.isPlaying = true;
            });
        } else {
            this.audio.pause();
            appState.isPlaying = false;
            this.playIcon.classList.remove('fa-pause');
            this.playIcon.classList.add('fa-play');
            this.playPauseBtn.setAttribute('aria-label', 'Putar musik');
        }
    }

    updateProgress() {
        const currentTime = this.audio.currentTime;
        const duration = this.audio.duration;
        
        if (duration) {
            const progressPercent = (currentTime / duration) * 100;
            this.progress.style.width = `${progressPercent}%`;
            this.currentTimeEl.textContent = this.formatTime(currentTime);
        }
    }

    updateDuration() {
        if (this.audio.duration) {
            this.durationEl.textContent = this.formatTime(this.audio.duration);
        }
    }

    updateVolumeIcon(value) {
        const vol = parseInt(value);
        if (vol === 0) {
            this.volumeIcon.className = 'fas fa-volume-mute';
        } else if (vol < 50) {
            this.volumeIcon.className = 'fas fa-volume-down';
        } else {
            this.volumeIcon.className = 'fas fa-volume-up';
        }
    }

    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    }

    onPlay() {
        this.playPauseBtn.classList.add('playing');
    }

    onPause() {
        this.playPauseBtn.classList.remove('playing');
    }

    onEnded() {
        this.playIcon.classList.remove('fa-pause');
        this.playIcon.classList.add('fa-play');
        appState.isPlaying = false;
    }

    updateUI() {
        this.volumeValue.textContent = `${this.volumeSlider.value}%`;
        this.updateVolumeIcon(this.volumeSlider.value);
    }
}

// ==============================
// SMOOTH SCROLL & NAVIGATION
// ==============================
class SmoothNavigation {
    constructor() {
        this.navLinks = document.querySelectorAll('.nav-link');
        this.backToTopBtn = document.getElementById('backToTop');
        this.init();
    }

    init() {
        // Smooth scroll untuk navigation
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                    
                    // Update active nav link
                    this.navLinks.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                }
            });
        });
        
        // Back to Top
        if (this.backToTopBtn) {
            window.addEventListener('scroll', () => this.handleScroll());
            this.backToTopBtn.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
        }
        
        // Active nav link berdasarkan scroll
        window.addEventListener('scroll', () => this.updateActiveNav());
    }

    handleScroll() {
        const scrollY = window.scrollY;
        appState.scrollPosition = scrollY;
        
        if (this.backToTopBtn) {
            if (scrollY > 300) {
                this.backToTopBtn.classList.add('visible');
            } else {
                this.backToTopBtn.classList.remove('visible');
            }
        }
    }

    updateActiveNav() {
        const sections = document.querySelectorAll('section[id]');
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                this.navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
}

// ==============================
// ANIMATION EFFECTS
// ==============================
class AnimationEffects {
    constructor() {
        this.init();
    }

    init() {
        // Parallax effect
        if (CONFIG.effects.parallax) {
            window.addEventListener('scroll', () => this.parallaxEffect());
        }
        
        // Animate elements on scroll
        this.animateOnScroll();
        
        // Hover effects for cards
        this.setupCardHover();
    }

    parallaxEffect() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.05}px)`;
        }
        
        // Floating particles speed based on scroll
        const particles = document.querySelectorAll('.particle');
        particles.forEach(particle => {
            const speed = 1 + (scrolled * 0.0005);
            const duration = parseFloat(particle.style.animationDuration);
            particle.style.animationDuration = `${duration / speed}s`;
        });
    }

    animateOnScroll() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate__animated', 'animate__fadeInUp');
                    
                    // Animate skill bars
                    if (entry.target.id === 'skills') {
                        setTimeout(() => {
                            this.animateSkillBars();
                        }, 300);
                    }
                }
            });
        }, { threshold: 0.1 });
        
        document.querySelectorAll('.card, .project-item').forEach(el => observer.observe(el));
    }

    animateSkillBars() {
        const skillBars = document.querySelectorAll('.skill-level');
        skillBars.forEach(bar => {
            const width = bar.style.getPropertyValue('--target-width');
            bar.style.width = width;
        });
    }

    setupCardHover() {
        const cards = document.querySelectorAll('.card');
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateY = (x - centerX) / 25;
                const rotateX = (centerY - y) / 25;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
            });
        });
    }
}

// ==============================
// INITIALIZATION
// ==============================
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Portfolio Hox Enhanced dimuat!');
    
    // Inisialisasi komponen (TANPA CustomCursor)
    const loading = new LoadingScreen();
    const particles = new ParticleSystem();
    const audioPlayer = new EnhancedAudioPlayer();
    const navigation = new SmoothNavigation();
    const animations = new AnimationEffects();
    
    // Set current year
    document.getElementById('currentYear').textContent = new Date().getFullYear();
    
    // Typing effect untuk tagline
    setTimeout(() => {
        typeWriterEffect();
    }, 2500);
    
    // Initialize skill bars with CSS custom properties
    initializeSkillBars();
    
    // Add random emoji to footer sometimes
    addFunEffects();
    
    // Snowflake effect
    createSnowflakes();
});

// ==============================
// HELPER FUNCTIONS
// ==============================
function typeWriterEffect() {
    const tagline = document.querySelector('.tagline');
    if (!tagline) return;
    
    const text = "Game Developer | Web Developer";
    tagline.textContent = '';
    
    let i = 0;
    function type() {
        if (i < text.length) {
            tagline.textContent += text.charAt(i);
            i++;
            setTimeout(type, 50);
        }
    }
    setTimeout(type, 100);
}

function initializeSkillBars() {
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach(item => {
        const bar = item.querySelector('.skill-level');
        const percent = item.querySelector('.skill-percent');
        const targetWidth = bar.style.getPropertyValue('--target-width');
        
        // Set initial width to 0 for animation
        bar.style.width = '0%';
        
        // Animate after a delay
        setTimeout(() => {
            bar.style.width = targetWidth;
            if (percent) {
                percent.style.opacity = '1';
                percent.style.transform = 'translateX(0)';
            }
        }, 500);
    });
}

function addFunEffects() {
    // Random glitch effect sometimes
    setInterval(() => {
        if (Math.random() > 0.7) {
            const glitchText = document.querySelector('.glitch-text');
            glitchText.style.animation = 'none';
            setTimeout(() => {
                glitchText.style.animation = 'glitch 5s infinite';
            }, 10);
        }
    }, 10000);
    
    // Random particle burst
    setInterval(() => {
        if (Math.random() > 0.8) {
            createParticleBurst();
        }
    }, 15000);
}

function createParticleBurst() {
    const colors = ['#6c63ff', '#ff00c1', '#00ffea'];
    for (let i = 0; i < 10; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            width: ${Math.random() * 10 + 5}px;
            height: ${Math.random() * 10 + 5}px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            border-radius: 50%;
            pointer-events: none;
            z-index: 999;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: burst 1s forwards;
        `;
        
        document.body.appendChild(particle);
        setTimeout(() => particle.remove(), 1000);
    }
    
    // Add burst animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes burst {
            0% {
                transform: scale(0) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: scale(1) rotate(180deg) translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Snowflake effect
function createSnowflakes() {
    const snowflakesContainer = document.querySelector('.snowflakes');
    const snowflakeCount = 50;
    
    for (let i = 0; i < snowflakeCount; i++) {
        const snowflake = document.createElement('div');
        snowflake.classList.add('snowflake');
        
        // Ukuran random
        const size = Math.random() * 10 + 5;
        snowflake.style.width = `${size}px`;
        snowflake.style.height = `${size}px`;
        
        // Posisi awal random
        snowflake.style.left = `${Math.random() * 100}vw`;
        
        // Animasi
        const duration = Math.random() * 10 + 10;
        snowflake.style.animationDuration = `${duration}s`;
        snowflake.style.animationDelay = `${Math.random() * 5}s`;
        
        // Opacity random
        snowflake.style.opacity = Math.random() * 0.5 + 0.3;
        
        snowflakesContainer.appendChild(snowflake);
    }
}

// Error handling
window.addEventListener('error', function(e) {
    console.error('Error:', e);
    
    // Graceful degradation untuk audio
    if (e.target.tagName === 'AUDIO') {
        const playBtn = document.getElementById('playPauseBtn');
        if (playBtn) {
            playBtn.style.opacity = '0.5';
            playBtn.title = 'Audio tidak tersedia';
        }
    }
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // M untuk mute/unmute
    if (e.code === 'KeyM' && !e.target.matches('input, textarea')) {
        e.preventDefault();
        const audio = document.getElementById('bgMusic');
        audio.muted = !audio.muted;
    }
    
    // R untuk restart audio
    if (e.code === 'KeyR' && !e.target.matches('input, textarea')) {
        e.preventDefault();
        const audio = document.getElementById('bgMusic');
        audio.currentTime = 0;
    }
});