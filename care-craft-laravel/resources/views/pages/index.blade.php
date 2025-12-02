@extends('layouts.app')

@section('title', 'CARE CRAFT - Membantu Pedalaman Indonesia')

@section('content')
    <!-- Music Player -->
    <div class="music-player" id="musicPlayer" onclick="toggleMusic()">
        <div class="music-icon" id="musicIcon">🎵</div>
        <div class="music-text" id="musicText">Playing</div>
    </div>

    <!-- Hidden Audio Element -->
    <audio id="bgMusic" loop>
        <source src="{{ asset('asset/Audio/reflection.mp3') }}" type="audio/mpeg">
    </audio>

    <!-- Mobile Header -->
    <header class="mobile-header">
        <div class="header-content">
            <div class="logo">CARE CRAFT</div>
            <div class="header-actions">
                <button class="cart-btn" onclick="toggleCart()">
                    🛒
                    <span class="cart-count" id="cartCount">0</span>
                </button>
                <button class="profile-btn" onclick="goToProfile()" id="profileBtn">👤</button>
            </div>
        </div>
    </header>

    <!-- Main Content -->
    <main class="main-content">
        <!-- Hero Section with Video -->
        <section class="hero-section">
            <video id="hero-video" autoplay muted loop playsinline>
                <source src="{{ asset('asset/Video/Header.mp4') }}" type="video/mp4">
            </video>
            <div class="hero-content">
                <h1 class="hero-title">CARE CRAFT</h1>
                <p class="hero-subtitle">Menyatukan hati untuk membantu pedalaman Indonesia melalui donasi dan kerajinan tradisional</p>
                <button class="cta-primary" onclick="window.location.href='{{ route('profile') }}'">Mulai Berdonasi</button>
            </div>
        </section>

        <!-- User Welcome Section -->
        <div class="user-welcome" id="userWelcome" style="display: none;">
            <div class="welcome-text">Selamat datang, <span id="userName"></span>!</div>
            <button class="btn btn-outline-danger logout-btn" onclick="logoutUser()">Keluar</button>
        </div>

        <!-- Login Prompt -->
        <div class="login-prompt" id="loginPrompt" style="background: linear-gradient(135deg, #ff6b6b, #ff8e8e); color: white; border-radius: 24px; padding: 24px; margin: 24px 16px; text-align: center; display: none;">
            <h3 style="margin: 0 0 12px 0; font-size: 20px; font-weight: 800;">Dapatkan Pengalaman Penuh!</h3>
            <p style="margin: 0 0 20px 0; font-size: 15px; opacity: 0.95; line-height: 1.6;">Login untuk melakukan donasi, berbelanja produk kerajinan, dan melihat riwayat transaksi Anda</p>
            <button class="btn btn-light btn-login-prompt" onclick="goToProfile()" style="background: white; color: #ff6b6b; border: none; padding: 14px 32px; border-radius: 50px; font-weight: 700; cursor: pointer;">Login Sekarang</button>
        </div>

        <!-- Info Section with Images -->
        <section class="section py-5">
            <h2 class="section-title">Mengenal Pedalaman Indonesia</h2>
            <p class="section-subtitle">Memahami kondisi dan kehidupan masyarakat pedalaman untuk memberikan bantuan yang tepat</p>
            <div class="info-cards">
                <div class="info-card">
                    <div class="info-card-header">
                        <div class="info-icon">🏔️</div>
                        <h3 class="info-title">Kondisi Geografis</h3>
                    </div>
                    <div class="info-text">
                        <p>Pedalaman Indonesia memiliki kondisi geografis yang menantang dengan akses terbatas ke fasilitas umum. Medan yang sulit membuat distribusi bantuan memerlukan perencanaan khusus.</p>
                        <a href="{{ route('geo.info') }}" class="text-primary fw-semibold text-decoration-none d-inline-block mt-3">Pelajari Lebih Lanjut →</a>
                    </div>
                </div>
                <div class="info-card">
                    <div class="info-card-header">
                        <div class="info-icon">👨‍👩‍👧‍👦</div>
                        <h3 class="info-title">Kehidupan Masyarakat</h3>
                    </div>
                    <div class="info-text">
                        <p>Masyarakat pedalaman hidup dengan kesederhanaan namun kaya akan budaya dan tradisi. Mereka memiliki kearifan lokal yang luar biasa dalam mengelola sumber daya alam.</p>
                        <a href="{{ route('geo.info') }}" class="text-primary fw-semibold text-decoration-none d-inline-block mt-3">Pelajari Lebih Lanjut →</a>
                    </div>
                </div>
                <div class="info-card">
                    <div class="info-card-header">
                        <div class="info-icon">🎨</div>
                        <h3 class="info-title">Kerajinan Tradisional</h3>
                    </div>
                    <div class="info-text">
                        <p>Kerajinan tangan memiliki nilai seni tinggi dan dapat menjadi sumber penghasilan masyarakat. Setiap produk adalah hasil kerja keras dan keterampilan turun-temurun.</p>
                        <a href="{{ route('geo.info') }}" class="text-primary fw-semibold text-decoration-none d-inline-block mt-3">Pelajari Lebih Lanjut →</a>
                    </div>
                </div>
            </div>
        </section>

        <!-- Testimonials Section with Photos -->
        <section class="testimonials-section">
            <div class="section">
                <h2 class="section-title">Kata Mereka</h2>
                <p class="section-subtitle">Pengalaman para donatur yang telah membantu masyarakat pedalaman Indonesia</p>
            </div>
            <div class="testimonial-slider" id="testimonialSlider">
                <div class="testimonial-container">
                    <div class="testimonial-card">
                        <div class="testimonial-header">
                            <div class="testimonial-avatar">SD</div>
                            <div class="testimonial-info">
                                <div class="testimonial-author">Sari Dewi</div>
                                <div class="testimonial-location">Jakarta</div>
                            </div>
                        </div>
                        <p class="testimonial-text">"Sangat tersentuh melihat dampak nyata dari donasi saya. Anak-anak di pedalaman kini bisa sekolah dengan fasilitas yang lebih baik. Platform ini sangat transparan dan mudah digunakan."</p>
                    </div>
                    <div class="testimonial-card">
                        <div class="testimonial-header">
                            <div class="testimonial-avatar">AR</div>
                            <div class="testimonial-info">
                                <div class="testimonial-author">Ahmad Rizki</div>
                                <div class="testimonial-location">Bandung</div>
                            </div>
                        </div>
                        <p class="testimonial-text">"Selain berdonasi, saya juga suka membeli kerajinan tangan. Kualitasnya luar biasa dan ikut membantu ekonomi lokal. Senang bisa berkontribusi langsung kepada pengrajin."</p>
                    </div>
                    <div class="testimonial-card">
                        <div class="testimonial-header">
                            <div class="testimonial-avatar">MS</div>
                            <div class="testimonial-info">
                                <div class="testimonial-author">Maya Sinta</div>
                                <div class="testimonial-location">Surabaya</div>
                            </div>
                        </div>
                        <p class="testimonial-text">"Platform yang sangat transparan dan mudah digunakan. Saya bisa melihat dengan jelas kemana donasi saya disalurkan. Laporan yang diberikan sangat detail dan inspiring."</p>
                    </div>
                    <div class="testimonial-card">
                        <div class="testimonial-header">
                            <div class="testimonial-avatar">BP</div>
                            <div class="testimonial-info">
                                <div class="testimonial-author">Budi Prasetyo</div>
                                <div class="testimonial-location">Yogyakarta</div>
                            </div>
                        </div>
                        <p class="testimonial-text">"Produk kerajinannya berkualitas tinggi dengan harga yang fair. Saya merasa bangga bisa mendukung UMKM lokal sambil membantu masyarakat pedalaman untuk mandiri secara ekonomi."</p>
                    </div>
                </div>
            </div>
            <div class="scroll-indicator">← Geser untuk melihat lebih banyak →</div>
        </section>

        <!-- Products Section with Real Images -->
        <section class="section" id="productsSection">
            <div class="d-flex justify-content-between align-items-center mb-4 px-3">
                <div>
                    <h2 class="section-title mb-2">Kerajinan & Makanan</h2>
                    <p class="section-subtitle mb-0">Dukung ekonomi pedalaman dengan membeli produk berkualitas</p>
                </div>
                <a href="{{ route('products.detail') }}" class="text-primary fw-bold text-decoration-none" style="font-size: 14px; white-space: nowrap;">Lihat Semua →</a>
            </div>
            <div class="products-grid">
                <div class="product-card">
                    <div class="product-image" style="background-image: url(https://tse1.mm.bing.net/th/id/OIP.bzKmG6dlW_DKDMU6rmXy9wHaHa?pid=Api&P=0&h=180);"></div>
                    <div class="product-info">
                        <h5 class="product-title">Tas Anyaman Rotan</h5>
                        <p class="product-price">Rp 125.000</p>
                        <button class="add-to-cart" onclick="handleAddToCart('tas-rotan', 125000, 'Tas Anyaman Rotan', 'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=400&h=300&fit=crop')">Tambah ke Keranjang</button>
                    </div>
                </div>
                <div class="product-card">
                    <div class="product-image" style="background-image: url('https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400&h=300&fit=crop');"></div>
                    <div class="product-info">
                        <h5 class="product-title">Keripik Singkong</h5>
                        <p class="product-price">Rp 25.000</p>
                        <button class="add-to-cart" onclick="handleAddToCart('keripik-singkong', 25000, 'Keripik Singkong', 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400&h=300&fit=crop')">Tambah ke Keranjang</button>
                    </div>
                </div>
                <div class="product-card">
                    <div class="product-image" style="background-image: url('https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=400&h=300&fit=crop');"></div>
                    <div class="product-info">
                        <h5 class="product-title">Keramik Tradisional</h5>
                        <p class="product-price">Rp 180.000</p>
                        <button class="add-to-cart" onclick="handleAddToCart('keramik', 180000, 'Keramik Tradisional', 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=400&h=300&fit=crop')">Tambah ke Keranjang</button>
                    </div>
                </div>
                <div class="product-card">
                    <div class="product-image" style="background-image: url('https://images.unsplash.com/photo-1608797178974-15b35a64ede9?w=400&h=300&fit=crop');"></div>
                    <div class="product-info">
                        <h5 class="product-title">Kacang Mete Organik</h5>
                        <p class="product-price">Rp 45.000</p>
                        <button class="add-to-cart" onclick="handleAddToCart('kacang-mete', 45000, 'Kacang Mete Organik', 'https://images.unsplash.com/photo-1608797178974-15b35a64ede9?w=400&h=300&fit=crop')">Tambah ke Keranjang</button>
                    </div>
                </div>
                <div class="product-card">
                    <div class="product-image" style="background-image: url(https://down-id.img.susercontent.com/file/id-11134207-7r98y-lr1pkydtvce144);"></div>
                    <div class="product-info">
                        <h5 class="product-title">Kain Tenun Ikat</h5>
                        <p class="product-price">Rp 350.000</p>
                        <button class="add-to-cart" onclick="handleAddToCart('kain-tenun', 350000, 'Kain Tenun Ikat', 'https://images.unsplash.com/photo-1610701422605-27c6e1e81b15?w=400&h=300&fit=crop')">Tambah ke Keranjang</button>
                    </div>
                </div>
                <div class="product-card">
                    <div class="product-image" style="background-image: url(https://down-id.img.susercontent.com/file/sg-11134201-22100-pzhu5zifymiv9b);"></div>
                    <div class="product-info">
                        <h5 class="product-title">Madu Hutan Murni</h5>
                        <p class="product-price">Rp 75.000</p>
                        <button class="add-to-cart" onclick="handleAddToCart('madu-hutan', 75000, 'Madu Hutan Murni', 'https://images.unsplash.com/photo-1587049352846-4a222e784570?w=400&h=300&fit=crop')">Tambah ke Keranjang</button>
                    </div>
                </div>
            </div>
        </section>

        <!-- Contact Form Section -->
        <section class="section" id="contactSection">
            <h2 class="section-title">Hubungi Kami</h2>
            <p class="section-subtitle">Kirim pesan kepada kami untuk informasi lebih lanjut</p>

            <div class="contact-form-container">
                <div class="contact-form-card">
                    <div class="form-header">
                        <div class="form-icon">📬</div>
                        <h3 class="form-title">Formulir Kontak</h3>
                        <p class="form-description">Kami siap membantu Anda dengan pertanyaan atau saran</p>
                    </div>
                    <form id="contactForm" class="contact-form" onsubmit="handleContactFormSubmit(event)">
                        <div class="input-group mb-3">
                            <input type="text" id="contactName" class="form-control form-input-modern" placeholder="Nama Lengkap" required>
                            <span class="input-icon">👤</span>
                            <div class="input-line"></div>
                        </div>
                        <div class="input-group mb-3">
                            <input type="email" id="contactEmail" class="form-control form-input-modern" placeholder="Email" required>
                            <span class="input-icon">✉️</span>
                            <div class="input-line"></div>
                        </div>
                        <div class="input-group mb-3">
                            <input type="tel" id="contactWhatsApp" class="form-control form-input-modern" placeholder="Nomor WhatsApp" required>
                            <span class="input-icon">📱</span>
                            <div class="input-line"></div>
                        </div>
                        <div class="input-group mb-3">
                            <textarea id="contactMessage" class="form-control form-textarea" placeholder="Pesan Anda" rows="4" required></textarea>
                            <span class="input-icon textarea-icon">💬</span>
                            <div class="input-line"></div>
                        </div>
                        <button type="submit" class="btn btn-success form-submit-btn contact-submit">
                            <span class="btn-text">Kirim Pesan</span>
                            <span class="btn-icon">🚀</span>
                        </button>
                    </form>
                </div>
            </div>
        </section>
    </main>

    <!-- Bottom Navigation -->
    <nav class="navbar fixed-bottom navbar-light bg-light border-top">
        <div class="container-fluid">
            <div class="navbar-nav w-100 justify-content-around">
                <a class="nav-link text-center active px-0" onclick="window.location.href='{{ route('home') }}'; scrollToTop();">
                    <div class="nav-icon mb-1">🏠</div>
                    <div class="nav-label">Beranda</div>
                </a>
                <a class="nav-link text-center px-0" onclick="window.location.href='{{ route('donation.detail') }}'">
                    <div class="nav-icon mb-1">❤️</div>
                    <div class="nav-label">Donasi</div>
                </a>
                <a class="nav-link text-center px-0" onclick="window.location.href='{{ route('products.detail') }}'">
                    <div class="nav-icon mb-1">🛍️</div>
                    <div class="nav-label">Produk</div>
                </a>
                <a class="nav-link text-center px-0" onclick="window.location.href='{{ route('geo.info') }}'">
                    <div class="nav-icon mb-1">ℹ️</div>
                    <div class="nav-label">Info</div>
                </a>
            </div>
        </div>
    </nav>

    <!-- Success Toast -->
    <div class="toast" id="toast"></div>
