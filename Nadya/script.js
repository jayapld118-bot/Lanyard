/* =========================================================
   JAYA PRINTING - MASTER SCRIPT & DYNAMIC CONTENT MANAGER
========================================================= */

/* ----------------------------------------------------
   STORAGE KEYS & DEFAULT DATA
---------------------------------------------------- */
const STORAGE_KEY_PRODUCTS     = "jaya_our_products";
const STORAGE_KEY_VALUES       = "jaya_our_values";
const STORAGE_KEY_WORKS        = "jaya_our_works";
const STORAGE_KEY_FINISHINGS   = "jaya_finishings";
const STORAGE_KEY_TESTIMONIALS = "jaya_testimonials";
const STORAGE_KEY_FAQS         = "jaya_faqs";
const STORAGE_KEY_SETTINGS     = "jaya_site_settings";

/* Default Products (Merchandise Lainnya) */
const DEFAULT_PRODUCTS = [
    {
        id: "prod-1",
        title: "Buku Agenda & Blocknote",
        badge: "Best Seller",
        desc: "Cetak buku agenda seminar kit, blocknote custom logo, hardcover & softcover untuk kebutuhan kantor atau event.",
        image: "images/heronew.jpg.png"
    },
    {
        id: "prod-2",
        title: "Pin & Gantungan Kunci",
        badge: "Populer",
        desc: "Pin peniti, gantungan kunci 2 sisi, dan pin pembuka botol dengan laminasi doff / glossy berkualitas tinggi.",
        image: "images/free-design.png.png"
    },
    {
        id: "prod-3",
        title: "Tumbler Custom Grafir & UV",
        badge: "Merchandise",
        desc: "Tumbler stainless steel & termos LED custom nama atau logo perusahaan tahan lama dan tidak mudah pudar.",
        image: "images/harga-terjangkau.jpg.jpg"
    },
    {
        id: "prod-4",
        title: "ID Card PVC & E-Money",
        badge: "Express",
        desc: "Cetak kartu identitas karyawan tebal standar ATM, kartu member, dan cetak kartu e-toll / e-money custom.",
        image: "images/pengerjaan1-jadi.jpg.jpg"
    },
    {
        id: "prod-5",
        title: "Tote Bag & Goodie Bag",
        badge: "Souvenir",
        desc: "Tote bag kanvas, blacu, dan spunbond custom sablon DTF tahan cuci untuk souvenir seminar dan promosi.",
        image: "images/kirim.jpg.jpg"
    }
];

/* Default Our Values */
const DEFAULT_VALUES = [
    { id: "val-1", number: "01", title: "Free Design", desc: "Belum punya desain? Tim kami siap membantu membuat desain lanyard sesuai kebutuhan.", image: "images/free-design.png.png" },
    { id: "val-2", number: "02", title: "Order Lebih Mudah", desc: "Konsultasi, kirim desain, dan pesan secara online tanpa perlu keluar rumah.", image: "images/order-murah.jpg.jpg" },
    { id: "val-3", number: "03", title: "Harga Terjangkau", desc: "Kebutuhan sedikit maupun banyak bisa disesuaikan dengan kebutuhan kamu.", image: "images/harga-terjangkau.jpg.jpg" },
    { id: "val-4", number: "04", title: "1 Hari Jadi", desc: "Punya kebutuhan mendadak? Gunakan layanan lanyard express kami.", image: "images/pengerjaan1-jadi.jpg.jpg" },
    { id: "val-5", number: "05", title: "Kirim Seluruh Indonesia", desc: "Pesanan siap dikirim ke berbagai wilayah Indonesia dengan aman.", image: "images/kirim.jpg.jpg" }
];

/* Default Gallery Works */
const DEFAULT_WORKS = [
    { id: "work-1", image: "images/hasil1.jpg.jpeg", alt: "Lanyard custom", isLarge: true },
    { id: "work-2", image: "images/hasil2.jpeg.jpeg", alt: "Lanyard custom", isLarge: false },
    { id: "work-3", image: "images/hasil3.jpeg.jpeg", alt: "Lanyard custom", isLarge: false },
    { id: "work-4", image: "images/hasil4.jpeg.jpeg", alt: "Lanyard custom", isLarge: false },
    { id: "work-5", image: "images/hasil5.jpeg.jpeg", alt: "Lanyard custom", isLarge: false }
];

