document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll Animations (Intersection Observer)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal, .reveal-delay').forEach(el => observer.observe(el));

    // 2. Mobile Menu Toggle
    const menuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');

    menuBtn.addEventListener('click', () => {
        menuBtn.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            menuBtn.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // 3. Header Scrolled State
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 3. Product Catalog Data
    const products = [
        { name: "Jordan 1 Retro High OG 'Chicago'", price: "$399", sizes: "US 8, 9, 10, 11", img: "CATALOGO/Screenshot 2026-03-10 123120.png" },
        { name: "Nike Dunk Low 'Panda'", price: "$180", sizes: "US 7.5 - 12", img: "CATALOGO/Screenshot 2026-03-10 123131.png" },
        { name: "Yeezy Boost 350 V2 'Carbon'", price: "$320", sizes: "Limited Stock", img: "CATALOGO/Screenshot 2026-03-10 123138.png" },
        { name: "Adidas Forum Low 'White Grey'", price: "$140", sizes: "US 8, 9, 10", img: "CATALOGO/Screenshot 2026-03-10 123142.png" },
        { name: "Air Jordan 4 'University Blue'", price: "$450", sizes: "Rare Release", img: "CATALOGO/Screenshot 2026-03-10 123148.png" },
        { name: "New Balance 550 'Aime Leon Dore'", price: "$290", sizes: "US 9, 10, 11", img: "CATALOGO/Screenshot 2026-03-10 123155.png" },
        { name: "Air Jordan 1 'Dark Marina Blue'", price: "$210", sizes: "US 8.5, 9.5", img: "CATALOGO/Screenshot 2026-03-10 123207.png" },
        { name: "Nike Air Force 1 'Triple White'", price: "$110", sizes: "Full Sizes", img: "CATALOGO/Screenshot 2026-03-10 123220.png" },
        { name: "Travis Scott x Fragment AJ1 Low", price: "$1,200", sizes: "Exclusive", img: "CATALOGO/Screenshot 2026-03-10 123229.png" },
        { name: "Nike SB Dunk Low 'What The Paul'", price: "$650", sizes: "US 10", img: "CATALOGO/Screenshot 2026-03-10 123234.png" },
        { name: "Air Jordan 3 'White Cement'", price: "$380", sizes: "US 9, 11", img: "CATALOGO/Screenshot 2026-03-10 123241.png" },
        { name: "Off-White x Nike Air Presto", price: "$900", sizes: "Collector's Item", img: "CATALOGO/Screenshot 2026-03-10 123246.png" },
        { name: "Yeezy Slides 'Pure'", price: "$160", sizes: "US 8-12", img: "CATALOGO/Screenshot 2026-03-10 123307.png" },
        { name: "Nike Air Max 1 'Travis Scott'", price: "$550", sizes: "Rare", img: "CATALOGO/Screenshot 2026-03-10 123325.png" },
        { name: "Air Jordan 1 High 'Hyper Royal'", price: "$350", sizes: "US 9, 9.5", img: "CATALOGO/Screenshot 2026-03-10 123333.png" },
        { name: "Nike Dunk High 'Michigan'", price: "$190", sizes: "US 8, 10", img: "CATALOGO/Screenshot 2026-03-10 123337.png" },
        { name: "Adidas Yeezy 700 'Wave Runner'", price: "$420", sizes: "Limited Stock", img: "CATALOGO/Screenshot 2026-03-10 123344.png" },
        { name: "Air Jordan 11 'Cool Grey'", price: "$320", sizes: "US 10, 11", img: "CATALOGO/Screenshot 2026-03-10 123357.png" }
    ];

    const productGrid = document.getElementById('product-grid');

    const renderProducts = () => {
        productGrid.innerHTML = products.map((p, index) => `
            <div class="product-card reveal" style="transition-delay: ${index * 0.1}s">
                <img src="${p.img}" alt="${p.name}" class="product-img">
                <div class="product-info">
                    <h3>${p.name}</h3>
                    <p class="product-price">${p.price}</p>
                    <p class="product-sizes">${p.sizes}</p>
                    <a href="https://wa.me/595994648221?text=Hola! Me interesa el modelo ${p.name}" target="_blank" class="wa-btn-sq">
                        Consultar por WhatsApp
                    </a>
                </div>
            </div>
        `).join('');
    };

    renderProducts();

    // Re-observe after rendering products
    setTimeout(() => {
        document.querySelectorAll('.product-card').forEach(el => observer.observe(el));
    }, 100);
});