@endsection

@push('scripts')
<script>
    // Music Player Functionality
    let isPlaying = false;
    const bgMusic = document.getElementById('bgMusic');
    const musicIcon = document.getElementById('musicIcon');
    const musicText = document.getElementById('musicText');

    // Auto-play music when page loads (with user interaction)
    document.addEventListener('DOMContentLoaded', function() {
        // Try to play music automatically
        setTimeout(() => {
            playMusicWithPermission();
        }, 1000);
    });

    function playMusicWithPermission() {
        bgMusic.play().then(() => {
            isPlaying = true;
            musicIcon.classList.remove('paused');
            musicText.textContent = 'Playing';
        }).catch(error => {
            // Autoplay was prevented, wait for user interaction
            console.log('Autoplay prevented, waiting for user click');
            document.addEventListener('click', function firstClick() {
                bgMusic.play();
                isPlaying = true;
                musicIcon.classList.remove('paused');
                musicText.textContent = 'Playing';
                document.removeEventListener('click', firstClick);
            }, { once: true });
        });
    }

    function toggleMusic() {
        if (isPlaying) {
            bgMusic.pause();
            isPlaying = false;
            musicIcon.classList.add('paused');
            musicText.textContent = 'Paused';
        } else {
            bgMusic.play();
            isPlaying = true;
            musicIcon.classList.remove('paused');
            musicText.textContent = 'Playing';
        }
    }

    // Smooth scroll for testimonials with touch support
    const testimonialSlider = document.getElementById('testimonialSlider');
    let isDown = false;
    let startX;
    let scrollLeft;

    testimonialSlider.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX - testimonialSlider.offsetLeft;
        scrollLeft = testimonialSlider.scrollLeft;
    });

    testimonialSlider.addEventListener('mouseleave', () => {
        isDown = false;
    });

    testimonialSlider.addEventListener('mouseup', () => {
        isDown = false;
    });

    testimonialSlider.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - testimonialSlider.offsetLeft;
        const walk = (x - startX) * 2;
        testimonialSlider.scrollLeft = scrollLeft - walk;
    });

    // Enhanced handlers with authentication checks
    function handleAddToCart(productId, price, name, image) {
        if (typeof isUserLoggedIn === 'function' && !isUserLoggedIn()) {
            showAuthError('Silakan login terlebih dahulu untuk berbelanja!');
            setTimeout(() => {
                window.location.href = '{{ route('profile') }}';
            }, 2000);
            return false;
        }
        
        if (typeof addToCart === 'function') {
            return addToCart(productId, price, name, image);
        }
        return false;
    }

    function showAuthError(message) {
        if (typeof showMainToast === 'function') {
            showMainToast(message, 'error');
        } else {
            alert(message);
        }
    }

    // Update UI based on authentication status
    function updateAuthUI() {
        const isLoggedIn = typeof isUserLoggedIn === 'function' ? isUserLoggedIn() : false;
        const currentUser = typeof getCurrentUser === 'function' ? getCurrentUser() : null;
        
        const userWelcome = document.getElementById('userWelcome');
        const loginPrompt = document.getElementById('loginPrompt');
        const userName = document.getElementById('userName');
        
        if (isLoggedIn && currentUser) {
            if (userWelcome) {
                userWelcome.style.display = 'block';
                if (userName) userName.textContent = currentUser.name;
            }
            if (loginPrompt) loginPrompt.style.display = 'none';
        } else {
            if (userWelcome) userWelcome.style.display = 'none';
            if (loginPrompt) loginPrompt.style.display = 'block';
        }
    }

    // Check authentication when page loads
    document.addEventListener('DOMContentLoaded', function() {
        setTimeout(() => {
            updateAuthUI();
            if (typeof updateUIBasedOnAuth === 'function') {
                updateUIBasedOnAuth();
            }
        }, 500);
    });

    // Listen for authentication changes
    if (typeof window !== 'undefined') {
        window.addEventListener('authStateChanged', updateAuthUI);
    }
</script>
@endpush