/* Default Finishings */
const DEFAULT_FINISHINGS = [
    {
        id: "fin-1",
        title: "Kait",
        label: "FINISHING",
        desc: "Pilihan finishing praktis untuk menghubungkan lanyard dengan ID Card.",
        image: "images/finishing-kit.png.png",
        detailDesc: "Finishing kait cocok digunakan untuk menghubungkan lanyard dengan ID Card atau kartu identitas."
    },
    {
        id: "fin-2",
        title: "Stopper",
        label: "FINISHING",
        desc: "Tambahan finishing yang membuat lanyard terlihat lebih rapi dan menarik.",
        image: "images/finishing-stopper.png.png",
        detailDesc: "Stopper memberikan detail tambahan pada lanyard sekaligus membuat tampilannya lebih rapi dan fungsional."
    },
    {
        id: "fin-3",
        title: "Stopper 2,5 cm",
        label: "FINISHING",
        desc: "Pilihan stopper ukuran 2,5 cm untuk melengkapi tampilan lanyard.",
        image: "images/finishing-2,5.png.png",
        detailDesc: "Stopper ukuran 2,5 cm sebagai pilihan finishing untuk melengkapi tampilan lanyard custom berukuran lebar."
    }
];

/* Default Testimonials */
const DEFAULT_TESTIMONIALS = [
    {
        id: "testi-1",
        stars: "★★★★★",
        text: "“Prosesnya cepat, hasil lanyard rapi dan sesuai desain yang kami inginkan.”",
        author: "— Customer Event"
    },
    {
        id: "testi-2",
        stars: "★★★★★",
        text: "“Order mudah, admin responsif, dan hasil cetaknya bagus. Cocok untuk kebutuhan event.”",
        author: "— Customer Organisasi"
    },
    {
        id: "testi-3",
        stars: "★★★★★",
        text: "“Desain sesuai request dan pengerjaannya cepat. Hasilnya juga memuaskan.”",
        author: "— Customer Perusahaan"
    }
];

/* Default FAQs */
const DEFAULT_FAQS = [
    {
        id: "faq-1",
        icon: "☷",
        question: "Berapa minimal order lanyard?",
        answer: "Kami melayani kebutuhan cetak dalam jumlah kecil hingga jumlah besar. Silakan hubungi admin untuk informasi harga dan paket menarik."
    },
    {
        id: "faq-2",
        icon: "➤",
        question: "Apakah bisa request desain?",
        answer: "Bisa. Anda bisa mengirimkan desain sendiri (CDR, AI, PSD, PDF) atau berkonsultasi dengan tim desainer kami secara gratis."
    },
    {
        id: "faq-3",
        icon: "♧",
        question: "Berapa lama pengerjaannya?",
        answer: "Tersedia layanan express dengan pengerjaan hingga 1 hari jadi sesuai ketentuan dan antrean produksi."
    },
    {
        id: "faq-4",
        icon: "▣",
        question: "Apakah bisa dikirim ke luar kota?",
        answer: "Bisa. Kami melayani pengiriman aman ke seluruh wilayah Indonesia melalui berbagai ekspedisi terpercaya."
    },
    {
        id: "faq-5",
        icon: "☷",
        question: "Bagaimana cara pesan?",
        answer: "Klik tombol WhatsApp dan konsultasikan kebutuhan cetak Anda secara langsung kepada admin kami."
    }
];

/* Default Settings */
const DEFAULT_SETTINGS = {
    whatsappNumber: "6282145888008",
    phoneDisplay: "0821 4588 8008",
    address: "Yogyakarta",
    openHours: "Senin – Jumat<br>08.00 – 21.00<br><br>Sabtu<br>08.00 – 16.00<br><br>Minggu — Libur",
    statYears: 17,
    statProjects: 5000,
    statClients: 1000
};

/* ----------------------------------------------------
   RENDER FUNCTIONS
---------------------------------------------------- */

/* 1. Render Our Products */
function renderOurProducts() {
    const container = document.getElementById("productsContainer");
    if (!container) return;

    let products = DEFAULT_PRODUCTS;
    const stored = localStorage.getItem(STORAGE_KEY_PRODUCTS);
    if (stored) {
        try { products = JSON.parse(stored); } catch (e) {}
    }

    if (!products || products.length === 0) {
        container.innerHTML = `<p style="grid-column: 1 / -1; text-align:center; color:#888;">Belum ada produk merchandise yang ditambahkan.</p>`;
        return;
    }

    let settings = DEFAULT_SETTINGS;
    try {
        const storedSet = localStorage.getItem(STORAGE_KEY_SETTINGS);
        if (storedSet) settings = { ...DEFAULT_SETTINGS, ...JSON.parse(storedSet) };
    } catch (e) {}

    const waNum = settings.whatsappNumber || "6282145888008";

    container.innerHTML = products.map(item => {
        const waMsg = encodeURIComponent(`Halo Jaya Printing, saya tertarik dan ingin pesan produk: *${item.title}*. Mohon info harga & minimal ordernya.`);
        const waUrl = `https://wa.me/${waNum}?text=${waMsg}`;
        return `
            <article class="product-card">
                <div class="product-image-box">
                    <span class="product-badge">${escapeHtml(item.badge || 'Merchandise')}</span>
                    <img src="${escapeHtml(item.image || 'images/heronew.jpg.png')}" alt="${escapeHtml(item.title)}" onerror="this.src='images/heronew.jpg.png'">
                </div>
                <div class="product-content">
                    <h3>${escapeHtml(item.title)}</h3>
                    <p>${escapeHtml(item.desc)}</p>
                    <a href="${waUrl}" target="_blank" class="product-btn">
                        <span>Pesan Produk Ini</span>
                        <span>↗</span>
                    </a>
                </div>
            </article>
        `;
    }).join("");
}

/* 2. Render Our Values */
function renderOurValues() {
    const container = document.getElementById("valueCardsContainer") || document.querySelector(".value-cards");
    if (!container) return;

    let values = DEFAULT_VALUES;
    const stored = localStorage.getItem(STORAGE_KEY_VALUES);
    if (stored) {
        try { values = JSON.parse(stored); } catch (e) {}
    }

    if (!values || values.length === 0) {
        container.innerHTML = `<p style="grid-column: 1 / -1; text-align:center; color:#888;">Belum ada keunggulan yang ditambahkan.</p>`;
        return;
    }

    container.innerHTML = values.map((item, index) => {
        const numStr = item.number || (index + 1).toString().padStart(2, '0');
        const imgSrc = item.image || 'images/free-design.png.png';
        return `
            <article class="value-card">
                <div class="value-image">
                    <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(item.title)}" onerror="this.src='images/free-design.png.png'">
                </div>
                <span class="value-number">${escapeHtml(numStr)}</span>
                <h3>${escapeHtml(item.title)}</h3>
                <p>${escapeHtml(item.desc)}</p>
            </article>
        `;
    }).join("");
}

/* 3. Render Our Works (Gallery) */
function renderOurWorks() {
    const container = document.getElementById("galleryGridContainer") || document.querySelector(".gallery-grid");
    if (!container) return;

    let works = DEFAULT_WORKS;
    const stored = localStorage.getItem(STORAGE_KEY_WORKS);
    if (stored) {
        try { works = JSON.parse(stored); } catch (e) {}
    }

    if (!works || works.length === 0) {
        container.innerHTML = `<p style="grid-column: 1 / -1; text-align:center; color:#888;">Belum ada galeri yang ditambahkan.</p>`;
        return;
    }

    container.innerHTML = works.map((item) => {
        const isLargeClass = item.isLarge ? ' gallery-large' : '';
        const altText = item.alt || 'Lanyard custom';
        return `
            <figure class="gallery-item${isLargeClass}">
                <img src="${escapeHtml(item.image)}" alt="${escapeHtml(altText)}" onerror="this.src='images/heronew.jpg.png'">
            </figure>
        `;
    }).join("");
}

/* 4. Render Finishings */
let finishingsList = DEFAULT_FINISHINGS;
function renderFinishings() {
    const container = document.getElementById("finishingGridContainer") || document.querySelector(".finishing-grid");
    if (!container) return;

    let finishings = DEFAULT_FINISHINGS;
    const stored = localStorage.getItem(STORAGE_KEY_FINISHINGS);
    if (stored) {
        try { finishings = JSON.parse(stored); } catch (e) {}
    }
    finishingsList = finishings;

    if (!finishings || finishings.length === 0) {
        container.innerHTML = `<p style="grid-column: 1 / -1; text-align:center; color:#d46c7a;">Belum ada opsi finishing.</p>`;
        return;
    }

    container.innerHTML = finishings.map((item) => `
        <article class="finishing-card">
            <div class="finishing-small-image">
                <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" onerror="this.src='images/finishing-kit.png.png'">
            </div>
            <div class="card-content">
                <span class="card-label">${escapeHtml(item.label || 'FINISHING')}</span>
                <h3>${escapeHtml(item.title)}</h3>
                <p>${escapeHtml(item.desc)}</p>
                <button type="button" class="detail-button" onclick="openFinishingDetail('${item.id}')">
                    Lihat Detail →
                </button>
            </div>
        </article>
    `).join("");
}

/* 5. Render Testimonials */
let currentTestimonialIndex = 0;
function renderTestimonials() {
    const container = document.getElementById("testimonialsSliderContainer") || document.querySelector(".testimonial-slider");
    if (!container) return;

    let testimonials = DEFAULT_TESTIMONIALS;
    const stored = localStorage.getItem(STORAGE_KEY_TESTIMONIALS);
    if (stored) {
        try { testimonials = JSON.parse(stored); } catch (e) {}
    }

    if (!testimonials || testimonials.length === 0) {
        container.innerHTML = `<p style="text-align:center; color:#888;">Belum ada ulasan testimoni.</p>`;
        return;
    }

    container.innerHTML = testimonials.map((item, idx) => `
        <article class="testimonial ${idx === 0 ? 'active' : ''}">
            <div class="stars">${escapeHtml(item.stars || '★★★★★')}</div>
            <blockquote>${escapeHtml(item.text)}</blockquote>
            <span>${escapeHtml(item.author)}</span>
        </article>
    `).join("");

    currentTestimonialIndex = 0;
}

function showTestimonial(index) {
    const testimonials = document.querySelectorAll(".testimonial");
    if (testimonials.length === 0) return;
    testimonials.forEach(t => t.classList.remove("active"));
    currentTestimonialIndex = (index + testimonials.length) % testimonials.length;
    testimonials[currentTestimonialIndex].classList.add("active");
}

function nextTestimonial() {
    showTestimonial(currentTestimonialIndex + 1);
}

function previousTestimonial() {
    showTestimonial(currentTestimonialIndex - 1);
}

/* 6. Render FAQs */
function renderFAQs() {
    const container = document.getElementById("faqListContainer") || document.querySelector(".faq-list");
    if (!container) return;

    let faqs = DEFAULT_FAQS;
    const stored = localStorage.getItem(STORAGE_KEY_FAQS);
    if (stored) {
        try { faqs = JSON.parse(stored); } catch (e) {}
    }

    if (!faqs || faqs.length === 0) {
        container.innerHTML = `<p style="color:#888;">Belum ada daftar FAQ.</p>`;
        return;
    }

    container.innerHTML = faqs.map(item => `
        <details>
            <summary>
                <span class="faq-icon">${escapeHtml(item.icon || '☷')}</span>
                <span>${escapeHtml(item.question)}</span>
                <span class="faq-arrow">⌄</span>
            </summary>
            <p>${escapeHtml(item.answer)}</p>
        </details>
    `).join("");
}

/* 7. Apply Site Settings (WhatsApp, Hours, Address & Stats) */
function applySiteSettings() {
    let settings = DEFAULT_SETTINGS;
    const stored = localStorage.getItem(STORAGE_KEY_SETTINGS);
    if (stored) {
        try { settings = { ...DEFAULT_SETTINGS, ...JSON.parse(stored) }; } catch (e) {}
    }

    // Update WhatsApp links
    const waNumber = settings.whatsappNumber || "6282145888008";
    const waBaseUrl = `https://wa.me/${waNumber}`;

    document.querySelectorAll(".wa-link").forEach(btn => {
        btn.href = waBaseUrl;
    });

    const floatingBtn = document.getElementById("floatingWaBtn");
    if (floatingBtn) floatingBtn.href = waBaseUrl;

    const modalWa = document.getElementById("modalWaLink");
    if (modalWa) modalWa.href = waBaseUrl;

    // Update Footer Contact info
    const footerPhone = document.getElementById("footerPhone");
    if (footerPhone) footerPhone.textContent = settings.phoneDisplay || "0821 4588 8008";

    const footerAddress = document.getElementById("footerAddress");
    if (footerAddress) footerAddress.textContent = settings.address || "Yogyakarta";

    const footerHours = document.getElementById("footerHours");
    if (footerHours && settings.openHours) footerHours.innerHTML = settings.openHours;

    // Update Stats Targets
    const statYears = document.getElementById("statYears");
    if (statYears && settings.statYears) statYears.setAttribute("data-target", settings.statYears);

    const statProjects = document.getElementById("statProjects");
    if (statProjects && settings.statProjects) statProjects.setAttribute("data-target", settings.statProjects);

    const statClients = document.getElementById("statClients");
    if (statClients && settings.statClients) statClients.setAttribute("data-target", settings.statClients);
}

/* ----------------------------------------------------
   MODAL FINISHING & POPUP HANDLERS
---------------------------------------------------- */
function openFinishingDetail(id) {
    const item = finishingsList.find(f => f.id === id);
    const modal = document.getElementById("finishingModal");
    const title = document.getElementById("modalTitle");
    const desc = document.getElementById("modalDescription");

    if (item && modal && title && desc) {
        title.innerText = item.title;
        desc.innerText = item.detailDesc || item.desc;
        modal.classList.add("show");
    } else {
        openModal(id);
    }
}

function openModal(type) {
    const modal = document.getElementById("finishingModal");
    const title = document.getElementById("modalTitle");
    const description = document.getElementById("modalDescription");

    if (!modal || !title || !description) return;

    if (type === "kait") {
        title.innerText = "Kait";
        description.innerText = "Finishing kait cocok digunakan untuk menghubungkan lanyard dengan ID Card atau kartu identitas.";
    } else if (type === "stopper") {
        title.innerText = "Stopper";
        description.innerText = "Stopper memberikan detail tambahan pada lanyard sekaligus membuat tampilannya lebih rapi.";
    } else if (type === "stopper25") {
        title.innerText = "Stopper 2,5 cm";
        description.innerText = "Stopper ukuran 2,5 cm sebagai pilihan finishing untuk melengkapi tampilan lanyard custom.";
    }
    modal.classList.add("show");
}

function closeModal() {
    const modal = document.getElementById("finishingModal");
    if (modal) modal.classList.remove("show");
}

function showImage(imagePath) {
    const popup = document.getElementById("imagePopup");
    const image = document.getElementById("popupImage");
    if (image && popup) {
        image.src = imagePath;
        popup.classList.add("active");
    }
}

function hideImage() {
    const popup = document.getElementById("imagePopup");
    if (popup) popup.classList.remove("active");
}

/* Helper XSS */
function escapeHtml(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

/* ----------------------------------------------------
   INITIALIZATION & REAL-TIME LISTENERS
---------------------------------------------------- */
document.addEventListener("DOMContentLoaded", function () {
    // Initial Render of all dynamic sections
    applySiteSettings();
    renderOurProducts();
    renderOurValues();
    renderOurWorks();
    renderFinishings();
    renderTestimonials();
    renderFAQs();

    // Listen to changes from Admin in other tabs
    window.addEventListener("storage", function (e) {
        if (e.key === STORAGE_KEY_PRODUCTS) renderOurProducts();
        if (e.key === STORAGE_KEY_VALUES) renderOurValues();
        if (e.key === STORAGE_KEY_WORKS) renderOurWorks();
        if (e.key === STORAGE_KEY_FINISHINGS) renderFinishings();
        if (e.key === STORAGE_KEY_TESTIMONIALS) renderTestimonials();
        if (e.key === STORAGE_KEY_FAQS) renderFAQs();
        if (e.key === STORAGE_KEY_SETTINGS) {
            applySiteSettings();
            renderOurProducts();
        }
    });

    // Statistics Counter Animation
    const aboutSection = document.querySelector(".about-section");
    const counters = document.querySelectorAll(".counter");
    let hasAnimated = false;

    if (aboutSection && counters.length > 0) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting && !hasAnimated) {
                    hasAnimated = true;
                    aboutSection.classList.add("is-visible");

                    counters.forEach(function (counter) {
                        const target = Number(counter.getAttribute("data-target"));
                        let current = 0;
                        const duration = 2000;
                        const step = Math.max(1, target / (duration / 20));

                        function countUp() {
                            current += step;
                            if (current < target) {
                                counter.textContent = Math.floor(current).toLocaleString() + "+";
                                setTimeout(countUp, 20);
                            } else {
                                counter.textContent = target.toLocaleString() + "+";
                            }
                        }
                        countUp();
                    });
                }
            });
        }, {
            threshold: 0.25
        });

        observer.observe(aboutSection);
    }
});